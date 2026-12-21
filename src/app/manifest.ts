import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/siteConfig";

// Sitio estático: este archivo se genera una sola vez al publicar.
export const dynamic = "force-static";

/** Ícono y nombre cuando alguien agrega la página a su pantalla de inicio. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "PromoPerronas",
    description: "Ofertas y recomendaciones calidad-precio en tecnología, hogar, moda, mascotas y más.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F6",
    theme_color: "#FAF9F6",
    icons: [
      { src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
