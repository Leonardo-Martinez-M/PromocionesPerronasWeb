import { siteConfig } from "@/config/siteConfig";
import { OG_SIZE, renderOgImage } from "@/features/og/renderOgImage";

// Sitio estático: este archivo se genera una sola vez al publicar.
export const dynamic = "force-static";

export const alt = `${siteConfig.name}: ofertas y recomendaciones calidad-precio en Mercado Libre`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: siteConfig.name,
    title: "Ofertas que sí valen la pena",
    subtitle: "Recomendaciones calidad-precio en tecnología, hogar, moda, belleza, mascotas y más.",
  });
}
