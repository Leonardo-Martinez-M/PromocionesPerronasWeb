"use client";

import { motion, useReducedMotion } from "motion/react";
import type { Product } from "@/features/catalog/types";
import { siteContent } from "@/content/es";
import { formatPrice, formatViews } from "@/shared/lib/formatPrice";

interface HangingPriceTagProps {
  product: Product;
}

/** Etiqueta roja que cuelga de un cordón y se balancea al cargar la página. */
export function HangingPriceTag({ product }: HangingPriceTagProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-x-0 top-0 flex justify-center">
    <motion.a
      href={product.affiliateUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="block w-[300px] md:w-[330px]"
      style={{ transformOrigin: "50% 0%" }}
      initial={reduceMotion ? false : { rotate: 14, y: -40, opacity: 0 }}
      animate={{ rotate: [14, -11, 5, -7], y: 0, opacity: 1 }}
      transition={{ duration: 1.6, ease: "easeOut", delay: 0.2 }}
      whileHover={reduceMotion ? undefined : { rotate: -4 }}
    >
      <span className="mx-auto block h-[110px] w-0.5 bg-white/50 md:h-[150px]" aria-hidden="true" />
      <span className="relative block rounded-[18px] bg-sale px-8 pb-7 pt-9 shadow-[0_30px_80px_-20px_rgba(227,23,30,0.6)]">
        <span className="absolute left-1/2 top-3.5 size-[18px] -translate-x-1/2 rounded-full bg-black" aria-hidden="true" />
        <span className="block text-[15px] font-semibold text-[#FFD9D9]">{siteContent.hero.featuredLabel}</span>
        <span className="display mt-1.5 block text-[40px] normal-case">{product.name}</span>
        {product.price !== null && (
          <span className="display mt-1 block text-[104px] leading-[0.9]">{formatPrice(product.price)}</span>
        )}
        <span className="mt-1 block text-sm text-[#FFD9D9]">{formatViews(product.views)} vistas, calidad-precio</span>
      </span>
    </motion.a>
    </div>
  );
}
