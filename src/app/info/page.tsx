import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Cake,
  Clock,
  CreditCard,
  IdCard,
  Mail,
  MapPin,
  Phone,
  Plus,
  ScrollText,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { stations } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Infos",
  description:
    "Alles Wichtige zur Miete bei Herm: Voraussetzungen, Konditionen, häufige Fragen, Stationen und Kontakt.",
};

// Beispieltexte – Konditionen bitte an die tatsächlichen Mietbedingungen anpassen.
const requirements = [
  {
    icon: Cake,
    title: "Mindestalter 21 Jahre",
    text: "Für Fahrzeuge der Oberklasse und 9-Sitzer gilt ein Mindestalter von 25 Jahren.",
  },
  {
    icon: IdCard,
    title: "Gültiger Führerschein",
    text: "Seit mindestens einem Jahr im Besitz. Bitte im Original zur Abholung mitbringen.",
  },
  {
    icon: ScrollText,
    title: "Ausweis oder Reisepass",
    text: "Zur Abholung benötigen wir ein gültiges Ausweisdokument der Person, die fährt.",
  },
  {
    icon: CreditCard,
    title: "Karte für die Kaution",
    text: "Die Kaution wird auf Ihrer Kredit- oder Debitkarte reserviert und nach Rückgabe freigegeben.",
  },
];

const conditions = [
  {
    term: "Kilometer",
    text: "250 Freikilometer pro Miettag sind inklusive. Unbegrenzte Kilometer lassen sich als Extra dazubuchen.",
  },
  {
    term: "Tanken & Laden",
    text: "Sie erhalten das Fahrzeug vollgetankt oder geladen und geben es genauso zurück.",
  },
  {
    term: "Versicherung",
    text: "Haftpflicht, Vollkasko und Diebstahlschutz sind in jedem Preis enthalten. Die Selbstbeteiligung senken Sie mit einem Schutzpaket.",
  },
  {
    term: "Stornierung",
    text: "Bis 24 Stunden vor Abholung kostenlos. Danach berechnen wir einen Miettag.",
  },
  {
    term: "Rückgabe",
    text: "Während der Öffnungszeiten an jeder Herm-Station. Eine Rückgabe an einer anderen Station ist nach Absprache möglich.",
  },
];

const faqs = [
  {
    question: "Kann ich meine Buchung nachträglich ändern?",
    answer:
      "Ja. Zeitraum, Fahrzeug und Extras können Sie bis 24 Stunden vor Abholung kostenlos ändern – rufen Sie uns einfach an oder schreiben Sie uns.",
  },
  {
    question: "Wie hoch ist die Kaution?",
    answer:
      "Die Kaution richtet sich nach der Fahrzeugklasse und liegt zwischen 300 € und 1.500 €. Der Betrag wird nur reserviert, nicht abgebucht.",
  },
  {
    question: "Darf noch jemand anderes fahren?",
    answer:
      "Ja, mit dem Extra „Zusatzfahrer“. Die weitere Person muss bei der Abholung dabei sein und Führerschein sowie Ausweis vorzeigen.",
  },
  {
    question: "Kann ich mit dem Mietwagen ins Ausland fahren?",
    answer:
      "Fahrten innerhalb Deutschlands sind immer erlaubt. Für die EU-Nachbarländer buchen Sie das Extra „Auslandsfahrten“ dazu.",
  },
  {
    question: "Was passiert bei einer Panne oder einem Unfall?",
    answer:
      "Unsere Notfallnummer ist rund um die Uhr erreichbar. Wir organisieren Pannenhilfe und – wenn nötig – ein Ersatzfahrzeug.",
  },
  {
    question: "Bekomme ich genau das abgebildete Modell?",
    answer:
      "Sie buchen eine Fahrzeugklasse. In der Regel erhalten Sie das gezeigte Modell, sonst ein gleichwertiges Fahrzeug mit derselben Ausstattung.",
  },
];

export default function InfoPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gut zu wissen"
        title="Alles, was Sie vor der Fahrt wissen möchten"
        text="Wer wir sind, was Sie zur Abholung brauchen und welche Bedingungen gelten – kurz und verständlich."
      />

      {/* Sprungmarken */}
      <nav
        aria-label="Abschnitte"
        className="border-b border-sand-200 bg-white"
      >
        <div className="container-page flex gap-1 overflow-x-auto py-3 text-sm font-semibold text-muted">
          {[
            ["#ueber-uns", "Über Herm"],
            ["#voraussetzungen", "Voraussetzungen"],
            ["#konditionen", "Konditionen"],
            ["#faq", "Häufige Fragen"],
            ["#kontakt", "Stationen & Kontakt"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="rounded-full px-4 py-2 whitespace-nowrap transition hover:bg-sand-100 hover:text-ink"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* Über Herm */}
      <section id="ueber-uns" className="container-page py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="eyebrow">Über Herm</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">
              Eine Autovermietung, die es einfach macht
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Ein Auto zu mieten sollte so unkompliziert sein wie ein Tisch im
                Restaurant zu reservieren. Genau dafür gibt es Herm.
              </p>
              <p>
                Wir zeigen Preise so, wie sie am Ende auf der Rechnung stehen.
                Wir übergeben Fahrzeuge so, wie wir sie selbst gern fahren
                würden. Und wenn etwas ist, gehen wir ans Telefon.
              </p>
            </div>
          </div>
          <dl className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {[
              [
                "Ehrlich",
                "Der angezeigte Preis ist der Endpreis – inklusive Versicherung und Steuern.",
              ],
              [
                "Gepflegt",
                "Jedes Fahrzeug wird vor der Übergabe gereinigt und technisch geprüft.",
              ],
              ["Nah", "Drei Stationen und ein Team, das Sie persönlich kennt."],
            ].map(([term, text]) => (
              <div key={term} className="card p-6">
                <dt className="font-display text-lg font-bold tracking-tight">
                  {term}
                </dt>
                <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Voraussetzungen */}
      <section
        id="voraussetzungen"
        className="border-y border-sand-200 bg-white"
      >
        <div className="container-page py-16 sm:py-24">
          <p className="eyebrow">Voraussetzungen</p>
          <h2 className="h-display mt-3 text-4xl sm:text-5xl">
            Das brauchen Sie zur Abholung
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {requirements.map((item) => (
              <li
                key={item.title}
                className="rounded-3xl bg-sand-50 p-6 ring-1 ring-sand-200"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-forest-900 text-mint-300">
                  <item.icon aria-hidden className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Konditionen */}
      <section id="konditionen" className="container-page py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Konditionen</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">
              Klare Regeln, keine Sternchen
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">
              Die wichtigsten Bedingungen auf einen Blick.
            </p>
          </div>
          <dl className="card divide-y divide-sand-200 px-7">
            {conditions.map((item) => (
              <div
                key={item.term}
                className="grid gap-1 py-6 sm:grid-cols-[11rem_1fr] sm:gap-6"
              >
                <dt className="font-display font-bold tracking-tight">
                  {item.term}
                </dt>
                <dd className="leading-relaxed text-muted">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-sand-200 bg-white">
        <div className="container-page py-16 sm:py-24">
          <div className="mx-auto max-w-3xl">
            <p className="eyebrow">Häufige Fragen</p>
            <h2 className="h-display mt-3 text-4xl sm:text-5xl">
              Kurz gefragt, kurz geantwortet
            </h2>
            <div className="mt-10 divide-y divide-sand-200 border-y border-sand-200">
              {faqs.map((faq) => (
                <details key={faq.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-bold tracking-tight [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sand-100 text-forest-600 transition group-open:rotate-45 group-open:bg-forest-900 group-open:text-mint-300">
                      <Plus aria-hidden className="size-4" strokeWidth={2.5} />
                    </span>
                  </summary>
                  <p className="max-w-2xl pb-6 leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stationen & Kontakt */}
      <section id="kontakt" className="container-page py-16 sm:py-24">
        <p className="eyebrow">Stationen &amp; Kontakt</p>
        <h2 className="h-display mt-3 text-4xl sm:text-5xl">
          Hier finden Sie uns
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {stations.map((station) => (
            <li key={station.id} className="card p-7">
              <h3 className="font-display text-xl font-bold tracking-tight">
                {station.name}
              </h3>
              <p className="mt-4 flex items-start gap-3 text-[0.9375rem] text-muted">
                <MapPin
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-forest-500"
                />
                {station.address}
              </p>
              <p className="mt-2 flex items-start gap-3 text-[0.9375rem] text-muted">
                <Clock
                  aria-hidden
                  className="mt-0.5 size-4 shrink-0 text-forest-500"
                />
                {station.hours}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-5 grid gap-5 md:grid-cols-[1fr_1fr_1.2fr]">
          <a
            href="tel:+491234567890"
            className="card flex items-center gap-4 p-7 transition hover:border-sand-300"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest-600">
              <Phone aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block text-sm text-muted">Telefon</span>
              <span className="font-display text-lg font-bold tracking-tight">
                01234 567890
              </span>
            </span>
          </a>
          <a
            href="mailto:hallo@herm.example"
            className="card flex items-center gap-4 p-7 transition hover:border-sand-300"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint-100 text-forest-600">
              <Mail aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block text-sm text-muted">E-Mail</span>
              <span className="font-display text-lg font-bold tracking-tight">
                hallo@herm.example
              </span>
            </span>
          </a>
          <div className="flex items-center justify-between gap-4 rounded-3xl bg-forest-900 p-7 text-white">
            <p className="font-display text-lg font-bold tracking-tight">
              Alles klar? Dann los.
            </p>
            <Link href="/buchen" className="btn btn-accent h-11 px-5">
              Jetzt buchen <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
