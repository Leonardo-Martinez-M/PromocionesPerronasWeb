/** Textos legales e informativos. Se renderizan con <LegalPage />. */
export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface LegalDocument {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_UPDATED = process.env.LEGAL_UPDATED_DATE || "Diciembre 2026";
const UPDATED = LEGAL_UPDATED;

/** Los textos solo hablan de analítica cuando Google Analytics está configurado. */
export const ANALYTICS_ENABLED = Boolean(process.env.NEXT_PUBLIC_GA_ID);
const ifAnalytics = <T>(...items: T[]): T[] => (ANALYTICS_ENABLED ? items : []);

export const privacyNotice: LegalDocument = {
  title: "Aviso de privacidad",
  description: "Qué datos trata Promociones Perronas, para qué y cómo ejercer tus derechos ARCO.",
  updated: UPDATED,
  intro:
    "Este aviso explica qué información se genera cuando visitas Promociones Perronas y qué hacemos con ella, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.",
  sections: [
    {
      heading: "Responsable",
      paragraphs: [
        "El responsable del tratamiento es Promociones Perronas, con domicilio en México. Para cualquier asunto de privacidad, escríbenos por los medios de la página de Contacto.",
      ],
    },
    {
      heading: "Datos que tratamos",
      paragraphs: [
        "No te pedimos nombre, correo, teléfono ni datos de pago: el sitio no tiene formularios ni cuentas. Las compras se hacen directamente en Mercado Libre.",
        "Si nos escribes, usamos tu correo o usuario y lo que nos cuentes solo para responderte. No tratamos datos sensibles.",
        "Al visitar el sitio, Cloudflare, que lo aloja, procesa datos técnicos como tu dirección IP para mostrarlo y protegerlo.",
        ...ifAnalytics("Solo si aceptas la analítica, Google Analytics registra de forma agregada cómo se usa el sitio: páginas visitadas, tipo de dispositivo, ciudad aproximada y clics en los botones de productos. Google Analytics 4 no guarda direcciones IP."),
      ],
    },
    {
      heading: "Lo que se queda en tu navegador",
      paragraphs: [
        ANALYTICS_ENABLED
          ? "Tus favoritos, el modo claro u oscuro y tu elección sobre la analítica se guardan solo en tu dispositivo."
          : "Tus favoritos y el modo claro u oscuro se guardan solo en tu dispositivo.",
        "No nos llegan a nosotros y puedes borrarlos limpiando los datos del navegador.",
      ],
    },
    {
      heading: "Para qué los usamos",
      list: [
        "Necesario: responder tus mensajes, mostrar el sitio y protegerlo.",
        ...ifAnalytics("Solo con tu consentimiento: saber qué productos y categorías interesan más y mejorar el sitio."),
      ],
      paragraphs: ["No vendemos ni rentamos datos, no hacemos remarketing y no usamos píxeles publicitarios."],
    },
    {
      heading: "Quién más los procesa",
      paragraphs: [
        ANALYTICS_ENABLED
          ? "Cloudflare aloja el sitio y Google LLC procesa los datos de analítica. No compartimos datos con nadie más."
          : "Cloudflare aloja el sitio. No compartimos datos con nadie más.",
        "Cuando das clic en un producto o en una red social sales de este sitio: Mercado Libre, WhatsApp, TikTok, Instagram y Facebook aplican sus propios avisos de privacidad.",
      ],
    },
    {
      heading: "Derechos ARCO y revocación",
      paragraphs: [
        "Puedes acceder, rectificar, cancelar u oponerte al tratamiento de tus datos, o revocar tu consentimiento. Escríbenos desde la página de Contacto con el asunto “Derechos ARCO” y te respondemos en un máximo de 20 días hábiles.",
        "Para limitar el uso de tus datos, también puedes pedirnos que borremos tus mensajes.",
        ...ifAnalytics("Para dejar de enviar datos de analítica al instante, desactívala en Preferencias de privacidad."),
      ],
    },
    {
      heading: "Cambios a este aviso",
      paragraphs: ["Si cambiamos este aviso, publicaremos la nueva versión en esta misma página con su fecha de actualización."],
    },
  ],
};

export const terms: LegalDocument = {
  title: "Términos y condiciones",
  description: "Condiciones de uso de Promociones Perronas como sitio de recomendaciones afiliado a Mercado Libre.",
  updated: UPDATED,
  intro: "Al usar este sitio aceptas estas condiciones. Si no estás de acuerdo, por favor no lo uses.",
  sections: [
    {
      heading: "Qué es este sitio",
      paragraphs: [
        "Promociones Perronas recomienda productos que se venden en Mercado Libre. No vendemos, no cobramos y no enviamos nada: toda compra se hace en Mercado Libre con el vendedor correspondiente.",
      ],
    },
    {
      heading: "Enlaces de afiliado",
      paragraphs: [
        "Somos afiliados de Mercado Libre. Si compras desde nuestros enlaces o códigos, podemos recibir una comisión. A ti no te cuesta más y no cambia qué recomendamos.",
      ],
    },
    {
      heading: "Precios y disponibilidad",
      paragraphs: [
        "Los precios, descuentos y existencias cambian seguido y los fija cada vendedor. Mostramos la fecha en que revisamos cada precio, pero el válido es el que ves en Mercado Libre al momento de pagar.",
      ],
    },
    {
      heading: "Compras, envíos y garantías",
      paragraphs: [
        "Pagos, envíos, devoluciones y garantías se rigen por las políticas de Mercado Libre y del vendedor. Cualquier reclamación sobre un pedido se hace directamente en Mercado Libre.",
      ],
    },
    {
      heading: "Recomendaciones",
      paragraphs: [
        "Las recomendaciones son opiniones nuestras y pueden incluir enlaces de afiliado. La etiqueta “Viral en TikTok” indica que el video del producto tuvo muchas vistas, no que sea mejor que otros. Revisa la ficha y las opiniones del producto antes de comprar.",
      ],
    },
    {
      heading: "Favoritos",
      paragraphs: [
        "Los favoritos se guardan solo en tu navegador. Si borras sus datos o cambias de dispositivo, se pierden.",
      ],
    },
    {
      heading: "Responsabilidad",
      paragraphs: [
        "Hacemos lo posible por mantener la información correcta y al día, pero puede haber errores o cambios que no alcancemos a reflejar. No respondemos por los productos, los vendedores ni el servicio de Mercado Libre u otros sitios a los que enlazamos.",
      ],
    },
    {
      heading: "Propiedad intelectual",
      paragraphs: [
        "El nombre, la mascota, los textos y el diseño son de Promociones Perronas. Las marcas y fotos de productos pertenecen a sus dueños. Las fotos de categorías provienen de Unsplash bajo su licencia.",
      ],
    },
    {
      heading: "Cambios y ley aplicable",
      paragraphs: [
        "Podemos actualizar estas condiciones; la versión vigente es la publicada en esta página. Se rigen por las leyes de los Estados Unidos Mexicanos.",
      ],
    },
  ],
};

export const cookiesPolicy: LegalDocument = {
  title: "Política de cookies",
  description: "Qué guarda Promociones Perronas en tu navegador y para qué.",
  updated: UPDATED,
  intro:
    ANALYTICS_ENABLED
      ? "Usamos lo mínimo. La analítica solo se activa si la aceptas, y puedes cambiar tu elección cuando quieras en Preferencias de privacidad."
      : "Usamos lo mínimo: no hay cookies de analítica ni de publicidad.",
  sections: [
    {
      heading: "Necesarias (siempre activas)",
      paragraphs: [
        "No son cookies sino almacenamiento local del navegador: se quedan en tu dispositivo y no se envían a ningún servidor.",
      ],
      list: [
        ...ifAnalytics("promociones_consent: recuerda si aceptaste o rechazaste la analítica."),
        "promociones_favoritos: los productos que guardaste con el corazón.",
        "promociones_tema: si prefieres el modo claro u oscuro.",
        "promociones_bienvenida: evita repetir la pantalla de bienvenida; se borra al cerrar la pestaña.",
      ],
    },
    ...ifAnalytics<LegalSection>({
      heading: "Analítica (opcional)",
      list: [
        "_ga y _ga_<ID> (cookies de Google Analytics 4): cuentan visitas y clics de forma agregada. Duran hasta 2 años.",
      ],
      paragraphs: ["Sin seguimiento entre sitios, sin remarketing y sin píxeles de publicidad."],
    }),
    {
      heading: "Cómo borrarlas",
      paragraphs: [
        ...ifAnalytics("Para detener la analítica, desactívala en Preferencias de privacidad."),
        "Para borrar todo, limpia los datos del sitio desde la configuración de tu navegador.",
      ],
    },
    {
      heading: "Sitios externos",
      paragraphs: [
        "Al abrir Mercado Libre, WhatsApp, TikTok, Instagram o Facebook, esos sitios usan sus propias cookies según sus políticas.",
      ],
    },
  ],
};

export const about: LegalDocument = {
  title: "Nosotros",
  description: "Cómo elige Promociones Perronas los productos que recomienda.",
  updated: UPDATED,
  intro:
    "Promociones Perronas nació en TikTok para encontrar en Mercado Libre lo que sí vale la pena: buen precio y cosas que de verdad se usan.",
  sections: [
    {
      heading: "Cómo elegimos",
      list: [
        "Buscamos productos útiles con buena relación calidad-precio.",
        "Mostramos el descuento que publica Mercado Libre y la fecha en que revisamos el precio.",
        "Tomamos en cuenta lo que la comunidad pregunta y comenta en los videos.",
      ],
    },
    {
      heading: "Cómo nos mantenemos",
      paragraphs: [
        "Somos afiliados de Mercado Libre: si compras con nuestros enlaces, recibimos una pequeña comisión sin costo extra para ti. Eso no cambia qué recomendamos.",
      ],
    },
    {
      heading: "Las ofertas, primero",
      paragraphs: ["Cuando algo baja de precio lo mandamos al canal de WhatsApp antes que a TikTok."],
    },
  ],
};
