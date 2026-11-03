// Capturas de QA. Uso: node scripts/qa-screenshots.mjs [url] [carpeta]
// Por defecto usa el export servido por scripts/serve-out.mjs.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://localhost:4321";
const OUT = path.resolve(process.argv[3] ?? "../qa");
await mkdir(OUT, { recursive: true });

const viewports = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
};

const browser = await chromium.launch();
const errors = [];

for (const [name, vp] of Object.entries(viewports)) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, ...vp });
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && errors.push(`[${name}] ${m.text()}`));
  page.on("pageerror", (e) => errors.push(`[${name}] ${e.message}`));
  page.on("response", (r) => r.status() >= 400 && errors.push(`[${name}] ${r.status()} ${r.url()}`));
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(2500); // deja cargar la secuencia completa

  const scrollTo = async (p) => {
    await page.evaluate((p) => {
      const el = document.getElementById("producto");
      const max = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: el.offsetTop + max * p, behavior: "instant" });
    }, p);
    await page.waitForTimeout(700);
  };

  for (const [label, p] of [["inicio", 0], ["mitad", 0.47], ["final", 1]]) {
    await scrollTo(p);
    await page.screenshot({ path: path.join(OUT, `${name}-hero-${label}.png`) });
  }
  for (const [label, p] of [["pantalla", 0.28], ["pizarra", 0.7]]) {
    await scrollTo(p);
    await page.screenshot({ path: path.join(OUT, `${name}-hero-${label}.png`) });
  }

  // Recorre la página para disparar las apariciones y oculta la nav fija en las capturas de sección.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 30));
    }
  });
  await page.waitForTimeout(900);
  await page.addStyleTag({ content: "header.fixed{visibility:hidden}" });
  for (const [label, sel] of [["modelos", "#modelos"], ["especificaciones", "#especificaciones"], ["formulario", "#cotizar"]]) {
    await page.locator(sel).screenshot({ path: path.join(OUT, `${name}-${label}.png`) });
  }
  await page.screenshot({ path: path.join(OUT, `${name}-full.png`), fullPage: false });
  await ctx.close();
}

await browser.close();
console.log(errors.length ? `Errores de consola:\n${errors.join("\n")}` : "Sin errores de consola.");
