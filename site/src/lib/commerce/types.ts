/** Montaje del bundle: pedestal con ruedas o soporte de muro. */
export type Mount = "stand" | "wall";

export type CartItem = {
  productId: string;
  name: string;
  inches: number;
  model: string;
  quantity: number;
  /** Montaje elegido (bundles). */
  mount?: Mount;
  /** Precio final del bundle en CLP con IVA, tal como se mostró (el servidor lo recalcula al pagar). */
  price?: { card: number; transfer: number };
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
