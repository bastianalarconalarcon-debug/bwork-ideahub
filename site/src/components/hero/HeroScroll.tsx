"use client";

/* eslint-disable @next/next/no-img-element -- export estático sin optimizador de imágenes */
import dynamic from "next/dynamic";
import { useRef, type ReactNode } from "react";
import { m, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { track } from "@/lib/tracking";
import { SequenceStage } from "./SequenceStage";
import { VideoStage } from "./VideoStage";
import { HERO_MODE, INVERSE_CHAPTER, SEQUENCE, WINDOWS } from "./sequence-config";
import { cn } from "@/lib/utils";
import { MotionToggle } from "@/components/site/MotionToggle";
import { useReducedMotionPreference } from "@/lib/motion-preference";
import type { Dictionary } from "@/i18n";

const ThreeStage = dynamic(() => import("./ThreeStage"), { ssr: false });

export type Chapter = { id: string; eyebrow: string; title: string; body: string; note: string };

type Props = {
  /** Contenido del primer momento (eslogan y botones). */
  intro: ReactNode;
  chapters: Chapter[];
  motion: Dictionary["motion"];
};

const FADE = 0.035;


/** Texto que aparece y se va según una ventana del scroll. Solo opacidad y transform. */
function Beat({
  progress,
  window: [start, end],
  children,
  className,
  keepAtEnd,
  holdAtStart,
}: {
  progress: MotionValue<number>;
  window: readonly [number, number];
  children: ReactNode;
  className?: string;
  keepAtEnd?: boolean;
  holdAtStart?: boolean;
}) {
  // Puntos de quiebre dentro de [0, 1] y crecientes: motion acelera esto con WAAPI,
  // que rechaza offsets fuera de rango.
  const input: number[] = [];
  const fade: number[] = [];
  const shift: number[] = [];
  if (holdAtStart) {
    input.push(0);
    fade.push(1);
    shift.push(0);
  } else {
    input.push(Math.max(0, start - FADE), start);
    fade.push(0, 1);
    shift.push(28, 0);
  }
  if (keepAtEnd) {
    input.push(1);
    fade.push(1);
    shift.push(0);
  } else {
    input.push(end - FADE, Math.min(1, end));
    fade.push(1, 0);
    shift.push(0, -28);
  }
  const opacity = useTransform(progress, input, fade);
  const y = useTransform(progress, input, shift);
  const transform = useTransform(y, (v) => `translateY(${v}px)`);
  const visibility = useTransform(opacity, (o) => (o < 0.01 ? "hidden" : "visible"));
  return (
    <m.div style={{ opacity, transform, visibility }} className={className}>
      {children}
    </m.div>
  );
}

function Stage({ progress }: { progress: MotionValue<number> }) {
  if (HERO_MODE === "three") return <ThreeStage progress={progress} />;
  if (HERO_MODE === "video") return <VideoStage progress={progress} />;
  return <SequenceStage progress={progress} />;
}

/** `inverse`: texto claro, para el capítulo que va sobre la pantalla oscura (acercamiento a la cámara). */
function ChapterText({ c, index, inverse }: { c: Chapter; index: number; inverse?: boolean }) {
  return (
    <div className="max-w-xl">
      <p className={cn("text-eyebrow", inverse ? "text-champagne" : "text-bronze")}>
        <span className={cn("mr-2 tabular-nums", inverse ? "text-white/70" : "text-stone")}>0{index + 1}</span>
        {c.eyebrow}
      </p>
      <h2 className={cn("mt-3 text-headline", inverse ? "text-white" : "text-text")}>{c.title}</h2>
      <p className={cn("mt-5 text-lead", inverse ? "text-white/85" : "text-text/75")}>{c.body}</p>
      {c.note && <p className={cn("mt-4 text-sm", inverse ? "text-white/70" : "text-stone")}>{c.note}</p>}
    </div>
  );
}

/** Versión sin movimiento: poster fijo y capítulos uno debajo del otro. */
function StaticHero({ intro, chapters, motion }: Props) {
  return (
    <section id="producto" className="bg-pearl text-text">
      <div className="container-page pt-28 pb-12">{intro}</div>
      <div className="container-page flex flex-col items-center gap-2 pb-10 text-center">
        <MotionToggle t={motion} />
        <p className="max-w-md text-sm text-stone">{motion.hint}</p>
      </div>
      <img
        src={SEQUENCE.poster}
        alt="Huawei IdeaHub en pedestal, con la pantalla encendida"
        width={2400}
        height={1350}
        className="mx-auto w-full max-w-6xl"
      />
      <div className="container-page grid gap-16 py-24 md:grid-cols-2">
        {chapters.map((c, i) => (
          <div key={c.id} id={c.id}>
            <ChapterText c={c} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function HeroScroll({ intro, chapters, motion }: Props) {
  const ref = useRef<HTMLElement>(null);
  // Sistema o interruptor "Animaciones". En el servidor (y al hidratar) vale false.
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // El scroll llega a saltos (rueda, gestos): un spring lo suaviza. Canvas, textos y velos usan este
  // mismo valor, así se mueven juntos. Amortiguamiento crítico (damping = 2·√(stiffness·mass)): sin
  // rebote, para que el equipo nunca retroceda un frame, y asienta en ~0,4 s.
  // Ojo: en useSpring de esta versión de Motion `duration` no se convierte de segundos; usar física.
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 20, mass: 1, restDelta: 0.0001 });
  const done = useRef(false);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (p > 0.98 && !done.current) {
      done.current = true;
      track("scroll_sequence_complete", { mode: HERO_MODE });
    }
  });

  const hint = useTransform(progress, [0, 0.04], [1, 0]);
  // Velos: el superior acompaña al eslogan; los de capítulo aparecen después, para no lavar el render inicial.
  const introVeil = useTransform(progress, [0, 0.1, 0.15], [1, 1, 0]);
  const [darkFrom, darkTo] = WINDOWS.chapters[INVERSE_CHAPTER];
  // El velo perla cede el lugar al oscuro en el capítulo de la cámara (crossfade, sin mezclarse en gris).
  const chapterVeil = useTransform(
    progress,
    [0, 0.13, 0.18, darkFrom - 0.04, darkFrom, darkTo - 0.035, darkTo],
    [0, 0, 1, 1, 0, 0, 1],
  );
  const darkVeil = useTransform(progress, [darkFrom - 0.04, darkFrom, darkTo - 0.035, darkTo], [0, 1, 1, 0]);

  if (reduced) return <StaticHero intro={intro} chapters={chapters} motion={motion} />;

  return (
    <section ref={ref} id="producto" aria-label="Huawei IdeaHub" className="relative h-[560svh] bg-pearl text-text">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Stage progress={progress} />

        {/* Velos para que el texto se lea: solo opacidad, ligados al scroll. */}
        <m.div style={{ opacity: introVeil }} className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-pearl/85 via-pearl/30 to-transparent" />
        <m.div style={{ opacity: chapterVeil }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-pearl via-pearl/80 to-transparent md:inset-y-0 md:right-auto md:h-auto md:w-[58%] md:bg-gradient-to-r" />
        <m.div style={{ opacity: darkVeil }} className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-ink/80 via-ink/45 to-transparent md:inset-y-0 md:right-auto md:h-auto md:w-[62%] md:bg-gradient-to-r" />

        <Beat progress={progress} window={WINDOWS.hero} holdAtStart className="absolute inset-x-0 top-0 pt-24 md:pt-28">
          <div className="container-page">{intro}</div>
        </Beat>

        {chapters.map((c, i) => (
          <Beat
            key={c.id}
            progress={progress}
            window={WINDOWS.chapters[i] ?? WINDOWS.chapters[WINDOWS.chapters.length - 1]}
            keepAtEnd={i === chapters.length - 1}
            className="absolute inset-x-0 bottom-0 pb-[10svh]"
          >
            <div className="container-page" id={c.id}>
              <ChapterText c={c} index={i} inverse={i === INVERSE_CHAPTER} />
            </div>
          </Beat>
        ))}

        <m.p
          style={{ opacity: hint }}
          className="absolute inset-x-0 bottom-6 text-center text-xs uppercase tracking-[0.2em] text-stone"
          aria-hidden="true"
        >
          ↓
        </m.p>
      </div>
    </section>
  );
}
