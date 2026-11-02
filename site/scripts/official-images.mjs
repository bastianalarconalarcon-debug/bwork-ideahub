// Recorta las imágenes oficiales de ../Assets/ (y de ../Assets/pdf-guia/) a los formatos del sitio (public/assets/).
// Uso: node scripts/official-images.mjs
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("../Assets");
const OUT = path.resolve("public/assets");

// [origen, destino, recorte {left, top, width, height} en píxeles del original]
const jobs = [
  // Tarjetas de producto: vistas frontales HD de la guía oficial (pdf-guia/, págs. 24 y 31), centradas en 16:10.
  ["pdf-guia/p024-1.png", "products/b3-front.webp", null, { width: 1660, height: 1038 }],
  ["pdf-guia/p031-1.png", "products/board3pro-front.webp", null, { width: 1660, height: 1038 }],
  // Sala de reuniones con B3 en muro (878×494, ya 16:9).
  ["ideahub-b3-overview.jpg", "rooms/sala-reuniones.webp", null],
  // Directorio con videollamada (1920×500): mitad derecha en 16:9.
  ["secondbanner-pc1.jpg", "rooms/directorio.webp", { left: 1031, top: 0, width: 889, height: 500 }],
];

for (const [src, dest, crop, fit] of jobs) {
  const file = path.join(OUT, dest);
  await mkdir(path.dirname(file), { recursive: true });
  let img = sharp(path.join(SRC, src));
  if (crop) img = img.extract(crop);
  // Las fotos de producto vienen sobre blanco: se recorta ese margen antes de centrarlas.
  if (fit) img = sharp(await img.trim({ background: "#ffffff", threshold: 12 }).toBuffer());
  // `fit`: lienzo de destino; la foto se ajusta completa con margen blanco (sin recortar el equipo).
  if (fit) {
    const inner = await img.resize({ width: Math.round(fit.width * 0.86), height: Math.round(fit.height * 0.86), fit: "inside" }).toBuffer();
    img = sharp({ create: { ...fit, channels: 3, background: "#ffffff" } }).composite([{ input: inner, gravity: "center" }]);
  }
  const info = await img.webp({ quality: 84 }).toFile(file);
  console.log(`${dest}: ${info.width}x${info.height}`);
}
