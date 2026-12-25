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

const BRAND_ALT: Record<BrandName, string> = {
  whatsapp: "WhatsApp",
  tiktok: "TikTok",
  tiktokDark: "TikTok",
  instagram: "Instagram",
  facebook: "Facebook",
  mercadoLibre: "Mercado Libre",
};

interface BrandLogoProps {
  brand: BrandName;
  /** Texto alternativo; por defecto usa el nombre de la marca. */
  alt?: string;
  className?: string;
}

export function BrandLogo({ brand, alt, className = "size-5" }: BrandLogoProps) {
  return (
    <Image
      src={LOGO_FILES[brand]}
      alt={alt ?? BRAND_ALT[brand]}
      width={36}
      height={26}
      unoptimized
      className={`object-contain ${className}`}
    />
  );
}
