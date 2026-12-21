import type { Metadata } from "next";
import { HelpHub } from "@/features/help/HelpHub";

export const metadata: Metadata = {
  title: "Ayuda, cómo comprar y legales",
  description:
    "Cómo comprar con nuestros códigos de Mercado Libre, preguntas frecuentes, contacto, aviso de privacidad, términos y condiciones y preferencias de cookies.",
  alternates: { canonical: "/ayuda" },
};

export default function AyudaPage() {
  return <HelpHub />;
}
