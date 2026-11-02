import { getProduct } from "@/lib/data";
import type { CommerceProvider } from "./types";

// Shopify headless (Storefront API). Shopify solo procesa el pago: el sitio no cambia.
// Requiere NEXT_PUBLIC_SHOPIFY_DOMAIN y NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN (el token de
// Storefront es público por diseño) y los IDs de variante en products.json:
//   "shopify_variant_ids": { "65": "gid://shopify/ProductVariant/123", ... }

const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ?? "";
const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ?? "";
const API_VERSION = "2025-01";

export const shopifyConfigured = Boolean(domain && token);

export const shopifyProvider: CommerceProvider = {
  id: "shopify",
  ctaLabel: "Agregar al carro",
  async checkout(items) {
    if (!shopifyConfigured) return { kind: "error", message: "Shopify no está configurado." };
    const lines = items.flatMap((item) => {
      const ids = getProduct(item.productId)?.shopify_variant_ids as Record<string, string> | undefined;
      const merchandiseId = ids?.[String(item.inches)];
      return merchandiseId ? [{ merchandiseId, quantity: item.quantity }] : [];
    });
    if (!lines.length) return { kind: "error", message: "Estos modelos no están a la venta en línea." };

    const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token },
      body: JSON.stringify({
        query: `mutation cartCreate($lines: [CartLineInput!]) {
          cartCreate(input: { lines: $lines }) { cart { checkoutUrl } userErrors { message } }
        }`,
        variables: { lines },
      }),
    });
    const json = await res.json();
    const url = json?.data?.cartCreate?.cart?.checkoutUrl;
    return url ? { kind: "redirect", url } : { kind: "error", message: "No pudimos crear el carro." };
  },
};
