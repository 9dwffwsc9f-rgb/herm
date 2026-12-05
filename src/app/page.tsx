import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CarIllustration } from "@/components/car-illustration";
import { ClassTable } from "@/components/class-table";
import { SearchWidget } from "@/components/search-widget";
import { CategoryCard } from "@/components/category-card";
import { stations } from "@/lib/booking";
import { categories } from "@/lib/fleet";

// Beispieltexte – Konditionen bitte an die tatsächlichen Mietbedingungen anpassen.
const steps = [
  {
    title: "Online reservieren",
    text: "Station und Zeitraum wählen, Fahrzeugklasse aussuchen, Daten eintragen. Das dauert etwa zwei Minuten.",
  },
  {
    title: "An der Station abholen",
    text: "Führerschein, Ausweis und eine Karte für die Kaution mitbringen. Bezahlt wird bei der Abholung.",
  },
  {
    title: "Vollgetankt zurückgeben",
    text: "Während der Öffnungszeiten an Ihrer Station. Die Kaution geben wir direkt danach frei.",
  },
];

const included = [
  [
    "Vollkasko und Diebstahlschutz",
    "In jedem Tarif, mit 950 € Selbstbeteiligung.",
  ],
  [
    "250 Kilometer pro Tag",
    "Mehr Kilometer oder unbegrenzt gibt es als Extra.",
  ],
  ["Kostenlose Stornierung", "Bis 24 Stunden vor der Abholung."],
  ["Mehrwertsteuer", "Alle Preise auf dieser Seite sind Endpreise."],
];

export default function HomePage() {
  const featured = categories.filter((category) => category.featured);
  const topModel = categories
    .map((category) => category.vehicle)
    .reduce((a, b) => (b.ps > a.ps ? b : a));
  const classesFrom18 = categories.filter(
    (category) => category.minAge === 18,
  ).length;

  return (
    <>
      {/* Einstieg mit Suchmaske */}
      <section className="relative overflow-hidden bg-brand text-white">
        <CarIllustration
          body="coupe"
          variant="line"
          className="pointer-events-none absolute top-10 -right-36 hidden w-[58rem] text-white/20 lg:block"
        />
        <div className="container-page relative pt-14 pb-8 sm:pt-20 sm:pb-10">
          <h1 className="display max-w-3xl text-[3.4rem] sm:text-8xl">
            BMW und Audi mieten. Ab&nbsp;18.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            {categories.length} Fahrzeugklassen vom BMW 1er bis zum{" "}
            {topModel.name.replace("BMW ", "")} mit {topModel.ps} PS.{" "}
            {classesFrom18} davon fahren Sie schon mit 18 Jahren.
          </p>
          <div className="mt-10">
            <SearchWidget />
          </div>
          <p className="mt-4 text-sm text-white/75">
            Kostenlos stornieren bis 24 Stunden vor Abholung. Bezahlt wird erst
            an der Station.
          </p>
        </div>
      </section>

      {/* Fahrzeugklassen */}
      <section className="container-page py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-4xl sm:text-6xl">Unsere Klassen</h2>
          <Link href="/flotte" className="link-arrow">
            Alle {categories.length} Klassen{" "}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((category) => (
            <CategoryCard key={category.code} category={category} />
          ))}
        </div>
      </section>

      {/* Mindestalter je Klasse */}
      <section className="border-t border-line">
        <div className="container-page py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-4xl sm:text-6xl">
              Wer was fahren darf
            </h2>
            <Link href="/info#mindestalter" className="link-arrow">
              Regeln für jüngere Fahrer{" "}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <div className="mt-8">
            <ClassTable />
          </div>
        </div>
      </section>

      {/* Ablauf */}
      <section className="bg-panel">
        <div className="container-page py-16 sm:py-24">
          <h2 className="display text-4xl sm:text-6xl">
            So läuft die Miete ab
          </h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t-2 border-ink pt-5">
                <p className="figure text-5xl text-brand">{index + 1}</p>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 max-w-sm leading-relaxed text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Leistungen */}
      <section className="container-page py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="display text-4xl sm:text-6xl">Im Preis enthalten</h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">
              Was Sie bei der Buchung sehen, steht später auch auf der Rechnung.
            </p>
            <Link href="/info#konditionen" className="link-arrow mt-6">
              Alle Konditionen <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <dl className="border-t border-ink">
            {included.map(([term, text]) => (
              <div
                key={term}
                className="grid gap-1 border-b border-line py-5 sm:grid-cols-[1fr_1.2fr] sm:gap-8"
              >
                <dt className="text-lg font-bold">{term}</dt>
                <dd className="leading-relaxed text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Stationen */}
      <section className="border-t border-line">
        <div className="container-page py-16 sm:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-4xl sm:text-6xl">Drei Stationen</h2>
            <Link href="/info#kontakt" className="link-arrow">
              Kontakt <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {stations.map((station) => (
              <li key={station.id} className="border-t-2 border-ink pt-5">
                <h3 className="text-xl font-bold">
                  {station.name.replace("Herm ", "")}
                </h3>
                <p className="mt-2 text-muted">{station.address}</p>
                <p className="text-muted">{station.hours}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
