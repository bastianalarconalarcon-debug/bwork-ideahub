import type { Metadata } from "next";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { products } from "@/lib/data";
import { getDictionary } from "@/i18n";

export const metadata: Metadata = { title: "Cotizar Huawei IdeaHub" };

export default function EmbedQuote() {
  const t = getDictionary();
  return <QuoteForm t={t.quote} countries={t.countries} products={products} embedded campaign="embed" />;
}
