import { campaigns, getCampaign } from "@/lib/data";
import { getDictionary } from "@/i18n";
import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "BWork · Huawei IdeaHub";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return campaigns.map((c) => ({ campana: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ campana: string }> }) {
  const { campana } = await params;
  const c = getCampaign(campana);
  const t = getDictionary();
  return renderOg({ eyebrow: c?.eyebrow || t.hero.eyebrow, headline: c?.headline || t.hero.headline });
}
