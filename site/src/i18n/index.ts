import type { Locale } from "@/config/site";
import es, { type Dictionary } from "./es";

const dictionaries: Record<Locale, Dictionary> = { es };

export function getDictionary(locale: Locale = "es"): Dictionary {
  return dictionaries[locale] ?? es;
}

export type { Dictionary };
