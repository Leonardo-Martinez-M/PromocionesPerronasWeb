import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { CategorySlug } from "@/features/catalog/types";
import { HowToBuy } from "@/features/how-to-buy/HowToBuy";
import { CategorySection } from "@/features/products/CategorySection";
import { getCategoriesWithProducts, getCategory } from "@/services/catalog";

export async function generateStaticParams() {
  const categories = await getCategoriesWithProducts(0);
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug as CategorySlug);
  if (!category) return {};
  return {
    title: `${category.name} calidad-precio | Promociones Perronas`,
    description: `${category.totalProducts} productos de ${category.name.toLowerCase()} recomendados en TikTok, con su código de Mercado Libre.`,
  };
}

export default async function CategoryPage({ params }: PageProps<"/categoria/[slug]">) {
  const { slug } = await params;
  const category = await getCategory(slug as CategorySlug);
  if (!category) notFound();

  return (
    <>
      <CategorySection category={category} showSeeAll={false} />
      <HowToBuy />
    </>
  );
}
