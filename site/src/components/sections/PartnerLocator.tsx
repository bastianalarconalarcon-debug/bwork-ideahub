"use client";

import { useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { Partner } from "@/lib/data";
import type { Dictionary } from "@/i18n";

type Props = {
  partners: Partner[];
  t: Dictionary["partners"];
  countries: Dictionary["countries"];
};

/** Lista filtrable de partners desde data/partners.json. */
export function PartnerLocator({ partners, t, countries }: Props) {
  const countryName = (code: string) => countries.find((c) => c.code === code)?.name ?? code;
  const available = useMemo(
    () => [...new Set(partners.flatMap((p) => p.coverage.map((z) => z.country)))],
    [partners],
  );
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");

  const cities = useMemo(
    () =>
      [
        ...new Set(
          partners.flatMap((p) =>
            p.coverage.filter((z) => !country || z.country === country).flatMap((z) => z.cities.filter((c) => c !== "*")),
          ),
        ),
      ].sort(),
    [partners, country],
  );

  const results = partners.filter((p) =>
    p.coverage.some(
      (z) => (!country || z.country === country) && (!city || z.cities.includes(city) || z.cities.includes("*")),
    ),
  );

  return (
    <section id="partners" className="bg-pearl py-24 md:py-36">
      <div className="container-page">
        <SectionHeader eyebrow={t.eyebrow} title={t.title} />
        <div className="mt-10 flex flex-wrap gap-4">
          <label className="flex flex-col gap-1.5 text-sm text-stone">
            {t.country}
            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setCity("");
              }}
              className="h-11 min-w-48 rounded-xl border border-input bg-paper px-3 text-base text-text"
            >
              <option value="">{t.all}</option>
              {available.map((c) => (
                <option key={c} value={c}>
                  {countryName(c)}
                </option>
              ))}
            </select>
          </label>
          {cities.length > 0 && (
            <label className="flex flex-col gap-1.5 text-sm text-stone">
              {t.city}
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-11 min-w-48 rounded-xl border border-input bg-paper px-3 text-base text-text"
              >
                <option value="">{t.allCities}</option>
                {cities.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          )}
        </div>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {results.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-2xl bg-paper p-6 ring-1 ring-line">
              <p className="text-eyebrow text-bronze">{p.certification}</p>
              <h3 className="mt-2 text-title">{p.name}</h3>
              <p className="mt-4 flex items-start gap-2 text-text/75">
                <MapPin className="mt-1 size-4 shrink-0 text-stone" aria-hidden="true" />
                <span>
                  {t.coverage}:{" "}
                  {p.coverage
                    .map((z) => `${countryName(z.country)}${z.cities.includes("*") ? ` (${t.nationwide.toLowerCase()})` : `: ${z.cities.join(", ")}`}`)
                    .join(" · ")}
                </span>
              </p>
              {p.address && <p className="mt-2 text-sm text-stone">{p.address}</p>}
              <a href="#cotizar" className="btn btn-champagne mt-6 h-11 self-start px-5 text-sm">
                {t.contact} {p.name}
              </a>
            </li>
          ))}
          {results.length === 0 && <li className="text-text/75">{t.empty}</li>}
        </ul>
      </div>
    </section>
  );
}
