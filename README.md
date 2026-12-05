# Herm – Website der Autovermietung

Website für die Autovermietung Herm: Startseite, Flotte, Infoseite und ein beispielhafter Buchungsablauf (ohne Zahlungsabwicklung).

## Entwicklung

```bash
npm install
```

```bash
npm run dev
```

Danach läuft die Seite unter http://localhost:3000.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `src/app/page.tsx` | Startseite mit Suchmaske |
| `src/app/flotte` | Flottenübersicht mit Filtern |
| `src/app/info` | Über Herm, Voraussetzungen, Konditionen, FAQ, Stationen |
| `src/app/buchen` | Buchungsablauf in fünf Schritten (Demo) |
| `src/lib/fleet.ts` | Fahrzeuge, Mietklassen, Preise |
| `src/lib/booking.ts` | Stationen, Schutzpakete, Extras, Preislogik |
| `src/app/globals.css` | Farben, Schriften und wiederverwendbare Stile |

## Platzhalter

Gebucht und angezeigt werden Fahrzeugklassen; jede Klasse zeigt ihr erstes Modell aus der Liste. Echt sind die Fahrzeuge, die Mietklassen mit Mindestalter und Führerscheindauer (`src/lib/fleet.ts`) sowie die Regel für jüngere Zusatzfahrer (`waiverFee` in `src/lib/booking.ts`).

Fahrzeugfotos liegen in `src/images/fahrzeuge/` und werden in `src/lib/fleet.ts` zugeordnet. Ohne Foto erscheint eine Zeichnung der Karosserieform.

Noch Beispieldaten sind:

- die Tagespreise je Klasse (`pricePerDay` in `src/lib/fleet.ts`)
- Stationen, Schutzpakete und Extras (`src/lib/booking.ts`)
- Kontaktdaten und Mietkonditionen (`src/app/info/page.tsx`, `src/app/page.tsx`)
- Impressum und Datenschutz (noch leer)

Der Aufpreis für jüngere Zusatzfahrer wird bei Mieten über 5 Tage anteilig gerechnet (220 € je 5 Tage). Das ist eine Annahme.

Der Buchungsablauf speichert nichts und löst keine Zahlung aus – die Stelle für die spätere Anbindung ist in `src/components/booking/booking-wizard.tsx` markiert.
