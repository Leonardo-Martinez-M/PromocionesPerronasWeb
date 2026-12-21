import type { Metadata } from "next";
import { cookiesPolicy } from "@/content/legal";
import { LegalPage } from "@/features/legal/LegalPage";

export const metadata: Metadata = {
  title: cookiesPolicy.title,
  description: cookiesPolicy.description,
  alternates: { canonical: "/politica-de-cookies" },
};

export default function Page() {
  return <LegalPage document={cookiesPolicy} />;
}
