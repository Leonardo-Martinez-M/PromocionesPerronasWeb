import { siteConfig } from "@/config/siteConfig";
import { OG_SIZE, renderOgImage } from "@/features/og/renderOgImage";

export const dynamic = "force-static";

export const alt = `Contacto — ${siteConfig.name}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    kicker: siteConfig.name,
    title: "Contacto",
    subtitle: "Canal de WhatsApp, TikTok, Instagram, Facebook y atención de solicitudes de privacidad.",
  });
}
