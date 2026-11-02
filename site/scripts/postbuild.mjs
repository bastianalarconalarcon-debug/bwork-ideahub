// Después de `next build`: las imágenes Open Graph se exportan sin extensión y muchos hostings
// estáticos las servirían con un tipo incorrecto (LinkedIn y WhatsApp no mostrarían la vista previa).
// Las renombra a .png y actualiza las referencias en el HTML y los payloads.
import { readdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve("out");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])));
  return files.flat();
}

const files = await walk(OUT);
let renamed = 0;
for (const f of files) {
  if (path.basename(f) === "opengraph-image") {
    await rename(f, `${f}.png`);
    renamed++;
  }
}
let patched = 0;
for (const f of files) {
  if (!/\.(html|txt)$/.test(f)) continue;
  const text = await readFile(f, "utf8");
  const next = text.replace(/opengraph-image\?[0-9a-f]+/g, "opengraph-image.png");
  if (next !== text) {
    await writeFile(f, next);
    patched++;
  }
}
console.log(`postbuild: ${renamed} imágenes OG renombradas, ${patched} archivos actualizados.`);
