import { readJSON, writeJSON } from "./storage";

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"] as const;
const STORE = "bwork:attribution";

export type Touch = Partial<Record<(typeof KEYS)[number], string>> & {
  landing_page: string;
  referrer: string;
  at: string;
};

export type Attribution = { first?: Touch; last?: Touch };

/** Guarda la primera y la última visita con parámetros de campaña. Llamar una vez por carga de página. */
export function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const touch: Touch = {
    landing_page: window.location.pathname,
    referrer: document.referrer,
    at: new Date().toISOString(),
  };
  let hasParams = false;
  for (const k of KEYS) {
    const v = params.get(k);
    if (v) {
      touch[k] = v.slice(0, 200);
      hasParams = true;
    }
  }
  const stored = readJSON<Attribution>(STORE, {});
  const external = touch.referrer && !touch.referrer.startsWith(window.location.origin);
  if (!stored.first) stored.first = touch;
  if (hasParams || external) stored.last = touch;
  writeJSON(STORE, stored);
}

export function getAttribution(): Attribution {
  return readJSON<Attribution>(STORE, {});
}
