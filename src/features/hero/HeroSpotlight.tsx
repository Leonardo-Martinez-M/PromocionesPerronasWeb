"use client";

import Image from "next/image";
import { TrendingUp } from "lucide-react";
import type { Product } from "@/features/catalog/types";
import { FavoriteButton } from "@/features/favorites/FavoriteButton";
import { openProductSheet } from "@/features/product-sheet/openProductSheet";
import { CopyCodeButton } from "@/features/products/CopyCodeButton";
import { formatPrice, isViral } from "@/shared/lib/formatPrice";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { DiscountTag } from "@/shared/ui/DiscountTag";

interface HeroSpotlightProps {
  product: Product;
  /** Versión chica para el bloque de accesos rápidos (la oferta con más descuento). */
  compact?: boolean;
  className?: string;
}

/** Tarjeta destacada de la portada con datos reales del producto. */
export function HeroSpotlight({ product, compact = false, className = "" }: HeroSpotlightProps) {
  if (compact) {
    return (
      <div className={`relative ${className}`}>
        <button
          type="button"
          onClick={() => openProductSheet(product)}
          aria-label={`Ver detalles de ${product.name}`}
          className="fx-card group relative isolate flex size-full min-h-[156px] cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] bg-[#111] p-4 text-left text-white ring-1 ring-line sm:p-5"
        >
          {product.imageUrl && (
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              sizes="(min-width: 1024px) 260px, 50vw"
              className="-z-10 scale-105 object-cover blur-[1.5px] brightness-95 saturate-110 transition-transform duration-700 ease-out group-hover:scale-110"
            />
          )}
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/82 via-black/32 to-black/18"
          />

          <span className="relative flex items-center justify-between gap-2">
            <span className="text-[12px] font-semibold text-white/85">El mayor descuento</span>
          </span>

          <span className="relative flex flex-col gap-1">
            <span className="line-clamp-2 text-[15px] font-extrabold leading-snug text-white drop-shadow-[0_1px_6px_rgb(0_0_0/0.45)]">
              {product.name}
            </span>
            {product.price !== null && (
              <span className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
                <span className="display text-[22px] font-bold text-white">{formatPrice(product.price)}</span>
                {product.previousPrice !== null && (
                  <span className="text-[12px] text-white/70 line-through">{formatPrice(product.previousPrice)}</span>
                )}
              </span>
            )}
          </span>
        </button>
        {product.discountPercent !== null && (
          <DiscountTag percent={product.discountPercent} size="sm" className="absolute -right-2 -top-2 z-20" />
        )}
      </div>
    );
  }

  return (
    <div className={className}>
      <article className="flex h-full w-full flex-col justify-between gap-4 rounded-3xl bg-brand p-4 text-[#111] shadow-[0_12px_30px_-20px_rgb(0_0_0/0.22)] ring-1 ring-black/10 dark:shadow-none sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-[14px] font-semibold text-[#111]">El favorito de TikTok</p>
        {isViral(product.views) && (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#111] px-2.5 py-1 text-[12px] font-semibold text-white">
            <TrendingUp className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Viral
          </span>
        )}
      </div>

      <div className="flex gap-4">
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => openProductSheet(product)}
            aria-label={`Ver detalles de ${product.name}`}
            className="relative size-[96px] cursor-zoom-in overflow-hidden rounded-2xl bg-white sm:size-[128px]"
          >
            {product.imageUrl && (
              <Image src={product.imageUrl} alt={product.name} fill sizes="(min-width: 640px) 128px, 96px" priority className="object-contain p-2 transition-transform duration-500 hover:scale-105" />
            )}
          </button>
          {product.discountPercent !== null && (
            <DiscountTag percent={product.discountPercent} size="sm" className="absolute -right-2 -top-2 z-20" />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="line-clamp-2 text-[16px] font-bold leading-snug text-[#111]">{product.name}</h2>
          {product.price !== null && (
            <p className="mt-auto flex flex-wrap items-baseline gap-x-2 tabular-nums">
              <span className="display text-[28px] font-bold text-[#111] sm:text-[34px]">{formatPrice(product.price)}</span>
              {product.previousPrice !== null && (
                <span className="text-[13px] text-[#111]/60 line-through">{formatPrice(product.previousPrice)}</span>
              )}
            </p>
          )}
        </div>
        <FavoriteButton productId={product.id} productName={product.name} className="self-start" />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row lg:flex-col xl:flex-row">
        <a
          href={product.affiliateUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
          data-event="ver_en_mercado_libre"
          data-product={product.id}
          data-category={product.categorySlug}
          className="fx-press group flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#111] px-4 text-[14px] font-semibold text-white hover:bg-[#222] sm:flex-1 lg:flex-none xl:flex-1"
        >
          <BrandLogo brand="mercadoLibre" className="h-6 w-auto shrink-0" />
          Ver en Mercado Libre
        </a>
        <div className="w-full min-w-0 sm:w-auto sm:shrink-0 lg:w-full xl:w-auto xl:shrink-0">
          <CopyCodeButton code={product.searchCode} size="lg" tone="onBrand" />
        </div>
      </div>
      </article>
    </div>
  );
}
