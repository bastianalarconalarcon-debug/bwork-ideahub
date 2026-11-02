"use client";

// Preferencia de movimiento del visitante. Por defecto sigue al sistema (prefers-reduced-motion);
// el interruptor "Animaciones" del sitio puede forzarla y queda guardada en este navegador.
import { useSyncExternalStore } from "react";
import { readJSON, writeJSON } from "./storage";

export type MotionOverride = "on" | "off" | null;

const KEY = "bwork:motion";
const QUERY = "(prefers-reduced-motion: reduce)";
const listeners = new Set<() => void>();

function getOverride(): MotionOverride {
  const v = readJSON<MotionOverride>(KEY, null);
  return v === "on" || v === "off" ? v : null;
}

export function systemPrefersReduced(): boolean {
  return window.matchMedia(QUERY).matches;
}

export function setMotionOverride(value: MotionOverride) {
  writeJSON(KEY, value);
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", fn);
  listeners.add(fn);
  return () => {
    mq.removeEventListener("change", fn);
    listeners.delete(fn);
  };
}

/** true si hay que mostrar la versión sin movimiento. En el servidor y al hidratar vale false. */
export function useReducedMotionPreference(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => {
      const o = getOverride();
      return o === "on" ? false : o === "off" ? true : systemPrefersReduced();
    },
    () => false,
  );
}

/** Lo que eligió el visitante en el interruptor (null = sigue al sistema). */
export function useMotionOverride(): MotionOverride {
  return useSyncExternalStore(subscribe, getOverride, () => null);
}
