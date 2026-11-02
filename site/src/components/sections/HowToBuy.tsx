import { SectionHeader } from "@/components/site/SectionHeader";
import { Reveal } from "@/components/site/Reveal";
import type { Dictionary } from "@/i18n";

export function HowToBuy({ t }: { t: Dictionary["howToBuy"] }) {
  return (
    <section id="como-comprar" className="bg-white py-24 md:py-36">
      <div className="container-page">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        <ol className="mt-16 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.06} className="border-t border-line pt-6">
              <span className="text-5xl font-light text-bronze tabular-nums">{i + 1}</span>
              <h3 className="mt-6 text-title">{step.title}</h3>
              <p className="mt-3 text-text/70">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
