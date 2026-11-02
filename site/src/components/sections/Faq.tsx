import { Disclosure } from "@/components/site/Disclosure";
import { SectionHeader } from "@/components/site/SectionHeader";
import { JsonLd } from "@/components/site/JsonLd";
import type { Dictionary } from "@/i18n";

export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="preguntas" className="bg-white py-24 md:py-36">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.items.map((i) => ({
            "@type": "Question",
            name: i.q,
            acceptedAnswer: { "@type": "Answer", text: i.a },
          })),
        }}
      />
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_2fr]">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        <div className="border-t border-line">
          {t.items.map((item) => (
            <Disclosure key={item.q} summary={item.q} group="faq">
              <p className="max-w-2xl text-text/80">{item.a}</p>
            </Disclosure>
          ))}
        </div>
      </div>
    </section>
  );
}
