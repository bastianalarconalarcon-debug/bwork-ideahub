// Recorta HarmonyOS Sans a latín (es/en/pt) y lo exporta como woff2 a src/fonts/.
// Uso: node scripts/subset-fonts.mjs [carpeta-con-los-ttf]
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import subsetFont from "subset-font";

const src =
  process.argv[2] ??
  "../Assets/extracted/HarmonyOS-Sans/HarmonyOS-Sans/HarmonyOS_Sans";
const out = "src/fonts";
const weights = { Light: 300, Regular: 400, Medium: 500 };

// ASCII imprimible + Latin-1 + Latin Extended-A + puntuación tipográfica y símbolos usados en el sitio.
let chars = "";
for (let c = 0x20; c <= 0x7e; c++) chars += String.fromCharCode(c);
for (let c = 0xa0; c <= 0x17f; c++) chars += String.fromCharCode(c);
chars += "–—‘’‚“”„•…‹›€™″′→←↗×·";

await mkdir(out, { recursive: true });
for (const name of Object.keys(weights)) {
  const ttf = await readFile(path.join(src, `HarmonyOS_Sans_${name}.ttf`));
  const woff2 = await subsetFont(ttf, chars, { targetFormat: "woff2" });
  const file = path.join(out, `HarmonyOSSans-${name}.woff2`);
  await writeFile(file, woff2);
  console.log(`${file}: ${(woff2.length / 1024).toFixed(1)} KB`);
}
