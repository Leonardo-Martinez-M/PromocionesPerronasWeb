import { cacheLife } from "next/cache";
import type { CategorySlug, CategoryWithProducts, Product } from "@/features/catalog/types";
import { localCatalogRepository } from "./localCatalogRepository";

const repository = localCatalogRepository;

export async function getCategoriesWithProducts(limitPerCategory?: number): Promise<CategoryWithProducts[]> {
  "use cache";
  cacheLife("hours");
  const [categories, products] = await Promise.all([
    repository.listCategories(),
    repository.listProducts(),
  ]);
  return categories.map((category) => {
    const inCategory = products.filter((product) => product.categorySlug === category.slug);
    return {
      ...category,
      totalProducts: inCategory.length,
      products: limitPerCategory ? inCategory.slice(0, limitPerCategory) : inCategory,
    };
  });
}

export async function getCategory(slug: CategorySlug): Promise<CategoryWithProducts | null> {
  "use cache";
  cacheLife("hours");
  const categories = await repository.listCategories();
  const category = categories.find((item) => item.slug === slug);
  if (!category) return null;
  const products = await repository.listProductsByCategory(slug);
  return { ...category, products, totalProducts: products.length };
}

export async function getFeaturedProduct(): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  const products = await repository.listProducts();
  return products.find((product) => product.price !== null) ?? null;
}
