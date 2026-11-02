/* eslint-disable @next/next/no-img-element -- export estático sin optimizador de imágenes */
import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import type { Dictionary } from "@/i18n";

export function Rooms({ t }: { t: Dictionary["rooms"] }) {
  return (
    <section id="ambientes" className="bg-white py-24 md:py-36">
      <div className="container-page">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-2">
          {t.items.map((room, i) => (
            <Reveal as="li" key={room.id} delay={(i % 2) * 0.06} className={i % 2 ? "md:mt-24" : ""}>
              <figure>
                <div className="overflow-hidden rounded-2xl bg-pearl">
                  <img
                    src={room.image}
                    alt={`IdeaHub en ${room.name.toLowerCase()}`}
                    loading="lazy"
                    decoding="async"
                    width={995}
                    height={515}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-5">
                  <h3 className="text-title">{room.name}</h3>
                  <p className="mt-2 max-w-md text-text/70">{room.body}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
