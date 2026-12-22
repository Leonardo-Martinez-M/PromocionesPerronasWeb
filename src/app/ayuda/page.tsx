import type { Metadata } from "next";
import { HelpHub } from "@/features/help/HelpHub";

export const metadata: Metadata = {
  title: "Ayuda, cómo comprar y legales",
  description:
    "Cómo comprar con nuestros códigos de Mercado Libre, preguntas frecuentes, contacto, aviso de privacidad, términos y condiciones y preferencias de cookies.",
  alternates: { canonical: "/ayuda" },
  openGraph: {
    url: "/ayuda",
    title: "Centro de ayuda y cómo comprar",
    description:
      "Cómo comprar con códigos de Mercado Libre, preguntas frecuentes, contacto y documentos legales.",
  },
};

export default function AyudaPage() {
  return <HelpHub />;
}
