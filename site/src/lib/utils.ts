import { createCn } from "cn/config";

// Las utilidades tipográficas propias (globals.css) son tamaños de fuente, no colores:
// así `cn("text-headline", "text-white")` conserva las dos clases en vez de descartar una.
export const cn = createCn({
  extend: { classGroups: { "font-size": [{ text: ["display", "headline", "title", "lead", "eyebrow"] }] } },
});
