"use client";

/* eslint-disable @next/next/no-img-element -- export estático sin optimizador de imágenes */
import { useEffect, useRef, useState } from "react";
import { Check, FileText } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import { commerce } from "@/lib/commerce";
import { quoteList } from "@/lib/commerce/quote-list";
import { track } from "@/lib/tracking";
import type { CompareKey, Product } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function ProductCard({ product, t, highlight }: { product: Product; t: Dictionary["lineup"]; highlight: boolean }) {
  const [inches, setInches] = useState(product.sizes[product.sizes.length - 1].inches);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLElement>(null);
  const size = product.sizes.find((s) => s.inches === inches)!;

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
    const item = { productId: product.id, name: product.name, inches, model: size.model };
    track("add_to_quote", { item_id: product.id, item_name: product.name, size: String(inches) });
    if (commerce.id === "quote") {
      quoteList.add(item);
      setAdded(true);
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
        "flex flex-col overflow-hidden rounded-3xl bg-paper ring-1 ring-line",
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
        className="aspect-[16/10] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-eyebrow text-bronze">{product.bestFor}</p>
        <h3 className="mt-2 text-title">{product.name}</h3>
        <p className="mt-3 text-text/75">{product.summary}</p>

        <fieldset className="mt-7">
          <legend className="text-sm text-stone">{t.size}</legend>
          <div className="mt-2 flex gap-2">
            {product.sizes.map((s) => (
              <label key={s.inches} className="relative">
                <input
                  type="radio"
                  name={`size-${product.id}`}
                  value={s.inches}
                  checked={s.inches === inches}
                  onChange={() => setInches(s.inches)}
                  className="peer sr-only"
                />
                <span className="grid h-11 min-w-16 place-items-center rounded-full px-4 text-sm tabular-nums ring-1 ring-input transition-colors duration-150 peer-checked:bg-ink peer-checked:text-bone peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bronze">
                  {s.inches}″
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-stone tabular-nums">{size.model}</p>
        </fieldset>

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
          <button type="button" onClick={add} className="btn btn-ink relative h-12 min-w-56 overflow-hidden px-6">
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
          {added ? `${product.name} ${inches}″: ${t.added}` : ""}
        </p>
        {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      </div>
    </article>
  );
}

export function Lineup({ products, t, highlight }: { products: Product[]; t: Dictionary["lineup"]; highlight?: string }) {
  const rows = Object.keys(t.rows) as CompareKey[];
  return (
    <section id="modelos" className="bg-pearl py-24 md:py-36">
      <div className="container-page">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06}>
              <ProductCard product={p} t={t} highlight={highlight === p.id} />
            </Reveal>
          ))}
        </div>

        <div id="comparar" className="mt-24">
          <h3 className="text-title">{t.compareTitle}</h3>
          {/* Móvil: cada característica con los dos modelos lado a lado, sin scroll horizontal. */}
          <dl className="mt-8 md:hidden">
            {rows.map((key) => (
              <div key={key} className="border-t border-line py-5">
                <dt className="text-sm font-medium text-stone">{t.rows[key]}</dt>
                <dd className="mt-3 grid grid-cols-2 gap-4">
                  {products.map((p) => (
                    <div key={p.id}>
                      <p className="text-xs font-medium text-bronze">{p.name.replace("IdeaHub ", "")}</p>
                      <p className="mt-1 text-[0.9375rem] leading-snug text-text/90">{p.compare[key]}</p>
                    </div>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 hidden md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                {products.map((p) => p.name).join(" vs ")}
              </caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-40 py-4 pr-6 text-sm font-normal text-stone">
                    <span className="sr-only">Característica</span>
                  </th>
                  {products.map((p) => (
                    <th key={p.id} scope="col" className="py-4 pr-6 text-lg font-medium">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((key) => (
                  <tr key={key} className="border-b border-line align-top">
                    <th scope="row" className="py-5 pr-6 text-sm font-medium text-stone">
                      {t.rows[key]}
                    </th>
                    {products.map((p) => (
                      <td key={p.id} className="py-5 pr-6 text-text/90">
                        {p.compare[key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-3xl text-sm text-stone">{t.shared}</p>
        </div>
      </div>
    </section>
  );
}
