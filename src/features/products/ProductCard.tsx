import Image from "next/image";
import type { Product } from "@/features/catalog/types";
import { siteContent } from "@/content/es";
import { formatPrice } from "@/shared/lib/formatPrice";
import { ArrowIcon } from "@/shared/ui/ArrowIcon";
import { Flame } from "@/shared/ui/Flame";
import { CopyCodeButton } from "./CopyCodeButton";

interface ProductCardProps {
  product: Product;
  /** Fondo de la sección; la foto usa un tono distinto para que no se pierda. */
  surface?: "ink" | "coal";
}

export function ProductCard({ product, surface = "ink" }: ProductCardProps) {
  const photoBackground =
    surface === "ink"
      ? "bg-[radial-gradient(circle_at_50%_45%,#2b2622,#141210)]"
      : "bg-[radial-gradient(circle_at_50%_45%,#34302b,#1f1c19)]";

  return (
    <article className="group relative flex flex-col gap-3.5">
      <a
        href={product.affiliateUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative block aspect-square overflow-hidden rounded-[14px] ring-fire transition-shadow duration-200 group-hover:ring-2 ${photoBackground}`}
      >
        <span className="sr-only">
          {siteContent.products.viewOnMercadoLibre}: {product.name}
        </span>
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 308px, 50vw"
            className="object-contain p-6 transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center text-[13px] text-[#5e5852] transition-transform duration-300 ease-out group-hover:scale-[1.04]">
            {siteContent.products.photoPlaceholder}
          </span>
        )}

        {product.discountPercent !== null && (
          <span className="absolute left-3.5 top-3.5 flex items-center gap-1.5 rounded-[4px] bg-sale px-2.5 py-1.5">
            <Flame variant="light" animated={false} className="h-[15px] w-[11px]" />
            <span className="display text-xl leading-none">-{product.discountPercent}%</span>
          </span>
        )}

        <span className="absolute inset-x-3.5 bottom-3.5 flex translate-y-[calc(100%+24px)] items-center justify-center gap-2 rounded-[10px] bg-white py-3.5 text-[15px] font-bold text-black transition-transform duration-200 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
          {siteContent.products.viewOnMercadoLibre}
          <ArrowIcon className="size-4" />
        </span>
      </a>

      <h3 className="text-[17px] font-semibold leading-snug transition-colors group-hover:text-fire">{product.name}</h3>

      <p className="flex items-end gap-2.5">
        {product.price !== null ? (
          <>
            <span className="display text-[40px] leading-[0.9] text-fire">{formatPrice(product.price)}</span>
            {product.previousPrice !== null && (
              <span className="text-[15px] text-[#6f6963] line-through">{formatPrice(product.previousPrice)}</span>
            )}
          </>
        ) : (
          <span className="display text-[32px] leading-[0.9] text-fire">{siteContent.products.priceUnavailable}</span>
        )}
      </p>

      <div className="mt-auto">
        <CopyCodeButton code={product.searchCode} />
      </div>
    </article>
  );
}
