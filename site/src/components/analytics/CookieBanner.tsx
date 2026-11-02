"use client";

import { AnimatePresence, m } from "motion/react";
import { hasAnyTracking, setConsent, useConsent } from "@/lib/tracking";
import type { Dictionary } from "@/i18n";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function CookieBanner({ t }: { t: Dictionary["cookies"] }) {
  const consent = useConsent();
  // Sin píxeles configurados no hay nada que consentir.
  const open = hasAnyTracking && consent === "unset";
  const choose = (value: "granted" | "denied") => setConsent(value);

  return (
    <AnimatePresence>
      {open && (
        <m.div
          role="region"
          aria-label="Cookies"
          initial={{ opacity: 0, transform: "translateY(16px)" }}
          animate={{ opacity: 1, transform: "translateY(0px)" }}
          exit={{ opacity: 0, transform: "translateY(12px)", transition: { duration: 0.18, ease: EASE_OUT } }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
          className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-2xl flex-col gap-4 rounded-2xl bg-white p-5 text-text shadow-2xl ring-1 ring-line sm:flex-row sm:items-center"
        >
          <p className="text-sm leading-relaxed text-text/80">
            {t.text}{" "}
            <a href="/privacidad/" className="text-bronze underline underline-offset-4">
              {t.more}
            </a>
          </p>
          <div className="flex shrink-0 gap-2">
            <button type="button" onClick={() => choose("denied")} className="btn btn-ghost-light h-11 px-4 text-sm">
              {t.reject}
            </button>
            <button type="button" onClick={() => choose("granted")} className="btn btn-champagne h-11 px-5 text-sm">
              {t.accept}
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
