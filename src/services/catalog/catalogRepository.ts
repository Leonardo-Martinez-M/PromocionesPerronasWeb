import type { Category, CategorySlug, Product } from "@/features/catalog/types";

/**
 * Catalog data-access port.
 * Implemented by notionCatalogRepository in production and localCatalogRepository as a local fallback,
 * keeping UI components decoupled from the underlying data source.
 */
export interface CatalogRepository {
  listCategories(): Promise<Category[]>;
  listProducts(): Promise<Product[]>;
  listProductsByCategory(slug: CategorySlug): Promise<Product[]>;
}
