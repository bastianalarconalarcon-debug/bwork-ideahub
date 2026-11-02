/* eslint-disable @next/next/no-img-element -- export estático sin optimizador de imágenes */
import { SectionHeader } from "@/components/site/SectionHeader";
import type { SocialProof as Data } from "@/lib/data";
import type { Dictionary } from "@/i18n";

/** Solo se muestra cuando hay clientes o testimonios reales en data/social-proof.json. */
export function SocialProof({ data, t }: { data: Data; t: Dictionary["socialProof"] }) {
  if (!data.clients.length && !data.testimonials.length) return null;
  return (
    <section id="clientes" className="bg-pearl py-24 md:py-36">
      <div className="container-page">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        {data.clients.length > 0 && (
          <ul className="mt-12 flex flex-wrap items-center gap-x-12 gap-y-8">
            {data.clients.map((c) => (
              <li key={c.name}>
                <img src={c.logo} alt={c.name} className="h-8 w-auto opacity-70 grayscale" loading="lazy" />
              </li>
            ))}
          </ul>
        )}
        {data.testimonials.length > 0 && (
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {data.testimonials.map((q) => (
              <figure key={q.author} className="rounded-3xl bg-paper p-8 ring-1 ring-line">
                <blockquote className="text-title font-light">&quot;{q.quote}&quot;</blockquote>
                <figcaption className="mt-6 text-sm text-stone">
                  <span className="font-medium text-text">{q.author}</span> · {q.role}, {q.company}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
