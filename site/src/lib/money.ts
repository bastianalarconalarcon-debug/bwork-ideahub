// Formato de precios en pesos chilenos. Archivo aparte de lib/pricing.ts a propósito:
// lo usan componentes de cliente y no debe arrastrar los costos de pricing.json.

/** 8630000 → "$8.630.000" (punto de miles, sin depender del idioma del navegador). */
export const clp = (n: number) => "$" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
