import Image from "next/image";

/** Logos oficiales descargados de svgl.app (public/logos). */
const LOGO_FILES = {
  whatsapp: "/logos/whatsapp-icon.svg",
  tiktok: "/logos/tiktok-icon-light.svg",
  /** Versión en blanco para fondos negros. */
  tiktokDark: "/logos/tiktok-icon-dark.svg",
  instagram: "/logos/instagram-icon.svg",
  facebook: "/logos/facebook-icon.svg",
  mercadoLibre: "/logos/mercado-libre.svg",
} as const;

export type BrandName = keyof typeof LOGO_FILES;

interface BrandLogoProps {
  brand: BrandName;
  /** Texto alternativo; vacío si el logo acompaña a un texto que ya lo nombra. */
  alt?: string;
  className?: string;
}

export function BrandLogo({ brand, alt = "", className = "size-5" }: BrandLogoProps) {
  return <Image src={LOGO_FILES[brand]} alt={alt} width={36} height={26} unoptimized className={`object-contain ${className}`} />;
}
