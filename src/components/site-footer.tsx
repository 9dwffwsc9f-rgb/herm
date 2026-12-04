import Link from "next/link";
import { Logo } from "./logo";
import { stations } from "@/lib/booking";

const columns = [
  {
    title: "Mieten",
    links: [
      { href: "/buchen", label: "Fahrzeug buchen" },
      { href: "/flotte", label: "Alle Fahrzeuge" },
      { href: "/info#voraussetzungen", label: "Was Sie mitbringen" },
      { href: "/info#konditionen", label: "Konditionen" },
    ],
  },
  {
    title: "Herm",
    links: [
      { href: "/info", label: "Über uns" },
      { href: "/info#faq", label: "Häufige Fragen" },
      { href: "/info#kontakt", label: "Kontakt" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-page grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Logo className="text-[2rem]" />
          <p className="mt-4 text-[0.9375rem] text-white/60">Autovermietung</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-[0.9375rem] font-semibold">{column.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.9375rem] text-white/70 hover:text-white hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="text-[0.9375rem] font-semibold">Stationen</h2>
          <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-white/70">
            {stations.map((station) => (
              <li key={station.id}>
                {station.name.replace("Herm ", "")}
                <span className="text-white/45"> · {station.hours}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 text-sm text-white/60">
          <p>© Herm Autovermietung</p>
          <p className="flex gap-6">
            <Link
              href="/impressum"
              className="hover:text-white hover:underline"
            >
              Impressum
            </Link>
            <Link
              href="/datenschutz"
              className="hover:text-white hover:underline"
            >
              Datenschutz
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
