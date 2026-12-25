import Image from "next/image";
import Link from "next/link";
import type { CategoryWithProducts } from "@/features/catalog/types";
import { siteContent } from "@/content/es";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";
import { InView } from "@/shared/ui/InView";
import { CategoryIcon } from "./CategoryIcon";

/** Pide a Unsplash la foto ya recortada y comprimida (la original pesa ~1.6 MB y traba el scroll). */
function sizedPhoto(url: string, width: number): string {
  if (!url.includes("images.unsplash.com") || url.includes("?")) return url;
  return `${url}?w=${width}&q=70&auto=format&fit=crop`;
}

/**
 * Tamaños para que la cuadrícula siempre cierre sin huecos:
 * celular (2 columnas) y computadora (4 columnas, las dos primeras dobles).
 */
function spanClasses(index: number, total: number): string {
  const classes: string[] = [];
  if (index === 0) classes.push("col-span-2");
  else if ((total - 1) % 2 === 1 && index === total - 1) classes.push("col-span-2");

  if (index < 2) classes.push("lg:col-span-2");
  else {
    const singles = total - 2;
    const remainder = singles % 4;
    const fromEnd = total - 1 - index;
    if (remainder === 1 && fromEnd === 0) classes.push("lg:col-span-4");
    else if (remainder === 2 && fromEnd < 2) classes.push("lg:col-span-2");
    else if (remainder === 3 && fromEnd === 0) classes.push("lg:col-span-2");
    else classes.push("lg:col-span-1");
  }
  return classes.join(" ");
}

/** Mosaico de categorías estilo galería: líneas finas, fotografía limpia y tipografía serena. */
export function CategoryMosaic({ categories }: { categories: CategoryWithProducts[] }) {
  const { categories: copy } = siteContent;
  const visible = categories.filter((category) => category.totalProducts > 0);

  return (
    <section id="categorias" aria-labelledby="categorias-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-8 sm:py-14">
        <InView>
          <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="categorias-title" className="display text-[clamp(2rem,4vw,3rem)] text-ink">
              {copy.title}
            </h2>
            <p className="text-[14px] text-mute">{copy.description}</p>
          </header>
        </InView>

        <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          {visible.map((category, index) => (
            <InView as="li" key={category.slug} delay={(index % 4) * 0.06} className={spanClasses(index, visible.length)}>
              <Link
                href={`/categoria/${category.slug}`}
                className="fx-card group relative isolate flex h-[168px] flex-col justify-end overflow-hidden rounded-[24px] p-4 text-white sm:h-[250px] sm:p-5"
              >
                <Image
                  src={sizedPhoto(category.image, index < 2 ? 1200 : 800)}
                  alt={`Ofertas en ${category.name}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                  className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <span
                  className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/25 to-black/88"
                  aria-hidden="true"
                />

                <span className="absolute left-4 top-4 grid size-9 place-items-center rounded-full bg-black/55 text-white shadow-sm ring-1 ring-white/25 backdrop-blur-md transition-colors duration-300">
                  <CategoryIcon slug={category.slug} className="size-4" />
                </span>
                <span
                  className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-black/55 text-white shadow-sm ring-1 ring-white/25 backdrop-blur-md transition-[transform,background-color,color] duration-300 ease-[var(--ease-soft)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-brand group-hover:text-[#111] group-hover:ring-transparent group-active:scale-95"
                  aria-hidden="true"
                >
                  <ArrowIcon className="size-4" />
                </span>

                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-[clamp(1.15rem,2.3vw,1.9rem)] font-extrabold leading-none tracking-[-0.03em] drop-shadow-[0_2px_8px_rgb(0_0_0/0.45)]">
                    {category.name}
                  </span>
                  <span className="shrink-0 text-[12px] font-semibold text-white/85 drop-shadow-[0_1px_4px_rgb(0_0_0/0.45)] max-sm:hidden">
                    {copy.count(category.totalProducts)}
                  </span>
                </span>
                <span className="mt-3 flex flex-wrap gap-1.5 max-sm:hidden">
                  {category.subcategories.map((subcategory) => (
                    <span
                      key={subcategory.slug}
                      className="rounded-full bg-black/55 px-2.5 py-0.5 text-[11px] font-medium text-white/95 ring-1 ring-white/20 backdrop-blur-md"
                    >
                      {subcategory.name}
                    </span>
                  ))}
                </span>
              </Link>
            </InView>
          ))}
        </ul>
      </div>
    </section>
  );
}
