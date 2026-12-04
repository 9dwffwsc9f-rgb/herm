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

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`h-10 cursor-pointer rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition ${
        active
          ? "border-forest-800 bg-forest-800 text-white"
          : "border-sand-200 bg-white text-muted hover:border-sand-300 hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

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
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Fahrzeugklasse"
          className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {(["Alle", ...categories] as const).map((item) => (
            <Chip
              key={item}
              active={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </Chip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Chip
            active={automaticOnly}
            onClick={() => setAutomaticOnly((value) => !value)}
          >
            Automatik
          </Chip>
          <Chip
            active={electricOnly}
            onClick={() => setElectricOnly((value) => !value)}
          >
            Elektro
          </Chip>
          <select
            aria-label="Sortierung"
            className="field h-10 w-auto rounded-full text-sm font-semibold"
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
      </div>

      <p aria-live="polite" className="mt-8 text-sm text-muted">
        {vehicles.length} {vehicles.length === 1 ? "Fahrzeug" : "Fahrzeuge"}
      </p>

      {vehicles.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      ) : (
        <div className="card mt-4 px-8 py-16 text-center">
          <h2 className="font-display text-xl font-bold">
            Kein Fahrzeug passt zu dieser Auswahl
          </h2>
          <p className="mt-2 text-muted">
            Mit weniger Filtern finden Sie sicher etwas Passendes.
          </p>
          <button type="button" onClick={reset} className="btn btn-ghost mt-6">
            Filter zurücksetzen
          </button>
        </div>
      )}
    </div>
  );
}
