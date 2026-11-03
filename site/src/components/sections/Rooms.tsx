import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import type { Dictionary } from "@/i18n";

/**
 * Para quién: lista tipográfica, sin fotos, hasta que lleguen los renders de cada perfil
 * (ver la guía de renders). Cada fila: el perfil a la izquierda, su uso a la derecha.
 */
export function Rooms({ t }: { t: Dictionary["rooms"] }) {
  return (
    <section id="para-quien" className="bg-white py-24 md:py-36">
      <div className="container-page">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        <ul className="mt-14 border-b border-line md:mt-20">
          {t.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.id}
              delay={i * 0.05}
              className="grid gap-3 border-t border-line py-8 md:grid-cols-[2fr_3fr] md:gap-8 md:py-10"
            >
              <h3 className="text-title">{item.name}</h3>
              <p className="max-w-xl text-lead text-text/70">{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
