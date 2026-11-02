import type { Metadata } from "next";
import { HeroIntro } from "@/components/hero/HeroIntro";
import { HeroScroll } from "@/components/hero/HeroScroll";
import { getDictionary } from "@/i18n";

export const metadata: Metadata = { title: "Huawei IdeaHub" };

export default function EmbedHero() {
  const t = getDictionary();
  return <HeroScroll intro={<HeroIntro t={t.hero} />} chapters={t.chapters} motion={t.motion} />;
}
