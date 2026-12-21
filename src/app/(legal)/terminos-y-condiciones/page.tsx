import type { Metadata } from "next";
import { terms } from "@/content/legal";
import { LegalPage } from "@/features/legal/LegalPage";

export const metadata: Metadata = {
  title: terms.title,
  description: terms.description,
  alternates: { canonical: "/terminos-y-condiciones" },
};

export default function Page() {
  return <LegalPage document={terms} />;
}
