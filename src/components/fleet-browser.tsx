"use client";

import { useState } from "react";
import { categories, fleet, type Category } from "@/lib/fleet";
import { VehicleCard } from "./vehicle-card";

type Sort = "preis-auf" | "preis-ab" | "sitze";

const sortLabels: Record<Sort, string> = {
  "preis-auf": "Preis aufsteigend",
  "preis-ab": "Preis absteigend",
  sitze: "Meiste Sitzplätze",
};

export function FleetBrowser() {
  const [category, setCategory] = useState<Category | "Alle">("Alle");
  const [automaticOnly, setAutomaticOnly] = useState(false);
  const [electricOnly, setElectricOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("preis-auf");

  const vehicles = fleet
    .filter((vehicle) => category === "Alle" || vehicle.category === category)
    .filter((vehicle) => !automaticOnly || vehicle.transmission === "Automatik")
    .filter((vehicle) => !electricOnly || vehicle.drive === "Elektro")
    .sort((a, b) => {
      if (sort === "preis-ab") return b.pricePerDay - a.pricePerDay;
      if (sort === "sitze")
        return b.seats - a.seats || a.pricePerDay - b.pricePerDay;
      return a.pricePerDay - b.pricePerDay;
    });

  function reset() {
    setCategory("Alle");
    setAutomaticOnly(false);
    setElectricOnly(false);
  }

  return (
    <div>
      {/* Fahrzeugklassen als Reiter */}
      <div
        role="group"
        aria-label="Fahrzeugklasse"
        className="-mx-5 flex gap-6 overflow-x-auto border-b border-line px-5 sm:mx-0 sm:px-0"
      >
        {(["Alle", ...categories] as const).map((item) => {
          const active = category === item;
          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(item)}
              className={`-mb-px cursor-pointer border-b-2 pt-1 pb-3 text-[0.9375rem] font-semibold whitespace-nowrap ${
                active
                  ? "border-ink text-ink"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.9375rem]">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-brand"
              checked={automaticOnly}
              onChange={(event) => setAutomaticOnly(event.target.checked)}
            />
            Nur Automatik
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-brand"
              checked={electricOnly}
              onChange={(event) => setElectricOnly(event.target.checked)}
            />
            Nur Elektro
          </label>
          <span aria-live="polite" className="text-muted">
            {vehicles.length} {vehicles.length === 1 ? "Fahrzeug" : "Fahrzeuge"}
          </span>
        </div>
        <select
          aria-label="Sortierung"
          className="field h-10 w-auto text-sm"
          value={sort}
          onChange={(event) => setSort(event.target.value as Sort)}
        >
          {Object.entries(sortLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {vehicles.length > 0 ? (
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="mt-8 bg-panel px-8 py-14">
          <h2 className="text-xl font-bold">
            In dieser Auswahl haben wir kein Fahrzeug.
          </h2>
          <button
            type="button"
            onClick={reset}
            className="btn btn-outline mt-5"
          >
            Filter zurücksetzen
          </button>
        </div>
      )}
    </div>
  );
}
