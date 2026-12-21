import type { Metadata } from "next";
import { LEGAL_UPDATED, type LegalDocument } from "@/content/legal";
import { PrivacyPreferences } from "@/features/consent/PrivacyPreferences";
import { LegalPage } from "@/features/legal/LegalPage";

const preferences: LegalDocument = {
  title: "Preferencias de privacidad",
  description: "Activa o desactiva la analítica de Promociones Perronas.",
  updated: LEGAL_UPDATED,
  intro: "Aquí decides si nos ayudas con estadísticas anónimas. Lo necesario para que el sitio funcione siempre está activo.",
  sections: [],
};

export const metadata: Metadata = {
  title: preferences.title,
  description: preferences.description,
  alternates: { canonical: "/preferencias-de-privacidad" },
};

export default function Page() {
  return (
    <LegalPage document={preferences}>
      <PrivacyPreferences />
    </LegalPage>
  );
}
