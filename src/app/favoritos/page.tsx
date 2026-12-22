import type { Metadata } from "next";
import { FavoritesView } from "@/features/favorites/FavoritesView";
import { getCategoriesWithProducts } from "@/services/catalog";

export const metadata: Metadata = {
  title: "Tus favoritos",
  description: "Los productos que guardaste en este navegador.",
  alternates: { canonical: "/favoritos" },
  openGraph: {
    url: "/favoritos",
    title: "Tus favoritos",
    description: "Guarda tus ofertas y recomendaciones calidad-precio en este navegador.",
  },
  robots: { index: false, follow: true },
};

export default async function FavoritesPage() {
  const products = (await getCategoriesWithProducts(0)).flatMap((category) => category.products);
  return <FavoritesView products={products} />;
}
