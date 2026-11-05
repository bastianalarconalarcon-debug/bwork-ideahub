// Precios del bundle en pesos chilenos, calculados al compilar desde los costos de pricing.json.
// SOLO SERVIDOR: impórtalo en componentes de servidor (LandingPage). Si un componente "use client"
// lo importara, los costos de distribuidor quedarían dentro del JavaScript público.
import pricing from "@/data/pricing.json";
import type { Product } from "@/lib/data";

import type { Mount } from "@/lib/commerce/types";

export type { Mount };
type OpsKey = "opsI5" | "opsI7";

export type Bundle = {
  /** p. ej. "Intel Core i7-12700, 16 GB DDR4, 512 GB SSD" */
  ops: { model: string; cpu: string; ram: string; ssd: string };
  /** Precio final por pulgadas y montaje, con IVA, ya redondeado. */
  prices: Record<string, Record<Mount, number>>;
  from: number;
};

export type PricedProduct = Product & { bundle: Bundle };

const { usdToClp, margin, iva, roundUpTo, components: c } = pricing;

/** Costo USD → precio final CLP: margen, IVA, dólar y redondeo hacia arriba. */
export function finalClp(usd: number) {
  const clp = usd * (1 + margin) * (1 + iva) * usdToClp;
  return Math.ceil(clp / roundUpTo) * roundUpTo;
}

export function priceProduct(p: Product): PricedProduct {
  const screen = pricing.screens[p.id as keyof typeof pricing.screens];
  if (!screen) throw new Error(`Falta el precio de ${p.id} en pricing.json`);
  const ops = c[screen.ops as OpsKey];
  const base = ops.usd + c.controller.usd + c.keyTypeC.usd;
  const prices: Bundle["prices"] = {};
  for (const s of p.sizes) {
    const cost = screen.sizes[String(s.inches) as keyof typeof screen.sizes];
    if (!cost) throw new Error(`Falta el precio de ${p.id} ${s.inches}″ en pricing.json`);
    prices[s.inches] = {
      stand: finalClp(cost.usd + base + c.stand.usd),
      wall: finalClp(cost.usd + base + c.wall.usd),
    };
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
      from: Math.min(...Object.values(prices).flatMap((m) => [m.stand, m.wall])),
    },
  };
}
