import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio estático: `npm run build` genera la carpeta out/ con todo el HTML listo para Cloudflare.
  // Los encabezados de seguridad van en public/_headers (Cloudflare los aplica).
  output: "export",
  poweredByHeader: false,
  // No generar archivos de instrucciones para asistentes (AGENTS.md) al correr `next dev`.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    optimizePackageImports: ["lucide-react", "motion"],
  },
  images: {
    // Sin servidor no hay optimizador: las fotos se sirven tal cual desde Mercado Libre / Unsplash.
    unoptimized: true,
    qualities: [30, 75, 85],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "http2.mlstatic.com" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
