import type { Metadata } from "next";
import { LegalPlaceholder } from "@/components/legal-placeholder";

export const metadata: Metadata = { title: "Datenschutz" };

export default function PrivacyPage() {
  return (
    <LegalPlaceholder
      title="Datenschutz"
      items={[
        "Verantwortliche Stelle und Kontakt",
        "Welche Daten bei einer Buchung verarbeitet werden",
        "Hosting und eingesetzte Dienste",
        "Ihre Rechte auf Auskunft, Berichtigung und Löschung",
      ]}
    />
  );
}
