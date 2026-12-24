# Promociones Perronas

Sitio web estático de recomendaciones y ofertas de Mercado Libre. Diseñado para consulta rápida desde redes sociales (TikTok, Instagram, Facebook y Canal de WhatsApp), con búsqueda tolerante a acentos, filtros cruzados, favoritos locales, modo claro/oscuro e integración con Notion en tiempo de compilación.

## Stack

- **Framework:** Next.js 16 (App Router, `output: "export"`)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Animación:** Motion + transiciones CSS
- **Iconos:** `lucide-react` + SVG de marca propios
- **CMS:** Notion (opcional en local, recomendado en producción) con respaldo en `data/catalog.json`
- **Despliegue:** Cloudflare Workers (Static Assets)

## Estructura del proyecto

```text
.github/workflows/
  daily-rebuild.yml         Dispara rebuild diario en Cloudflare (cron 6:00 a. m. CDMX)
assets/brand/               Material maestro del logotipo
data/                       Respaldo local del catálogo y configuración de categorías
docs/DEPLOYMENT.md          Guía de despliegue, dominio propio y seguridad en Cloudflare
public/
  brand/                    SVGs y PNGs finales de la marca (claro/oscuro)
  logos/                    Iconos de redes y Mercado Libre
  _headers                  Encabezados HTTP de seguridad y caché
scripts/
  import-catalog.mjs        Genera data/catalog.json a partir de los CSV base
  prepare-brand-images.mjs  Exporta favicons e iconos de app desde assets/brand
  sync-from-mercadolibre.mjs Actualiza fotos y precios en Notion desde Mercado Libre
src/
  app/                      Rutas estáticas (inicio, categorías, favoritos, ayuda, contacto, legales, OG)
  config/siteConfig.ts      Lectura tipada de variables de entorno del sitio
  content/                  Textos visibles en español y documentos legales
  features/                 Módulos por funcionalidad (hero, catalog, categories, products, product-sheet,
                            favorites, help, faq, how-to-buy, consent, site-header, site-nav,
                            site-footer, bottom-nav, splash, theme, mascot, og, legal)
  services/catalog/         Puerto CatalogRepository + adaptadores Notion y JSON local
  shared/
    lib/                    Utilidades puras (formatPrice, searchMatch, copyFeedback)
    ui/                     Componentes base reutilizables (BrandLogo, SocialIcon, DiscountTag, etc.)
```

## Arquitectura

- **Separación de fuente de datos (Repository Pattern):** los componentes consumen únicamente `src/services/catalog/index.ts`. El contrato `CatalogRepository` se implementa con `notionCatalogRepository` (cuando existen `NOTION_TOKEN` y `NOTION_DATA_SOURCE_ID`) o `localCatalogRepository` (`data/catalog.json`).
- **Configuración externa:** URLs, correo, analítica, umbral de productos virales, fecha legal y credenciales de Notion viven en variables de entorno.
- **Sin backend en producción:** el sitio se exporta a `out/`, por lo que ningún secreto de Notion llega al navegador.

## Variables de entorno

Copia `.env.example` a `.env.local` y completa tus valores. `.env.local` está ignorado por git y nunca debe subirse.

| Variable | Uso | Obligatoria |
| --- | --- | --- |
| `SITE_NAME` | Nombre público del sitio | Sí |
| `SITE_URL` | URL canónica final (sitemap, OG, metadatos) | Sí |
| `WHATSAPP_CHANNEL_URL`, `TIKTOK_URL`, `INSTAGRAM_URL`, `FACEBOOK_URL`, `MERCADO_LIBRE_URL` | Enlaces principales de redes y tienda | Sí |
| `CONTACT_EMAIL` | Correo para dudas y solicitudes ARCO | No |
| `NEXT_PUBLIC_GA_ID` | ID de Google Analytics 4 (carga solo con consentimiento) | No |
| `NEXT_PUBLIC_VIRAL_VIEWS_THRESHOLD` | Vistas mínimas para marcar un producto como viral (default `5000`) | No |
| `LEGAL_UPDATED_DATE` | Fecha mostrada en documentos legales (default `Diciembre 2026`) | No |
| `NOTION_TOKEN` | Token interno de Notion (**solo lectura**, solo build) | No (usa JSON local si falta) |
| `NOTION_DATA_SOURCE_ID` | ID de la fuente de datos `Productos` en Notion | No |
| `NOTION_API_VERSION` | Versión de API de Notion (default `2025-09-03`) | No |
| `NOTION_SYNC_TOKEN` | Token de Notion con lectura y escritura (**solo local**, nunca en Cloudflare) | Solo para `--write` |

## Comandos

```bash
npm run dev                                   # Servidor local en http://localhost:3000
npm run lint                                  # Verificación ESLint
npm run build                                 # Compilación estática en out/
npm run preview                               # Compila y sirve out/ localmente con Wrangler
npm run deploy                                # Compila y despliega a Cloudflare
npm run sync:ml                               # Revisa productos y crea data/por-corregir.csv (no escribe en Notion)
npm run sync:ml -- --write                    # Además guarda fotos y precios actualizados en Notion
npm run buscar -- gamer                       # Abre ofertas y más vendidos (sin categoría: también cupones)
npm run agregar                               # Revisa los productos anotados en data/nuevos.txt (no escribe)
npm run agregar -- --write                    # Los crea en Notion sin marcar Activo
node scripts/import-catalog.mjs               # Regenera data/catalog.json desde data/*.csv
node scripts/prepare-brand-images.mjs         # Regenera favicons e iconos desde assets/brand
```

## Despliegue y seguridad

Consulta la guía completa en [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
