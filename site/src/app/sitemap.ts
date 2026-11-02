import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { campaigns, partners } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, priority: 1 },
    ...partners.map((p) => ({ url: `${site.url}/p/${p.slug}/`, lastModified: now, priority: 0.7 })),
    ...campaigns.map((c) => ({ url: `${site.url}/c/${c.slug}/`, lastModified: now, priority: 0.6 })),
    { url: `${site.url}/privacidad/`, lastModified: now, priority: 0.2 },
  ];
}
