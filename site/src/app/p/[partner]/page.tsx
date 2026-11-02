import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { getPartner, partners } from "@/lib/data";

// Landing co-brandeada por partner: /p/<slug>/. Los leads llegan siempre a ese partner.
export const dynamicParams = false;

export function generateStaticParams() {
  return partners.map((p) => ({ partner: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/p/[partner]">): Promise<Metadata> {
  const { partner: slug } = await params;
  const p = getPartner(slug);
  if (!p) return {};
  const title = `Huawei IdeaHub B3 y Board 3 Pro con ${p.name}`;
  return {
    title: { absolute: title },
    description: `Cotiza pantallas Huawei IdeaHub B3 y Board 3 Pro con ${p.name}, ${p.certification.toLowerCase()}. Instalación en muro o pedestal y soporte local.`,
    alternates: { canonical: `/p/${p.slug}/` },
    openGraph: { title, url: `/p/${p.slug}/` },
  };
}

export default async function PartnerPage({ params }: PageProps<"/p/[partner]">) {
  const { partner: slug } = await params;
  const p = getPartner(slug);
  if (!p) notFound();
  return (
    <LandingPage
      overrides={{
        eyebrow: p.cobrand.eyebrow,
        headline: p.cobrand.headline,
        cta: p.cobrand.cta,
        partner: p.slug,
        campaign: `partner:${p.slug}`,
      }}
    />
  );
}
