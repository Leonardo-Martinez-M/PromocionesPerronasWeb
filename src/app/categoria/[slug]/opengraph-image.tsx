import type { CategorySlug } from "@/features/catalog/types";
import { OG_SIZE, renderOgImage } from "@/features/og/renderOgImage";
import { siteConfig } from "@/config/siteConfig";
import { getCategoriesWithProducts, getCategory } from "@/services/catalog";

// Sitio estático: este archivo se genera una sola vez al publicar.
export const dynamic = "force-static";

// Una imagen por categoría existente.
export async function generateStaticParams() {
  const categories = await getCategoriesWithProducts(0);
  return categories.map((category) => ({ slug: category.slug }));
}

export const alt = "Ofertas por categoría";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = await getCategory(slug as CategorySlug);
  return renderOgImage({
    kicker: siteConfig.name,
    title: category?.name ?? "Ofertas",
    subtitle: category
      ? `${category.totalProducts} ofertas y recomendaciones calidad-precio seleccionadas.`
      : "Ofertas y recomendaciones calidad-precio en Mercado Libre.",
  });
}
