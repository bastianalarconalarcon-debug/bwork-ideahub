// Recorta fotos de producto y ambientes desde los datasheets oficiales (PDF) a public/assets/.
// Uso: node scripts/extract-datasheet-images.mjs
// Las regiones están en fracciones de la página (x, y, ancho, alto), medidas sobre los PDF
// "ideahub-b3.pdf" (rev. abril 2024) y "ideahub-board3pro.pdf" (rev. octubre 2024).
import http from "node:http";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const PDF_DIR = path.resolve("..");
const PDFJS = path.resolve("node_modules/pdfjs-dist/build");
const WASM = path.resolve("node_modules/pdfjs-dist/wasm");
const OUT = path.resolve("public/assets");
const SCALE = 5;

const W = 924, H = 1308; // tamaño de referencia con que se midieron las regiones
const r = (x0, y0, x1, y1) => ({ x: x0 / W, y: y0 / H, w: (x1 - x0) / W, h: (y1 - y0) / H });

const jobs = [
  { pdf: "ideahub-b3.pdf", page: 1, out: "products/b3-front.webp", region: r(95, 545, 808, 1042) },
  { pdf: "ideahub-board3pro.pdf", page: 1, out: "products/board3pro-front.webp", region: r(118, 585, 806, 1000) },
  { pdf: "ideahub-b3.pdf", page: 7, out: "rooms/directorio.webp", region: r(464, 112, 664, 218) },
  { pdf: "ideahub-board3pro.pdf", page: 6, out: "rooms/sala-reuniones.webp", region: r(83, 658, 392, 818) },
  { pdf: "ideahub-board3pro.pdf", page: 6, out: "rooms/aula.webp", region: r(532, 658, 841, 818) },
  { pdf: "ideahub-board3pro.pdf", page: 6, out: "rooms/espacio-abierto.webp", region: r(83, 947, 392, 1107) },
  { pdf: "ideahub-board3pro.pdf", page: 6, out: "rooms/recepcion.webp", region: r(523, 947, 841, 1107) },
];

const server = http
  .createServer(async (req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    try {
      if (url === "/") {
        res.setHeader("content-type", "text/html");
        return res.end(`<!doctype html><script type="module">
          import * as pdfjs from "/pdfjs/pdf.min.mjs";
          pdfjs.GlobalWorkerOptions.workerSrc = "/pdfjs/pdf.worker.min.mjs";
          window.renderPage = async (file, n, scale) => {
            const doc = await pdfjs.getDocument({ url: "/pdf/" + file, wasmUrl: "/wasm/" }).promise;
            const page = await doc.getPage(n);
            const vp = page.getViewport({ scale });
            const c = document.createElement("canvas");
            c.width = vp.width; c.height = vp.height;
            await page.render({ canvas: c, canvasContext: c.getContext("2d"), viewport: vp }).promise;
            return c.toDataURL("image/png");
          };
          window.ready = true;
        </script>`);
      }
      const [, root, ...rest] = url.split("/");
      const base = { pdfjs: PDFJS, pdf: PDF_DIR, wasm: WASM }[root];
      if (!base) throw new Error("404");
      const file = path.join(base, ...rest);
      if (!file.startsWith(base)) throw new Error("404");
      const type = file.endsWith(".wasm") ? "application/wasm" : /\.m?js$/.test(file) ? "text/javascript" : "application/pdf";
      res.setHeader("content-type", type);
      res.end(await readFile(file));
    } catch {
      res.statusCode = 404;
      res.end();
    }
  })
  .listen(0);

const port = server.address().port;
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://localhost:${port}/`);
await page.waitForFunction(() => window.ready);

const cache = new Map();
for (const job of jobs) {
  const key = `${job.pdf}#${job.page}`;
  if (!cache.has(key)) {
    const dataUrl = await page.evaluate(([f, n, s]) => window.renderPage(f, n, s), [job.pdf, job.page, SCALE]);
    cache.set(key, Buffer.from(dataUrl.split(",")[1], "base64"));
  }
  const png = cache.get(key);
  const meta = await sharp(png).metadata();
  const left = Math.round(job.region.x * meta.width);
  const top = Math.round(job.region.y * meta.height);
  const width = Math.round(job.region.w * meta.width);
  const height = Math.round(job.region.h * meta.height);
  const dest = path.join(OUT, job.out);
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(png)
    .extract({ left, top, width, height })
    .resize({ width: Math.min(width, 2000), withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(dest);
  console.log(`${job.out}: ${width}x${height}`);
}

await browser.close();
server.close();
