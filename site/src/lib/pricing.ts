// Precios del bundle en pesos chilenos, calculados desde los costos de pricing.json.
// SOLO SERVIDOR: lo usan LandingPage (al compilar) y el worker de pagos (worker/index.ts).
// Si un componente "use client" lo importara, los costos de distribuidor quedarían en el JavaScript público.
// Imports relativos a propósito: el worker se compila sin los alias "@/" de Next.
import pricing from "../data/pricing.json";
import productsData from "../data/products.json";
import type { Mount } from "./commerce/types";

export type { Mount };

type Product = (typeof productsData.products)[number];
type OpsKey = "opsI5" | "opsI7";

/** Precio final con IVA, ya redondeado: con tarjeta (cuotas sin interés) y por transferencia. */
export type Price = { card: number; transfer: number };

export type Bundle = {
  ops: { model: string; cpu: string; ram: string; ssd: string };
  /** prices[pulgadas][montaje] */
  prices: Record<string, Record<Mount, Price>>;
  /** Precio con tarjeta más bajo del modelo (para el "desde"). */
  from: number;
};

export type PricedProduct = Product & { bundle: Bundle };

const { usdToClp, margin, iva, roundUpTo, payment, components: c } = pricing;
export const maxInstallments = payment.maxInstallments;

const roundUp = (n: number) => Math.ceil(n / roundUpTo) * roundUpTo;

/** Costo USD → precio final CLP. */
export function finalPrice(usd: number): Price {
  const transfer = roundUp(usd * (1 + margin) * (1 + iva) * usdToClp);
  return { transfer, card: roundUp(transfer * (1 + payment.cardSurcharge)) };
}

/** Precio de un bundle concreto; undefined si no existe esa combinación. */
export function bundlePrice(productId: string, inches: number, mount: Mount): Price | undefined {
  const screen = pricing.screens[productId as keyof typeof pricing.screens];
  const cost = screen?.sizes[String(inches) as keyof typeof screen.sizes];
  if (!screen || !cost) return undefined;
  const ops = c[screen.ops as OpsKey];
  return finalPrice(cost.usd + ops.usd + c.controller.usd + c.keyTypeC.usd + c[mount].usd);
}

export function priceProduct(p: Product): PricedProduct {
  const screen = pricing.screens[p.id as keyof typeof pricing.screens];
  if (!screen) throw new Error(`Falta el precio de ${p.id} en pricing.json`);
  const ops = c[screen.ops as OpsKey];
  const prices: Bundle["prices"] = {};
  for (const s of p.sizes) {
    const stand = bundlePrice(p.id, s.inches, "stand");
    const wall = bundlePrice(p.id, s.inches, "wall");
    if (!stand || !wall) throw new Error(`Falta el precio de ${p.id} ${s.inches}″ en pricing.json`);
    prices[s.inches] = { stand, wall };
  }
  const opsSpec = {
    group: "Computador Windows (OPS incluido)",
    items: [
      ["Modelo", ops.model],
      ["Procesador", ops.cpu],
      ["Memoria", ops.ram],
      ["Almacenamiento", ops.ssd],
      ["Sistema", "Windows 11 IoT Enterprise, junto a HarmonyOS"],
      ["Conectividad", "Wi-Fi 6, Bluetooth y salida de video 4K independiente"],
      ["Instalación", "Dentro del slot de la pantalla, sin cables a la vista"],
    ],
  };
  const specs = [...p.specs];
  const i = specs.findIndex((g) => g.group === "Sistema");
  specs.splice(i < 0 ? specs.length : i + 1, 0, opsSpec);
  return {
    ...p,
    specs,
    bundle: {
      ops: { model: ops.model, cpu: ops.cpu, ram: ops.ram, ssd: ops.ssd },
      prices,
      from: Math.min(...Object.values(prices).flatMap((m) => [m.stand.card, m.wall.card])),
    },
  };
}
