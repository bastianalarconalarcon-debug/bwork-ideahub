import { quoteProvider } from "./quote";
import { shopifyConfigured, shopifyProvider } from "./shopify";
import { stripeProvider } from "./stripe";
import type { CommerceProvider } from "./types";

// NEXT_PUBLIC_COMMERCE=quote|shopify|stripe. Si Shopify no tiene credenciales, vuelve a quote.
function pick(): CommerceProvider {
  switch (process.env.NEXT_PUBLIC_COMMERCE) {
    case "shopify":
      return shopifyConfigured ? shopifyProvider : quoteProvider;
    case "stripe":
      return stripeProvider;
    default:
      return quoteProvider;
  }
}

export const commerce = pick();
export type { CartItem, CheckoutResult, CommerceProvider } from "./types";
