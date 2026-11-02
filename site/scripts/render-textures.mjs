// Prepara las texturas del render 3D desde las fotos HD de la guía oficial
// ("HUAWEI IdeaHub Series (HarmonyOS Configuration) Conference Room Decoration Guide", págs. 24).
// Entrada: ../Assets/pdf-guia/p024-1.png (B3 frente) y p024-2.png (B3 trasera), extraídas con
// scripts/extract-pdf-images.mjs. Salida: public/assets/render/*.webp y src/lib/scene/b3-texture.json.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = path.resolve("../Assets/pdf-guia");
const OUT = path.resolve("public/assets/render");
const MAX = 4096; // ancho máximo de textura que aceptan casi todas las GPU

await mkdir(OUT, { recursive: true });

async function grey(buf, width = 1600) {
  const { data, info } = await sharp(buf).resize({ width }).greyscale().raw().toBuffer({ resolveWithObject: true });
  return { w: info.width, h: info.height, at: (x, y) => data[y * info.width + x] };
}

// Frente: recorta el fondo blanco y mide el panel negro de la pantalla.
const front = await sharp(path.join(SRC, "p024-1.png")).trim({ background: "#ffffff", threshold: 12 }).toBuffer();
const F = await grey(front);
const col = Math.round(F.w * 0.3);
let top = 0;
while (top < F.h && F.at(col, top) >= 60) top++;
let bottom = F.h - 1;
while (bottom > 0 && F.at(col, bottom) >= 60) bottom--;
// Cámara: centro de los píxeles oscuros de la barra superior (sin tocar el canto del marco).
const cam = { x: 0, y: 0, n: 0 };
for (let y = 4; y < top - 4; y++)
  for (let x = Math.round(F.w * 0.4); x < F.w * 0.6; x++)
    if (F.at(x, y) < 80) ((cam.x += x), (cam.y += y), cam.n++);
cam.x /= cam.n || 1;
cam.y /= cam.n || 1;

// Trasera: la franja clara de arriba es el marco frontal visto desde atrás (no fondo),
// por eso no se recorta: la foto trasera ya tiene la misma proporción que la frontal.
const rear = await sharp(path.join(SRC, "p024-2.png")).trim({ background: "#ffffff", threshold: 12 }).toBuffer();

const frontInfo = await sharp(front).resize({ width: MAX, withoutEnlargement: true }).webp({ quality: 90 }).toFile(path.join(OUT, "b3-front.webp"));
const rearInfo = await sharp(rear).resize({ width: MAX, withoutEnlargement: true }).webp({ quality: 88 }).toFile(path.join(OUT, "b3-rear.webp"));

const meta = {
  _fuente: "Guía de decoración de salas IdeaHub (HarmonyOS), pág. 24: vista frontal y trasera del IdeaHub B3 65.",
  front: { width: frontInfo.width, height: frontInfo.height },
  rear: { width: rearInfo.width, height: rearInfo.height },
  // Fracciones de la foto frontal (0 a 1) donde está la pantalla, incluido su borde negro.
  screen: { x: 0, y: +(top / F.h).toFixed(4), w: 1, h: +((bottom - top + 1) / F.h).toFixed(4) },
  camera: { x: +(cam.x / F.w).toFixed(4), y: +(cam.y / F.h).toFixed(4) },
};
await writeFile(path.resolve("src/lib/scene/b3-texture.json"), JSON.stringify(meta, null, 2) + "\n");
console.log(meta);
