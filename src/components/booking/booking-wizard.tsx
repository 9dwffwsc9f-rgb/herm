"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { VehicleImage } from "@/components/vehicle-image";
import {
  absoluteMinAge,
  addDays,
  ageOn,
  createBookingNumber,
  extras,
  formatDate,
  formatEuro,
  getStation,
  monthsBetween,
  protections,
  rentalDays,
  stations,
  timeSlots,
  toDateInputValue,
  waiverFee,
  waiverMonths,
  type Protection,
} from "@/lib/booking";
import {
  categories,
  getCategory,
  licenseText,
  requirementText,
} from "@/lib/fleet";
import { BookingSummary, type Quote } from "./booking-summary";

const stepLabels = ["Zeitraum", "Klasse", "Extras", "Ihre Daten", "Übersicht"];

type Driver = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthDate: string;
  licenseDate: string;
  note: string;
};

const emptyDriver: Driver = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  birthDate: "",
  licenseDate: "",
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
  const [classCode, setClassCode] = useState(
    () => getCategory(params.get("klasse"))?.code ?? "",
  );
  const [protectionId, setProtectionId] = useState<Protection["id"]>("basis");
  const [extraIds, setExtraIds] = useState<string[]>([]);
  const [wantsAgeWaiver, setWantsAgeWaiver] = useState(false);
  const [wantsLicenseWaiver, setWantsLicenseWaiver] = useState(false);
  const [driver, setDriver] = useState<Driver>(emptyDriver);
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [bookingNumber, setBookingNumber] = useState("");

  // Wer mit gültigem Zeitraum von der Startseite kommt, landet direkt bei der Klassenwahl.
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

  const rentalClass = getCategory(classCode);
  const station = getStation(stationId) ?? stations[0];
  const protection =
    protections.find((item) => item.id === protectionId) ?? protections[0];
  const days = rentalDays(fromDate, fromTime, toDate, toTime);

  // Freigaben für jüngere Zusatzfahrer: nur wo die Klasse Spielraum lässt, nie unter 18.
  const reducedAge = rentalClass
    ? Math.max(absoluteMinAge, rentalClass.minAge - waiverMonths / 12)
    : absoluteMinAge;
  const reducedLicenseMonths = rentalClass
    ? Math.max(0, rentalClass.minLicenseMonths - waiverMonths)
    : 0;
  const canWaiveAge = !!rentalClass && reducedAge < rentalClass.minAge;
  const canWaiveLicense = !!rentalClass && rentalClass.minLicenseMonths > 0;
  const ageWaiver = canWaiveAge && wantsAgeWaiver;
  const licenseWaiver = canWaiveLicense && wantsLicenseWaiver;

  const dayPrice = rentalClass ? rentalClass.pricePerDay : 0;
  const extraTotals = [
    ...extras
      .filter((extra) => extraIds.includes(extra.id))
      .map((extra) => ({ extra, total: extra.pricePerDay * days })),
    ...(ageWaiver
      ? [
          {
            extra: {
              id: "freigabe-alter",
              name: `Zusatzfahrer ab ${reducedAge} Jahren`,
              description: "",
              pricePerDay: 0,
            },
            total: waiverFee(days),
          },
        ]
      : []),
    ...(licenseWaiver
      ? [
          {
            extra: {
              id: "freigabe-fuehrerschein",
              name: "Zusatzfahrer, kürzerer Führerscheinbesitz",
              description: "",
              pricePerDay: 0,
            },
            total: waiverFee(days),
          },
        ]
      : []),
  ];
  const vehicleTotal = dayPrice * days;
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
      // Klasse schon über die Flottenseite gewählt? Dann direkt zu den Extras.
      return goTo(rentalClass && maxStep < 1 ? 2 : 1);
    }
    if (step === 1 && !rentalClass)
      return setError("Bitte wählen Sie eine Fahrzeugklasse aus.");
    if (step === 3 && rentalClass) {
      // Der Hauptfahrer muss die Vorgaben der Klasse am Abholtag selbst erfüllen.
      if (ageOn(driver.birthDate, fromDate) < rentalClass.minAge)
        return setError(
          `Für die Klasse ${rentalClass.name} müssen Sie bei der Abholung mindestens ${rentalClass.minAge} Jahre alt sein. Bitte wählen Sie eine andere Klasse.`,
        );
      if (
        monthsBetween(driver.licenseDate, fromDate) <
        rentalClass.minLicenseMonths
      )
        return setError(
          `Für die Klasse ${rentalClass.name} brauchen Sie den Führerschein seit mindestens ${rentalClass.minLicenseMonths} Monaten. Bitte wählen Sie eine andere Klasse.`,
        );
    }
    if (step === 4) {
      // Demo: Hier würde die Buchung an den Server gehen und die Zahlung starten.
      setBookingNumber(createBookingNumber());
      top.current?.scrollIntoView({ block: "start" });
      return;
    }
    goTo(step + 1);
  }

  function selectClass(code: string) {
    setClassCode(code);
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
      category={rentalClass}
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
      <div ref={top} className="container-page scroll-mt-20 py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start lg:gap-14">
          <div>
            <p className="font-semibold text-brand">Reservierung eingegangen</p>
            <h1 className="display mt-3 text-5xl sm:text-7xl">
              Danke, {driver.firstName}.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Die Bestätigung schicken wir an{" "}
              <span className="font-semibold text-ink">{driver.email}</span>.
            </p>

            <dl className="mt-10 border-y-2 border-ink py-5">
              <dt className="text-sm font-semibold text-muted">
                Buchungsnummer
              </dt>
              <dd className="figure mt-1 text-4xl">{bookingNumber}</dd>
            </dl>

            <h2 className="mt-10 text-xl font-bold">So geht es weiter</h2>
            <ol className="mt-4 max-w-xl border-t border-line">
              {[
                `Kommen Sie am ${formatDate(fromDate)} um ${fromTime} Uhr zur Station ${station.name}.`,
                "Bringen Sie Führerschein, Ausweis und eine Karte für die Kaution mit.",
                "Sie bezahlen bei der Abholung und bekommen den Schlüssel.",
              ].map((text, index) => (
                <li key={text} className="flex gap-4 border-b border-line py-4">
                  <span className="figure w-4 text-xl text-brand">
                    {index + 1}
                  </span>
                  {text}
                </li>
              ))}
            </ol>

            <p className="mt-8 max-w-xl border-l-2 border-ink pl-4 text-sm leading-relaxed text-muted">
              Hinweis: Das ist eine Demo des Buchungsablaufs. Es wurde keine
              echte Buchung ausgelöst, keine E-Mail verschickt und nichts
              gespeichert.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="btn btn-primary">
                Zur Startseite
              </Link>
              <Link href="/flotte" className="btn btn-outline">
                Alle Klassen
              </Link>
            </div>
          </div>
          {summary}
        </div>
      </div>
    );
  }

  const optionClass =
    "relative flex cursor-pointer rounded-[3px] border border-[#bdbdb7] bg-white p-5 hover:border-ink has-checked:border-ink has-checked:shadow-[0_0_0_1px_var(--color-ink)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink";
  const markClass =
    "grid size-5 shrink-0 place-items-center border border-[#9a9a94] text-transparent peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white";

  /* ---------- Schritte ---------- */
  return (
    <div ref={top} className="scroll-mt-16">
      {/* Fortschritt */}
      <nav aria-label="Buchungsschritte" className="border-b border-line">
        <ol className="container-page flex gap-6 overflow-x-auto sm:gap-9">
          {stepLabels.map((label, index) => {
            const current = index === step;
            const reachable = index <= maxStep && !current;
            return (
              <li key={label} className={current ? "" : "max-sm:hidden"}>
                <button
                  type="button"
                  disabled={!reachable}
                  aria-current={current ? "step" : undefined}
                  onClick={() => goTo(index)}
                  className={`-mb-px flex items-baseline gap-2 border-b-2 py-4 text-[0.9375rem] whitespace-nowrap ${
                    current
                      ? "border-ink font-bold text-ink"
                      : reachable
                        ? "cursor-pointer border-transparent font-medium text-ink hover:border-ink/40"
                        : "border-transparent font-medium text-faint"
                  }`}
                >
                  <span className="figure">{index + 1}</span>
                  {label}
                </button>
              </li>
            );
          })}
          <li className="ml-auto self-center text-sm text-muted sm:hidden">
            Schritt {step + 1} von {stepLabels.length}
          </li>
        </ol>
      </nav>

      <div className="container-page grid gap-10 py-10 sm:py-14 lg:grid-cols-[1fr_22rem] lg:items-start lg:gap-14">
        <form onSubmit={submitStep} className="min-w-0">
          {/* Schritt 1: Zeitraum */}
          {step === 0 && (
            <section>
              <h1 className="display text-4xl sm:text-6xl">
                Wann brauchen Sie das Auto?
              </h1>
              <div className="mt-8 grid max-w-2xl gap-5 sm:grid-cols-2">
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
                  <p className="mt-2 text-sm text-muted">
                    Geöffnet {station.hours}. Abholung und Rückgabe an derselben
                    Station.
                  </p>
                </div>
                <fieldset>
                  <legend className="field-label">Abholung</legend>
                  <div className="grid grid-cols-[1fr_6.25rem] gap-2">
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
                  <div className="grid grid-cols-[1fr_6.25rem] gap-2">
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
                <p className="mt-6 text-[0.9375rem]">
                  Mietdauer:{" "}
                  <span className="font-bold">
                    {days} {days === 1 ? "Tag" : "Tage"}
                  </span>
                </p>
              )}
            </section>
          )}

          {/* Schritt 2: Fahrzeugklasse */}
          {step === 1 && (
            <section>
              <h1 className="display text-4xl sm:text-6xl">
                Fahrzeugklasse wählen
              </h1>
              <p className="mt-3 text-muted">
                {categories.length} Klassen frei vom {formatDate(fromDate)} bis{" "}
                {formatDate(toDate)}.
              </p>
              <ul className="mt-8 border-t border-ink">
                {[...categories]
                  .sort((a, b) => a.pricePerDay - b.pricePerDay)
                  .map((item) => {
                    const selected = item.code === classCode;
                    return (
                      <li
                        key={item.code}
                        className={`grid items-center gap-x-6 gap-y-3 border-b border-line py-5 sm:grid-cols-[12rem_1fr_auto] ${
                          selected ? "bg-brand-tint sm:-mx-4 sm:px-4" : ""
                        }`}
                      >
                        <VehicleImage
                          vehicle={item.vehicle}
                          sizes="13rem"
                          className="w-full max-w-[13rem]"
                        />
                        <div className="min-w-0">
                          <h2 className="text-lg font-bold">{item.name}</h2>
                          <p className="mt-1 text-[0.9375rem]">
                            {item.modelLabel}
                          </p>
                          <p className="mt-1 text-sm text-muted">
                            {item.vehicle.ps} PS · {item.vehicle.vmax} km/h
                          </p>
                          <p className="text-sm text-muted">
                            {requirementText(item)}
                          </p>
                        </div>
                        <div className="flex items-center justify-between gap-5 sm:justify-end">
                          <p className="leading-tight sm:text-right">
                            <span className="figure text-2xl">
                              {formatEuro(item.pricePerDay)}
                            </span>
                            <span className="text-sm text-muted"> / Tag</span>
                            <span className="block text-sm text-muted">
                              gesamt {formatEuro(item.pricePerDay * days)}
                            </span>
                          </p>
                          <button
                            type="button"
                            onClick={() => selectClass(item.code)}
                            className={`btn h-11 w-32 px-0 ${selected ? "btn-primary" : "btn-outline"}`}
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

          {/* Schritt 3: Schutz und Extras */}
          {step === 2 && (
            <section>
              <h1 className="display text-4xl sm:text-6xl">
                Schutz und Extras
              </h1>
              <p className="mt-3 max-w-xl text-muted">
                Vollkasko ist immer dabei. Mit einem Paket senken Sie die
                Selbstbeteiligung.
              </p>
              <fieldset className="mt-8 grid gap-3 md:grid-cols-3">
                <legend className="mb-3 text-lg font-bold">Schutzpaket</legend>
                {protections.map((item) => (
                  <label key={item.id} className={`${optionClass} flex-col`}>
                    <input
                      type="radio"
                      name="schutz"
                      className="peer sr-only"
                      checked={protectionId === item.id}
                      onChange={() => setProtectionId(item.id)}
                    />
                    <span
                      className={`${markClass} absolute top-5 right-5 rounded-full`}
                    >
                      <Check aria-hidden className="size-3" strokeWidth={4} />
                    </span>
                    <span className="pr-8 text-lg font-bold">{item.name}</span>
                    <span className="mt-1 text-sm font-semibold">
                      {item.deductible}
                    </span>
                    <ul className="mt-3 space-y-1 text-sm text-muted">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <span className="mt-auto block pt-5">
                      {item.pricePerDay ? (
                        <>
                          <span className="figure text-2xl">
                            + {formatEuro(item.pricePerDay)}
                          </span>
                          <span className="text-sm text-muted"> / Tag</span>
                        </>
                      ) : (
                        <span className="figure text-2xl">Inklusive</span>
                      )}
                    </span>
                  </label>
                ))}
              </fieldset>

              <fieldset className="mt-10">
                <legend className="mb-3 text-lg font-bold">Extras</legend>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {extras.map((extra) => (
                    <li key={extra.id}>
                      <label
                        className={`${optionClass} h-full items-start gap-4`}
                      >
                        <input
                          type="checkbox"
                          className="peer sr-only"
                          checked={extraIds.includes(extra.id)}
                          onChange={() => toggleExtra(extra.id)}
                        />
                        <span className={`${markClass} mt-0.5 rounded-[2px]`}>
                          <Check
                            aria-hidden
                            className="size-3.5"
                            strokeWidth={4}
                          />
                        </span>
                        <span className="flex-1">
                          <span className="flex items-baseline justify-between gap-3">
                            <span className="font-bold">{extra.name}</span>
                            <span className="text-sm font-semibold whitespace-nowrap">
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
              </fieldset>

              {(canWaiveAge || canWaiveLicense) && rentalClass && (
                <fieldset className="mt-10">
                  <legend className="mb-1 text-lg font-bold">
                    Jüngerer Zusatzfahrer
                  </legend>
                  <p className="mb-3 max-w-xl text-sm leading-relaxed text-muted">
                    Fährt jemand mit, der die Vorgaben dieser Klasse knapp nicht
                    erfüllt? Je Freigabe {formatEuro(waiverFee(5))} pro 5
                    Miettage, bei kürzeren Mieten pauschal. Als Hauptfahrer
                    müssen Sie die Vorgaben selbst erfüllen.
                  </p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {canWaiveAge && (
                      <li>
                        <label
                          className={`${optionClass} h-full items-start gap-4`}
                        >
                          <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={wantsAgeWaiver}
                            onChange={(event) =>
                              setWantsAgeWaiver(event.target.checked)
                            }
                          />
                          <span className={`${markClass} mt-0.5 rounded-[2px]`}>
                            <Check
                              aria-hidden
                              className="size-3.5"
                              strokeWidth={4}
                            />
                          </span>
                          <span className="flex-1">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="font-bold">
                                Unter {rentalClass.minAge} Jahren
                              </span>
                              <span className="text-sm font-semibold whitespace-nowrap">
                                + {formatEuro(waiverFee(days))}
                              </span>
                            </span>
                            <span className="mt-1 block text-sm leading-relaxed text-muted">
                              Zusatzfahrer ab {reducedAge} Jahren statt ab{" "}
                              {rentalClass.minAge}.
                            </span>
                          </span>
                        </label>
                      </li>
                    )}
                    {canWaiveLicense && (
                      <li>
                        <label
                          className={`${optionClass} h-full items-start gap-4`}
                        >
                          <input
                            type="checkbox"
                            className="peer sr-only"
                            checked={wantsLicenseWaiver}
                            onChange={(event) =>
                              setWantsLicenseWaiver(event.target.checked)
                            }
                          />
                          <span className={`${markClass} mt-0.5 rounded-[2px]`}>
                            <Check
                              aria-hidden
                              className="size-3.5"
                              strokeWidth={4}
                            />
                          </span>
                          <span className="flex-1">
                            <span className="flex items-baseline justify-between gap-3">
                              <span className="font-bold">
                                Kürzerer Führerscheinbesitz
                              </span>
                              <span className="text-sm font-semibold whitespace-nowrap">
                                + {formatEuro(waiverFee(days))}
                              </span>
                            </span>
                            <span className="mt-1 block text-sm leading-relaxed text-muted">
                              Zusatzfahrer: {licenseText(reducedLicenseMonths)}{" "}
                              statt seit {rentalClass.minLicenseMonths} Monaten.
                            </span>
                          </span>
                        </label>
                      </li>
                    )}
                  </ul>
                </fieldset>
              )}
            </section>
          )}

          {/* Schritt 4: Fahrerdaten */}
          {step === 3 && (
            <section>
              <h1 className="display text-4xl sm:text-6xl">Wer fährt?</h1>
              <p className="mt-3 max-w-xl text-muted">
                Bitte die Daten des Hauptfahrers.
                {rentalClass && (
                  <>
                    {" "}
                    Für die Klasse {rentalClass.name} gilt:{" "}
                    <span className="font-semibold text-ink">
                      {requirementText(rentalClass)}
                    </span>
                    .
                  </>
                )}
              </p>
              <div className="mt-8 grid max-w-2xl gap-5 sm:grid-cols-2">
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
                <div>
                  <label htmlFor="licenseDate" className="field-label">
                    Führerschein seit
                  </label>
                  <input
                    id="licenseDate"
                    type="date"
                    className="field"
                    required
                    max={today}
                    value={driver.licenseDate}
                    onChange={updateDriver("licenseDate")}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="note" className="field-label">
                    Anmerkungen{" "}
                    <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <textarea
                    id="note"
                    rows={3}
                    className="field"
                    placeholder="z. B. Flugnummer"
                    value={driver.note}
                    onChange={updateDriver("note")}
                  />
                </div>
              </div>
            </section>
          )}

          {/* Schritt 5: Übersicht */}
          {step === 4 && (
            <section>
              <h1 className="display text-4xl sm:text-6xl">Angaben prüfen</h1>
              <dl className="mt-8 border-t border-ink">
                {[
                  {
                    step: 0,
                    term: "Zeitraum",
                    lines: [
                      `${formatDate(fromDate)}, ${fromTime} Uhr bis ${formatDate(toDate)}, ${toTime} Uhr`,
                      station.name,
                    ],
                  },
                  {
                    step: 1,
                    term: "Fahrzeugklasse",
                    lines: rentalClass
                      ? [rentalClass.name, rentalClass.modelLabel]
                      : ["–"],
                  },
                  {
                    step: 2,
                    term: "Schutz und Extras",
                    lines: [
                      `Schutz „${protection.name}“, ${protection.deductible}`,
                      extraTotals.length
                        ? extraTotals.map((item) => item.extra.name).join(", ")
                        : "Keine Extras",
                    ],
                  },
                  {
                    step: 3,
                    term: "Hauptfahrer",
                    lines: [
                      `${driver.firstName} ${driver.lastName}`,
                      `${driver.email}, ${driver.phone}`,
                    ],
                  },
                ].map((row) => (
                  <div
                    key={row.term}
                    className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[11rem_1fr_auto]"
                  >
                    <dt className="font-bold max-sm:col-span-2">{row.term}</dt>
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
                        className="cursor-pointer text-sm font-semibold underline decoration-ink/25 underline-offset-4 hover:decoration-ink"
                      >
                        Ändern
                      </button>
                    </dd>
                  </div>
                ))}
              </dl>

              <label className="mt-8 flex cursor-pointer items-start gap-3 leading-relaxed">
                <input
                  type="checkbox"
                  required
                  checked={accepted}
                  onChange={(event) => setAccepted(event.target.checked)}
                  className="mt-1 size-4 shrink-0 accent-brand"
                />
                <span>
                  Ich habe die{" "}
                  <Link
                    href="/info#konditionen"
                    target="_blank"
                    className="font-semibold underline underline-offset-4"
                  >
                    Mietbedingungen
                  </Link>{" "}
                  gelesen und bin einverstanden.
                </span>
              </label>

              <p className="mt-6 max-w-xl border-l-2 border-ink pl-4 text-sm leading-relaxed text-muted">
                Bezahlt wird bei der Abholung an der Station. Die Online-Zahlung
                ist in dieser Demo noch nicht angebunden.
              </p>
            </section>
          )}

          {error && (
            <p
              role="alert"
              className="mt-6 border-l-2 border-red-700 pl-4 text-[0.9375rem] font-semibold text-red-700"
            >
              {error}
            </p>
          )}

          {/* Navigation */}
          <div className="sticky bottom-0 z-10 -mx-5 mt-10 flex items-center justify-between gap-4 border-t border-line bg-white px-5 py-4 sm:static sm:mx-0 sm:px-0 sm:pt-6 sm:pb-0">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                className="btn btn-outline px-4"
              >
                <ArrowLeft aria-hidden className="size-4" />
                <span className="max-sm:sr-only">Zurück</span>
              </button>
            ) : (
              <span />
            )}
            <div className="flex items-center gap-5">
              {rentalClass && days > 0 && (
                <p className="text-right leading-tight lg:hidden">
                  <span className="block text-xs text-muted">Gesamt</span>
                  <span className="figure text-2xl">
                    {formatEuro(quote.total)}
                  </span>
                </p>
              )}
              {step !== 1 || rentalClass ? (
                <button type="submit" className="btn btn-primary min-w-36">
                  {step === 4 ? "Jetzt reservieren" : "Weiter"}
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
