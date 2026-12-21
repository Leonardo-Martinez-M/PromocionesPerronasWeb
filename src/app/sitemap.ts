import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";
import { getCategoriesWithProducts } from "@/services/catalog";

// Sitio estático: este archivo se genera una sola vez al publicar.
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categories = await getCategoriesWithProducts(0);
  return [
    { url: siteConfig.url, changeFrequency: "daily", priority: 1 },
    { url: `${siteConfig.url}/ayuda`, changeFrequency: "monthly", priority: 0.6 },
    ...["/nosotros", "/contacto", "/aviso-de-privacidad", "/terminos-y-condiciones", "/politica-de-cookies"].map((path) => ({
      url: `${siteConfig.url}${path}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    ...categories.map((category) => ({
      url: `${siteConfig.url}/categoria/${category.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
