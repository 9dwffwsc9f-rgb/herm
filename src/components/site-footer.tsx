import Link from "next/link";
import { Logo } from "./logo";
import { stations } from "@/lib/booking";

const columns = [
  {
    title: "Mieten",
    links: [
      { href: "/buchen", label: "Fahrzeug buchen" },
      { href: "/flotte", label: "Unsere Flotte" },
      { href: "/info#voraussetzungen", label: "Mietvoraussetzungen" },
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
  {
    title: "Rechtliches",
    links: [
      { href: "/impressum", label: "Impressum" },
      { href: "/datenschutz", label: "Datenschutz" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest-950 text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[0.9375rem] leading-relaxed text-white/60">
            Autovermietung ohne Umwege. Faire Preise, gepflegte Fahrzeuge,
            persönlicher Service.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-[0.8125rem] font-semibold tracking-[0.14em] text-white/50 uppercase">
              {column.title}
            </h2>
            <ul className="mt-4 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.9375rem] text-white/80 transition hover:text-mint-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© Herm Autovermietung</p>
          <p>
            {stations
              .map((station) => station.name.replace("Herm ", ""))
              .join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
