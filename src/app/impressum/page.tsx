import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/legal-placeholder";

export const metadata: Metadata = { title: "Impressum" };

export default function ImprintPage() {
  return (
    <LegalPlaceholder
      title="Impressum"
      items={[
        "Name und Anschrift des Unternehmens",
        "Vertretungsberechtigte Person",
        "Kontakt: Telefon und E-Mail",
        "Handelsregister und Umsatzsteuer-ID",
      ]}
    />
  );
}
