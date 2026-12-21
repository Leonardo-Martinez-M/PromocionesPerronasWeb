import type { Metadata } from "next";
import { about } from "@/content/legal";
import { LegalPage } from "@/features/legal/LegalPage";

export const metadata: Metadata = {
  title: about.title,
  description: about.description,
  alternates: { canonical: "/nosotros" },
};

export default function Page() {
  return <LegalPage document={about} />;
}
