// Secuencia de frames del hero. Si regeneras con otra cantidad, cambia `count` aquí.
export const SEQUENCE = {
  desktop: { dir: "/sequence/desktop", count: 240, width: 1920, height: 1080 },
  mobile: { dir: "/sequence/mobile", count: 150, width: 900, height: 1350 },
  poster: "/sequence/poster.webp",
};

export const frameSrc = (dir: string, i: number) => `${dir}/ideahub_${String(i + 1).padStart(4, "0")}.webp`;

/** Ventanas de scroll (0 a 1) en que aparece cada texto sobre el render. */
export const WINDOWS = {
  hero: [0, 0.12] as const,
  chapters: [
    [0.19, 0.35],
    [0.41, 0.56],
    [0.6, 0.76],
    [0.79, 0.88],
    [0.91, 1],
  ] as const,
};

/** Capítulo que se lee sobre la pantalla oscura (acercamiento a la cámara): texto claro y velo oscuro. */
export const INVERSE_CHAPTER = 1;

export type HeroMode = "sequence" | "three" | "video";
export const HERO_MODE = (process.env.NEXT_PUBLIC_HERO_MODE as HeroMode) || "sequence";
export const HERO_VIDEO = process.env.NEXT_PUBLIC_HERO_VIDEO ?? "/sequence/hero.mp4";
