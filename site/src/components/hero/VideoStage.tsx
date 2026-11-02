"use client";

import { useRef } from "react";
import { useMotionValueEvent, type MotionValue } from "motion/react";
import { HERO_VIDEO, SEQUENCE } from "./sequence-config";

/** Modo video: el currentTime del MP4 sigue al scroll. Exporta el video con keyframes cada pocos frames (ver README). */
export function VideoStage({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const raf = useRef(0);

  useMotionValueEvent(progress, "change", (p) => {
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const v = ref.current;
      if (v && v.duration) v.currentTime = p * (v.duration - 0.05);
    });
  });

  return (
    <video
      ref={ref}
      src={HERO_VIDEO}
      poster={SEQUENCE.poster}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className="absolute inset-0 size-full object-cover"
    />
  );
}
