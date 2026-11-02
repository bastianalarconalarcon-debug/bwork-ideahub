// Extrae a PNG, en su resolución original, las imágenes embebidas de ciertas páginas de un PDF.
// Uso: node scripts/extract-pdf-images.mjs "<ruta al pdf>" <salida> <pág,pág,...>
// Ejemplo (guía de decoración de salas IdeaHub, fotos del B3 y del Board 3 Pro):
//   node scripts/extract-pdf-images.mjs "~/Downloads/HUAWEI IdeaHub Series (HarmonyOS Configuration) Conference Room Decoration Guide.pdf" ../Assets/pdf-guia 24,25,26,27,31,32,33,34
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import sharp from "sharp";

const [pdfPath, outDir, pageList] = process.argv.slice(2);
if (!pdfPath || !outDir || !pageList) {
  console.error('Uso: node scripts/extract-pdf-images.mjs "<pdf>" <salida> <pág,pág,...>');
  process.exit(1);
}
await mkdir(outDir, { recursive: true });

const doc = await pdfjs.getDocument({ data: new Uint8Array(await readFile(pdfPath)), isEvalSupported: false, verbosity: 0 }).promise;
const getObj = (objs, id) => new Promise((resolve) => objs.get(id, resolve));

for (const n of pageList.split(",").map(Number)) {
  const page = await doc.getPage(n);
  const ops = await page.getOperatorList();
  let k = 0;
  for (let i = 0; i < ops.fnArray.length; i++) {
    if (ops.fnArray[i] !== pdfjs.OPS.paintImageXObject) continue;
    const [id, w] = ops.argsArray[i];
    if (w < 1500) continue; // solo fotos grandes; omite íconos y diagramas
    const img = await getObj(id.startsWith("g_") ? page.commonObjs : page.objs, id);
    const channels = img.kind === 3 ? 4 : img.kind === 2 ? 3 : 0;
    k++;
    const name = `p${String(n).padStart(3, "0")}-${k}.png`;
    if (!channels || !img.data) {
      console.log(`${name}: formato no soportado, se omite`);
      continue;
    }
    await sharp(Buffer.from(img.data.buffer, img.data.byteOffset, img.data.byteLength), {
      raw: { width: img.width, height: img.height, channels },
    })
      .png({ compressionLevel: 6 })
      .toFile(path.join(outDir, name));
    console.log(`${name}: ${img.width}x${img.height}`);
  }
  page.cleanup();
}
