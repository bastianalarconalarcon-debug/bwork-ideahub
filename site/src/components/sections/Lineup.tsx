"use client";

/* eslint-disable @next/next/no-img-element -- export estático sin optimizador de imágenes */
import { useEffect, useRef, useState } from "react";
import { Check, FileText } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { commerce } from "@/lib/commerce";
import { quoteList } from "@/lib/commerce/quote-list";
import type { Mount } from "@/lib/commerce/types";
import { clp } from "@/lib/money";
import type { PricedProduct } from "@/lib/pricing";
import { track } from "@/lib/tracking";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const MOUNTS: Mount[] = ["stand", "wall"];

/** Grupo de opciones tipo píldora (tamaño, montaje). Cambia al instante: se usa muchas veces, no se anima. */
function Choice<T extends string | number>({
  legend,
  name,
  options,
  value,
  onChange,
  label,
}: {
  legend: string;
  name: string;
  options: T[];
  value: T;
  onChange: (v: T) => void;
  label: (v: T) => string;
}) {
  return (
    <fieldset>
      <legend className="text-sm text-stone">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="relative">
            <input
              type="radio"
              name={name}
              value={o}
              checked={o === value}
              onChange={() => onChange(o)}
              className="peer sr-only"
            />
            <span className="grid h-11 min-w-16 cursor-pointer place-items-center rounded-full px-4 text-sm tabular-nums ring-1 ring-input transition-colors duration-150 peer-checked:bg-ink peer-checked:text-bone peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze">
              {label(o)}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ProductCard({
  product,
  t,
  highlight,
  installments,
}: {
  product: PricedProduct;
  t: Dictionary["lineup"];
  highlight: boolean;
  installments: number;
}) {
  const [inches, setInches] = useState(product.sizes[product.sizes.length - 1].inches);
  const [mount, setMount] = useState<Mount>("stand");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLElement>(null);
  const size = product.sizes.find((s) => s.inches === inches)!;
  const price = product.bundle.prices[inches][mount];
  const { ops } = product.bundle;
  const opsLabel = `${ops.cpu.replace("Intel Core ", "")}, ${ops.ram.replace(" DDR4", "")}, ${ops.ssd}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          track("view_item", { item_id: product.id, item_name: product.name });
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [product]);

  useEffect(() => {
    if (!added) return;
    const id = window.setTimeout(() => setAdded(false), 1800);
    return () => window.clearTimeout(id);
  }, [added]);

  const add = async () => {
    const item = { productId: product.id, name: product.name, inches, model: size.model, mount, price };
    track("add_to_quote", {
      item_id: product.id,
      item_name: product.name,
      size: String(inches),
      mount,
      value: price.card,
      currency: "CLP",
    });
    if (commerce.id === "quote") {
      quoteList.add(item);
      setAdded(true);
      // "Comprar" lleva al pedido. Sin animación de scroll si el sistema pide reducir movimiento.
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.setTimeout(() => document.getElementById("cotizar")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }), 450);
      return;
    }
    const result = await commerce.checkout([{ ...item, quantity: 1 }]);
    if (result.kind === "redirect") window.location.href = result.url;
    else if (result.kind === "error") setError(result.message);
  };

  return (
    <article
      ref={ref}
      id={product.id}
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-3xl bg-paper ring-1 ring-line",
        highlight && "ring-2 ring-bronze",
      )}
    >
      <img
        src={product.image}
        alt={`${product.fullName}, vista frontal`}
        loading="lazy"
        decoding="async"
        width={product.imageWidth}
        height={product.imageHeight}
        className="aspect-[16/10] w-full object-contain p-6 md:p-8"
      />
      <div className="flex flex-1 flex-col p-6 pt-0 md:p-8 md:pt-0">
        <p className="text-eyebrow text-bronze">
          {product.bestFor} · {t.bundle}
        </p>
        <h3 className="mt-2 text-title">{product.name}</h3>
        <p className="mt-3 text-text/75">{product.summary}</p>

        <div className="mt-7 flex flex-col gap-5">
          <Choice
            legend={t.size}
            name={`size-${product.id}`}
            options={product.sizes.map((s) => s.inches)}
            value={inches}
            onChange={setInches}
            label={(v) => `${v}″`}
          />
          <Choice
            legend={t.mount}
            name={`mount-${product.id}`}
            options={MOUNTS}
            value={mount}
            onChange={setMount}
            label={(v) => t.mounts[v]}
          />
        </div>

        <div className="mt-7 border-t border-line pt-6">
          <div aria-live="polite">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-title tabular-nums">{clp(price.card)}</span>
              <span className="text-sm text-stone">{t.vat}</span>
            </p>
            <p className="mt-1 text-sm text-text/80 tabular-nums">
              {t.installments.replace("{n}", String(installments)).replace("{cuota}", clp(Math.ceil(price.card / installments)))}
            </p>
            <p className="text-sm text-bronze tabular-nums">{t.transfer.replace("{precio}", clp(price.transfer))}</p>
          </div>
          <p className="mt-3 text-xs text-stone tabular-nums">
            {size.model} · {t.mountNotes[mount]}
          </p>
          <p className="mt-4 text-sm text-text/75">
            <span className="font-medium text-text">{t.includes}:</span>{" "}
            {[...t.includesItems.map((i) => i.replace("{ops}", opsLabel)), t.mounts[mount]].join(" · ")}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <button type="button" onClick={add} className="btn btn-ink relative h-12 min-w-44 overflow-hidden px-6">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.span
                key={added ? "added" : "add"}
                initial={{ opacity: 0, transform: "translateY(10px)" }}
                animate={{ opacity: 1, transform: "translateY(0px)" }}
                exit={{ opacity: 0, transform: "translateY(-10px)", transition: { duration: 0.12, ease: EASE_OUT } }}
                transition={{ duration: 0.18, ease: EASE_OUT }}
                className="inline-flex items-center gap-2"
              >
                {added && <Check className="size-4" aria-hidden="true" />}
                {added ? t.added : commerce.id === "quote" ? t.addToQuote : commerce.ctaLabel}
              </m.span>
            </AnimatePresence>
          </button>
          <a
            href={product.datasheet.file}
            target="_blank"
            rel="noopener"
            className="btn h-12 gap-2 px-3 text-sm text-bronze"
          >
            <FileText className="size-4" aria-hidden="true" />
            {t.datasheet}
          </a>
        </div>
        <p className="sr-only" aria-live="polite">
          {added ? `${product.name} ${inches}″, ${t.mounts[mount]}: ${t.added}` : ""}
        </p>
        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      </div>
    </article>
  );
}

export function Lineup({
  products,
  t,
  highlight,
  installments,
}: {
  products: PricedProduct[];
  t: Dictionary["lineup"];
  highlight?: string;
  installments: number;
}) {
  return (
    <section id="modelos" className="bg-pearl py-24 md:py-36">
      <div className="container-page">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06} className="h-full">
              <ProductCard product={p} t={t} highlight={highlight === p.id} installments={installments} />
            </Reveal>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm text-stone">{t.priceNote}</p>
      </div>
    </section>
  );
}
