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
| `src/lib/fleet.ts` | Fahrzeuge, Preise, Ausstattung |
| `src/lib/booking.ts` | Stationen, Schutzpakete, Extras, Preislogik |
| `src/app/globals.css` | Farben, Schriften und wiederverwendbare Stile |

## Platzhalter

Fahrzeuge, Preise, Stationen, Kontaktdaten und Mietkonditionen sind Beispieldaten. Sie stehen in `src/lib/fleet.ts`, `src/lib/booking.ts` und `src/app/info/page.tsx`. Impressum und Datenschutz sind noch leer.

Der Buchungsablauf speichert nichts und löst keine Zahlung aus – die Stelle für die spätere Anbindung ist in `src/components/booking/booking-wizard.tsx` markiert.
