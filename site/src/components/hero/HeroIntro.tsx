import { MessageCircle } from "lucide-react";
import { site, whatsappHref } from "@/config/site";
import { TrackedLink } from "@/components/site/TrackedLink";
import type { Dictionary } from "@/i18n";

type Props = {
  t: Dictionary["hero"];
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  cta?: string;
  /** El hero de la página principal lleva el h1; en /embed/hero también. */
  as?: "h1" | "h2";
};

export function HeroIntro({ t, eyebrow, headline, subheadline, cta, as: Heading = "h1" }: Props) {
  const wa = whatsappHref("Hola, quiero cotizar pantallas Huawei IdeaHub.");
  const demo = site.contact.demoUrl || "#cotizar";
  return (
    <div className="flex flex-col items-center text-center">
      {/* El eyebrow va dentro del h1: así el titular principal incluye "Huawei IdeaHub". */}
      <Heading className="flex flex-col items-center">
        <span className="text-eyebrow text-bronze">{eyebrow || t.eyebrow}</span>{" "}
        <span className="mt-4 whitespace-pre-line text-display text-text">{headline || t.headline}</span>
      </Heading>
      <p className="mt-6 max-w-2xl text-lead text-text/75">{subheadline || t.subheadline}</p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <a href="#cotizar" className="btn btn-champagne h-12 px-7 text-[1.0625rem]">
          {cta || t.primaryCta}
        </a>
        <TrackedLink
          event="click_demo"
          href={demo}
          {...(site.contact.demoUrl ? { target: "_blank", rel: "noopener" } : {})}
          className="btn btn-ghost-light h-12 px-6 text-[1.0625rem]"
        >
          {t.demoCta}
        </TrackedLink>
        {wa && (
          <TrackedLink
            event="click_whatsapp"
            params={{ placement: "hero" }}
            href={wa}
            target="_blank"
            rel="noopener"
            className="btn h-12 px-4 text-[1.0625rem] text-bronze"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            {t.whatsappCta}
          </TrackedLink>
        )}
      </div>
    </div>
  );
}
