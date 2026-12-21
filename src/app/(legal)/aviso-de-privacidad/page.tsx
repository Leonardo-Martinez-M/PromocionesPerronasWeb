import type { Metadata } from "next";
import { privacyNotice } from "@/content/legal";
import { LegalPage } from "@/features/legal/LegalPage";

export const metadata: Metadata = {
  title: privacyNotice.title,
  description: privacyNotice.description,
  alternates: { canonical: "/aviso-de-privacidad" },
};

export default function Page() {
  return <LegalPage document={privacyNotice} />;
}
