import { CatalogExplorer } from "@/features/catalog/CatalogExplorer";
import { CategoryMosaic } from "@/features/categories/CategoryMosaic";
import { Faq } from "@/features/faq/Faq";
import { Hero } from "@/features/hero/Hero";
import { HowToBuy } from "@/features/how-to-buy/HowToBuy";
import { getCategoriesWithProducts } from "@/services/catalog";

export default async function HomePage() {
  const categories = await getCategoriesWithProducts(0);

  return (
    <>
      <Hero categories={categories} />
      <CatalogExplorer categories={categories} />
      <CategoryMosaic categories={categories} />
      <HowToBuy />
      <Faq />
    </>
  );
}
