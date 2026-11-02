import type { CommerceProvider } from "./types";

/** Modo por defecto: la selección viaja con el formulario de cotización al partner asignado. */
export const quoteProvider: CommerceProvider = {
  id: "quote",
  ctaLabel: "Agregar a la cotización",
  async checkout() {
    return { kind: "quote" };
  },
};
