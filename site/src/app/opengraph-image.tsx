import { getDictionary } from "@/i18n";
import { ogSize, renderOg } from "@/lib/og";

export const dynamic = "force-static";
export const alt = "BWork · Huawei IdeaHub";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  const t = getDictionary();
  return renderOg({ eyebrow: t.hero.eyebrow, headline: t.hero.headline });
}
