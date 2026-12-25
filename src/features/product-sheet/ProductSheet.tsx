"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { Check, Copy, Share2, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { siteContent } from "@/content/es";
import type { CategorySlug, Product } from "@/features/catalog/types";
import { CategoryIcon } from "@/features/categories/CategoryIcon";
import { FavoriteButton } from "@/features/favorites/FavoriteButton";
import {
  COPY_CODE_EVENT,
  COPY_FEEDBACK_DURATION_MS,
  dispatchCodeCopied,
  type CopyCodeEventDetail,
} from "@/shared/lib/copyFeedback";
import { buildTikTokVideoUrl, formatCheckedDate, formatPrice } from "@/shared/lib/formatPrice";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { DiscountTag } from "@/shared/ui/DiscountTag";
import { OPEN_PRODUCT_EVENT } from "./openProductSheet";

interface ProductSheetProps {
  categoryNames: Partial<Record<CategorySlug, string>>;
  tiktokProfileUrl: string;
}

/**
 * Modal de detalle de producto: arriba sobre la foto van la categoría (izquierda) y la etiqueta
 * diagonal de descuento (derecha); abajo a la izquierda el corazón de favoritos. En la ficha:
 * título, precio con ahorro y fecha revisada centrados, botón principal de Mercado Libre y 2 botones
 * simétricos (TikTok y Código) con el mismo efecto hover fx-press.
 */
export function ProductSheet({ categoryNames, tiktokProfileUrl }: ProductSheetProps) {
  const sourceId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const shareTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [product, setProduct] = useState<Product | null>(null);
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const reduceMotion = useReducedMotion();
  const { products: copy } = siteContent;

  useEffect(() => {
    const onOpen = (event: Event) => {
      setProduct((event as CustomEvent<Product>).detail);
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_PRODUCT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PRODUCT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    const onCopied = (event: Event) => {
      const detail = (event as CustomEvent<CopyCodeEventDetail>).detail;
      if (!detail) return;
      clearTimeout(timerRef.current);

      if (detail.sourceId === sourceId) {
        setCopied(true);
        timerRef.current = setTimeout(() => setCopied(false), COPY_FEEDBACK_DURATION_MS);
      } else {
        setCopied(false);
      }
    };

    window.addEventListener(COPY_CODE_EVENT, onCopied);
    return () => {
      window.removeEventListener(COPY_CODE_EVENT, onCopied);
      clearTimeout(timerRef.current);
      clearTimeout(shareTimerRef.current);
    };
  }, [sourceId]);

  const close = () => dialogRef.current?.close();
  const checkedDate = product ? formatCheckedDate(product.priceCheckedAt) : null;
  const tiktokUrl = product?.tiktokPostId ? buildTikTokVideoUrl(tiktokProfileUrl, product.tiktokPostId) : null;
  const savings =
    product && product.previousPrice !== null && product.price !== null && product.previousPrice > product.price
      ? product.previousPrice - product.price
      : null;

  async function copyCode() {
    if (!product) return;
    try {
      await navigator.clipboard.writeText(product.searchCode);
      dispatchCodeCopied(product.searchCode, sourceId);
    } catch {
      window.prompt("Copia este código:", product.searchCode);
    }
  }

  async function shareProduct() {
    if (!product) return;
    const url = `${window.location.origin}/?q=${encodeURIComponent(product.searchCode)}`;
    const priceText = product.price !== null ? ` a ${formatPrice(product.price)}` : "";
    const text = `${product.name}${priceText} · Código: ${product.searchCode}`;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: product.name, text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      dispatchCodeCopied(product.searchCode, `${sourceId}-share`, copy.linkCopiedToast);
      clearTimeout(shareTimerRef.current);
      setShared(true);
      shareTimerRef.current = setTimeout(() => setShared(false), COPY_FEEDBACK_DURATION_MS);
    } catch {
      window.prompt("Copia este enlace:", url);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="detalle-titulo"
      onClick={(event) => event.target === dialogRef.current && close()}
      className="sheet m-auto max-h-[94dvh] w-[calc(100%-1.5rem)] max-w-[420px] overflow-hidden rounded-3xl bg-glass p-0 text-ink shadow-[0_32px_80px_-24px_rgb(0_0_0/0.55)] ring-1 ring-line md:w-[calc(100%-2rem)] md:max-w-[820px]"
    >
      {product && (
        <div className="relative grid grid-cols-1 md:grid-cols-12">
          {/* Botón cerrar arriba a la derecha */}
          <button
            type="button"
            onClick={close}
            aria-label="Cerrar"
            className="fx-pop absolute right-3 top-3 z-20 grid size-9 cursor-pointer place-items-center rounded-full bg-[#111111] text-white shadow-[0_6px_16px_rgba(0,0,0,0.35)] ring-1 ring-white/25 hover:bg-black"
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          {/* Imagen nítida sin recortar (contain) */}
          <div className="relative h-[195px] w-full bg-white sm:h-[215px] md:col-span-5 md:h-auto md:min-h-[380px]">
            <div className="relative size-full overflow-hidden">
              {product.imageUrl && (
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="(min-width: 768px) 360px, 420px"
                  className="object-contain p-5 pt-11 sm:p-6 sm:pt-12 md:p-7"
                />
              )}
            </div>

            {/* Arriba izquierda: píldora de categoría azul con ícono negro */}
            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-lg bg-sky px-3 py-1.5 text-[11px] font-semibold text-[#111] shadow-sm ring-1 ring-black/10">
              <CategoryIcon slug={product.categorySlug} className="size-3.5 text-[#111]" />
              <span>{categoryNames[product.categorySlug] ?? product.categorySlug}</span>
            </span>

            {/* Arriba derecha: etiqueta clásica de descuento (despejada del botón cerrar en móvil) */}
            {product.discountPercent !== null && (
              <DiscountTag
                percent={product.discountPercent}
                size="md"
                className="absolute right-14 top-2.5 z-10 md:-right-2 md:top-3"
              />
            )}

            {/* Abajo izquierda: corazón de favoritos; abajo derecha: compartir */}
            <FavoriteButton
              productId={product.id}
              productName={product.name}
              className="absolute bottom-3 left-3 z-10"
            />
            {/* Mismo efecto que FavoriteButton: crece e inclina, se hunde y el icono rebota */}
            <motion.button
              type="button"
              onClick={shareProduct}
              aria-label={shared ? copy.linkCopiedToast : `Compartir ${product.name}`}
              title="Compartir oferta"
              whileHover={reduceMotion ? undefined : { scale: 1.1, rotate: -8 }}
              whileTap={reduceMotion ? undefined : { scale: 0.8 }}
              transition={{ type: "spring", stiffness: 520, damping: 14 }}
              className={`absolute bottom-3 right-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full transition-colors ${
                shared ? "bg-sky text-[#111]" : "bg-glass/95 text-ink ring-1 ring-line hover:bg-ink hover:text-paper"
              }`}
            >
              <motion.span
                key={shared ? "on" : "off"}
                initial={reduceMotion || !shared ? false : { scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 520, damping: 11 }}
                className="grid place-items-center"
              >
                {shared ? (
                  <Check className="size-4" strokeWidth={2.4} aria-hidden="true" />
                ) : (
                  <Share2 className="size-4" strokeWidth={2.2} aria-hidden="true" />
                )}
              </motion.span>
            </motion.button>
          </div>

          {/* Información y acciones (todo centrado con jerarquía clara) */}
          <div className="flex min-w-0 flex-col items-center justify-center gap-3.5 p-4 text-center sm:p-5 md:col-span-7 md:p-7 md:pt-12">
            <h2
              id="detalle-titulo"
              className="line-clamp-2 text-center text-[19px] font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-[21px] md:text-[23px]"
            >
              {product.name}
            </h2>

            {/* Precio, precio anterior, ahorro y fecha revisada centrados */}
            <div className="flex w-full flex-col items-center gap-1.5">
              <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 tabular-nums">
                {product.price !== null ? (
                  <>
                    <span className="display text-[32px] font-bold sm:text-[36px] md:text-[40px]">
                      {formatPrice(product.price)}
                    </span>
                    {product.previousPrice !== null && (
                      <span className="text-[14px] text-mute line-through sm:text-[15px]">
                        {formatPrice(product.previousPrice)}
                      </span>
                    )}
                    {savings !== null && (
                      <span className="inline-flex items-center self-center rounded-full bg-sale/10 px-2.5 py-1 text-[12px] font-bold text-sale dark:bg-[#FF6B6B]/15 dark:text-[#FF6B6B]">
                        {copy.savings(formatPrice(savings))}
                      </span>
                    )}
                  </>
                ) : (
                  <span className="text-[16px] font-semibold text-mute">{copy.priceUnavailable}</span>
                )}
              </div>

              <p className="w-full text-center text-[11.5px] leading-snug text-mute">
                {checkedDate ? `Precio revisado el ${checkedDate} · ` : ""}
                El precio final es el que ves en Mercado Libre al comprar.
              </p>
            </div>

            {/* Botón principal: Mercado Libre */}
            <a
              href={product.affiliateUrl}
              target="_blank"
              rel="sponsored noopener noreferrer"
              data-event="ver_en_mercado_libre"
              data-product={product.id}
              data-category={product.categorySlug}
              className="fx-press flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-brand text-[15px] font-semibold text-[#111] hover:bg-brand-hover"
            >
              <BrandLogo brand="mercadoLibre" className="h-6 w-auto shrink-0" />
              <span>{copy.viewOnMercadoLibre}</span>
            </a>
            <p className="-mt-1.5 text-center text-[11.5px] leading-snug text-mute">{copy.affiliateNotice}</p>

            {/* 2 botones secundarios simétricos en una sola fila con idéntico hover fx-press */}
            <div className="grid w-full grid-cols-2 gap-2.5">
              <a
                href={tiktokUrl ?? tiktokProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-event="ver_en_tiktok"
                data-product={product.id}
                className="fx-press flex h-11 min-w-0 items-center justify-center gap-2 rounded-xl bg-[#111] px-3 text-[13px] font-semibold text-white ring-1 ring-white/15"
              >
                <BrandLogo brand="tiktokDark" className="size-4 shrink-0" />
                <span className="truncate">{copy.watchOnTikTok}</span>
              </a>

              <button
                type="button"
                onClick={copyCode}
                data-event="copiar_codigo"
                data-code={product.searchCode}
                className={`fx-press flex h-11 min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 text-[13px] font-semibold ${
                  copied
                    ? "bg-ink text-paper ring-1 ring-ink"
                    : "bg-paper text-ink ring-1 ring-line hover:ring-ink/40"
                }`}
              >
                {copied ? (
                  <Check className="size-4 shrink-0" strokeWidth={2.8} aria-hidden="true" />
                ) : (
                  <Copy className="size-4 shrink-0" aria-hidden="true" />
                )}
                <span className="truncate font-mono text-[12px]">{product.searchCode}</span>
                <span className="sr-only">{copied ? copy.copied : copy.copyCode}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
