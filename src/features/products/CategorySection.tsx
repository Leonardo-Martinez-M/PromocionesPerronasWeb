import Link from "next/link";
import type { CategoryWithProducts } from "@/features/catalog/types";
import { siteContent } from "@/content/es";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";
import { ProductCard } from "./ProductCard";

interface CategorySectionProps {
  category: CategoryWithProducts;
  surface?: "ink" | "coal";
  showSeeAll?: boolean;
}

export function CategorySection({ category, surface = "ink", showSeeAll = true }: CategorySectionProps) {
  return (
    <section
      id={category.slug}
      aria-labelledby={`${category.slug}-title`}
      className={`scroll-mt-24 ${surface === "ink" ? "bg-black" : "bg-coal"}`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-16 md:py-20">
        <header className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div className="flex items-end gap-4">
            <h2 id={`${category.slug}-title`} className="display text-[clamp(3.5rem,7vw,5.5rem)] leading-[0.85]">
              {category.name}
            </h2>
            <span className="pb-1 text-base text-mute">{siteContent.products.count(category.totalProducts)}</span>
          </div>
          {showSeeAll && (
            <Link
              href={`/categoria/${category.slug}`}
              className="group flex items-center gap-2 text-[15px] font-semibold transition-colors hover:text-fire"
            >
              {siteContent.products.seeAll}
              <ArrowIcon className="size-[18px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          )}
        </header>

        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {category.products.map((product) => (
            <ProductCard key={product.id} product={product} surface={surface} />
          ))}
        </div>
      </div>
    </section>
  );
}
