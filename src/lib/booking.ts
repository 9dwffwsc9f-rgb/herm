// Beispieldaten und Preislogik für den Buchungsablauf (Demo – ohne Zahlungsabwicklung).

export type Station = {
  id: string;
  name: string;
  address: string;
  hours: string;
};

// Platzhalter – bitte durch die echten Standorte ersetzen.
export const stations: Station[] = [
  {
    id: "zentrum",
    name: "Herm Zentrum",
    address: "Musterstraße 1, 12345 Musterstadt",
    hours: "Mo–Sa 7:30–19:00 Uhr",
  },
  {
    id: "hauptbahnhof",
    name: "Herm Hauptbahnhof",
    address: "Bahnhofsplatz 2, 12345 Musterstadt",
    hours: "Täglich 7:00–21:00 Uhr",
  },
  {
    id: "flughafen",
    name: "Herm Flughafen",
    address: "Terminalstraße 3, 12345 Musterstadt",
    hours: "Täglich 6:00–23:00 Uhr",
  },
];

export function getStation(id: string | null | undefined) {
  return stations.find((station) => station.id === id);
}

export type Protection = {
  id: "basis" | "komfort" | "rundum";
  name: string;
  pricePerDay: number;
  deductible: string;
  points: string[];
};

export const protections: Protection[] = [
  {
    id: "basis",
    name: "Basis",
    pricePerDay: 0,
    deductible: "Selbstbeteiligung 950 €",
    points: ["Haftpflicht inklusive", "Vollkasko & Diebstahlschutz"],
  },
  {
    id: "komfort",
    name: "Komfort",
    pricePerDay: 12,
    deductible: "Selbstbeteiligung 300 €",
    points: ["Alles aus Basis", "Reifen- und Glasschutz"],
  },
  {
    id: "rundum",
    name: "Rundum sorglos",
    pricePerDay: 21,
    deductible: "Ohne Selbstbeteiligung",
    points: ["Alles aus Komfort", "Pannenhilfe europaweit"],
  },
];

export type Extra = {
  id: string;
  name: string;
  description: string;
  pricePerDay: number;
};

export const extras: Extra[] = [
  {
    id: "zusatzfahrer",
    name: "Zusatzfahrer",
    description: "Eine weitere Person darf das Fahrzeug fahren.",
    pricePerDay: 8,
  },
  {
    id: "kindersitz",
    name: "Kindersitz",
    description: "Für Kinder von 9 bis 36 kg, fertig montiert.",
    pricePerDay: 6,
  },
  {
    id: "auslandsfahrt",
    name: "Auslandsfahrten",
    description: "Fahrten in alle EU-Nachbarländer freigeschaltet.",
    pricePerDay: 5,
  },
  {
    id: "freikilometer",
    name: "Unbegrenzte Kilometer",
    description: "Fahren ohne Kilometerlimit – ideal für lange Strecken.",
    pricePerDay: 9,
  },
];

/** Uhrzeiten in 30-Minuten-Schritten von 07:00 bis 21:00 Uhr */
export const timeSlots: string[] = Array.from({ length: 29 }, (_, index) => {
  const minutes = 7 * 60 + index * 30;
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  const rest = String(minutes % 60).padStart(2, "0");
  return `${hours}:${rest}`;
});

export function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function toDate(date: string, time: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time))
    return null;
  const parsed = new Date(`${date}T${time}:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/** Miettage: jede angefangenen 24 Stunden zählen als ein Tag. 0 = ungültiger Zeitraum. */
export function rentalDays(
  fromDate: string,
  fromTime: string,
  toDateValue: string,
  toTime: string,
) {
  const from = toDate(fromDate, fromTime);
  const to = toDate(toDateValue, toTime);
  if (!from || !to || to <= from) return 0;
  return Math.ceil((to.getTime() - from.getTime()) / (24 * 60 * 60 * 1000));
}

const euro = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const euroCents = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
});

export function formatEuro(amount: number, withCents = false) {
  return (withCents ? euroCents : euro).format(amount);
}

const dateFormat = new Intl.DateTimeFormat("de-DE", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatDate(date: string) {
  const parsed = toDate(date, "12:00");
  return parsed ? dateFormat.format(parsed) : "–";
}

/** Datum im Format JJJJ-MM-TT um eine Anzahl Tage verschieben. */
export function shiftDateValue(value: string, days: number) {
  const parsed = toDate(value, "12:00");
  return parsed ? toDateInputValue(addDays(parsed, days)) : "";
}

/** Demo-Buchungsnummer – im echten Betrieb vergibt sie der Server. */
export function createBookingNumber() {
  return `HERM-${Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, "X")}`;
}

/* ---------- Mindestalter und Führerschein ---------- */

/** Unter 18 Jahren fährt niemand, auch nicht mit Aufpreis. */
export const absoluteMinAge = 18;

/** Um so viele Monate darf ein Zusatzfahrer gegen Aufpreis unter den Vorgaben liegen. */
export const waiverMonths = 12;

/**
 * Aufpreis je Freigabe (Alter oder Führerschein): 220 € je 5 Miettage,
 * bei Mieten unter 5 Tagen pauschal 220 €.
 * ANNAHME: Längere Mieten werden anteilig gerechnet (44 € je Tag) – bitte bestätigen.
 */
export function waiverFee(days: number) {
  return days <= 5 ? 220 : Math.round((days * 220) / 5);
}

function parts(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  return match ? match.slice(1).map(Number) : null;
}

/** Volle Monate zwischen zwei Datumsangaben (JJJJ-MM-TT). */
export function monthsBetween(from: string, on: string) {
  const a = parts(from);
  const b = parts(on);
  if (!a || !b) return 0;
  return (b[0] - a[0]) * 12 + (b[1] - a[1]) - (b[2] < a[2] ? 1 : 0);
}

/** Alter in vollen Jahren am Stichtag. */
export function ageOn(birthDate: string, on: string) {
  return Math.floor(monthsBetween(birthDate, on) / 12);
}
