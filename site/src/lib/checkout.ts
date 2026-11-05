// Inicio del pago con Mercado Pago. El navegador solo manda qué se compra y los datos de despacho;
// el worker (worker/index.ts) recalcula los precios y crea la preferencia con la clave secreta.
import type { CartItem } from "@/lib/commerce/types";

export type CheckoutPayer = { name: string; email: string; phone: string; address: string; city: string; message: string };

export type CheckoutResult = { ok: true; url: string } | { ok: false; reason: "unavailable" | "error" };

export async function startCheckout(items: CartItem[], payer: CheckoutPayer): Promise<CheckoutResult> {
  try {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ productId: i.productId, inches: i.inches, mount: i.mount, quantity: i.quantity })),
        payer,
      }),
    });
    if (res.status === 503 || res.status === 404) return { ok: false, reason: "unavailable" };
    if (!res.ok) return { ok: false, reason: "error" };
    const data = (await res.json()) as { url?: string };
    return data.url ? { ok: true, url: data.url } : { ok: false, reason: "error" };
  } catch {
    return { ok: false, reason: "error" };
  }
}
