import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CarFront,
  Headset,
  KeyRound,
  ReceiptText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CarIllustration } from "@/components/car-illustration";
import { SearchWidget } from "@/components/search-widget";
import { VehicleCard } from "@/components/vehicle-card";
import { fleet } from "@/lib/fleet";

const steps = [
  {
    icon: CalendarCheck,
    title: "Zeitraum wählen",
    text: "Station, Abholung und Rückgabe angeben – Sie sehen sofort, was verfügbar ist.",
  },
  {
    icon: CarFront,
    title: "Fahrzeug aussuchen",
    text: "Vom Stadtflitzer bis zum 9-Sitzer. Der Preis, den Sie sehen, ist der Preis, den Sie zahlen.",
  },
  {
    icon: KeyRound,
    title: "Abholen und losfahren",
    text: "Führerschein und Ausweis vorzeigen, Schlüssel nehmen. Die Übergabe dauert wenige Minuten.",
  },
];

const benefits = [
  {
    icon: ReceiptText,
    title: "Ein Preis, keine Überraschungen",
    text: "Versicherung, Steuern und Freikilometer sind im Tagespreis enthalten. Extras wählen Sie selbst.",
  },
  {
    icon: ShieldCheck,
    title: "Kostenlos stornieren",
    text: "Pläne ändern sich. Bis 24 Stunden vor Abholung stornieren Sie ohne Gebühr.",
  },
  {
    icon: Sparkles,
    title: "Gepflegte, junge Flotte",
    text: "Jedes Fahrzeug wird vor der Übergabe gereinigt, geprüft und vollgetankt oder geladen.",
  },
  {
    icon: Headset,
    title: "Persönlich erreichbar",
    text: "Bei Fragen sprechen Sie mit Menschen aus unserem Team – vor, während und nach der Miete.",
  },
];

export default function HomePage() {
  const popular = fleet.filter((vehicle) => vehicle.popular);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-forest-950 text-white">
        <div aria-hidden className="hero-glow absolute inset-0" />
        <div aria-hidden className="grid-lines absolute inset-0" />

        <div className="container-page relative grid items-center gap-8 pt-14 pb-40 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:pb-44">
          <div className="animate-rise">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-mint-300">
              <span aria-hidden className="size-1.5 rounded-full bg-mint-400" />
              Autovermietung, wie sie sein sollte
            </p>
            <h1 className="h-display mt-6 text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem]">
              Einsteigen.
              <br />
              <span className="bg-gradient-to-r from-mint-300 via-mint-400 to-lime-300 bg-clip-text text-transparent">
                Losfahren.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">
              Den passenden Mietwagen in zwei Minuten gebucht – mit klaren
              Preisen, gepflegten Fahrzeugen und einem Team, das erreichbar ist.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/flotte" className="btn btn-accent">
                Flotte entdecken <ArrowRight aria-hidden className="size-4" />
              </Link>
              <Link href="/info" className="btn btn-ghost-dark">
                So funktioniert&apos;s
              </Link>
            </div>
          </div>

          <div className="animate-rise relative [animation-delay:120ms]">
            <div
              aria-hidden
              className="absolute inset-x-6 bottom-3 h-10 rounded-[100%] bg-forest-950/60 blur-xl"
            />
            <CarIllustration
              body="suv"
              color="#f1f4f2"
              className="relative mx-auto w-full max-w-[34rem] drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Suchmaske – überlappt den Hero */}
      <div className="container-page relative z-10 -mt-28 lg:-mt-24">
        <SearchWidget />
      </div>

      {/* Beliebte Fahrzeuge */}
      <section className="container-page py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Unsere Flotte</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">
              Beliebt bei unseren Kunden
            </h2>
          </div>
          <Link
            href="/flotte"
            className="group inline-flex items-center gap-2 font-semibold text-forest-600 hover:text-forest-500"
          >
            Alle Fahrzeuge ansehen
            <ArrowRight
              aria-hidden
              className="size-4 transition group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {popular.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      {/* Ablauf */}
      <section className="border-y border-sand-200 bg-white">
        <div className="container-page py-20 sm:py-28">
          <div className="max-w-2xl">
            <p className="eyebrow">So funktioniert&apos;s</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">
              In drei Schritten unterwegs
            </h2>
          </div>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, index) => (
              <li key={step.title} className="relative">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 place-items-center rounded-2xl bg-forest-900 text-mint-300">
                    <step.icon aria-hidden className="size-5" />
                  </span>
                  <span className="font-display text-sm font-bold tracking-widest text-subtle">
                    0{index + 1}
                  </span>
                  {index < steps.length - 1 && (
                    <span
                      aria-hidden
                      className="hidden h-px flex-1 bg-sand-200 md:block"
                    />
                  )}
                </div>
                <h3 className="mt-6 font-display text-xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs leading-relaxed text-muted">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Vorteile */}
      <section className="container-page py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Warum Herm</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">
              Mieten ohne Kleingedrucktes
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-muted">
              Wir halten die Dinge einfach: klare Preise, ehrliche Bedingungen
              und Fahrzeuge, in die man gerne einsteigt.
            </p>
            <Link href="/info" className="btn btn-ghost mt-8">
              Mehr über Herm
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="card p-7">
                <span className="grid size-11 place-items-center rounded-xl bg-mint-100 text-forest-600">
                  <benefit.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                  {benefit.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Abschluss */}
      <section className="container-page pb-20 sm:pb-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-900 px-8 py-14 text-white sm:px-14 sm:py-16">
          <div aria-hidden className="hero-glow absolute inset-0 opacity-80" />
          <div className="relative flex flex-wrap items-center justify-between gap-8">
            <div>
              <h2 className="h-display text-3xl sm:text-4xl">
                Wohin soll es gehen?
              </h2>
              <p className="mt-3 max-w-md text-lg text-white/70">
                Zeitraum eingeben, Fahrzeug wählen, fertig. Ihr Mietwagen wartet
                schon.
              </p>
            </div>
            <Link href="/buchen" className="btn btn-accent">
              Jetzt Fahrzeug buchen{" "}
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
