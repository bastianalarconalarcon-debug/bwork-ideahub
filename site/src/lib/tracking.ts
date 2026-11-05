// Eventos de marketing. Cada evento va siempre a dataLayer (GTM) y, si el visitante aceptó
// cookies y el píxel está configurado, también a GA4, Meta, LinkedIn y TikTok.
// IDs por variables de entorno, sin tocar código: ver .env.example.

import { useSyncExternalStore } from "react";
import { readJSON, writeJSON } from "./storage";

export const trackingIds = {
  gtm: process.env.NEXT_PUBLIC_GTM_ID ?? "",
  ga4: process.env.NEXT_PUBLIC_GA4_ID ?? "",
  meta: process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? "",
  linkedinLeadConversion: process.env.NEXT_PUBLIC_LINKEDIN_LEAD_CONVERSION_ID ?? "",
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_PIXEL_ID ?? "",
};

export const hasAnyTracking = Object.entries(trackingIds).some(
  ([k, v]) => k !== "linkedinLeadConversion" && Boolean(v),
);

export type EventName =
  | "view_item"
  | "add_to_quote"
  | "generate_lead"
  | "begin_checkout"
  | "purchase"
  | "click_whatsapp"
  | "click_demo"
  | "scroll_sequence_complete";

type Params = Record<string, string | number | boolean | undefined>;

type Win = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
  lintrk?: (...args: unknown[]) => void;
  ttq?: { track: (name: string, params?: Params) => void };
};

const META: Partial<Record<EventName, string>> = {
  view_item: "ViewContent",
  add_to_quote: "AddToCart",
  generate_lead: "Lead",
  begin_checkout: "InitiateCheckout",
  purchase: "Purchase",
  click_whatsapp: "Contact",
};
const TIKTOK: Partial<Record<EventName, string>> = {
  view_item: "ViewContent",
  add_to_quote: "AddToCart",
  generate_lead: "SubmitForm",
  begin_checkout: "InitiateCheckout",
  purchase: "CompletePayment",
  click_whatsapp: "Contact",
};

export function track(event: EventName, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as Win;
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ event, ...params });
  if (getConsent() !== "granted") return;
  w.gtag?.("event", event, params);
  if (META[event]) w.fbq?.("track", META[event], params);
  if (TIKTOK[event]) w.ttq?.track(TIKTOK[event]!, params);
  if (event === "generate_lead" && trackingIds.linkedinLeadConversion) {
    w.lintrk?.("track", { conversion_id: Number(trackingIds.linkedinLeadConversion) });
  }
  // Dentro de un iframe (/embed/*) avisamos a la página que lo contiene.
  if (window.parent !== window) {
    window.parent.postMessage({ source: "bwork", event, params }, "*");
  }
}

// ---- Consentimiento ----

export type Consent = "granted" | "denied" | "unset";
const CONSENT_KEY = "bwork:consent";
const listeners = new Set<(c: Consent) => void>();

export function getConsent(): Consent {
  if (typeof window === "undefined") return "unset";
  return readJSON<Consent>(CONSENT_KEY, "unset");
}

export function setConsent(value: Exclude<Consent, "unset">) {
  writeJSON(CONSENT_KEY, value);
  listeners.forEach((fn) => fn(value));
}

export function onConsentChange(fn: (c: Consent) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/** Estado de consentimiento como store externo: "unset" en el servidor y al hidratar. */
export function useConsent(): Consent {
  return useSyncExternalStore(onConsentChange, getConsent, () => "unset");
}
