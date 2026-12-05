import type { Metadata } from "next";
import Link from "next/link";
import { FleetBrowser } from "@/components/fleet-browser";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Fahrzeuge",
  description:
    "Die Fahrzeugklassen von Herm: BMW und Audi vom 1er bis zum M5, mit Leistung, Mindestalter und Preis.",
};

export default function FleetPage() {
  return (
    <>
      <PageHeader
        title="Unsere Fahrzeugklassen"
        text="Acht Klassen mit BMW und Audi. Zu jeder Klasse sehen Sie ein Fahrzeug daraus, das Mindestalter und die nötige Führerscheindauer."
      />
      <section className="container-page pt-8 pb-16 sm:pb-24">
        <FleetBrowser />
        <p className="mt-12 max-w-2xl text-sm leading-relaxed text-muted">
          Die Abbildungen zeigen die Karosserieform, nicht das konkrete Modell.{" "}
          <Link
            href="/info#mindestalter"
            className="font-semibold text-ink underline underline-offset-4"
          >
            Regeln für jüngere Fahrer
          </Link>
        </p>
      </section>
    </>
  );
}
