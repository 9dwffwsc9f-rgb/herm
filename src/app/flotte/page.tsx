import type { Metadata } from "next";
import { FleetBrowser } from "@/components/fleet-browser";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Flotte",
  description:
    "Alle Mietwagen von Herm im Überblick: Kleinwagen, Limousinen, Kombis, SUVs und 9-Sitzer.",
};

export default function FleetPage() {
  return (
    <>
      <PageHeader
        eyebrow="Unsere Flotte"
        title="Das passende Fahrzeug für jede Strecke"
        text="Vom wendigen Kleinwagen bis zum 9-Sitzer – alle Fahrzeuge sind gepflegt, geprüft und sofort buchbar."
      />
      <section className="container-page py-12 sm:py-16">
        <FleetBrowser />
        <p className="mt-10 text-sm text-subtle">
          Alle Preise pro Tag inklusive Mehrwertsteuer und Basisschutz. Gebucht
          wird eine Fahrzeugklasse – das abgebildete Modell steht beispielhaft
          dafür.
        </p>
      </section>
    </>
  );
}
