export type CartItem = {
  productId: string;
  name: string;
  inches: number;
  model: string;
  quantity: number;
};

export type CheckoutResult =
  /** El flujo sigue en el formulario de cotización (modo quote). */
  | { kind: "quote" }
  /** Hay que ir a un checkout externo (Shopify o Stripe). */
  | { kind: "redirect"; url: string }
  | { kind: "error"; message: string };

/**
 * Interfaz común para los tres modos de venta. El diseño del sitio no cambia:
 * solo cambia qué pasa al confirmar la selección.
 */
export interface CommerceProvider {
  id: "quote" | "shopify" | "stripe";
  /** Texto del botón principal del producto. */
  ctaLabel: string;
  checkout(items: CartItem[]): Promise<CheckoutResult>;
}
