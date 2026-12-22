import { siteConfig } from "@/config/siteConfig";
import { OG_SIZE, renderOgImage } from "@/features/og/renderOgImage";

export const dynamic = "force-static";

export const alt = `Centro de ayuda — ${siteConfig.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: siteConfig.name,
    title: "Centro de ayuda",
    subtitle: "Cómo comprar con códigos de Mercado Libre, preguntas frecuentes, contacto y privacidad.",
  });
}
