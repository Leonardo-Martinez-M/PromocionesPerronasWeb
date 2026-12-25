/** Centralized user-facing Spanish copy used across the site. */
export const siteContent = {
  header: {
    whatsappButton: "Canal de WhatsApp",
  },
  categories: {
    title: "Elige tu categoría",
    description: "Recomendaciones calidad-precio organizadas por tipo de producto.",
    count: (total: number) => `${total} productos`,
  },
  products: {
    count: (total: number) => `${total} productos`,
    seeAll: "Ver todos",
    copyCode: "Copiar código",
    copied: "Copiado",
    viewOnMercadoLibre: "Ver en Mercado Libre",
    priceUnavailable: "Ver precio",
    photoPlaceholder: "Foto de Mercado Libre",
    savings: (amount: string) => `Ahorras ${amount}`,
    watchOnTikTok: "Ver en TikTok",
    codeCopiedToast: "Código copiado · Pégalo en Mercado Libre",
    affiliateNotice: "Publicidad: usamos enlaces de afiliado. Si compras, podemos recibir una comisión sin costo extra para ti.",
    linkCopiedToast: "Enlace copiado · Compártelo donde quieras",
  },
  howToBuy: {
    title: "Así de fácil compras nuestras recomendaciones",
    description: "Cuatro pasos rápidos. Compras directamente en Mercado Libre, al mismo precio y con tu garantía de siempre.",
    steps: [
      { title: "Copia el código o ve directo", text: "Copia el código del producto o toca el botón amarillo para ir directo a Mercado Libre." },
      { title: "Abre Mercado Libre", text: "Entra a la app o a la página de Mercado Libre e inicia sesión con tu cuenta." },
      { title: "Pégalo en el buscador", text: "Pega el código en la barra de búsqueda. Te lleva directo al producto que recomendamos." },
      { title: "Revisa y compra", text: "Checa precio, envío y opiniones, y paga como siempre. Tienes la misma garantía de Mercado Libre." },
    ],
    openMercadoLibre: "Abrir Mercado Libre",
  },
  faq: {
    title: "Lo que todos preguntan antes de comprar",
    contactPrompt: "¿Te quedó otra duda?",
    contactLink: "Escríbenos",
    items: [
      {
        question: "¿Me sale más caro comprar desde sus enlaces?",
        answer: "No. Pagas exactamente el mismo precio. Mercado Libre nos da una pequeña comisión por recomendarte el producto, y eso no se suma a lo que pagas.",
      },
      {
        question: "¿Es seguro?",
        answer: "Sí. Nosotros no vendemos nada: el enlace o el código te lleva a la publicación en Mercado Libre y ahí pagas, con su Compra Protegida y sus políticas de devolución.",
      },
      {
        question: "¿Por qué el precio no coincide con el de la página?",
        answer: "Los precios y descuentos en Mercado Libre cambian seguido. En cada producto ponemos la fecha en que revisamos el precio, pero el que cuenta siempre es el que ves en Mercado Libre al momento de comprar.",
      },
      {
        question: "¿Cómo eligen los productos?",
        answer: "Buscamos productos con buena relación calidad-precio y los compartimos en nuestras redes. Antes de comprar, revisa las opiniones y la reputación del vendedor en Mercado Libre.",
      },
      {
        question: "Tengo un problema con mi pedido, ¿qué hago?",
        answer: "Como la compra es directamente en Mercado Libre, el envío, las devoluciones y las garantías se resuelven desde \"Mis compras\" en tu cuenta de Mercado Libre.",
      },
      {
        question: "¿Cómo me entero de las nuevas ofertas?",
        answer: "Únete al canal de WhatsApp: ahí avisamos primero cuando algo baja de precio. También publicamos selecciones en TikTok, Instagram y Facebook.",
      },
    ],
  },
  whatsapp: {
    title: "Las ofertas llegan primero al canal",
    cta: "Únete al canal de WhatsApp",
    description: "Publicamos las mejores ofertas y bajadas de precio en WhatsApp antes que en redes. Sin spam, solo lo que sí vale la pena.",
  },
  footer: {
    description: "Selección de ofertas y recomendaciones calidad-precio en tecnología, hogar, moda, belleza, mascotas y más.",
    categoriesTitle: "Categorías",
    socialTitle: "Síguenos",
    legalLinks: [
      { label: "Ayuda y cómo comprar", href: "/ayuda" },
      { label: "Contacto", href: "/ayuda#contacto" },
      { label: "Privacidad", href: "/ayuda#privacidad" },
      { label: "Términos", href: "/ayuda#terminos" },
      { label: "Cookies", href: "/ayuda#cookies" },
    ],
    legal:
      "Somos afiliados de Mercado Libre. Los precios cambian seguido; el precio final es el que ves en Mercado Libre.",
    copyright: (name: string) => `© ${name}. Todos los derechos reservados.`,
  },
  consent: {
    title: "Aviso de cookies",
    message: "Usamos analítica anónima para saber qué ofertas te sirven más. Solo se activa si aceptas.",
    policyLink: "Política de cookies",
    accept: "Aceptar",
    reject: "Solo necesarias",
    analyticsTitle: "Analítica anónima",
    analyticsDescription: "Google Analytics cuenta visitas y clics sin identificarte, sin remarketing ni publicidad.",
    statusGranted: "Activada. Gracias por ayudarnos a recomendar mejor.",
    statusDenied: "Desactivada. No se envía nada a Google Analytics.",
    statusPending: "Todavía no eliges.",
  },
  penguinBuddy: {
    label: "Mascota de Promociones Perronas: pícale",
    messages: ["Ofertas frescas", "Checa este precio", "Esto vuela", "Buen hallazgo", "¿Te lo llevas hoy?"],
  },
} as const;
