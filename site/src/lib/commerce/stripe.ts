import { getProduct } from "@/lib/data";
import type { CommerceProvider } from "./types";

// Stripe Payment Links: para accesorios o reservas de demo con pago.
// En products.json, "stripe_payment_link": "https://buy.stripe.com/..." por producto.
// Un Payment Link cobra un solo producto, así que se usa el del primer ítem.

export const stripeProvider: CommerceProvider = {
  id: "stripe",
  ctaLabel: "Reservar",
  async checkout(items) {
    const link = items.map((i) => getProduct(i.productId)?.stripe_payment_link).find(Boolean);
    return link ? { kind: "redirect", url: link } : { kind: "error", message: "Este modelo no tiene pago en línea." };
  },
};
