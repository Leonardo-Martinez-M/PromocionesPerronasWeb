import type { Category, CategorySlug, Product } from "@/features/catalog/types";

/**
 * Contrato de la fuente de datos del catálogo.
 * Hoy lo cumple un archivo JSON local; después lo cumplirá Notion
 * sin que los componentes tengan que cambiar.
 */
export interface CatalogRepository {
  listCategories(): Promise<Category[]>;
  listProducts(): Promise<Product[]>;
  listProductsByCategory(slug: CategorySlug): Promise<Product[]>;
}
