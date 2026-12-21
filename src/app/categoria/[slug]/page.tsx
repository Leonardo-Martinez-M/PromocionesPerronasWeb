import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CategorySkeleton } from "@/features/products/CategorySkeleton";
import type { CategorySlug } from "@/features/catalog/types";
import { HowToBuy } from "@/features/how-to-buy/HowToBuy";
import { CategorySection } from "@/features/products/CategorySection";
import { getCategoriesWithProducts, getCategory } from "@/services/catalog";

// Solo existen las categorías conocidas al publicar; cualquier otra da 404.
export const dynamicParams = false;

function sizedCategoryPhoto(url: string): string {
  if (!url.includes("images.unsplash.com") || url.includes("?")) return url;
  return `${url}?w=1000&q=60&auto=format&fit=crop`;
}

export async function generateStaticParams() {
  const categories = await getCategoriesWithProducts(0);
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategory(slug as CategorySlug);
  if (!category) return {};
  return {
    title: `${category.name} calidad-precio`,
    alternates: { canonical: `/categoria/${category.slug}` },
    openGraph: { url: `/categoria/${category.slug}` },
    description: `${category.totalProducts} productos de ${category.name.toLowerCase()} recomendados en TikTok, con su código de Mercado Libre.`,
  };
}

export default function CategoryPage({ params }: PageProps<"/categoria/[slug]">) {
  // El slug llega de la URL: se resuelve dentro de Suspense para que la navegación sea instantánea.
  return (
    <Suspense fallback={<CategorySkeleton />}>
      <CategoryContent params={params} />
    </Suspense>
  );
}

async function CategoryContent({ params }: Pick<PageProps<"/categoria/[slug]">, "params">) {
  const { slug } = await params;
  const category = await getCategory(slug as CategorySlug);
  if (!category) notFound();

  return (
    <div className="relative isolate">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 bottom-0 -z-10">
        <div className="sticky top-0 h-dvh w-full overflow-hidden">
          <Image
            src={sizedCategoryPhoto(category.image)}
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-[1.03] object-cover opacity-100 blur-[3px] saturate-115 dark:opacity-52 dark:blur-[3px] dark:brightness-95 dark:saturate-115"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/55 dark:from-paper/28 dark:via-paper/52 dark:to-paper/82" />
          <div className="hidden dark:block dark:absolute dark:inset-0 dark:bg-[radial-gradient(ellipse_at_top,transparent_35%,var(--color-paper)_100%)] dark:opacity-55" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-paper via-paper/85 to-transparent" />
      </div>

      <CategorySection category={category} showSeeAll={false} groupBySubcategory />
      <HowToBuy />
    </div>
  );
}
