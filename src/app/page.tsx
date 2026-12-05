import { CategoryMosaic } from "@/features/categories/CategoryMosaic";
import { Hero } from "@/features/hero/Hero";
import { HowToBuy } from "@/features/how-to-buy/HowToBuy";
import { CategorySection } from "@/features/products/CategorySection";
import { DealsTicker } from "@/features/ticker/DealsTicker";
import { WhatsAppBanner } from "@/features/whatsapp/WhatsAppBanner";
import { getCategoriesWithProducts } from "@/services/catalog";

const PRODUCTS_PER_SECTION = 4;

export default async function HomePage() {
  const categories = await getCategoriesWithProducts(PRODUCTS_PER_SECTION);

  return (
    <>
      <Hero />
      <DealsTicker />
      <CategoryMosaic categories={categories} />
      {categories.map((category, index) => (
        <CategorySection key={category.slug} category={category} surface={index % 2 === 0 ? "ink" : "coal"} />
      ))}
      <HowToBuy />
      <WhatsAppBanner />
    </>
  );
}
