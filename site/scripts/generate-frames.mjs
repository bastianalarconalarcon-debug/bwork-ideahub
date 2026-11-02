// Genera la secuencia del hero en public/sequence/ a partir de la escena 3D.
//   node scripts/generate-frames.mjs            → escritorio (240 frames) + móvil (150) + poster
//   node scripts/generate-frames.mjs --only=desktop
// Usa las fotos oficiales del B3 (scripts/render-textures.mjs). Si existe public/models/ideahub.glb, usa ese modelo.
// --bg=f6f5f2 define el color de fondo (claro u oscuro).
// Para usar un video en vez del render: ver README ("Regenerar el render").
import http from "node:http";
import { existsSync } from "node:fs";
import { readFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const ROOT = path.resolve(".");
const OUT = path.join(ROOT, "public/sequence");
const only = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1];
const glb = existsSync(path.join(ROOT, "public/models/ideahub.glb"));

const SETS = [
  // 240 / 150 frames: con el progreso suavizado y la mezcla de vecinos, el giro se ve continuo.
  { name: "desktop", w: 1920, h: 1080, frames: 240, quality: 72 },
  { name: "mobile", w: 900, h: 1350, frames: 150, quality: 70 },
].filter((s) => !only || s.name === only);

const mounts = {
  three: path.join(ROOT, "node_modules/three"),
  scene: path.join(ROOT, "src/lib/scene"),
  public: path.join(ROOT, "public"),
};
const types = { ".js": "text/javascript", ".html": "text/html", ".webp": "image/webp", ".json": "application/json", ".glb": "model/gltf-binary" };

// Fondo del render (debe coincidir con el fondo del hero en globals.css). --bg=f6f5f2
const BG = (process.argv.find((a) => a.startsWith("--bg="))?.split("=")[1] ?? "f6f5f2").replace("#", "");
const lum = parseInt(BG.slice(0, 2), 16) * 0.299 + parseInt(BG.slice(2, 4), 16) * 0.587 + parseInt(BG.slice(4, 6), 16) * 0.114;
const query = (w, h) => `?w=${w}&h=${h}&bg=${BG}${lum > 128 ? "&light=1" : ""}${glb ? "&glb=1" : ""}`;

const server = http
  .createServer(async (req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    try {
      let file;
      if (url === "/") file = path.join(ROOT, "scripts/render/index.html");
      else {
        const [, mount, ...rest] = url.split("/");
        const base = mounts[mount];
        file = base && path.join(base, ...rest);
        if (!file || !file.startsWith(base)) throw new Error();
      }
      res.setHeader("content-type", types[path.extname(file)] ?? "application/octet-stream");
      res.end(await readFile(file));
    } catch {
      res.statusCode = 404;
      res.end();
    }
  })
  .listen(0);

const port = server.address().port;
const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });

// --preview=<carpeta>: solo 6 momentos clave en PNG, para revisar la escena rápido.
const preview = process.argv.find((a) => a.startsWith("--preview="))?.split("=")[1];
if (preview) {
  await mkdir(preview, { recursive: true });
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  page.on("pageerror", (e) => console.error(e));
  await page.goto(`http://localhost:${port}/${query(1600, 900)}`);
  await page.waitForFunction(() => window.ready, null, { timeout: 120000 });
  for (const p of [0, 0.2, 0.36, 0.52, 0.72, 0.84, 1]) {
    await page.evaluate((v) => window.renderFrame(v), p);
    await page.locator("canvas").screenshot({ path: path.join(preview, `p${p}.png`) });
  }
  await browser.close();
  server.close();
  process.exit(0);
}

for (const set of SETS) {
  const dir = path.join(OUT, set.name);
  await rm(dir, { recursive: true, force: true });
  await mkdir(dir, { recursive: true });
  const page = await browser.newPage({ viewport: { width: set.w, height: set.h } });
  page.on("pageerror", (e) => console.error(e));
  await page.goto(`http://localhost:${port}/${query(set.w, set.h)}`);
  await page.waitForFunction(() => window.ready, null, { timeout: 120000 });
  for (let i = 0; i < set.frames; i++) {
    const p = i / (set.frames - 1);
    await page.evaluate((v) => window.renderFrame(v), p);
    const png = await page.locator("canvas").screenshot();
    const name = `ideahub_${String(i + 1).padStart(4, "0")}.webp`;
    await sharp(png).webp({ quality: set.quality }).toFile(path.join(dir, name));
    if (i % 20 === 0) console.log(`${set.name}: ${i + 1}/${set.frames}`);
  }
  await page.close();
}

// Poster en alta para movimiento reducido y para compartir: pantalla encendida, de frente.
if (!only) {
  const page = await browser.newPage({ viewport: { width: 2400, height: 1350 } });
  await page.goto(`http://localhost:${port}/${query(2400, 1350)}`);
  await page.waitForFunction(() => window.ready, null, { timeout: 120000 });
  await page.evaluate(() => window.renderFrame(0.36));
  const png = await page.locator("canvas").screenshot();
  await sharp(png).webp({ quality: 80 }).toFile(path.join(OUT, "poster.webp"));
  await sharp(png).resize(1200, 675).jpeg({ quality: 82 }).toFile(path.join(OUT, "poster.jpg"));
  await page.close();
}

await browser.close();
server.close();
console.log(`Listo${glb ? " (con ideahub.glb)" : " (fotos oficiales del B3)"}, fondo #${BG}.`);
