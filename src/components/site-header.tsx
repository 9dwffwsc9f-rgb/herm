"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";

const links = [
  { href: "/flotte", label: "Fahrzeuge" },
  { href: "/info", label: "Infos" },
  { href: "/info#kontakt", label: "Stationen & Kontakt" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Herm – zur Startseite"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <div className="flex items-center gap-7">
          <nav
            aria-label="Hauptnavigation"
            className="hidden items-center gap-7 md:flex"
          >
            {links.map((link) => {
              const active =
                !link.href.includes("#") && pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b-2 py-1 text-[0.9375rem] font-medium hover:border-ink ${
                    active ? "border-ink" : "border-transparent"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/buchen"
            className="btn btn-primary hidden h-10 px-5 sm:inline-flex"
          >
            Buchen
          </Link>
          <button
            type="button"
            className="-mr-2 grid size-10 cursor-pointer place-items-center md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile Navigation"
          className="border-t border-line bg-white md:hidden"
        >
          <div className="container-page flex flex-col py-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-lg font-medium"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/buchen"
              onClick={() => setOpen(false)}
              className="btn btn-primary my-4"
            >
              Fahrzeug buchen
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
