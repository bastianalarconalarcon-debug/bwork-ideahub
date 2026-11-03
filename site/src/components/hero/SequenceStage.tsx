"use client";

import { useEffect, useRef } from "react";
import { preload } from "react-dom";
import { cubicBezier, useMotionValueEvent, type MotionValue } from "motion/react";
import { SEQUENCE, frameSrc } from "./sequence-config";

/**
 * Dibuja en un canvas el frame que corresponde al progreso del scroll.
 * Carga el primer frame con prioridad, después uno de cada cuatro y al final el resto,
 * así el scroll nunca espera: si un frame no llegó, se dibuja el más cercano disponible.
 */
const SETTLE_MS = 180;
const EASE_OUT = cubicBezier(0.23, 1, 0.32, 1);

export function SequenceStage({ progress }: { progress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scheduleRef = useRef<() => void>(() => {});
  // target es fraccionario (p. ej. 41,6): se dibujan los frames 41 y 42 mezclados al 60 %.
  const stateRef = useRef({
    images: [] as (HTMLImageElement | null)[],
    count: 0,
    target: 0,
    drawn: "",
    drawnIndex: -1, // frame base dibujado, para saber si uno que llega está más cerca
    size: "",
    settle: 0,
    prefetch: (() => {}) as (center: number) => void, // se reemplaza al montar
  });

  const motionOk = "(prefers-reduced-motion: no-preference)";
  preload(frameSrc(SEQUENCE.desktop.dir, 0), { as: "image", fetchPriority: "high", media: `(min-width: 768px) and ${motionOk}` });
  preload(frameSrc(SEQUENCE.mobile.dir, 0), { as: "image", fetchPriority: "high", media: `(max-width: 767px) and ${motionOk}` });
  // Con movimiento reducido se muestra el poster fijo: que empiece a bajar desde el HTML.
  preload(SEQUENCE.poster, { as: "image", fetchPriority: "high", media: "(prefers-reduced-motion: reduce)" });

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const s = stateRef.current;
    const set = window.matchMedia("(max-width: 767px)").matches ? SEQUENCE.mobile : SEQUENCE.desktop;
    s.count = set.count;
    s.images = new Array(set.count).fill(null);
    s.target = progress.get() * (set.count - 1);
    let cancelled = false;
    let raf = 0;

    /** El frame cargado más cercano a `i` (primero hacia atrás). */
    const nearest = (i: number) => {
      for (let d = 0; d < s.count; d++) {
        const img = s.images[i - d] ?? s.images[i + d];
        if (img) return img;
      }
      return null;
    };

    const paint = (img: HTMLImageElement) => {
      const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };

    const draw = () => {
      raf = 0;
      const i0 = Math.min(s.count - 1, Math.max(0, Math.floor(s.target)));
      const i1 = Math.min(s.count - 1, i0 + 1);
      const mix = s.target - i0;
      const base = s.images[i0] ?? nearest(Math.round(s.target));
      if (!base) return;
      // Solo se mezcla si los dos frames vecinos ya cargaron; si no, el más cercano disponible.
      const next = s.images[i0] && i1 !== i0 ? s.images[i1] : null;
      const key = `${s.images.indexOf(base)}:${next ? mix.toFixed(2) : "-"}`;
      const size = `${canvas.width}x${canvas.height}`;
      if (key === s.drawn && size === s.size) return;
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#f6f5f2";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      paint(base);
      if (next && mix > 0.01) {
        ctx.globalAlpha = mix;
        paint(next);
        ctx.globalAlpha = 1;
      }
      s.drawn = key;
      s.drawnIndex = s.images.indexOf(base);
      s.size = size;
      canvas.style.opacity = "1";
    };
    scheduleRef.current = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      scheduleRef.current();
    });
    ro.observe(canvas);

    const pending = new Set<number>();
    const load = async (i: number) => {
      if (i < 0 || i >= s.count || s.images[i] || pending.has(i) || cancelled) return;
      pending.add(i);
      const img = new Image();
      img.decoding = "async";
      img.src = frameSrc(set.dir, i);
      try {
        await img.decode();
      } catch {
        pending.delete(i);
        return;
      }
      pending.delete(i);
      if (cancelled) return;
      s.images[i] = img;
      // Redibuja si el frame que llegó es vecino del objetivo o queda más cerca que el que se ve:
      // si no, el canvas se quedaría pegado en un frame lejano hasta el próximo scroll.
      if (s.drawnIndex < 0 || Math.abs(i - s.target) < 2 || Math.abs(i - s.target) < Math.abs(s.drawnIndex - s.target)) {
        scheduleRef.current();
      }
    };
    // Prioridad: los frames alrededor de donde está el visitante, antes que el resto de la cola.
    s.prefetch = (center: number) => {
      const c = Math.round(center);
      for (let d = -4; d <= 10; d++) load(c + d);
    };
    // Tandas de 6 en paralelo para no saturar la red.
    const queue = async (indices: number[]) => {
      for (let k = 0; k < indices.length && !cancelled; k += 6) {
        await Promise.all(indices.slice(k, k + 6).map(load));
      }
    };
    // El resto de la secuencia espera la primera interacción (o 3,5 s): así no compite
    // con la carga inicial de la página.
    const all = Array.from({ length: s.count }, (_, i) => i);
    let started = false;
    const events = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
    const start = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, start));
      window.clearTimeout(timer);
      queue(all.filter((i) => i % 4 === 0)).then(() => queue(all.filter((i) => i % 4 !== 0)));
    };
    const timer = window.setTimeout(start, 3500);
    // Los listeners van desde ya: si el visitante baja mientras carga el primer frame, no espera 3,5 s.
    events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
    load(0);
    // Si la página abre a media secuencia (recarga, enlace), esos frames primero.
    if (s.target > 1) s.prefetch(s.target);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, start));
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [progress]);

  // Al detenerse, el spring puede quedar entre dos frames (p. ej. 41,4): en movimiento la mezcla se
  // lee como desenfoque, pero quieta deja una imagen doble. Se lleva al frame entero más cercano
  // con un fundido corto (180 ms, --ease-out); cualquier scroll nuevo lo cancela.
  useMotionValueEvent(progress, "animationComplete", () => {
    const s = stateRef.current;
    if (!s.count) return;
    const from = s.target;
    const to = Math.round(from);
    if (Math.abs(to - from) < 0.01) return;
    cancelAnimationFrame(s.settle);
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / SETTLE_MS);
      s.target = from + (to - from) * EASE_OUT(k);
      scheduleRef.current();
      s.settle = k < 1 ? requestAnimationFrame(step) : 0;
    };
    s.settle = requestAnimationFrame(step);
  });

  useMotionValueEvent(progress, "change", (p) => {
    const s = stateRef.current;
    if (!s.count) return;
    cancelAnimationFrame(s.settle);
    s.settle = 0;
    s.prefetch(p * (s.count - 1));
    s.target = Math.min(s.count - 1, Math.max(0, p * (s.count - 1)));
    scheduleRef.current();
  });

  return (
    <>
      {/* Primer frame como imagen: se ve antes de que cargue JavaScript y sirve de LCP. */}
      <picture>
        <source media="(max-width: 767px)" srcSet={frameSrc(SEQUENCE.mobile.dir, 0)} />
        <img
          src={frameSrc(SEQUENCE.desktop.dir, 0)}
          alt=""
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover"
        />
      </picture>
      <canvas ref={canvasRef} className="absolute inset-0 size-full opacity-0" aria-hidden="true" />
    </>
  );
}
