import type { Category, CategorySlug, CategoryWithProducts, Product } from "@/features/catalog/types";
import { localCatalogRepository } from "./localCatalogRepository";
import { createNotionCatalogRepository } from "./notionCatalogRepository";

// Con NOTION_TOKEN y NOTION_DATA_SOURCE_ID se lee de Notion; sin ellos, del respaldo local data/catalog.json.
const { NOTION_TOKEN, NOTION_DATA_SOURCE_ID } = process.env;
const repository =
  NOTION_TOKEN && NOTION_DATA_SOURCE_ID
    ? createNotionCatalogRepository(NOTION_TOKEN, NOTION_DATA_SOURCE_ID)
    : localCatalogRepository;

const DEV_TTL_MS = 5 * 60 * 1000;
const isDev = process.env.NODE_ENV !== "production";

interface CatalogCacheEntry<T> {
  promise: Promise<T>;
  expiresAt: number;
}

interface GlobalCatalogCache {
  categories?: CatalogCacheEntry<Category[]>;
  products?: CatalogCacheEntry<Product[]>;
}

const globalForCatalog = globalThis as typeof globalThis & {
  __ppCatalogCache?: GlobalCatalogCache;
};
const cache = (globalForCatalog.__ppCatalogCache ??= {});

/**
 * Cache compartido en globalThis:
 * - En build de producción (estático): se consulta Notion una sola vez por compilación.
 * - En desarrollo: reutiliza los datos durante 5 min para que navegar entre páginas sea instantáneo.
 */
function cachedLoad<T>(key: keyof GlobalCatalogCache, load: () => Promise<T>): Promise<T> {
  const now = Date.now();
  const existing = cache[key] as CatalogCacheEntry<T> | undefined;
  if (existing && (!isDev || existing.expiresAt > now)) {
    return existing.promise;
  }
  const promise = load().catch((error) => {
    delete cache[key];
    throw error;
  });
  cache[key] = {
    promise,
    expiresAt: isDev ? now + DEV_TTL_MS : Number.POSITIVE_INFINITY,
  } as CatalogCacheEntry<never>;
  return promise;
}

const listCategories = () => cachedLoad("categories", () => repository.listCategories());
const listProducts = () => cachedLoad("products", () => repository.listProducts());

export async function getCategoriesWithProducts(limitPerCategory?: number): Promise<CategoryWithProducts[]> {
  const [categories, products] = await Promise.all([
    listCategories(),
    listProducts(),
  ]);
  // Las categorías sin productos se ocultan hasta que importes alguno.
  return categories.map((category) => {
    const inCategory = products.filter((product) => product.categorySlug === category.slug);
    return {
      ...category,
      totalProducts: inCategory.length,
      products: limitPerCategory ? inCategory.slice(0, limitPerCategory) : inCategory,
    };
  }).filter((category) => category.totalProducts > 0);
}

export async function getCategory(slug: CategorySlug): Promise<CategoryWithProducts | null> {
  const categories = await listCategories();
  const category = categories.find((item) => item.slug === slug);
  if (!category) return null;
  const products = (await listProducts()).filter((product) => product.categorySlug === slug);
  return { ...category, products, totalProducts: products.length };
}
