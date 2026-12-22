import { siteConfig } from "@/config/siteConfig";
import { getCategoriesWithProducts } from "@/services/catalog";

export const dynamic = "force-static";

export async function GET() {
  const categories = await getCategoriesWithProducts(0);
  const totalProducts = categories.reduce((sum, category) => sum + category.totalProducts, 0);

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> Curaduría diaria de ofertas y recomendaciones calidad-precio en Mercado Libre México (${totalProducts} productos activos).`,
    "",
    "## Cómo funciona",
    "- No vendemos directamente: enlazamos a publicaciones de Mercado Libre mediante enlaces de afiliado y códigos de búsqueda.",
    "- Cada producto incluye precio revisado (MXN), descuento cuando aplica, código de búsqueda y referencia a su publicación en redes.",
    "- Los precios finales y la disponibilidad se confirman siempre en Mercado Libre al momento de comprar.",
    "",
    "## Páginas principales",
    `- Inicio y buscador de ofertas: ${siteConfig.url}/`,
    `- Centro de ayuda, cómo comprar y legales: ${siteConfig.url}/ayuda`,
    `- Contacto: ${siteConfig.url}/contacto`,
    "",
    "## Categorías activas",
    ...categories.map(
      (category) =>
        `- ${category.name} (${category.totalProducts} productos): ${siteConfig.url}/categoria/${category.slug}`,
    ),
    "",
    "## Canales oficiales",
    `- Canal de WhatsApp: ${siteConfig.links.whatsappChannel}`,
    `- TikTok: ${siteConfig.links.tiktok}`,
    `- Instagram: ${siteConfig.links.instagram}`,
    `- Facebook: ${siteConfig.links.facebook}`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
