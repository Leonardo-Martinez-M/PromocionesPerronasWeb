"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronDown, Flame, Search, SlidersHorizontal, Tag, TrendingUp, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { CategorySlug, CategoryWithProducts, Product } from "@/features/catalog/types";
import { CategoryIcon } from "@/features/categories/CategoryIcon";
import { siteContent } from "@/content/es";
import { ProductCard } from "@/features/products/ProductCard";
import { openProductSheet } from "@/features/product-sheet/openProductSheet";
import { isViral } from "@/shared/lib/formatPrice";
import { matchesSearchQuery, normalizeSearchText } from "@/shared/lib/searchMatch";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";
import { InView } from "@/shared/ui/InView";

type SortMode = "popular" | "discount" | "price-asc" | "price-desc";
type QuickFilter = "discount40" | "under500" | "viral";

const INITIAL_VISIBLE = 12;

const SORT_LABELS: Record<SortMode, string> = {
  popular: "Populares",
  discount: "Mayor descuento",
  "price-asc": "Menor precio",
  "price-desc": "Mayor precio",
};

const QUICK_FILTERS: {
  id: QuickFilter;
  label: string;
  match: (product: Product) => boolean;
}[] = [
  { id: "discount40", label: "-40% o más", match: (p) => (p.discountPercent ?? 0) >= 40 },
  { id: "under500", label: "Menos de $500", match: (p) => p.price !== null && p.price <= 500 },
  { id: "viral", label: "Virales en TikTok", match: (p) => isViral(p.views) },
];

interface CatalogExplorerProps {
  categories: CategoryWithProducts[];
}

/**
 * Catálogo con búsqueda tolerante a acentos, conteos cruzados por categoría y filtros rápidos.
 */
export function CatalogExplorer({ categories }: CatalogExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">("all");
  const [quickFilters, setQuickFilters] = useState<QuickFilter[]>([]);
  const [sort, setSort] = useState<SortMode>("popular");
  const [showAll, setShowAll] = useState(false);

  const allProducts = useMemo<Product[]>(() => {
    const seen = new Set<string>();
    const items: Product[] = [];
    for (const category of categories) {
      for (const product of category.products) {
        if (!seen.has(product.id)) {
          seen.add(product.id);
          items.push(product);
        }
      }
    }
    return items;
  }, [categories]);

  useEffect(() => {
    const qParam = new URLSearchParams(window.location.search).get("q")?.trim();
    if (!qParam) return;

    const frame = requestAnimationFrame(() => {
      setQuery(qParam);
      setShowAll(false);

      const normParam = normalizeSearchText(qParam);
      const exactProduct = allProducts.find(
        (product) => normalizeSearchText(product.searchCode) === normParam,
      );
      if (exactProduct) {
        openProductSheet(exactProduct);
        return;
      }

      document.getElementById("ofertas")?.scrollIntoView({ behavior: "smooth" });
    });

    return () => cancelAnimationFrame(frame);
  }, [allProducts]);

  const categoryNameBySlug = useMemo(() => {
    const map = new Map<CategorySlug, string>();
    for (const cat of categories) map.set(cat.slug, cat.name);
    return map;
  }, [categories]);

  const subcategoryNameBySlug = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of categories) {
      for (const sub of cat.subcategories) {
        map.set(sub.slug, sub.name);
      }
    }
    return map;
  }, [categories]);

  const trimmedQuery = query.trim();
  const normalizedQuery = useMemo(() => normalizeSearchText(trimmedQuery), [trimmedQuery]);

  const matchesQuery = useMemo(() => {
    return (product: Product) => {
      if (!trimmedQuery) return true;
      const catName = categoryNameBySlug.get(product.categorySlug) ?? "";
      const subName = product.subcategorySlug ? (subcategoryNameBySlug.get(product.subcategorySlug) ?? "") : "";
      return matchesSearchQuery(trimmedQuery, [product.name, product.searchCode, catName, subName]);
    };
  }, [trimmedQuery, categoryNameBySlug, subcategoryNameBySlug]);

  const matchesQuickFilters = (product: Product, filters: QuickFilter[]) =>
    filters.every((filterId) => {
      const def = QUICK_FILTERS.find((item) => item.id === filterId);
      return def ? def.match(product) : true;
    });

  const searchRelevance = (product: Product): number => {
    if (!normalizedQuery) return 1;
    const normCode = normalizeSearchText(product.searchCode);
    if (normCode === normalizedQuery) return 3;
    const normName = normalizeSearchText(product.name);
    if (normName.includes(normalizedQuery) || normCode.includes(normalizedQuery)) return 2;
    return 1;
  };

  const categoryScopedProducts = useMemo(() => {
    return activeCategory === "all"
      ? allProducts
      : allProducts.filter((product) => product.categorySlug === activeCategory);
  }, [allProducts, activeCategory]);

  const categoryCounts = useMemo(() => {
    const bySlug = new Map<CategorySlug, number>();
    let all = 0;
    for (const product of allProducts) {
      if (!matchesQuery(product) || !matchesQuickFilters(product, quickFilters)) continue;
      all += 1;
      bySlug.set(product.categorySlug, (bySlug.get(product.categorySlug) ?? 0) + 1);
    }
    return { all, bySlug };
  }, [allProducts, matchesQuery, quickFilters]);

  const quickCounts = useMemo(() => {
    const counts: Record<QuickFilter, number> = {
      discount40: 0,
      under500: 0,
      viral: 0,
    };
    for (const filter of QUICK_FILTERS) {
      const otherFilters = quickFilters.filter((id) => id !== filter.id);
      for (const product of categoryScopedProducts) {
        if (matchesQuery(product) && matchesQuickFilters(product, otherFilters) && filter.match(product)) {
          counts[filter.id] += 1;
        }
      }
    }
    return counts;
  }, [categoryScopedProducts, matchesQuery, quickFilters]);

  const filtered = useMemo(() => {
    const list = categoryScopedProducts.filter(
      (product) => matchesQuery(product) && matchesQuickFilters(product, quickFilters),
    );

    const sorted = [...list];
    if (sort === "popular") {
      sorted.sort((a, b) => {
        if (normalizedQuery) {
          const relDiff = searchRelevance(b) - searchRelevance(a);
          if (relDiff !== 0) return relDiff;
        }
        return (b.views - a.views) || ((b.discountPercent ?? 0) - (a.discountPercent ?? 0));
      });
    } else if (sort === "discount") {
      sorted.sort((a, b) => ((b.discountPercent ?? 0) - (a.discountPercent ?? 0)) || (b.views - a.views));
    } else if (sort === "price-asc") {
      sorted.sort(
        (a, b) => ((a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER)) || (b.views - a.views),
      );
    } else if (sort === "price-desc") {
      sorted.sort((a, b) => ((b.price ?? -1) - (a.price ?? -1)) || (b.views - a.views));
    }
    return sorted;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryScopedProducts, quickFilters, matchesQuery, normalizedQuery, sort]);

  const isFiltered = activeCategory !== "all" || query.trim().length > 0 || quickFilters.length > 0;
  const visibleProducts = isFiltered || showAll ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const selectedCategoryObj = activeCategory === "all"
    ? null
    : categories.find((cat) => cat.slug === activeCategory) ?? null;

  function toggleQuickFilter(id: QuickFilter) {
    setQuickFilters((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
    setShowAll(false);
  }

  function clearAllFilters() {
    setQuery("");
    setActiveCategory("all");
    setQuickFilters([]);
    setShowAll(false);
  }

  return (
    <section id="ofertas" aria-labelledby="catalogo-title" className="scroll-mt-24">
      <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-8 sm:py-16">
        {/* Cabecera abierta sin caja pesada */}
        <InView className="relative z-20">
          <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="catalogo-title" className="display text-[clamp(2rem,4vw,3rem)] text-ink">
                Encuentra tu oferta
              </h2>
              <p className="mt-1.5 text-[14px] text-mute">
                Busca por producto o código, o filtra por categoría.
              </p>
              <p className="mt-1 text-[12px] text-mute">{siteContent.products.affiliateNotice}</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 md:w-[380px]">
                <Search className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-mute" aria-hidden="true" />
                <input
                  id="catalogo-buscador"
                  type="search"
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setShowAll(false);
                  }}
                  placeholder="Buscar producto o código"
                  aria-label="Buscar producto o código"
                  className="h-12 w-full rounded-xl bg-glass pl-11 pr-10 text-[14px] text-ink ring-1 ring-line placeholder:text-mute transition-shadow focus:outline-none focus:ring-2 focus:ring-ink sm:text-[15px]"
                />
                {query && (
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2">
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Limpiar búsqueda"
                      className="fx-pop grid size-7 cursor-pointer place-items-center rounded-full bg-paper text-ink ring-1 ring-line hover:bg-ink hover:text-paper"
                    >
                      <X className="size-3.5" strokeWidth={2.6} aria-hidden="true" />
                    </button>
                  </span>
                )}
              </div>

              <SortMenu value={sort} onChange={setSort} />
            </div>
          </div>

          {/* Píldoras de categorías */}
          <div className="-mx-4 -my-2 flex gap-1.5 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="tablist" aria-label="Filtrar por categoría">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => {
                setActiveCategory("all");
                setShowAll(false);
              }}
              className={`fx-chip inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold ${
                activeCategory === "all"
                  ? "bg-ink text-paper"
                  : "bg-glass text-ink ring-1 ring-line hover:ring-ink/40"
              }`}
            >
              <span>Todas</span>
              <span className={`tabular-nums text-[11px] font-medium ${activeCategory === "all" ? "text-paper/75" : "text-mute"}`}>
                {categoryCounts.all}
              </span>
            </button>

            {categories.map((category) => {
              const selected = activeCategory === category.slug;
              const liveCount = categoryCounts.bySlug.get(category.slug) ?? 0;
              return (
                <button
                  key={category.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveCategory(category.slug);
                    setShowAll(false);
                  }}
                  className={`fx-chip inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold ${
                    selected
                      ? "bg-ink text-paper"
                      : `bg-glass text-ink ring-1 ring-line hover:ring-ink/40 ${liveCount === 0 ? "opacity-55" : ""}`
                  }`}
                >
                  <CategoryIcon slug={category.slug} className="size-3.5" />
                  <span>{category.name}</span>
                  <span className={`tabular-nums text-[11px] font-medium ${selected ? "text-paper/75" : "text-mute"}`}>
                    {liveCount}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Filtros rápidos minimalistas */}
          <div className="-mx-4 -my-2 flex items-center gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {QUICK_FILTERS.map((filter) => {
              const active = quickFilters.includes(filter.id);
              const count = quickCounts[filter.id];
              const Icon = filter.id === "discount40" ? Flame : filter.id === "under500" ? Tag : TrendingUp;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleQuickFilter(filter.id)}
                  className={`fx-chip inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[12px] font-semibold ${
                    active
                      ? "bg-sky text-[#111]"
                      : "bg-glass text-ink ring-1 ring-line hover:ring-ink/40"
                  }`}
                >
                  {active ? (
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  ) : (
                    <Icon className={`size-3.5 ${filter.id === "discount40" ? "text-sale dark:text-[#FF6B6B]" : "text-mute"}`} aria-hidden="true" />
                  )}
                  <span>{filter.label}</span>
                  <span className={`tabular-nums text-[11px] font-medium ${active ? "text-[#111]/70" : "text-mute"}`}>{count}</span>
                </button>
              );
            })}

            {isFiltered && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="fx-link ml-auto inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 text-[12px] font-semibold text-mute hover:text-ink"
              >
                <X className="size-3.5" aria-hidden="true" />
                <span>Limpiar filtros</span>
              </button>
            )}
          </div>
        </div>
        </InView>

        {/* Contador de resultados + enlace a vista completa de categoría */}
        <div className="mb-6 mt-8 flex flex-wrap items-center justify-between gap-2 pt-1">
          <p className="text-[13px] text-mute">
            Mostrando <span className="font-medium text-ink">{visibleProducts.length}</span> de{" "}
            <span className="font-medium text-ink">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "producto" : "productos"}
            {selectedCategoryObj ? ` en ${selectedCategoryObj.name}` : ""}
          </p>

          {selectedCategoryObj && (
            <Link
              href={`/categoria/${selectedCategoryObj.slug}`}
              className="fx-link inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink"
            >
              <span>Ver subcategorías de {selectedCategoryObj.name}</span>
              <ArrowIcon className="size-3.5" />
            </Link>
          )}
        </div>

        {/* Grilla de productos estilo galería */}
        {visibleProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
              {visibleProducts.map((product, index) => (
                <InView key={product.id} delay={(index % 4) * 0.05} className="h-full">
                  <ProductCard product={product} />
                </InView>
              ))}
            </div>

            {!isFiltered && !showAll && filtered.length > INITIAL_VISIBLE && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="fx-press inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-ink px-7 text-[14px] font-bold text-paper"
                >
                  <span>Mostrar los {filtered.length} productos</span>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-[28px] bg-glass px-6 py-14 ring-1 ring-line text-center">
            <p className="display text-[24px] text-ink">No encontramos coincidencias</p>
            <p className="mt-2 text-[15px] text-mute">
              Prueba con otro término o limpia los filtros para ver todo el catálogo.
            </p>
            <button
              type="button"
              onClick={clearAllFilters}
              className="fx-press mt-6 inline-flex h-11 cursor-pointer items-center rounded-full bg-ink px-6 text-[14px] font-bold text-paper"
            >
              Ver todo el catálogo
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Menú para ordenar: reemplaza el selector nativo del navegador (que no sigue el estilo del sitio)
 * por una tarjeta propia que se abre con rebote. Se cierra con Escape o al tocar fuera.
 */
function SortMenu({ value, onChange }: { value: SortMode; onChange: (mode: SortMode) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Ordenar: ${SORT_LABELS[value]}`}
        className="fx-press inline-flex h-12 w-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-ink text-[13px] font-semibold text-paper md:w-auto md:px-5"
      >
        <SlidersHorizontal className="size-[18px]" aria-hidden="true" />
        <span className="max-md:hidden">{SORT_LABELS[value]}</span>
        <ChevronDown
          className={`size-4 transition-transform duration-300 ease-[var(--ease-bounce)] max-md:hidden ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Ordenar productos"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -6 }}
            transition={{ type: "spring", stiffness: 520, damping: 26 }}
            style={{ transformOrigin: "top right" }}
            className="absolute right-0 top-[calc(100%+8px)] z-30 w-60 rounded-2xl bg-glass p-1.5 shadow-[0_24px_48px_-20px_rgb(0_0_0/0.45)] ring-1 ring-line"
          >
            <p className="px-3 pb-1 pt-2 text-[12px] font-semibold text-mute">Ordenar por</p>
            {(Object.keys(SORT_LABELS) as SortMode[]).map((mode) => {
              const selected = mode === value;
              return (
                <button
                  key={mode}
                  type="button"
                  role="menuitemradio"
                  aria-checked={selected}
                  onClick={() => {
                    onChange(mode);
                    setOpen(false);
                  }}
                  className={`flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 text-left text-[14px] font-semibold transition-colors ${
                    selected ? "bg-sky text-[#111]" : "text-ink hover:bg-paper"
                  }`}
                >
                  {SORT_LABELS[mode]}
                  {selected && <Check className="size-4" strokeWidth={3} aria-hidden="true" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
