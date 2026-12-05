import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ClassTable } from "@/components/class-table";
import {
  absoluteMinAge,
  formatEuro,
  stations,
  waiverFee,
  waiverMonths,
} from "@/lib/booking";

export const metadata: Metadata = {
  title: "Infos",
  description:
    "Alles Wichtige zur Miete bei Herm: Voraussetzungen, Konditionen, häufige Fragen, Stationen und Kontakt.",
};

// Beispieltexte – Konditionen bitte an die tatsächlichen Mietbedingungen anpassen.
const requirements = [
  [
    "Führerschein",
    "Im Original. Wie lange Sie ihn schon haben müssen, hängt von der Fahrzeugklasse ab.",
  ],
  ["Ausweis oder Reisepass", "Von jeder Person, die das Fahrzeug fährt."],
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
  ["Kaution", "Die Höhe hängt von der Fahrzeugklasse ab."],
];

const faqs = [
  {
    question: "Ich bin jünger als das Mindestalter. Kann ich trotzdem fahren?",
    answer:
      "Als Zusatzfahrer ja, wenn Ihnen höchstens 12 Monate fehlen und Sie mindestens 18 sind. Das kostet 220 € je 5 Miettage. Der Hauptfahrer muss das Mindestalter der Klasse selbst erreichen.",
  },
  {
    question: "Mein Führerschein ist noch zu neu. Was dann?",
    answer:
      "Auch hier gilt: Als Zusatzfahrer dürfen Ihnen bis zu 12 Monate Führerscheinbesitz fehlen, für 220 € je 5 Miettage. Fehlen Alter und Führerscheindauer zugleich, fallen beide Aufpreise an.",
  },
  {
    question: "Kann ich meine Buchung nachträglich ändern?",
    answer:
      "Ja. Zeitraum, Fahrzeugklasse und Extras können Sie bis 24 Stunden vor der Abholung kostenlos ändern. Rufen Sie uns an oder schreiben Sie uns.",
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
];

const sections = [
  ["#ueber-uns", "Über Herm"],
  ["#mindestalter", "Mindestalter"],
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
            Herm vermietet BMW und Audi: vom 1er für den Alltag bis zum M5 mit
            727 PS. Viele unserer Klassen fahren Sie schon mit 18 Jahren.
          </p>
          <p className="text-muted">
            Bei uns steht der Endpreis von Anfang an fest. Jedes Fahrzeug wird
            vor der Übergabe gereinigt und geprüft. Und wenn unterwegs etwas
            ist, erreichen Sie uns am Telefon.
          </p>
        </div>
      </Section>

      <Section id="mindestalter" title="Mindestalter und Führerschein">
        <ClassTable />
        <h3 className="mt-12 text-xl font-bold">
          Jüngere Fahrer gegen Aufpreis
        </h3>
        <div className="mt-3 max-w-2xl space-y-4 leading-relaxed text-muted">
          <p>
            Ein Zusatzfahrer darf bis zu {waiverMonths} Monate jünger sein als
            das Mindestalter der Klasse. Das kostet {formatEuro(waiverFee(5))}{" "}
            je 5 Miettage, bei kürzeren Mieten pauschal{" "}
            {formatEuro(waiverFee(1))}. Unter {absoluteMinAge} Jahren fährt
            niemand.
          </p>
          <p>
            Dasselbe gilt für den Führerschein: Bis zu {waiverMonths} Monate
            dürfen fehlen, ebenfalls für {formatEuro(waiverFee(5))} je 5
            Miettage. Fehlt beides, fallen beide Aufpreise an.
          </p>
          <p className="font-semibold text-ink">
            Der Hauptfahrer muss Mindestalter und Führerscheindauer der Klasse
            immer selbst erfüllen.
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
