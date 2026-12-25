import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { siteContent } from "@/content/es";
import type { CategoryWithProducts } from "@/features/catalog/types";
import { formatCheckedDate } from "@/shared/lib/formatPrice";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";
import { BrandLogo } from "@/shared/ui/BrandLogo";
import { HeroPenguin } from "./HeroPenguin";
import { HeroSpotlight } from "./HeroSpotlight";

/**
 * Portada tipo bento: tarjeta negra con el pingüino saludando, el producto más visto en TikTok
 * y dos accesos rápidos (videos de TikTok y la oferta con más descuento). Todo con datos reales.
 */
export function Hero({ categories }: { categories: CategoryWithProducts[] }) {
  const all = categories.flatMap((category) => category.products).filter((product) => product.imageUrl);
  const totalProducts = categories.reduce((sum, cat) => sum + cat.totalProducts, 0);
  const mostViewed = [...all].sort((a, b) => b.views - a.views)[0];
  const biggestDiscount = [...all]
    .filter((product) => product.id !== mostViewed?.id)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0))[0];
  const lastCheck = all.map((product) => product.priceCheckedAt).sort().at(-1);
  const lastCheckLabel = lastCheck ? formatCheckedDate(lastCheck) : null;

  return (
    <section id="inicio" className="mx-auto max-w-[1240px] overflow-x-clip px-4 pb-14 pt-2 sm:px-8 sm:pb-16 md:pt-6">
      <div className="grid gap-x-3 gap-y-7 lg:grid-cols-12 lg:items-stretch lg:gap-y-3">
        {/* Tarjeta principal */}
        <div className="relative isolate flex flex-col justify-center rounded-3xl bg-[#111] p-6 pb-32 text-white dark:bg-[#0F1115] dark:ring-1 dark:ring-line sm:p-9 sm:pb-40 lg:col-span-7 lg:min-h-[430px] lg:pb-40 xl:min-h-[440px] xl:pb-10">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[12px] font-semibold text-white/70 sm:text-[13px]">
            <span className="size-2 shrink-0 rounded-full bg-sky" aria-hidden="true" />
            <span>
              {totalProducts} productos
              {lastCheckLabel && (
                <>
                  , última revisión de precios: <span className="whitespace-nowrap">{lastCheckLabel}</span>
                </>
              )}
            </span>
          </p>

          <h1 className="display relative mt-5 max-w-[12ch] text-[clamp(2.5rem,5.6vw,4.3rem)]">
            Ofertas de Mercado Libre que sí valen la pena
          </h1>

          <p className="relative mt-5 max-w-[32ch] text-[16px] leading-relaxed text-white/70 sm:text-[17px]">
            Lo que recomendamos en TikTok, con su precio y el código para encontrarlo rápido.
          </p>
          <p className="relative mt-3 max-w-[42ch] text-[13px] leading-relaxed text-white/70">{siteContent.products.affiliateNotice}</p>

          <div className="relative z-10 mt-8 flex flex-wrap gap-2.5">
            <Link
              href="/#ofertas"
              className="fx-press group inline-flex h-12 items-center gap-2 rounded-xl bg-sky pl-6 pr-5 text-[15px] font-semibold text-[#111] hover:bg-[#38B6F0]"
            >
              Buscar ofertas
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" strokeWidth={2.5} aria-hidden="true" />
            </Link>
            <Link
              href="/#como-comprar"
              className="fx-press inline-flex h-12 items-center gap-2.5 rounded-xl bg-white px-5 text-[15px] font-semibold text-[#111]"
            >
              <BrandLogo brand="mercadoLibre" className="h-6 w-auto shrink-0" />
              Cómo comprar
            </Link>
          </div>

          <HeroPenguin />
        </div>

        {/* Columna derecha: producto destacado + accesos rápidos sin espacio extra */}
        <div className="flex flex-col gap-3 lg:col-span-5">
          {mostViewed && <HeroSpotlight product={mostViewed} className="flex-1" />}

          {/* Accesos rápidos */}
          <div className="grid grid-cols-1 gap-3 min-[460px]:grid-cols-2">
            <a
              href={siteConfig.links.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              data-event="ver_perfil_tiktok"
              className="fx-press group flex min-h-[156px] flex-col justify-between gap-4 rounded-[20px] bg-glass p-4 text-ink ring-1 ring-line hover:ring-ink/30 sm:p-5"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-sky/20 dark:bg-sky/15">
                <BrandLogo brand="tiktok" className="size-5 dark:hidden" />
                <BrandLogo brand="tiktokDark" className="hidden size-5 dark:block" />
              </span>
              <span>
                <span className="block text-[17px] font-semibold leading-tight tracking-[-0.02em]">Nuestras recomendaciones en TikTok</span>
                <span className="mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold text-mute transition-colors group-hover:text-ink">
                  Ver videos
                  <ArrowIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </span>
            </a>

            {biggestDiscount && <HeroSpotlight product={biggestDiscount} compact />}
          </div>
        </div>
      </div>
    </section>
  );
}
