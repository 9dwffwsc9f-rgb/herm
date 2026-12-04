import type { Metadata } from "next";
import { FleetBrowser } from "@/components/fleet-browser";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Fahrzeuge",
  description:
    "Alle Mietwagen von Herm im Überblick: Kleinwagen, Limousinen, Kombis, SUVs und 9-Sitzer.",
};

export default function FleetPage() {
  return (
    <>
      <PageHeader
        title="Unsere Fahrzeuge"
        text="Alle Preise gelten pro Tag und enthalten Vollkasko, 250 Kilometer und Mehrwertsteuer."
      />
      <section className="container-page pt-8 pb-16 sm:pb-24">
        <FleetBrowser />
        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted">
          Sie buchen eine Fahrzeugklasse. In der Regel bekommen Sie das genannte
          Modell, sonst ein gleichwertiges mit derselben Ausstattung. Die
          Abbildungen zeigen die Karosserieform.
        </p>
      </section>
    </>
  );
}
