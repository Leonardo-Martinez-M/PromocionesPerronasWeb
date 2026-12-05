import catalog from "../../../data/catalog.json";
import type { Category, CategorySlug, Product } from "@/features/catalog/types";
import type { CatalogRepository } from "./catalogRepository";

const categories = catalog.categories as Category[];
const products = catalog.products as Product[];

export const localCatalogRepository: CatalogRepository = {
  async listCategories() {
    return categories;
  },
  async listProducts() {
    return products;
  },
  async listProductsByCategory(slug: CategorySlug) {
    return products.filter((product) => product.categorySlug === slug);
  },
};
