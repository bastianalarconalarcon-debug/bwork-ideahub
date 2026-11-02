"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { useMotionOverride } from "@/lib/motion-preference";
import type { ReactNode } from "react";

/**
 * LazyMotion carga solo las funciones de animación DOM (los componentes usan `m.*`),
 * como pide docs/performance-checklist.md. Con "reducir movimiento" activo, Motion
 * quita los desplazamientos y deja los fundidos.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  // El interruptor "Animaciones" del sitio manda sobre la preferencia del sistema.
  const override = useMotionOverride();
  const reducedMotion = override === "on" ? "never" : override === "off" ? "always" : "user";
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion={reducedMotion}>{children}</MotionConfig>
    </LazyMotion>
  );
}
