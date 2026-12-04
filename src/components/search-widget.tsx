"use client";

import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight } from "lucide-react";
import {
  rentalDays,
  shiftDateValue,
  stations,
  timeSlots,
  toDateInputValue,
} from "@/lib/booking";

const subscribe = () => () => {};

/** Das heutige Datum gibt es erst im Browser – beim Vorrendern bleibt es leer. */
function useToday() {
  return useSyncExternalStore(
    subscribe,
    () => toDateInputValue(new Date()),
    () => "",
  );
}

/** Suchmaske auf der Startseite – übergibt Station und Zeitraum an den Buchungsablauf. */
export function SearchWidget() {
  const router = useRouter();
  const today = useToday();
  const [station, setStation] = useState(stations[0].id);
  const [chosenFrom, setFromDate] = useState("");
  const [fromTime, setFromTime] = useState("10:00");
  const [chosenTo, setToDate] = useState("");
  const [toTime, setToTime] = useState("10:00");
  const [error, setError] = useState("");

  // Vorbelegung: morgen bis in vier Tagen, solange nichts anderes gewählt ist.
  const fromDate = chosenFrom || shiftDateValue(today, 1);
  const toDate = chosenTo || shiftDateValue(today, 4);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (rentalDays(fromDate, fromTime, toDate, toTime) < 1) {
      setError("Die Rückgabe muss nach der Abholung liegen.");
      return;
    }
    const params = new URLSearchParams({
      station,
      von: fromDate,
      vonZeit: fromTime,
      bis: toDate,
      bisZeit: toTime,
    });
    router.push(`/buchen?${params}`);
  }

  return (
    <form
      onSubmit={submit}
      aria-label="Mietwagen suchen"
      className="rounded-[1.75rem] bg-white p-5 text-ink shadow-float ring-1 ring-forest-950/5 sm:p-6"
    >
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr_auto] lg:items-end">
        <div>
          <label htmlFor="search-station" className="field-label">
            Abholung &amp; Rückgabe
          </label>
          <select
            id="search-station"
            className="field"
            value={station}
            onChange={(event) => setStation(event.target.value)}
          >
            {stations.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="field-label">Abholdatum</legend>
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
          <legend className="field-label">Rückgabedatum</legend>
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

        <button type="submit" className="btn btn-primary w-full lg:w-auto">
          Fahrzeuge zeigen <ArrowRight aria-hidden className="size-4" />
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}
