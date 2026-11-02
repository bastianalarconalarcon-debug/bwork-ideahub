"use client";

import { setMotionOverride, systemPrefersReduced, useReducedMotionPreference } from "@/lib/motion-preference";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/i18n";

/**
 * Interruptor "Animaciones": activa o desactiva la animación del IdeaHub sin depender
 * de la configuración del sistema. Si coincide con lo que pide el sistema, vuelve a seguirlo.
 */
export function MotionToggle({ t, className }: { t: Dictionary["motion"]; className?: string }) {
  const reduced = useReducedMotionPreference();
  const on = !reduced;

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const before = button.getBoundingClientRect().top;
    const next = !on;
    // Igual a lo que pide el sistema: se borra la preferencia y se vuelve a seguir al sistema.
    setMotionOverride(next === !systemPrefersReduced() ? null : next ? "on" : "off");
    // El hero cambia de alto arriba de este botón: lo dejamos donde estaba (Safari no compensa solo).
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (!button.isConnected) return;
        const delta = button.getBoundingClientRect().top - before;
        if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" });
      }),
    );
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className={cn("group inline-flex min-h-11 items-center gap-3 text-sm text-text", className)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full ring-1 transition-colors duration-150 ease-[var(--ease-out)] motion-reduce:transition-none",
          on ? "bg-champagne ring-champagne" : "bg-sand ring-field",
        )}
      >
        <span
          className={cn(
            "absolute left-0.5 size-5 rounded-full bg-white shadow-sm transition-transform duration-150 ease-[var(--ease-out)] motion-reduce:transition-none",
            on && "translate-x-5",
          )}
        />
      </span>
      <span>{t.label}</span>
    </button>
  );
}
