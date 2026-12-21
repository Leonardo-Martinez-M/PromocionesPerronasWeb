import type { Product } from "@/features/catalog/types";

export const OPEN_PRODUCT_EVENT = "pp:open-product";

/** Abre la ventana de detalle desde cualquier tarjeta. */
export function openProductSheet(product: Product) {
  window.dispatchEvent(new CustomEvent<Product>(OPEN_PRODUCT_EVENT, { detail: product }));
}
