"use client";

import { useState } from "react";
import { Disclosure } from "@/components/site/Disclosure";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n";

export function Specs({ products, t }: { products: Product[]; t: Dictionary["specs"] }) {
  const [active, setActive] = useState(products[0].id);
  const product = products.find((p) => p.id === active)!;

  return (
    <section id="especificaciones" className="bg-pearl pb-24 md:pb-36">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-24">
          <SectionHeader eyebrow={t.eyebrow} title={t.title} />
          <div role="tablist" aria-label={t.eyebrow} className="inline-flex max-w-full overflow-x-auto rounded-full bg-secondary p-1">
            {products.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={p.id === active}
                aria-controls="specs-panel"
                onClick={() => setActive(p.id)}
                className={cn(
                  "btn h-11 shrink-0 px-5 text-sm",
                  p.id === active ? "bg-ink text-bone" : "text-text/75 hover:text-text",
                )}
              >
                {p.name.replace("IdeaHub ", "")}
              </button>
            ))}
          </div>
        </div>

        <div id="specs-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10">
          <div className="fade-swap border-t border-line" key={active}>
            {product.specs.map((g, i) => (
              <Disclosure key={g.group} summary={g.group} open={i === 0}>
                <dl className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                  {g.items.map(([label, value]) => (
                    <div key={label} className="border-t border-line pt-3">
                      <dt className="text-sm text-stone">{label}</dt>
                      <dd className="mt-1 text-text">{value}</dd>
                    </div>
                  ))}
                </dl>
              </Disclosure>
            ))}
            <Disclosure summary={t.sizesGroup}>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[36rem] text-left text-sm">
                    <thead>
                      <tr className="text-stone">
                        <th scope="col" className="py-2 pr-4 font-normal">{t.model}</th>
                        <th scope="col" className="py-2 pr-4 font-normal">{t.dimensions}</th>
                        <th scope="col" className="py-2 pr-4 font-normal">{t.package}</th>
                        <th scope="col" className="py-2 font-normal">{t.weight}</th>
                      </tr>
                    </thead>
                    <tbody className="tabular-nums">
                      {product.sizes.map((s) => (
                        <tr key={s.model} className="border-t border-line">
                          <th scope="row" className="py-3 pr-4 font-medium">
                            {s.inches}″ · {s.model}
                          </th>
                          <td className="py-3 pr-4">{s.dimensions_mm}</td>
                          <td className="py-3 pr-4">{s.package_mm}</td>
                          <td className="py-3">
                            {s.net_weight_kg} / {s.gross_weight_kg}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
            </Disclosure>
          </div>
          <p className="mt-6 text-sm text-stone">
            {t.source} {product.datasheet.revision}.{" "}
            <a href={product.datasheet.file} target="_blank" rel="noopener" className="text-bronze underline underline-offset-4">
              PDF
            </a>{" "}
            {t.opsSource}
          </p>
        </div>
      </div>
    </section>
  );
}
