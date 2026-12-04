"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleCheckBig,
  Info,
  Pencil,
} from "lucide-react";
import { CarIllustration } from "@/components/car-illustration";
import { VehicleSpecs } from "@/components/vehicle-card";
import {
  addDays,
  createBookingNumber,
  extras,
  formatDate,
  formatEuro,
  getStation,
  protections,
  rentalDays,
  stations,
  timeSlots,
  toDateInputValue,
  type Protection,
} from "@/lib/booking";
import { fleet, getVehicle } from "@/lib/fleet";
import { BookingSummary, type Quote } from "./booking-summary";

const stepLabels = [
  "Zeitraum",
  "Fahrzeug",
  "Extras",
  "Ihre Daten",
  "Übersicht",
];

type Driver = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  note: string;
};

const emptyDriver: Driver = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthDate: "",
  note: "",
};

const isDate = (value: string | null): value is string =>
  !!value && /^\d{4}-\d{2}-\d{2}$/.test(value);
const asTime = (value: string | null) =>
  value && timeSlots.includes(value) ? value : "10:00";

export function BookingWizard() {
  const params = useSearchParams();
  const top = useRef<HTMLDivElement>(null);

  const [today] = useState(() => toDateInputValue(new Date()));
  const [stationId, setStationId] = useState(
    () => getStation(params.get("station"))?.id ?? stations[0].id,
  );
  const [fromDate, setFromDate] = useState(() => {
    const value = params.get("von");
    return isDate(value) ? value : toDateInputValue(addDays(new Date(), 1));
  });
  const [toDate, setToDate] = useState(() => {
    const value = params.get("bis");
    return isDate(value) ? value : toDateInputValue(addDays(new Date(), 4));
  });
  const [fromTime, setFromTime] = useState(() => asTime(params.get("vonZeit")));
  const [toTime, setToTime] = useState(() => asTime(params.get("bisZeit")));
  const [vehicleId, setVehicleId] = useState(
    () => getVehicle(params.get("fahrzeug"))?.id ?? "",
  );
  const [protectionId, setProtectionId] = useState<Protection["id"]>("basis");
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [driver, setDriver] = useState<Driver>(emptyDriver);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [bookingNumber, setBookingNumber] = useState("");

  // Wer mit gültigem Zeitraum von der Startseite kommt, landet direkt bei der Fahrzeugwahl.
  const [step, setStep] = useState(() => {
    const cameWithPeriod =
      isDate(params.get("von")) &&
      isDate(params.get("bis")) &&
      rentalDays(
        params.get("von")!,
        asTime(params.get("vonZeit")),
        params.get("bis")!,
        asTime(params.get("bisZeit")),
      ) > 0;
    return cameWithPeriod ? 1 : 0;
  });
  const [maxStep, setMaxStep] = useState(step);

  const vehicle = getVehicle(vehicleId);
  const station = getStation(stationId) ?? stations[0];
  const protection =
    protections.find((item) => item.id === protectionId) ?? protections[0];
  const days = rentalDays(fromDate, fromTime, toDate, toTime);

  const extraTotals = extras
    .filter((extra) => extraIds.includes(extra.id))
    .map((extra) => ({ extra, total: extra.pricePerDay * days }));
  const vehicleTotal = (vehicle?.pricePerDay ?? 0) * days;
  const protectionTotal = protection.pricePerDay * days;
  const quote: Quote = {
    days,
    vehicleTotal,
    protectionTotal,
    extraTotals,
    total:
      vehicleTotal +
      protectionTotal +
      extraTotals.reduce((sum, item) => sum + item.total, 0),
  };

  function goTo(next: number) {
    top.current?.scrollIntoView({ block: "start" });
    // Ohne gültigen Zeitraum geht es nicht weiter als bis Schritt 1.
    if (next > 0 && days < 1) {
      setStep(0);
      return setError("Die Rückgabe muss nach der Abholung liegen.");
    }
    setError("");
    setStep(next);
    setMaxStep((value) => Math.max(value, next));
  }

  function submitStep(event: React.FormEvent) {
    event.preventDefault();
    if (step === 0) {
      if (fromDate < today)
        return setError("Das Abholdatum liegt in der Vergangenheit.");
      if (days < 1)
        return setError("Die Rückgabe muss nach der Abholung liegen.");
      // Fahrzeug schon über die Flottenseite gewählt? Dann direkt zu den Extras.
      return goTo(vehicle && maxStep < 1 ? 2 : 1);
    }
    if (step === 1 && !vehicle)
      return setError("Bitte wählen Sie ein Fahrzeug aus.");
    if (step === 4) {
      // Demo: Hier würde die Buchung an den Server gehen und die Zahlung starten.
      setBookingNumber(createBookingNumber());
      top.current?.scrollIntoView({ block: "start" });
      return;
    }
    goTo(step + 1);
  }

  function selectVehicle(id: string) {
    setVehicleId(id);
    goTo(2);
  }

  function toggleExtra(id: string) {
    setExtraIds((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );
  }

  function updateDriver(field: keyof Driver) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setDriver((value) => ({ ...value, [field]: event.target.value }));
  }

  const summary = (
    <BookingSummary
      vehicle={vehicle}
      station={station}
      fromDate={fromDate}
      fromTime={fromTime}
      toDate={toDate}
      toTime={toTime}
      protection={protection}
      quote={quote}
    />
  );

  /* ---------- Bestätigung ---------- */
  if (bookingNumber) {
    return (
      <div ref={top} className="container-page scroll-mt-24 py-12 sm:py-16">
        <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
          <div className="card animate-rise p-8 sm:p-10">
            <span className="grid size-14 place-items-center rounded-2xl bg-mint-100 text-forest-600">
              <CircleCheckBig aria-hidden className="size-7" />
            </span>
            <h1 className="h-display mt-6 text-3xl sm:text-4xl">
              Vielen Dank, {driver.firstName}!
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              Ihre Reservierung ist eingegangen. Die Bestätigung senden wir an{" "}
              <span className="font-semibold text-ink">{driver.email}</span>.
            </p>
            <dl className="mt-8 rounded-2xl bg-sand-50 p-5 ring-1 ring-sand-200">
              <dt className="text-sm text-muted">Buchungsnummer</dt>
              <dd className="font-display text-2xl font-extrabold tracking-tight">
                {bookingNumber}
              </dd>
            </dl>
            <h2 className="mt-8 font-display text-lg font-bold tracking-tight">
              So geht es weiter
            </h2>
            <ol className="mt-3 space-y-2.5 text-muted">
              {[
                `Kommen Sie am ${formatDate(fromDate)} um ${fromTime} Uhr zur Station ${station.name}.`,
                "Bringen Sie Führerschein, Ausweis und eine Karte für die Kaution mit.",
                "Sie zahlen bei der Abholung – dann gehört der Schlüssel Ihnen.",
              ].map((text, index) => (
                <li key={text} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-forest-900 text-xs font-bold text-mint-300">
                    {index + 1}
                  </span>
                  {text}
                </li>
              ))}
            </ol>
            <p className="mt-8 flex gap-3 rounded-2xl bg-mint-50 p-4 text-sm leading-relaxed text-forest-700 ring-1 ring-mint-200">
              <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
              Dies ist eine Demo des Buchungsablaufs. Es wurde keine echte
              Buchung ausgelöst, keine E-Mail versendet und nichts gespeichert.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-primary">
                Zur Startseite
              </Link>
              <Link href="/flotte" className="btn btn-ghost">
                Flotte ansehen
              </Link>
            </div>
          </div>
          {summary}
        </div>
      </div>
    );
  }

  /* ---------- Schritte ---------- */
  return (
    <div ref={top} className="container-page scroll-mt-24 py-8 sm:py-12">
      {/* Fortschritt */}
      <nav aria-label="Buchungsschritte">
        <p className="text-sm font-semibold text-muted sm:hidden">
          Schritt {step + 1} von {stepLabels.length} ·{" "}
          <span className="text-ink">{stepLabels[step]}</span>
        </p>
        <div
          aria-hidden
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-sand-200 sm:hidden"
        >
          <div
            className="h-full rounded-full bg-forest-600 transition-all duration-300"
            style={{ width: `${((step + 1) / stepLabels.length) * 100}%` }}
          />
        </div>
        <ol className="hidden items-center gap-3 sm:flex">
          {stepLabels.map((label, index) => {
            const done = index < step;
            const current = index === step;
            const reachable = index <= maxStep && !current;
            return (
              <li
                key={label}
                className="flex flex-1 items-center gap-3 last:flex-none"
              >
                <button
                  type="button"
                  disabled={!reachable}
                  aria-current={current ? "step" : undefined}
                  onClick={() => goTo(index)}
                  className={`flex items-center gap-2.5 rounded-full py-1 pr-3 pl-1 text-sm font-semibold whitespace-nowrap transition ${
                    reachable ? "cursor-pointer hover:bg-sand-100" : ""
                  } ${current ? "text-ink" : done ? "text-forest-600" : "text-subtle"}`}
                >
                  <span
                    className={`grid size-8 place-items-center rounded-full text-[0.8125rem] font-bold ${
                      current
                        ? "bg-forest-800 text-white"
                        : done
                          ? "bg-mint-100 text-forest-600"
                          : "bg-sand-100 text-subtle ring-1 ring-sand-200"
                    }`}
                  >
                    {done ? (
                      <Check aria-hidden className="size-4" strokeWidth={3} />
                    ) : (
                      index + 1
                    )}
                  </span>
                  {label}
                </button>
                {index < stepLabels.length - 1 && (
                  <span
                    aria-hidden
                    className={`h-px flex-1 ${done ? "bg-forest-500" : "bg-sand-200"}`}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-start">
        <form onSubmit={submitStep} className="min-w-0">
          {/* Schritt 1: Zeitraum */}
          {step === 0 && (
            <section className="card animate-rise p-6 sm:p-8">
              <h1 className="h-display text-3xl">Wann und wo geht es los?</h1>
              <p className="mt-2 text-muted">
                Abholung und Rückgabe erfolgen an derselben Station.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="station" className="field-label">
                    Station
                  </label>
                  <select
                    id="station"
                    className="field"
                    value={stationId}
                    onChange={(event) => setStationId(event.target.value)}
                  >
                    {stations.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} – {item.address}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-sm text-subtle">
                    Geöffnet: {station.hours}
                  </p>
                </div>
                <fieldset>
                  <legend className="field-label">Abholung</legend>
                  <div className="grid grid-cols-[1fr_6.5rem] gap-2">
                    <input
                      type="date"
                      aria-label="Abholdatum"
                      className="field"
                      required
                      min={today}
                      value={fromDate}
                      onChange={(event) => {
                        setFromDate(event.target.value);
                        setError("");
                      }}
                    />
                    <select
                      aria-label="Abholzeit"
                      className="field"
                      value={fromTime}
                      onChange={(event) => setFromTime(event.target.value)}
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="field-label">Rückgabe</legend>
                  <div className="grid grid-cols-[1fr_6.5rem] gap-2">
                    <input
                      type="date"
                      aria-label="Rückgabedatum"
                      className="field"
                      required
                      min={fromDate || today}
                      value={toDate}
                      onChange={(event) => {
                        setToDate(event.target.value);
                        setError("");
                      }}
                    />
                    <select
                      aria-label="Rückgabezeit"
                      className="field"
                      value={toTime}
                      onChange={(event) => setToTime(event.target.value)}
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </fieldset>
              </div>
              {days > 0 && (
                <p className="mt-6 inline-flex rounded-full bg-mint-100 px-4 py-2 text-sm font-semibold text-forest-700">
                  Mietdauer: {days} {days === 1 ? "Tag" : "Tage"}
                </p>
              )}
            </section>
          )}

          {/* Schritt 2: Fahrzeug */}
          {step === 1 && (
            <section className="animate-rise">
              <h1 className="h-display text-3xl">
                Welches Fahrzeug darf es sein?
              </h1>
              <p className="mt-2 text-muted">
                {fleet.length} Fahrzeuge verfügbar · {formatDate(fromDate)} bis{" "}
                {formatDate(toDate)}
              </p>
              <ul className="mt-6 space-y-4">
                {[...fleet]
                  .sort((a, b) => a.pricePerDay - b.pricePerDay)
                  .map((item) => {
                    const selected = item.id === vehicleId;
                    return (
                      <li
                        key={item.id}
                        className={`card grid items-center gap-x-6 gap-y-4 p-5 transition sm:grid-cols-[11rem_1fr_auto] sm:p-6 ${
                          selected
                            ? "border-forest-600 ring-2 ring-forest-600"
                            : "hover:border-sand-300"
                        }`}
                      >
                        <CarIllustration
                          body={item.body}
                          color={item.color}
                          className="mx-auto w-full max-w-[13rem]"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold tracking-wider text-subtle uppercase">
                            {item.category}
                          </p>
                          <h2 className="font-display text-xl font-bold tracking-tight">
                            {item.name}{" "}
                            <span className="text-sm font-normal text-subtle">
                              oder ähnlich
                            </span>
                          </h2>
                          <div className="mt-3 max-w-xs">
                            <VehicleSpecs vehicle={item} />
                          </div>
                        </div>
                        <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                          <p className="leading-tight sm:text-right">
                            <span className="font-display text-2xl font-extrabold tracking-tight">
                              {formatEuro(item.pricePerDay)}
                            </span>
                            <span className="text-sm text-muted"> / Tag</span>
                            <span className="block text-sm text-subtle">
                              gesamt {formatEuro(item.pricePerDay * days)}
                            </span>
                          </p>
                          <button
                            type="button"
                            onClick={() => selectVehicle(item.id)}
                            className={`btn h-11 px-5 ${selected ? "btn-primary" : "btn-ghost"}`}
                          >
                            {selected ? (
                              <>
                                <Check
                                  aria-hidden
                                  className="size-4"
                                  strokeWidth={3}
                                />{" "}
                                Gewählt
                              </>
                            ) : (
                              "Auswählen"
                            )}
                          </button>
                        </div>
                      </li>
                    );
                  })}
              </ul>
            </section>
          )}

          {/* Schritt 3: Extras */}
          {step === 2 && (
            <section className="animate-rise space-y-6">
              <div className="card p-6 sm:p-8">
                <h1 className="h-display text-3xl">
                  Wie möchten Sie abgesichert sein?
                </h1>
                <p className="mt-2 text-muted">
                  Der Basisschutz ist immer dabei. Mit einem Paket senken Sie
                  die Selbstbeteiligung.
                </p>
                <fieldset className="mt-6 grid gap-4 md:grid-cols-3">
                  <legend className="sr-only">Schutzpaket</legend>
                  {protections.map((item) => (
                    <label
                      key={item.id}
                      className="relative flex cursor-pointer flex-col rounded-2xl border border-sand-200 bg-white p-5 transition hover:border-sand-300 has-checked:border-forest-600 has-checked:bg-mint-50 has-checked:ring-2 has-checked:ring-forest-600 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-mint-500"
                    >
                      <input
                        type="radio"
                        name="schutz"
                        className="peer sr-only"
                        checked={protectionId === item.id}
                        onChange={() => setProtectionId(item.id)}
                      />
                      <span className="absolute top-4 right-4 grid size-5 place-items-center rounded-full border border-sand-300 text-white peer-checked:border-forest-600 peer-checked:bg-forest-600">
                        <Check aria-hidden className="size-3" strokeWidth={4} />
                      </span>
                      <span className="font-display text-lg font-bold tracking-tight">
                        {item.name}
                      </span>
                      <span className="mt-1 text-sm font-semibold text-forest-600">
                        {item.deductible}
                      </span>
                      <ul className="mt-4 space-y-1.5 text-sm text-muted">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-2">
                            <Check
                              aria-hidden
                              className="mt-0.5 size-4 shrink-0 text-forest-500"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto block pt-5 font-display font-bold">
                        {item.pricePerDay
                          ? `+ ${formatEuro(item.pricePerDay)} / Tag`
                          : "Inklusive"}
                      </span>
                    </label>
                  ))}
                </fieldset>
              </div>

              <div className="card p-6 sm:p-8">
                <h2 className="h-display text-2xl">Extras</h2>
                <p className="mt-2 text-muted">
                  Optional – buchen Sie nur, was Sie wirklich brauchen.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {extras.map((extra) => (
                    <li key={extra.id}>
                      <label className="flex h-full cursor-pointer items-start gap-4 rounded-2xl border border-sand-200 bg-white p-5 transition hover:border-sand-300 has-checked:border-forest-600 has-checked:bg-mint-50 has-checked:ring-2 has-checked:ring-forest-600 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-mint-500">
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={extraIds.includes(extra.id)}
                          onChange={() => toggleExtra(extra.id)}
                        />
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border border-sand-300 text-white peer-checked:border-forest-600 peer-checked:bg-forest-600">
                          <Check
                            aria-hidden
                            className="size-3.5"
                            strokeWidth={4}
                          />
                        </span>
                        <span className="flex-1">
                          <span className="flex items-baseline justify-between gap-3">
                            <span className="font-display font-bold tracking-tight">
                              {extra.name}
                            </span>
                            <span className="text-sm font-semibold whitespace-nowrap text-forest-600">
                              + {formatEuro(extra.pricePerDay)} / Tag
                            </span>
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-muted">
                            {extra.description}
                          </span>
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Schritt 4: Fahrerdaten */}
          {step === 3 && (
            <section className="card animate-rise p-6 sm:p-8">
              <h1 className="h-display text-3xl">Wer fährt?</h1>
              <p className="mt-2 text-muted">
                Wir brauchen nur das Nötigste, um Ihr Fahrzeug zu reservieren.
              </p>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="field-label">
                    Vorname
                  </label>
                  <input
                    id="firstName"
                    className="field"
                    required
                    autoComplete="given-name"
                    value={driver.firstName}
                    onChange={updateDriver("firstName")}
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="field-label">
                    Nachname
                  </label>
                  <input
                    id="lastName"
                    className="field"
                    required
                    autoComplete="family-name"
                    value={driver.lastName}
                    onChange={updateDriver("lastName")}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">
                    E-Mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="field"
                    required
                    autoComplete="email"
                    placeholder="name@beispiel.de"
                    value={driver.email}
                    onChange={updateDriver("email")}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="field-label">
                    Telefon
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="field"
                    required
                    autoComplete="tel"
                    value={driver.phone}
                    onChange={updateDriver("phone")}
                  />
                </div>
                <div>
                  <label htmlFor="birthDate" className="field-label">
                    Geburtsdatum
                  </label>
                  <input
                    id="birthDate"
                    type="date"
                    className="field"
                    required
                    max={today}
                    autoComplete="bday"
                    value={driver.birthDate}
                    onChange={updateDriver("birthDate")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="note" className="field-label">
                    Anmerkungen{" "}
                    <span className="font-normal text-subtle">(optional)</span>
                  </label>
                  <textarea
                    id="note"
                    rows={3}
                    className="field"
                    placeholder="Zum Beispiel Flugnummer oder besondere Wünsche"
                    value={driver.note}
                    onChange={updateDriver("note")}
                  />
                </div>
              </div>
            </section>
          )}

          {/* Schritt 5: Übersicht */}
          {step === 4 && (
            <section className="animate-rise space-y-6">
              <div className="card p-6 sm:p-8">
                <h1 className="h-display text-3xl">Stimmt alles?</h1>
                <p className="mt-2 text-muted">
                  Prüfen Sie Ihre Angaben, bevor Sie reservieren.
                </p>
                <dl className="mt-6 divide-y divide-sand-200 border-y border-sand-200">
                  {[
                    {
                      step: 0,
                      term: "Zeitraum",
                      lines: [
                        `${formatDate(fromDate)}, ${fromTime} Uhr – ${formatDate(toDate)}, ${toTime} Uhr`,
                        station.name,
                      ],
                    },
                    {
                      step: 1,
                      term: "Fahrzeug",
                      lines: [vehicle ? `${vehicle.name} oder ähnlich` : "–"],
                    },
                    {
                      step: 2,
                      term: "Schutz & Extras",
                      lines: [
                        `Schutz „${protection.name}“ · ${protection.deductible}`,
                        extraTotals.length
                          ? extraTotals
                              .map((item) => item.extra.name)
                              .join(", ")
                          : "Keine Extras",
                      ],
                    },
                    {
                      step: 3,
                      term: "Fahrer",
                      lines: [
                        `${driver.firstName} ${driver.lastName}`,
                        `${driver.email} · ${driver.phone}`,
                      ],
                    },
                  ].map((row) => (
                    <div
                      key={row.term}
                      className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-5 sm:grid-cols-[9rem_1fr_auto]"
                    >
                      <dt className="font-display font-bold tracking-tight max-sm:col-span-2">
                        {row.term}
                      </dt>
                      <dd className="min-w-0 text-muted">
                        {row.lines.map((line) => (
                          <span key={line} className="block break-words">
                            {line}
                          </span>
                        ))}
                      </dd>
                      <dd>
                        <button
                          type="button"
                          onClick={() => goTo(row.step)}
                          aria-label={`${row.term} ändern`}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-forest-600 hover:bg-sand-100"
                        >
                          <Pencil aria-hidden className="size-3.5" /> Ändern
                        </button>
                      </dd>
                    </div>
                  ))}
                </dl>

                <label className="mt-6 flex cursor-pointer items-start gap-3 text-[0.9375rem] leading-relaxed">
                  <input
                    type="checkbox"
                    required
                    checked={accepted}
                    onChange={(event) => setAccepted(event.target.checked)}
                    className="mt-1 size-4 shrink-0 accent-forest-600"
                  />
                  <span>
                    Ich habe die{" "}
                    <Link
                      href="/info#konditionen"
                      target="_blank"
                      className="font-semibold underline underline-offset-2"
                    >
                      Mietbedingungen
                    </Link>{" "}
                    gelesen und bin einverstanden.
                  </span>
                </label>
              </div>

              <p className="flex gap-3 rounded-2xl bg-mint-50 p-4 text-sm leading-relaxed text-forest-700 ring-1 ring-mint-200">
                <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
                Bezahlt wird bei der Abholung an der Station. Die Online-Zahlung
                ist in dieser Demo noch nicht angebunden.
              </p>
            </section>
          )}

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 ring-1 ring-red-200"
            >
              {error}
            </p>
          )}

          {/* Navigation */}
          <div className="sticky bottom-0 z-10 -mx-5 mt-6 flex items-center justify-between gap-4 border-t border-sand-200 bg-sand-50/95 px-5 py-4 backdrop-blur sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                className="btn btn-ghost px-5"
              >
                <ArrowLeft aria-hidden className="size-4" />
                <span className="max-sm:sr-only">Zurück</span>
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-4">
              {vehicle && days > 0 && (
                <p className="text-right leading-tight lg:hidden">
                  <span className="block text-xs text-subtle">Gesamt</span>
                  <span className="font-display text-lg font-extrabold tabular-nums">
                    {formatEuro(quote.total)}
                  </span>
                </p>
              )}
              {step !== 1 || vehicle ? (
                <button type="submit" className="btn btn-primary">
                  {step === 4 ? "Jetzt reservieren" : "Weiter"}
                  <ArrowRight aria-hidden className="size-4" />
                </button>
              ) : null}
            </div>
          </div>
        </form>

        <div className="lg:sticky lg:top-24">{summary}</div>
      </div>
    </div>
  );
}
