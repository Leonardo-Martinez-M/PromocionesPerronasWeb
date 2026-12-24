import Link from "next/link";
import type { CategoryWithProducts, Product } from "@/features/catalog/types";
import { CategoryIcon } from "@/features/categories/CategoryIcon";
import { siteContent } from "@/content/es";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";
import { ProductCard } from "./ProductCard";
import { InView } from "@/shared/ui/InView";
import { RollText } from "@/shared/ui/RollText";

interface CategorySectionProps {
  category: CategoryWithProducts;
  showSeeAll?: boolean;
  /** En la página de la categoría: productos agrupados por subcategoría. */
  groupBySubcategory?: boolean;
}

export function CategorySection({ category, showSeeAll = true, groupBySubcategory = false }: CategorySectionProps) {
  const knownSubSlugs = new Set(category.subcategories.map((subcategory) => subcategory.slug));
  const otherProducts = category.products.filter(
    (product) => !product.subcategorySlug || !knownSubSlugs.has(product.subcategorySlug),
  );

  return (
    <section
      id={category.slug}
      aria-labelledby={`${category.slug}-title`}
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-8 md:py-10">
        {!showSeeAll ? (
          <InView>
            <header className="mb-8 flex flex-col items-center text-center sm:mb-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-glass/90 py-1.5 pl-1.5 pr-4 text-[12px] font-bold text-ink shadow-[0_8px_24px_-12px_rgb(0_0_0/0.25)] ring-1 ring-line backdrop-blur-md">
                <span className="grid size-6 place-items-center rounded-full bg-sky text-[#111]" aria-hidden="true">
                  <CategoryIcon slug={category.slug} className="size-3.5" />
                </span>
                <span>{siteContent.products.count(category.totalProducts)}</span>
              </div>

              <h1 id={`${category.slug}-title`} className="display mt-3.5 text-[clamp(2.25rem,5.2vw,3.75rem)] text-white drop-shadow-[0_2px_12px_rgb(0_0_0/0.6)]">
                {category.name}
              </h1>
              <p className="mt-3 max-w-[52ch] text-[13px] text-white drop-shadow-[0_1px_6px_rgb(0_0_0/0.7)]">{siteContent.products.affiliateNotice}</p>

              <ul className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {category.subcategories.map((subcategory) => {
                  const subCount = category.products.filter((p) => p.subcategorySlug === subcategory.slug).length;
                  if (subCount === 0) return null;
                  return (
                    <li key={subcategory.slug}>
                      <Link
                        href={`#${subcategory.slug}`}
                        replace
                        className="fx-chip inline-flex items-center gap-1.5 rounded-full bg-glass/90 px-4 py-2 text-[13px] font-semibold text-ink shadow-[0_4px_14px_-8px_rgb(0_0_0/0.2)] ring-1 ring-line backdrop-blur-md hover:bg-sky hover:text-[#111] hover:ring-transparent"
                      >
                        <span>{subcategory.name}</span>
                        <span className="tabular-nums text-[11px] font-medium opacity-65">{subCount}</span>
                      </Link>
                    </li>
                  );
                })}
                {otherProducts.length > 0 && (
                  <li>
                    <Link
                      href="#otros"
                      replace
                      className="fx-chip inline-flex items-center gap-1.5 rounded-full bg-glass/90 px-4 py-2 text-[13px] font-semibold text-ink shadow-[0_4px_14px_-8px_rgb(0_0_0/0.2)] ring-1 ring-line backdrop-blur-md hover:bg-sky hover:text-[#111] hover:ring-transparent"
                    >
                      <span>Otros</span>
                      <span className="tabular-nums text-[11px] font-medium opacity-65">{otherProducts.length}</span>
                    </Link>
                  </li>
                )}
              </ul>
            </header>
          </InView>
        ) : (
          <>
            <InView>
              <header className="mb-4 flex flex-wrap items-end justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky text-[#111]" aria-hidden="true">
                    <CategoryIcon slug={category.slug} className="size-5" />
                  </span>
                  <h2 id={`${category.slug}-title`} className="display text-[clamp(2rem,4.5vw,3rem)]">
                    {category.name}
                  </h2>
                  <span className="shrink-0 self-end whitespace-nowrap pb-1 text-[14px] text-mute">{siteContent.products.count(category.totalProducts)}</span>
                </div>
                <Link
                  href={`/categoria/${category.slug}`}
                  className="fx-press group flex h-11 items-center gap-2 rounded-xl bg-ink px-5 text-[14px] font-semibold text-paper"
                >
                  <RollText>{siteContent.products.seeAll}</RollText>
                  <ArrowIcon className="size-4" />
                </Link>
              </header>
            </InView>

            {/* Subcategorías como atajos */}
            <ul className="mb-5 flex flex-wrap gap-1.5">
              {category.subcategories.map((subcategory) => (
                <li key={subcategory.slug}>
                  <Link
                    href={`/categoria/${category.slug}#${subcategory.slug}`}
                    className="fx-chip block rounded-full bg-glass px-3.5 py-2 text-[13px] font-semibold ring-1 ring-line hover:bg-ink hover:text-paper"
                  >
                    {subcategory.name}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {groupBySubcategory ? (
          <div className="flex flex-col gap-14">
            {category.subcategories.map((subcategory) => {
              const products = category.products.filter((product) => product.subcategorySlug === subcategory.slug);
              if (products.length === 0) return null;
              return (
                <section key={subcategory.slug} id={subcategory.slug} aria-labelledby={`${subcategory.slug}-title`} className="scroll-mt-24">
                  <h3 id={`${subcategory.slug}-title`} className="mb-5 flex items-baseline gap-3">
                    <span className="display text-2xl text-white drop-shadow-[0_2px_10px_rgb(0_0_0/0.6)] md:text-[28px]">{subcategory.name}</span>
                    <span className="text-sm font-medium text-white/80 drop-shadow-[0_1px_6px_rgb(0_0_0/0.55)]">{siteContent.products.count(products.length)}</span>
                  </h3>
                  <ProductGrid products={products} />
                </section>
              );
            })}
            {otherProducts.length > 0 && (
              <section key="otros" id="otros" aria-labelledby="otros-title" className="scroll-mt-24">
                <h3 id="otros-title" className="mb-5 flex items-baseline gap-3">
                  <span className="display text-2xl text-white drop-shadow-[0_2px_10px_rgb(0_0_0/0.6)] md:text-[28px]">Otros</span>
                  <span className="text-sm font-medium text-white/80 drop-shadow-[0_1px_6px_rgb(0_0_0/0.55)]">{siteContent.products.count(otherProducts.length)}</span>
                </h3>
                <ProductGrid products={otherProducts} />
              </section>
            )}
          </div>
        ) : (
          <ProductGrid products={category.products} />
        )}
      </div>
    </section>
  );
}

function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
      {products.map((product, index) => (
        // Escalonado por columna: cada fila entra de izquierda a derecha.
        <InView key={product.id} delay={(index % 4) * 0.06} className="h-full">
          <ProductCard product={product} />
        </InView>
      ))}
    </div>
  );
}
