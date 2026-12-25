import "server-only";
import catalog from "../../../data/catalog.json";
import type { Category, CategorySlug, Product } from "@/features/catalog/types";
import type { CatalogRepository } from "./catalogRepository";

/**
 * Lee los productos de la base "Productos" en Notion (solo filas con Activo marcado).
 * Las categorías y subcategorías siguen en data/catalog.json porque son configuración del sitio.
 * El token vive solo en el servidor (NOTION_TOKEN) y la integración debe tener permiso de solo lectura.
 */
const NOTION_VERSION = process.env.NOTION_API_VERSION || "2025-09-03";
const categories = catalog.categories as Category[];

type NotionProperty = {
  type: string;
  title?: { plain_text: string }[];
  rich_text?: { plain_text: string }[];
  number?: number | null;
  select?: { name: string } | null;
  url?: string | null;
  checkbox?: boolean;
  date?: { start: string } | null;
};
type NotionPage = { properties: Record<string, NotionProperty> };

const text = (property?: NotionProperty) =>
  (property?.title ?? property?.rich_text ?? []).map((part) => part.plain_text).join("").trim();

function toProduct(page: NotionPage): Product | null {
  const p = page.properties;
  const code = text(p["Código"]);
  const categorySlug = p["Categoría"]?.select?.name as CategorySlug | undefined;
  const affiliateUrl = p["Enlace afiliado"]?.url;
  if (!code || !categorySlug || !affiliateUrl) return null;
  return {
    id: code,
    name: text(p["Nombre"]),
    categorySlug,
    // "Tipo" es la lista desplegable; "Subcategoría" es la columna de texto anterior.
    subcategorySlug: p["Tipo"]?.select?.name ?? text(p["Subcategoría"]),
    price: p["Precio"]?.number ?? null,
    previousPrice: p["Precio anterior"]?.number ?? null,
    discountPercent: p["Descuento %"]?.number ?? null,
    searchCode: code,
    affiliateUrl,
    imageUrl: p["Foto"]?.url ?? null,
    tiktokPostId: text(p["Post TikTok"]),
    views: p["Vistas TikTok"]?.number ?? 0,
    priceCheckedAt: p["Precio revisado"]?.date?.start ?? "",
  };
}

async function fetchProducts(token: string, dataSourceId: string): Promise<Product[]> {
  const products: Product[] = [];
  let cursor: string | undefined;
  do {
    const response = await fetch(`https://api.notion.com/v1/data_sources/${dataSourceId}/query`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        filter: { property: "Activo", checkbox: { equals: true } },
        sorts: [{ property: "Vistas TikTok", direction: "descending" }],
        page_size: 100,
        start_cursor: cursor,
      }),
    });
    if (!response.ok) throw new Error(`Notion respondió ${response.status} al leer productos`);
    const data = (await response.json()) as { results: NotionPage[]; has_more: boolean; next_cursor: string | null };
    for (const page of data.results) {
      const product = toProduct(page);
      if (product) products.push(product);
    }
    cursor = data.has_more ? (data.next_cursor ?? undefined) : undefined;
  } while (cursor);
  return products;
}

export function createNotionCatalogRepository(token: string, dataSourceId: string): CatalogRepository {
  let pending: Promise<Product[]> | null = null;
  const listProducts = () => (pending ??= fetchProducts(token, dataSourceId).finally(() => (pending = null)));
  return {
    async listCategories() {
      return categories;
    },
    listProducts,
    async listProductsByCategory(slug: CategorySlug) {
      return (await listProducts()).filter((product) => product.categorySlug === slug);
    },
  };
}
