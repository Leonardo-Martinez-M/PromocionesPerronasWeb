"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/features/catalog/types";
import { ProductCard } from "@/features/products/ProductCard";
import { useFavorites } from "./favoritesStore";

/** Lista de favoritos guardados en el navegador, en el orden en que se marcaron (el último primero). */
export function FavoritesView({ products }: { products: Product[] }) {
  const { ids } = useFavorites();
  const byId = new Map(products.map((product) => [product.id, product]));
  const saved = [...ids].reverse().flatMap((id) => byId.get(id) ?? []);

  return (
    <section className="mx-auto max-w-[1240px] px-4 pb-16 pt-4 sm:px-8 md:pt-10">
      <h1 className="display text-[clamp(2.2rem,5vw,3.6rem)]">Tus favoritos</h1>
      <p className="mt-2 text-[15px] tabular-nums text-mute">
        {saved.length > 0
          ? `${saved.length} ${saved.length === 1 ? "producto guardado" : "productos guardados"} en este navegador.`
          : "Se guardan en este navegador, sin cuenta."}
      </p>

      {saved.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-3xl bg-glass px-6 py-14 text-center ring-1 ring-line">
          <Image src="/brand/pinguino.svg" alt="Mascota de Promociones Perronas" width={140} height={140} className="dark:hidden" />
          <Image src="/brand/pinguino-dark.svg" alt="Mascota de Promociones Perronas" width={140} height={140} className="hidden dark:block" />
          <p className="mt-4 text-[20px] font-bold tracking-[-0.02em]">Guarda lo que te late</p>
          <p className="mt-1.5 max-w-[34ch] text-[15px] text-mute">
            Toca el corazón de cualquier producto y aquí lo encuentras después.
          </p>
          <Link
            href="/#ofertas"
            className="fx-press mt-6 inline-flex h-12 items-center rounded-xl bg-brand px-7 text-[15px] font-semibold text-[#111] hover:bg-brand-hover"
          >
            Ver ofertas
          </Link>
        </div>
      )}
    </section>
  );
}
