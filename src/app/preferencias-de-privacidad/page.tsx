import type { Metadata } from "next";
import { ANALYTICS_ENABLED, LEGAL_UPDATED, type LegalDocument } from "@/content/legal";
import { PrivacyPreferences } from "@/features/consent/PrivacyPreferences";
import { LegalPage } from "@/features/legal/LegalPage";

const preferences: LegalDocument = {
  title: "Preferencias de privacidad",
  description: "Qué guarda Promociones Perronas en tu navegador.",
  updated: LEGAL_UPDATED,
  intro: ANALYTICS_ENABLED
    ? "Aquí decides si nos ayudas con estadísticas anónimas. Lo necesario para que el sitio funcione siempre está activo."
    : "No usamos analítica ni publicidad de seguimiento. Solo guardamos lo necesario para que el sitio funcione.",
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
