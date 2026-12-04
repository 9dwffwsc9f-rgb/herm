"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";

const links = [
  { href: "/flotte", label: "Flotte" },
  { href: "/info", label: "Infos" },
  { href: "/info#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-forest-950/90 text-white backdrop-blur-md">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Herm – zur Startseite"
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav
          aria-label="Hauptnavigation"
          className="hidden items-center gap-1 md:flex"
        >
          {links.map((link) => {
            const active =
              !link.href.includes("#") && pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-[0.9375rem] font-medium transition hover:bg-white/10 hover:text-white ${
                  active ? "text-white" : "text-white/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/buchen"
            className="btn btn-accent hidden h-10 px-5 sm:inline-flex"
          >
            Jetzt buchen
          </Link>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-forest-950 md:hidden"
        >
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-lg font-medium text-white/90 hover:bg-white/10"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/buchen"
              onClick={() => setOpen(false)}
              className="btn btn-accent mt-3"
            >
              Jetzt buchen
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
