# Promociones Perronas

Página de recomendaciones de Mercado Libre. Next.js 16 + TypeScript + Tailwind v4 + Motion.

## Comandos

```bash
npm run dev                      # servidor local en http://localhost:3000
npm run build                    # build de producción
node scripts/import-catalog.mjs  # regenera data/catalog.json desde los CSV
```

## Estructura

```
data/                 catálogo (CSV del análisis de TikTok y catalog.json generado)
scripts/              utilidades (importar catálogo)
src/
  app/                rutas: inicio y /categoria/[slug]
  content/es.ts       todos los textos visibles en español
  features/           una carpeta por sección de la página
    catalog/          tipos de dominio (Product, Category)
    hero/ ticker/ categories/ products/ how-to-buy/ whatsapp/
    site-header/ site-footer/
  services/catalog/   acceso a datos; los componentes solo usan index.ts
  shared/             UI y utilidades reutilizables (Flame, ArrowIcon, ButtonLink, formatPrice)
```

## Fuente de datos

`services/catalog/catalogRepository.ts` define el contrato. Hoy lo cumple
`localCatalogRepository` (lee `data/catalog.json`). El siguiente paso es
`notionCatalogRepository`, que cumple el mismo contrato leyendo Notion.

## Animaciones

- Fuego: CSS puro (`globals.css`), se detiene con "reducir movimiento".
- Cinta de ofertas: bucle CSS infinito.
- Etiqueta de precio de la portada: Motion, se balancea una vez al cargar.
- Tarjetas de producto y categorías: transiciones de hover en CSS.
