"use client";

import { TrendingUp } from "lucide-react";
import type { Product } from "@/features/catalog/types";
import { siteContent } from "@/content/es";
import { FavoriteButton } from "@/features/favorites/FavoriteButton";
import { openProductSheet } from "@/features/product-sheet/openProductSheet";
import { formatPrice, isViral } from "@/shared/lib/formatPrice";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { DiscountTag } from "@/shared/ui/DiscountTag";
import { CopyCodeButton } from "./CopyCodeButton";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: Product;
}

/** Tarjeta de producto: foto que abre el detalle, corazón, precio tabular y acciones al pie. */
export function ProductCard({ product }: ProductCardProps) {
  const { products } = siteContent;

  return (
    <article className="fx-card group flex h-full flex-col rounded-[20px] bg-glass p-2 ring-1 ring-line">
      <div className="relative">
        <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
          <button
            type="button"
            onClick={() => openProductSheet(product)}
            aria-label={`Ver detalles de ${product.name}`}
            className="absolute inset-0 cursor-zoom-in"
          >
            {product.imageUrl ? (
              <ProductImage src={product.imageUrl} alt={product.name} />
            ) : (
              <span className="absolute inset-0 grid place-items-center text-[13px] text-mute">{products.photoPlaceholder}</span>
            )}
          </button>

          <FavoriteButton productId={product.id} productName={product.name} className="absolute left-2 top-2" />
        </div>
        {product.discountPercent !== null && (
          <DiscountTag percent={product.discountPercent} size="sm" className="absolute -right-2 -top-2 z-20" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 px-2 pb-1.5 pt-3">
        <h3 title={product.name} className="line-clamp-2 text-[14px] font-semibold leading-snug">
          <button type="button" onClick={() => openProductSheet(product)} className="cursor-pointer text-left underline-offset-2 hover:underline">
            {product.name}
          </button>
        </h3>

        <p className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
          {product.price !== null ? (
            <>
              <span className="text-[20px] font-bold tracking-[-0.025em]">{formatPrice(product.price)}</span>
              {product.previousPrice !== null && (
                <span className="text-[12px] text-mute line-through">{formatPrice(product.previousPrice)}</span>
              )}
            </>
          ) : (
            <span className="text-[14px] font-semibold text-mute">{products.priceUnavailable}</span>
          )}
        </p>

        {isViral(product.views) && (
          <p className="flex items-center gap-1 text-[12px] font-semibold text-mute">
            <TrendingUp className="size-3.5 text-sale dark:text-[#FF6B6B]" strokeWidth={2.4} aria-hidden="true" />
            Viral en TikTok
          </p>
        )}

        <div className="mt-auto flex flex-col gap-1.5 pt-2 sm:flex-row sm:items-center">
          <div className="min-w-0 sm:flex-1">
            <CopyCodeButton code={product.searchCode} />
          </div>
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel="sponsored noopener noreferrer"
            data-event="ver_en_mercado_libre"
            data-product={product.id}
            data-category={product.categorySlug}
            aria-label={`${products.viewOnMercadoLibre}: ${product.name}`}
            className="fx-press flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-brand px-3 text-[12px] font-semibold text-[#111] hover:bg-brand-hover sm:h-9 sm:w-11 sm:px-0"
          >
            <BrandLogo brand="mercadoLibre" className="h-5 w-auto shrink-0" />
            <span className="sm:hidden">Ver oferta</span>
          </a>
        </div>
      </div>
    </article>
  );
}
