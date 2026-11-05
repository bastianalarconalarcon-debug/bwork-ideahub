import { Suspense } from "react";
import { Analytics } from "@/components/analytics/Analytics";
import { CookieBanner } from "@/components/analytics/CookieBanner";
import { HeroIntro } from "@/components/hero/HeroIntro";
import { HeroScroll } from "@/components/hero/HeroScroll";
import { Faq } from "@/components/sections/Faq";
import { Lineup } from "@/components/sections/Lineup";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Rooms } from "@/components/sections/Rooms";
import { SocialProof } from "@/components/sections/SocialProof";
import { Specs } from "@/components/sections/Specs";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";
import { Nav } from "@/components/site/Nav";
import { site } from "@/config/site";
import { products as rawProducts, socialProof, type LandingOverrides } from "@/lib/data";
import { clp } from "@/lib/money";
import { maxInstallments, priceProduct } from "@/lib/pricing";
import { getDictionary } from "@/i18n";

/** La página completa. /, /p/[partner] y /c/[campana] la reutilizan con distintos textos. */
export function LandingPage({ overrides = {} }: { overrides?: LandingOverrides }) {
  const t = getDictionary();
  // Precios calculados aquí, en el servidor: al cliente solo llega el precio final.
  const products = rawProducts.map(priceProduct);
  const from = Math.min(...products.map((p) => p.bundle.from));
  const faq = { ...t.faq, items: t.faq.items.map((i) => ({ ...i, a: i.a.replace("{desde}", clp(from)) })) };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${site.url}/#org`,
              name: site.name,
              url: site.url,
              logo: `${site.url}/icon.svg`,
              description: t.meta.description,
              ...(site.contact.email ? { email: site.contact.email } : {}),
              sameAs: Object.values(site.social).filter(Boolean),
            },
            ...products.map((p) => ({
              "@type": "Product",
              name: p.fullName,
              description: p.summary,
              image: `${site.url}${p.image}`,
              brand: { "@type": "Brand", name: "Huawei" },
              model: p.sizes.map((s) => s.model).join(", "),
              category: "Pantalla colaborativa interactiva",
              offers: {
                "@type": "AggregateOffer",
                priceCurrency: "CLP",
                lowPrice: Math.min(...Object.values(p.bundle.prices).flatMap((m) => [m.stand.transfer, m.wall.transfer])),
                highPrice: Math.max(...Object.values(p.bundle.prices).flatMap((m) => [m.stand.card, m.wall.card])),
                offerCount: Object.keys(p.bundle.prices).length * 2,
                seller: { "@id": `${site.url}/#org` },
              },
            })),
          ],
        }}
      />
      <Analytics />
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:shadow-lg focus:py-2 focus:text-ink"
      >
        {t.nav.skip}
      </a>
      <Nav t={t.nav} />
      <main id="contenido">
        <HeroScroll
          intro={
            <HeroIntro
              t={t.hero}
              eyebrow={overrides.eyebrow}
              headline={overrides.headline}
              subheadline={overrides.subheadline}
              cta={overrides.cta}
            />
          }
          chapters={t.chapters}
          motion={t.motion}
        />
        {/* Cada Suspense permite hidratar la sección en su propia tarea: menos bloqueo al cargar. */}
        <Suspense>
          <Rooms t={t.rooms} />
        </Suspense>
        <Suspense>
          <Lineup products={products} t={t.lineup} highlight={overrides.product} installments={maxInstallments} />
        </Suspense>
        <Suspense>
          <Specs products={products} t={t.specs} />
        </Suspense>
        <Suspense>
          <SocialProof data={socialProof} t={t.socialProof} />
        </Suspense>
        <Suspense>
          <Faq t={faq} />
        </Suspense>
        <Suspense>
          <QuoteForm
            t={t.quote}
            countries={t.countries}
            products={products}
            forcedPartner={overrides.partner}
            campaign={overrides.campaign}
            installments={maxInstallments}
          />
        </Suspense>
      </main>
      <Footer t={t.footer} nav={t.nav} motion={t.motion} />
      <CookieBanner t={t.cookies} />
    </>
  );
}
