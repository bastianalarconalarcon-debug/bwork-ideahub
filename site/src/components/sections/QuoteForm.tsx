"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { site, whatsappHref } from "@/config/site";
import { quoteList, useQuoteList } from "@/lib/commerce/quote-list";
import { submitLead, type LeadForm } from "@/lib/leads";
import { track } from "@/lib/tracking";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type Props = {
  t: Dictionary["quote"];
  countries: Dictionary["countries"];
  products: Product[];
  forcedPartner?: string;
  campaign?: string;
  /** En /embed/cotizar el título lo pone la página que lo incrusta. */
  embedded?: boolean;
};

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; partner: string }
  | { kind: "mailto"; partner: string }
  | { kind: "error" };

const EMPTY: LeadForm = {
  name: "",
  company: "",
  role: "",
  email: "",
  phone: "",
  country: "CL",
  city: "",
  model: "",
  rooms: "1",
  message: "",
  consent: false,
  marketing: false,
};

const REQUIRED: (keyof LeadForm)[] = ["name", "company", "email", "country", "city", "consent"];

function Field({
  label,
  error,
  required,
  children,
  className,
  htmlFor,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
  htmlFor: string;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-text">
        {label}
        {required && <span className="text-bronze"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-input bg-paper px-4 text-base text-text placeholder:text-stone/80 transition-[border-color,box-shadow] duration-150 focus:border-bronze focus:ring-2 focus:ring-bronze/25 focus:outline-none aria-[invalid=true]:border-destructive";

export function QuoteForm({ t, countries, products, forcedPartner, campaign, embedded }: Props) {
  const id = useId();
  const items = useQuoteList();
  const [form, setForm] = useState<LeadForm>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof LeadForm, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const wa = whatsappHref("Hola, quiero cotizar pantallas Huawei IdeaHub.");

  const set = <K extends keyof LeadForm>(key: K, value: LeadForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: typeof errors = {};
    for (const k of REQUIRED) if (!form[k]) next[k] = t.required;
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = t.invalidEmail;
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) document.getElementById(`${id}-${first}`)?.focus();
    return !first;
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus({ kind: "sending" });
    const result = await submitLead(form, items, { forcedPartner, campaign });
    const leadParams = {
      partner: result.partner.slug,
      items: items.length,
      model: form.model || items[0]?.productId || "",
      country: form.country,
      campaign: campaign ?? "",
    };
    if (result.status === "sent") {
      track("generate_lead", leadParams);
      quoteList.clear();
      setStatus({ kind: "sent", partner: result.partner.name });
    } else if (result.status === "mailto") {
      track("generate_lead", { ...leadParams, method: "mailto" });
      window.location.href = result.href;
      setStatus({ kind: "mailto", partner: result.partner.name });
    } else {
      setStatus({ kind: "error" });
    }
  };

  const fid = (k: keyof LeadForm) => `${id}-${k}`;
  const aria = (k: keyof LeadForm) => ({
    id: fid(k),
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${fid(k)}-error` : undefined,
  });

  const done = status.kind === "sent" || status.kind === "mailto";

  return (
    <section id="cotizar" className={cn("bg-pearl", embedded ? "py-8" : "py-24 md:py-36")}>
      <div className={cn("container-page grid gap-12", !embedded && "lg:grid-cols-[2fr_3fr]")}>
        {!embedded && (
          <div>
            <p className="text-eyebrow text-bronze">{t.eyebrow}</p>
            <h2 className="mt-3 text-headline">{t.title}</h2>
            <p className="mt-5 max-w-md text-lead text-text/75">{t.body}</p>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener"
                onClick={() => track("click_whatsapp", { placement: "form" })}
                className="btn btn-ghost-light mt-8 h-12 px-5"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                WhatsApp
              </a>
            )}
          </div>
        )}

        <AnimatePresence mode="wait" initial={false}>
          {done ? (
            <m.div
              key="done"
              initial={{ opacity: 0, transform: "translateY(12px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="rounded-3xl bg-paper p-8 ring-1 ring-line md:p-12"
              role="status"
            >
              <CheckCircle2 className="size-8 text-bronze" aria-hidden="true" />
              <h3 className="mt-5 text-title">{status.kind === "sent" ? t.successTitle : t.fallbackTitle}</h3>
              <p className="mt-3 text-text/75">
                {status.kind === "sent" ? t.successBody.replace("{partner}", status.partner) : t.fallbackBody}
              </p>
            </m.div>
          ) : (
            <m.form
              key="form"
              exit={{ opacity: 0, transform: "translateY(-8px)" }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onSubmit={onSubmit}
              noValidate
              className="rounded-3xl bg-paper p-6 ring-1 ring-line md:p-10"
            >
              <div className="rounded-2xl bg-pearl p-4">
                <p className="text-sm font-medium">{t.listTitle}</p>
                {items.length ? (
                  <ul className="mt-2 flex flex-col gap-1">
                    {items.map((i) => (
                      <li key={`${i.productId}-${i.inches}`} className="flex items-center justify-between gap-3 text-sm">
                        <span className="tabular-nums">
                          {i.quantity} × {i.name} {i.inches}″ <span className="text-stone">({i.model})</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => quoteList.remove(i.productId, i.inches)}
                          className="btn size-9 text-stone hover:text-text"
                          aria-label={`${t.remove} ${i.name} ${i.inches}″`}
                        >
                          <X className="size-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-sm text-stone">{t.listEmpty}</p>
                )}
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label={t.fields.name} required error={errors.name} htmlFor={fid("name")}>
                  <input {...aria("name")} name="name" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} />
                </Field>
                <Field label={t.fields.company} required error={errors.company} htmlFor={fid("company")}>
                  <input {...aria("company")} name="company" autoComplete="organization" value={form.company} onChange={(e) => set("company", e.target.value)} className={inputClass} />
                </Field>
                <Field label={t.fields.role} htmlFor={fid("role")}>
                  <input {...aria("role")} name="role" autoComplete="organization-title" value={form.role} onChange={(e) => set("role", e.target.value)} className={inputClass} />
                </Field>
                <Field label={t.fields.email} required error={errors.email} htmlFor={fid("email")}>
                  <input {...aria("email")} name="email" type="email" spellCheck={false} autoComplete="email" inputMode="email" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputClass} />
                </Field>
                <Field label={t.fields.phone} htmlFor={fid("phone")}>
                  <input {...aria("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass} />
                </Field>
                <Field label={t.fields.country} required error={errors.country} htmlFor={fid("country")}>
                  <select {...aria("country")} name="country" autoComplete="country" value={form.country} onChange={(e) => set("country", e.target.value)} className={inputClass}>
                    {countries.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t.fields.city} required error={errors.city} htmlFor={fid("city")}>
                  <input {...aria("city")} name="city" autoComplete="address-level2" value={form.city} onChange={(e) => set("city", e.target.value)} className={inputClass} />
                </Field>
                <Field label={t.fields.model} htmlFor={fid("model")}>
                  <select {...aria("model")} name="model" value={form.model} onChange={(e) => set("model", e.target.value)} className={inputClass}>
                    <option value="">{t.modelUnsure}</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={t.fields.rooms} htmlFor={fid("rooms")}>
                  <input {...aria("rooms")} name="rooms" type="number" min={1} max={500} inputMode="numeric" value={form.rooms} onChange={(e) => set("rooms", e.target.value)} className={inputClass} />
                </Field>
                <Field label={t.fields.message} htmlFor={fid("message")} className="sm:col-span-2">
                  <textarea
                    {...aria("message")} name="message"
                    rows={4}
                    placeholder={t.fields.messagePlaceholder}
                    value={form.message}
                    onChange={(e) => set("message", e.target.value)}
                    className={cn(inputClass, "h-auto py-3")}
                  />
                </Field>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <label className="flex items-start gap-3 text-sm text-text/80">
                  <input
                    {...aria("consent")} name="consent"
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => set("consent", e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 accent-bronze"
                  />
                  <span>
                    {t.consent}{" "}
                    <a href="/privacidad/" className="text-bronze underline underline-offset-4">
                      {t.consentLink}
                    </a>
                    <span className="text-bronze"> *</span>
                  </span>
                </label>
                {errors.consent && (
                  <p id={`${fid("consent")}-error`} className="pl-8 text-sm text-destructive">
                    {errors.consent}
                  </p>
                )}
                <label className="flex items-start gap-3 text-sm text-text/80">
                  <input
                    type="checkbox"
                    name="marketing"
                    checked={form.marketing}
                    onChange={(e) => set("marketing", e.target.checked)}
                    className="mt-0.5 size-5 shrink-0 accent-bronze"
                  />
                  {t.marketing}
                </label>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button type="submit" disabled={status.kind === "sending"} className="btn btn-champagne h-12 px-8 text-[1.0625rem]">
                  {status.kind === "sending" ? t.sending : t.submit}
                </button>
                {status.kind === "error" && (
                  <p role="alert" className="text-sm text-destructive">
                    <strong>{t.errorTitle}</strong> {t.errorBody}
                  </p>
                )}
              </div>
              <p className="mt-4 text-xs text-stone">
                {site.name} · {site.partnerBadge}
              </p>
            </m.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
