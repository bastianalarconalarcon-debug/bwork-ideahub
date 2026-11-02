import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { campaigns, getCampaign } from "@/lib/data";

// Landing por campaña: /c/<slug>/, definida en src/data/campaigns.json.
export const dynamicParams = false;

export function generateStaticParams() {
  return campaigns.map((c) => ({ campana: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/c/[campana]">): Promise<Metadata> {
  const { campana } = await params;
  const c = getCampaign(campana);
  if (!c) return {};
  return {
    title: c.title,
    description: c.subheadline,
    alternates: { canonical: `/c/${c.slug}/` },
    openGraph: { title: c.title, description: c.subheadline, url: `/c/${c.slug}/` },
  };
}

export default async function CampaignPage({ params }: PageProps<"/c/[campana]">) {
  const { campana } = await params;
  const c = getCampaign(campana);
  if (!c) notFound();
  return (
    <LandingPage
      overrides={{
        eyebrow: c.eyebrow,
        headline: c.headline,
        subheadline: c.subheadline,
        cta: c.cta,
        partner: c.partner || undefined,
        product: c.product || undefined,
        campaign: c.slug,
      }}
    />
  );
}
