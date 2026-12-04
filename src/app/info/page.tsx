import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { stations } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Infos",
  description:
    "Alles Wichtige zur Miete bei Herm: Voraussetzungen, Konditionen, häufige Fragen, Stationen und Kontakt.",
};

// Beispieltexte – Konditionen bitte an die tatsächlichen Mietbedingungen anpassen.
const requirements = [
  [
    "Mindestalter 21 Jahre",
    "Für Oberklasse-Fahrzeuge und 9-Sitzer gilt ein Mindestalter von 25 Jahren.",
  ],
  [
    "Führerschein",
    "Seit mindestens einem Jahr gültig. Bitte im Original mitbringen.",
  ],
  ["Ausweis oder Reisepass", "Von der Person, die das Fahrzeug fährt."],
  [
    "Karte für die Kaution",
    "Kredit- oder Debitkarte. Der Betrag wird reserviert und nach der Rückgabe freigegeben.",
  ],
];

const conditions = [
  [
    "Kilometer",
    "250 Kilometer pro Miettag sind inklusive. Unbegrenzte Kilometer buchen Sie als Extra dazu.",
  ],
  [
    "Tanken und Laden",
    "Sie bekommen das Fahrzeug vollgetankt oder geladen und geben es genauso zurück.",
  ],
  [
    "Versicherung",
    "Haftpflicht, Vollkasko und Diebstahlschutz sind in jedem Preis enthalten. Die Selbstbeteiligung von 950 € senken Sie mit einem Schutzpaket.",
  ],
  [
    "Stornierung",
    "Bis 24 Stunden vor der Abholung kostenlos. Danach berechnen wir einen Miettag.",
  ],
  [
    "Rückgabe",
    "Während der Öffnungszeiten an Ihrer Station. Eine andere Station ist nach Absprache möglich.",
  ],
  ["Kaution", "Je nach Fahrzeugklasse zwischen 300 € und 1.500 €."],
];

const faqs = [
  {
    question: "Kann ich meine Buchung nachträglich ändern?",
    answer:
      "Ja. Zeitraum, Fahrzeug und Extras können Sie bis 24 Stunden vor der Abholung kostenlos ändern. Rufen Sie uns an oder schreiben Sie uns.",
  },
  {
    question: "Darf noch jemand anderes fahren?",
    answer:
      "Ja, mit dem Extra „Zusatzfahrer“. Die zweite Person muss bei der Abholung dabei sein und Führerschein sowie Ausweis vorzeigen.",
  },
  {
    question: "Kann ich mit dem Mietwagen ins Ausland fahren?",
    answer:
      "Innerhalb Deutschlands immer. Für die EU-Nachbarländer buchen Sie das Extra „Auslandsfahrten“ dazu.",
  },
  {
    question: "Was passiert bei einer Panne oder einem Unfall?",
    answer:
      "Unsere Notfallnummer ist rund um die Uhr erreichbar. Wir organisieren Pannenhilfe und, wenn nötig, ein Ersatzfahrzeug.",
  },
  {
    question: "Bekomme ich genau das gebuchte Modell?",
    answer:
      "Sie buchen eine Fahrzeugklasse. In der Regel bekommen Sie das genannte Modell, sonst ein gleichwertiges mit derselben Ausstattung.",
  },
];

const sections = [
  ["#ueber-uns", "Über Herm"],
  ["#voraussetzungen", "Was Sie mitbringen"],
  ["#konditionen", "Konditionen"],
  ["#faq", "Häufige Fragen"],
  ["#kontakt", "Stationen & Kontakt"],
];

/** Abschnitt im Zweispalter: Überschrift links, Inhalt rechts. */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-b border-line last:border-0">
      <div className="container-page grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
        <h2 className="display text-4xl sm:text-5xl">{title}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Rows({ rows }: { rows: string[][] }) {
  return (
    <dl className="border-t border-ink">
      {rows.map(([term, text]) => (
        <div
          key={term}
          className="grid gap-1 border-b border-line py-5 sm:grid-cols-[14rem_1fr] sm:gap-8"
        >
          <dt className="text-lg font-bold">{term}</dt>
          <dd className="leading-relaxed text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function InfoPage() {
  return (
    <>
      <PageHeader
        title="Gut zu wissen"
        text="Was Sie zur Abholung brauchen, welche Bedingungen gelten und wo Sie uns finden."
      />

      <nav aria-label="Abschnitte" className="border-b border-line">
        <div className="container-page flex gap-7 overflow-x-auto py-4 text-[0.9375rem] font-semibold">
          {sections.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="whitespace-nowrap hover:underline hover:underline-offset-4"
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      <Section id="ueber-uns" title="Über Herm">
        <div className="max-w-2xl space-y-5 text-xl leading-relaxed">
          <p>
            Herm ist eine Autovermietung mit drei Stationen. Wir vermieten
            Kleinwagen, Kombis, SUVs und 9-Sitzer, tageweise oder für mehrere
            Wochen.
          </p>
          <p className="text-muted">
            Bei uns steht der Endpreis von Anfang an fest. Jedes Fahrzeug wird
            vor der Übergabe gereinigt und geprüft. Und wenn unterwegs etwas
            ist, erreichen Sie uns am Telefon.
          </p>
        </div>
      </Section>

      <Section id="voraussetzungen" title="Was Sie mitbringen">
        <Rows rows={requirements} />
      </Section>

      <Section id="konditionen" title="Konditionen">
        <Rows rows={conditions} />
      </Section>

      <Section id="faq" title="Häufige Fragen">
        <div className="border-t border-ink">
          {faqs.map((faq) => (
            <details key={faq.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Plus
                  aria-hidden
                  className="size-5 shrink-0 transition-transform duration-150 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-2xl pb-6 leading-relaxed text-muted">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="kontakt" title="Stationen & Kontakt">
        <ul className="grid gap-8 sm:grid-cols-3">
          {stations.map((station) => (
            <li key={station.id} className="border-t-2 border-ink pt-4">
              <h3 className="text-lg font-bold">
                {station.name.replace("Herm ", "")}
              </h3>
              <p className="mt-2 text-muted">{station.address}</p>
              <p className="text-muted">{station.hours}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-12 grid gap-8 sm:grid-cols-2">
          <div>
            <dt className="text-sm font-semibold text-muted">Telefon</dt>
            <dd className="figure mt-1 text-4xl">
              <a
                href="tel:+491234567890"
                className="hover:underline hover:underline-offset-4"
              >
                01234 567890
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm font-semibold text-muted">E-Mail</dt>
            <dd className="figure mt-1 text-4xl">
              <a
                href="mailto:hallo@herm.example"
                className="hover:underline hover:underline-offset-4"
              >
                hallo@herm.example
              </a>
            </dd>
          </div>
        </dl>

        <Link href="/buchen" className="btn btn-primary mt-12">
          Fahrzeug buchen
        </Link>
      </Section>
    </>
  );
}
