import { siteConfig } from "@/config/siteConfig";
import { OG_SIZE, renderOgImage } from "@/features/og/renderOgImage";

export const dynamic = "force-static";

export const alt = `Tus favoritos — ${siteConfig.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: siteConfig.name,
    title: "Tus favoritos",
    subtitle: "Guarda tus ofertas y recomendaciones calidad-precio en este navegador.",
  });
}
