import { getPartner, partners } from "@/lib/data";
import { getDictionary } from "@/i18n";
import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "Huawei IdeaHub con partner autorizado";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return partners.map((p) => ({ partner: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ partner: string }> }) {
  const { partner } = await params;
  const p = getPartner(partner);
  const t = getDictionary();
  return renderOg({ eyebrow: p?.cobrand.eyebrow || t.hero.eyebrow, headline: p?.cobrand.headline || t.hero.headline });
}
