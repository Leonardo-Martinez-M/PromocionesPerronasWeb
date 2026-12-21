/** Lee una variable de entorno obligatoria y falla en el build si falta. */
function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Falta la variable de entorno ${name}. Revisa .env.example.`);
  }
  return value;
}

/** Datos del sitio que pueden cambiar sin tocar código (ver .env.example). */
export const siteConfig = {
  name: requireEnv("SITE_NAME"),
  url: requireEnv("SITE_URL"),
  /** Opcional: correo de contacto y derechos ARCO. */
  contactEmail: process.env.CONTACT_EMAIL || null,
  /** Opcional: ID de Google Analytics 4 (G-XXXXXXX). Solo carga con consentimiento. */
  gaId: process.env.NEXT_PUBLIC_GA_ID || null,
  links: {
    whatsappChannel: requireEnv("WHATSAPP_CHANNEL_URL"),
    tiktok: requireEnv("TIKTOK_URL"),
    instagram: requireEnv("INSTAGRAM_URL"),
    facebook: requireEnv("FACEBOOK_URL"),
    mercadoLibre: requireEnv("MERCADO_LIBRE_URL"),
  },
} as const;
