// Worker de BWork en Cloudflare: sirve el sitio estático (out/) y atiende /api/*.
//
//   POST /api/checkout     Crea una preferencia de Mercado Pago (Checkout Pro) y devuelve la URL de pago.
//                          Los precios se recalculan aquí desde pricing.json: el navegador nunca los fija.
//   POST /api/mp/webhook   Recibe los avisos de pago de Mercado Pago y los deja en los logs del worker.
//
// Secretos (nunca en el repositorio): npx wrangler secret put MP_ACCESS_TOKEN
//   - Credenciales de prueba ("TEST-..." o de un usuario de prueba) para probar sin cobrar.
//   - Credenciales de producción cuando todo esté listo.
// Sin MP_ACCESS_TOKEN, /api/checkout responde 503 y el sitio ofrece pagar por transferencia.

import productsData from "../src/data/products.json";
import { bundlePrice, maxInstallments } from "../src/lib/pricing";
import type { Mount } from "../src/lib/commerce/types";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MP_ACCESS_TOKEN?: string;
  /** URL pública del sitio para los retornos de Mercado Pago. Si falta, se usa el origen de la petición. */
  SITE_URL?: string;
}

type OrderItem = { productId: string; inches: number; mount: Mount; quantity: number };
type Payer = { name: string; email: string; phone: string; address: string; city: string; message?: string };

const MP_API = "https://api.mercadopago.com";
const MOUNT_LABEL: Record<Mount, string> = { stand: "pedestal con ruedas", wall: "soporte de muro" };

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8" } });

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function parseOrder(body: unknown): { items: OrderItem[]; payer: Payer } | null {
  if (!body || typeof body !== "object") return null;
  const b = body as { items?: unknown; payer?: Record<string, unknown> };
  if (!Array.isArray(b.items) || b.items.length < 1 || b.items.length > 5) return null;
  const items: OrderItem[] = [];
  for (const raw of b.items) {
    const i = raw as Record<string, unknown>;
    const quantity = Number(i.quantity);
    const inches = Number(i.inches);
    const mount = i.mount === "wall" ? "wall" : i.mount === "stand" ? "stand" : null;
    if (typeof i.productId !== "string" || !mount || !Number.isInteger(quantity) || quantity < 1 || quantity > 5) return null;
    items.push({ productId: i.productId, inches, mount, quantity });
  }
  const p = b.payer ?? {};
  const payer: Payer = {
    name: text(p.name, 120),
    email: text(p.email, 160),
    phone: text(p.phone, 40),
    address: text(p.address, 200),
    city: text(p.city, 80),
    message: text(p.message, 1000),
  };
  if (!payer.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payer.email) || !payer.address || !payer.city) return null;
  return { items, payer };
}

async function checkout(request: Request, env: Env): Promise<Response> {
  if (!env.MP_ACCESS_TOKEN) return json({ error: "mercadopago-no-configurado" }, 503);
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "json-invalido" }, 400);
  }
  const order = parseOrder(body);
  if (!order) return json({ error: "pedido-invalido" }, 400);

  const mpItems = [];
  for (const it of order.items) {
    const product = productsData.products.find((p) => p.id === it.productId);
    const size = product?.sizes.find((s) => s.inches === it.inches);
    const price = bundlePrice(it.productId, it.inches, it.mount);
    if (!product || !size || !price) return json({ error: "producto-invalido" }, 400);
    mpItems.push({
      id: `${it.productId}-${it.inches}-${it.mount}`,
      title: `${product.fullName} ${it.inches}" (${size.model})`,
      description: `Bundle: pantalla, OPS con Windows 11, IdeaHub Controller, IdeaShare Key USB-C, ${MOUNT_LABEL[it.mount]} y despacho en Santiago`,
      category_id: "electronics",
      quantity: it.quantity,
      unit_price: price.card,
      currency_id: "CLP",
    });
  }

  const origin = (env.SITE_URL || new URL(request.url).origin).replace(/\/$/, "");
  const orderId = `BW-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;
  const preference = {
    items: mpItems,
    payer: {
      name: order.payer.name,
      email: order.payer.email,
      phone: { number: order.payer.phone },
      address: { street_name: `${order.payer.address}, ${order.payer.city}` },
    },
    payment_methods: { installments: maxInstallments },
    back_urls: {
      success: `${origin}/pedido/?estado=aprobado&pedido=${orderId}`,
      pending: `${origin}/pedido/?estado=pendiente&pedido=${orderId}`,
      failure: `${origin}/pedido/?estado=rechazado&pedido=${orderId}`,
    },
    auto_return: "approved",
    external_reference: orderId,
    notification_url: `${origin}/api/mp/webhook`,
    statement_descriptor: "BWORK",
    metadata: {
      pedido: orderId,
      despacho: `${order.payer.address}, ${order.payer.city}`,
      telefono: order.payer.phone,
      mensaje: order.payer.message,
    },
  };

  const res = await fetch(`${MP_API}/checkout/preferences`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.MP_ACCESS_TOKEN}`,
      "Content-Type": "application/json",
      "X-Idempotency-Key": orderId,
    },
    body: JSON.stringify(preference),
  });
  if (!res.ok) {
    console.error("Mercado Pago rechazó la preferencia", res.status, await res.text());
    return json({ error: "mercadopago-error" }, 502);
  }
  const data = (await res.json()) as { id: string; init_point: string; sandbox_init_point?: string };
  const isTest = env.MP_ACCESS_TOKEN.startsWith("TEST-");
  console.log("Pedido creado", { pedido: orderId, preferencia: data.id, items: mpItems.map((i) => `${i.quantity}× ${i.id}`), email: order.payer.email });
  return json({ url: isTest && data.sandbox_init_point ? data.sandbox_init_point : data.init_point, pedido: orderId });
}

/** Aviso de Mercado Pago: se consulta el pago con la clave secreta y se registra en los logs. */
async function webhook(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  let id = url.searchParams.get("data.id") ?? url.searchParams.get("id");
  let type = url.searchParams.get("type") ?? url.searchParams.get("topic");
  try {
    const body = (await request.json()) as { type?: string; data?: { id?: string | number } };
    id = id ?? (body.data?.id != null ? String(body.data.id) : null);
    type = type ?? body.type ?? null;
  } catch {
    // Algunos avisos llegan sin cuerpo; basta con la query.
  }
  if (type === "payment" && id && env.MP_ACCESS_TOKEN) {
    const res = await fetch(`${MP_API}/v1/payments/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${env.MP_ACCESS_TOKEN}` },
    });
    if (res.ok) {
      const p = (await res.json()) as Record<string, unknown> & { payer?: { email?: string } };
      console.log("Pago Mercado Pago", {
        pedido: p.external_reference,
        estado: p.status,
        detalle: p.status_detail,
        monto: p.transaction_amount,
        cuotas: p.installments,
        email: p.payer?.email,
        pago: id,
      });
    } else {
      console.error("No se pudo leer el pago", id, res.status);
    }
  }
  // Siempre 200: si no, Mercado Pago reintenta.
  return new Response("ok");
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/checkout") {
      return request.method === "POST" ? checkout(request, env) : json({ error: "metodo" }, 405);
    }
    if (pathname === "/api/mp/webhook") return webhook(request, env);
    if (pathname.startsWith("/api/")) return json({ error: "no-existe" }, 404);
    return env.ASSETS.fetch(request);
  },
};
