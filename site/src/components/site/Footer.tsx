import { Logo } from "@/components/brand/Logo";
import { PartnerBadge } from "@/components/brand/PartnerBadge";
import { site, whatsappHref } from "@/config/site";
import { MotionToggle } from "@/components/site/MotionToggle";
import type { Dictionary } from "@/i18n";

export function Footer({ t, nav, motion }: { t: Dictionary["footer"]; nav: Dictionary["nav"]; motion: Dictionary["motion"] }) {
  const social = [
    { label: "LinkedIn", href: site.social.linkedin },
    { label: "Instagram", href: site.social.instagram },
    { label: "YouTube", href: site.social.youtube },
    { label: "WhatsApp", href: whatsappHref("Hola, quiero cotizar pantallas Huawei IdeaHub.") },
  ].filter((s) => s.href);

  return (
    <footer className="border-t border-line bg-white text-text">
      <div className="container-page py-16">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div className="flex flex-col gap-5">
            <span className="text-[2rem]">
              <Logo tone="light" />
            </span>
            <PartnerBadge tone="light" className="text-base" />
            <MotionToggle t={motion} className="-my-2 self-start" />
          </div>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-8 gap-y-1 text-sm text-text/75 [&>a]:py-3 md:[&>a]:py-1">
            <a href="#modelos" className="hover:text-text">{nav.b3}</a>
            <a href="#comparar" className="hover:text-text">{nav.compare}</a>
            <a href="#como-comprar" className="hover:text-text">{nav.howToBuy}</a>
            <a href="#cotizar" className="hover:text-text">{nav.quote}</a>
            {social.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener" className="hover:text-text">
                {s.label}
              </a>
            ))}
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`} className="hover:text-text">
                {site.contact.email}
              </a>
            )}
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-8 text-xs leading-relaxed text-stone">
          <p className="max-w-3xl">{t.legal}</p>
          <p className="max-w-3xl">{t.specsNote}</p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <span>
              © {new Date().getFullYear()} {site.name}. {t.rights}
            </span>
            <a href="/privacidad/" className="underline underline-offset-4 hover:text-text">
              {t.privacy}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
