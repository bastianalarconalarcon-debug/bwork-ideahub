// Kit de marketing: capturas de cada sección en los formatos de redes y un clip del scroll del hero.
// Uso: npm run build && npm run preview   (en otra terminal)  →  npm run marketing-kit
// Resultado en ../marketing-kit/ (fuera de site/, no se publica).
import { mkdir, readdir, rename, rm } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:4321";
const OUT = path.resolve("../marketing-kit");

const RATIOS = {
  "1x1": { width: 1080, height: 1080 },
  "4x5": { width: 1080, height: 1350 },
  "9x16": { width: 1080, height: 1920 },
  "16x9": { width: 1920, height: 1080 },
};
// [nombre, selector, progreso del hero (solo para #producto)]
const SHOTS = [
  ["hero-inicio", "#producto", 0],
  ["hero-pantalla", "#producto", 0.3],
  ["hero-camara", "#producto", 0.49],
  ["hero-pizarra", "#producto", 0.7],
  ["hero-soporte", "#producto", 1],
  ["ambientes", "#ambientes"],
  ["modelos", "#modelos"],
  ["comparar", "#comparar"],
  ["como-comprar", "#como-comprar"],
  ["cotizar", "#cotizar"],
];

const browser = await chromium.launch();

for (const [ratio, vp] of Object.entries(RATIOS)) {
  const dir = path.join(OUT, ratio);
  await mkdir(dir, { recursive: true });
  // Escala 1 para que el archivo quede exactamente en el tamaño del formato.
  const page = await browser.newPage({ viewport: vp, deviceScaleFactor: 1 });
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "header.fixed{visibility:hidden} [aria-label=Cookies]{display:none}" });
  await page.waitForTimeout(2500);
  for (const [name, sel, p] of SHOTS) {
    await page.evaluate(
      ([sel, p]) => {
        const el = document.querySelector(sel);
        if (p === undefined) return el.scrollIntoView({ block: "start", behavior: "instant" });
        const max = el.offsetHeight - window.innerHeight;
        window.scrollTo({ top: el.offsetTop + max * p, behavior: "instant" });
      },
      [sel, p],
    );
    await page.waitForTimeout(p === undefined ? 1200 : 700);
    await page.screenshot({ path: path.join(dir, `${name}.png`) });
  }
  await page.close();
  console.log(`${ratio}: ${SHOTS.length} capturas`);
}

// Clip del hero: scroll continuo de principio a fin (WebM; ver README para pasarlo a MP4).
const videoDir = path.join(OUT, "video");
await rm(videoDir, { recursive: true, force: true });
await mkdir(videoDir, { recursive: true });
for (const [ratio, vp] of [["16x9", { width: 1280, height: 720 }], ["9x16", { width: 540, height: 960 }]]) {
  const ctx = await browser.newContext({ viewport: vp, recordVideo: { dir: videoDir, size: vp } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "[aria-label=Cookies]{display:none}" });
  await page.waitForTimeout(2500);
  await page.evaluate(async () => {
    const el = document.getElementById("producto");
    const max = el.offsetHeight - window.innerHeight;
    const duration = 12000;
    const start = performance.now();
    await new Promise((resolve) => {
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        window.scrollTo(0, el.offsetTop + max * e);
        if (t < 1) requestAnimationFrame(step);
        else setTimeout(resolve, 800);
      };
      requestAnimationFrame(step);
    });
  });
  const video = page.video();
  await ctx.close();
  await rename(await video.path(), path.join(videoDir, `hero-scroll-${ratio}.webm`));
  console.log(`video ${ratio} listo`);
}

await browser.close();
console.log(`Kit en ${OUT}:`, (await readdir(OUT)).join(", "));
