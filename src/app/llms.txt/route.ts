import { siteConfig } from "@/config/siteConfig";
import { getCategoriesWithProducts } from "@/services/catalog";

export const dynamic = "force-static";

export async function GET() {
  const categories = await getCategoriesWithProducts(0);
  const totalProducts = categories.reduce((sum, category) => sum + category.totalProducts, 0);

  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> Selección de ofertas y recomendaciones calidad-precio en Mercado Libre México (${totalProducts} productos activos).`,
    "",
    "No vendemos directamente: enlazamos a publicaciones de Mercado Libre mediante enlaces de afiliado y códigos de búsqueda. Cada producto incluye precio revisado (MXN), descuento cuando aplica, código de búsqueda y referencia a su publicación en redes.",
    "",
    "Los precios finales y la disponibilidad se confirman siempre en Mercado Libre al momento de comprar.",
    "",
    "## Páginas principales",
    `- [Inicio y buscador de ofertas](${siteConfig.url}/): Catálogo completo de promociones y buscador por producto o código.`,
    `- [Centro de ayuda, cómo comprar y legales](${siteConfig.url}/ayuda): Guía paso a paso, aviso de privacidad, términos y condiciones.`,
    `- [Contacto](${siteConfig.url}/contacto): Canales oficiales y correo de atención.`,
    "",
    "## Categorías activas",
    ...categories.map(
      (category) =>
        `- [${category.name}](${siteConfig.url}/categoria/${category.slug}): ${category.totalProducts} productos activos.`,
    ),
    "",
    "## Canales oficiales",
    `- [Canal de WhatsApp](${siteConfig.links.whatsappChannel}): Alertas diarias de ofertas.`,
    `- [TikTok](${siteConfig.links.tiktok}): Reseñas y recomendaciones en video.`,
    `- [Instagram](${siteConfig.links.instagram}): Novedades y carruseles de productos.`,
    `- [Facebook](${siteConfig.links.facebook}): Publicaciones y comunidad.`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
