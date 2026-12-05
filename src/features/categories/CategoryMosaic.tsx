import Link from "next/link";
import type { CategoryWithProducts } from "@/features/catalog/types";
import { siteContent } from "@/content/es";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";

interface CategoryMosaicProps {
  categories: CategoryWithProducts[];
}

/** Mosaico de categorías: las dos primeras grandes, el resto en filas de tres. */
export function CategoryMosaic({ categories }: CategoryMosaicProps) {
  const totalProducts = categories.reduce((sum, category) => sum + category.totalProducts, 0);
  const roundedTotal = Math.floor(totalProducts / 10) * 10;

  return (
    <section id="ofertas" aria-labelledby="categorias-title" className="scroll-mt-24 bg-black">
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-20 md:px-16 md:pt-24">
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="categorias-title" className="display text-[clamp(3rem,6vw,4.5rem)]">
            {siteContent.categories.title}
          </h2>
          <p className="text-base text-mute">{siteContent.categories.subtitle(roundedTotal)}</p>
        </header>

        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-6">
          {categories.map((category, index) => {
            const isLarge = index < 2;
            return (
              <li key={category.slug} className={isLarge ? "col-span-2 lg:col-span-3" : "col-span-1 lg:col-span-2"}>
                <Link
                  href={`/#${category.slug}`}
                  className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_50%_40%,#2b2622,#141210)] p-6 md:p-7 ${
                    isLarge ? "h-[280px] md:h-[360px]" : "h-[220px] md:h-[300px]"
                  }`}
                >
                  <span
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_110%,rgba(255,122,0,0.35),transparent_60%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span
                    className={`absolute right-6 top-6 grid size-12 place-items-center rounded-full text-black transition-transform duration-300 group-hover:rotate-45 ${
                      index === 0 ? "bg-fire" : "bg-white"
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowIcon className="size-5" />
                  </span>
                  <span className={`display relative ${isLarge ? "text-[clamp(3rem,5vw,4rem)]" : "text-[clamp(2.25rem,4vw,3rem)]"}`}>
                    {category.name}
                  </span>
                  <span className="relative mt-1 text-sm text-[#cfc9c2]">
                    {siteContent.categories.count(category.totalProducts)}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
