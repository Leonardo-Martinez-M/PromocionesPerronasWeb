/** Todos los textos visibles de la página, en un solo lugar. */
export const siteContent = {
  brandName: "Promociones Perronas",
  links: {
    whatsappChannel: "https://whatsapp.com/channel/0029Vb8g6SK65yD9mkeFFm0z",
    tiktok: "https://www.tiktok.com/@promocionesperronas",
    instagram: "https://www.instagram.com/promocionesperronas",
    facebook: "https://www.facebook.com/search/top?q=Promociones%20Perronas",
  },
  header: {
    whatsappButton: "Canal de WhatsApp",
  },
  hero: {
    title: ["Ofertas", "que sí valen", "la pena"],
    description:
      "Encontramos lo mejor de Mercado Libre por menos. Copia el código, pégalo en el buscador y compra con la misma garantía de siempre.",
    primaryAction: "Ver ofertas de hoy",
    secondaryAction: "Cómo usar los códigos",
    featuredLabel: "El más visto en TikTok",
  },
  ticker: "Precios que bajan todos los días",
  categories: {
    title: "Elige tu categoría",
    subtitle: (total: number) => `Más de ${total} productos recomendados en TikTok`,
    count: (total: number) => `${total} recomendaciones`,
  },
  products: {
    count: (total: number) => `${total} productos`,
    seeAll: "Ver todos",
    copyCode: "Copiar código",
    copied: "Copiado",
    viewOnMercadoLibre: "Ver en Mercado Libre",
    priceUnavailable: "Ver precio",
    photoPlaceholder: "Foto de Mercado Libre",
  },
  howToBuy: {
    title: "Así compras con nuestros códigos",
    steps: [
      { title: "Copia el código", text: "Cada producto trae uno, por ejemplo ZSSXZM-YS9D." },
      { title: "Pégalo en Mercado Libre", text: "En el buscador de la app o la página. Te lleva directo al producto." },
      { title: "Compra como siempre", text: "Pagas lo mismo y tienes la garantía de Mercado Libre. Tú ahorras y nos apoyas." },
    ],
  },
  whatsapp: {
    title: ["Las ofertas llegan", "primero al canal"],
    description: "Cuando algo baja de precio, lo mandamos al canal de WhatsApp antes que a TikTok.",
    action: "Unirme al canal",
  },
  footer: {
    description: "Recomendaciones calidad-precio de Mercado Libre, probadas por miles de personas en TikTok.",
    categoriesTitle: "Categorías",
    socialTitle: "Síguenos",
    legal:
      "Somos socios de ventas de Mercado Libre. Los precios cambian seguido; el precio final es el que ves en Mercado Libre.",
  },
} as const;
