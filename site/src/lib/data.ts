import productsData from "@/data/products.json";
import partnersData from "@/data/partners.json";
import campaignsData from "@/data/campaigns.json";
import socialProofData from "@/data/social-proof.json";

export type ProductSize = (typeof productsData.products)[number]["sizes"][number];
export type Product = (typeof productsData.products)[number];
export type CompareKey = keyof Product["compare"];
export type Partner = (typeof partnersData.partners)[number];
export type Campaign = (typeof campaignsData.campaigns)[number];

export type SocialProof = {
  clients: { name: string; logo: string }[];
  testimonials: { quote: string; author: string; role: string; company: string }[];
};

export const products: Product[] = productsData.products;
export const partners: Partner[] = partnersData.partners;
export const defaultPartnerSlug = partnersData.defaultPartner;
export const campaigns: Campaign[] = campaignsData.campaigns;
export const socialProof = socialProofData as SocialProof;

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getPartner = (slug: string) => partners.find((p) => p.slug === slug);
export const getCampaign = (slug: string) => campaigns.find((c) => c.slug === slug);

/** Elige el partner para un lead: país + ciudad, luego país completo, luego el partner por defecto. */
export function assignPartner(country: string, city: string, forced?: string): Partner {
  const fallback = getPartner(defaultPartnerSlug) ?? partners[0];
  if (forced) return getPartner(forced) ?? fallback;
  const c = city.trim().toLocaleLowerCase("es");
  const covers = (p: Partner, wildcard: boolean) =>
    p.coverage.some(
      (z) =>
        z.country === country &&
        z.cities.some((x) => (wildcard ? x === "*" : x.toLocaleLowerCase("es") === c)),
    );
  return partners.find((p) => c && covers(p, false)) ?? partners.find((p) => covers(p, true)) ?? fallback;
}

/** Overrides de texto para landings de campaña (/c/) o partner (/p/). */
export type LandingOverrides = {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  cta?: string;
  partner?: string;
  product?: string;
  campaign?: string;
};
