"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { PartnerBadge } from "@/components/brand/PartnerBadge";
import { useQuoteList } from "@/lib/commerce/quote-list";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n";

/**
 * Nav translúcida que se compacta al bajar: el fondo sube 16 px y el contenido 8 px,
 * así la barra pasa de 64 a 48 px moviendo solo transform.
 */
export function Nav({ t }: { t: Dictionary["nav"] }) {
  const { scrollY } = useScroll();
  const [compact, setCompact] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const items = useQuoteList();
  const count = items.reduce((n, i) => n + i.quantity, 0);

  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 24));

  const links = [
    { href: "#modelos", label: t.b3 },
    { href: "#modelos", label: t.board },
    { href: "#comparar", label: t.compare },
    { href: "#como-comprar", label: t.howToBuy },
    { href: "#preguntas", label: t.faq },
  ];
  const move = "transition-transform duration-200 ease-[var(--ease-out)] motion-reduce:transition-none";

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16">
      <div
        className={cn(
          "absolute inset-0 border-b border-black/[0.06] bg-white/75 backdrop-blur-xl backdrop-saturate-150",
          move,
          compact && "-translate-y-4",
        )}
      />
      <nav
        className={cn("container-page relative flex h-full items-center justify-between gap-6", move, compact && "-translate-y-2")}
        aria-label="Principal"
      >
        <a href="#" className="py-2.5 text-[1.375rem] text-text" aria-label={`BWork, ${t.home}`}>
          <Logo tone="light" />
        </a>
        <ul className="hidden items-center gap-8 text-sm text-text/80 lg:flex">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-colors duration-150 hover:text-text">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <PartnerBadge tone="light" className="hidden text-sm xl:inline-flex" />
          <a href="#cotizar" className="btn btn-champagne h-11 px-4 text-sm lg:h-9">
            {t.quote}
            {count > 0 && (
              <span className="badge-pop ml-0.5 grid size-5 place-items-center rounded-full bg-ink text-[0.6875rem] text-white tabular-nums">
                {count}
              </span>
            )}
          </a>
          <button
            type="button"
            popoverTarget="menu-movil"
            className="btn -mr-2 size-11 text-text lg:hidden"
            aria-label={t.menu}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Menú móvil con popover nativo: cierra con Esc o tocando fuera, sin librerías. */}
      <div id="menu-movil" ref={menuRef} popover="auto" className="drawer bg-white text-text" aria-label={t.menu}>
        <div className="flex justify-end p-3">
          <button
            type="button"
            popoverTarget="menu-movil"
            popoverTargetAction="hide"
            className="btn size-11 text-text"
            aria-label={t.close}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <ul className="flex flex-col px-6">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={() => menuRef.current?.hidePopover()}
                className="block border-b border-line py-4 text-2xl font-medium tracking-tight"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-auto p-6">
          <PartnerBadge tone="light" className="text-base" />
        </div>
      </div>
    </header>
  );
}
