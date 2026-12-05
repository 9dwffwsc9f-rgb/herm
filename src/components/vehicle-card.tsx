import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatEuro } from "@/lib/booking";
import { requirementText, type Vehicle } from "@/lib/fleet";
import { CarIllustration } from "./car-illustration";

/** Leistung und Höchstgeschwindigkeit als ruhige Textzeile. */
export function vehicleFacts(vehicle: Vehicle) {
  return `${vehicle.ps} PS · ${vehicle.vmax} km/h`;
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const { rentalClass } = vehicle;

  return (
    <Link
      href={`/buchen?fahrzeug=${vehicle.id}`}
      className="group flex flex-col"
      aria-label={`${vehicle.name} buchen, ab ${formatEuro(rentalClass.pricePerDay)} pro Tag`}
    >
      <div className="relative bg-panel px-4 pt-9 pb-4">
        <span className="absolute top-3 left-3 text-xs font-semibold tracking-wide text-muted uppercase">
          {rentalClass.name}
        </span>
        <CarIllustration
          body={vehicle.body}
          className="mx-auto w-full max-w-[22rem]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg leading-snug font-bold">{vehicle.name}</h3>
          <p className="figure shrink-0 text-lg">{vehicle.ps} PS</p>
        </div>
        <p className="mt-1 text-sm text-muted">
          {vehicle.vmax} km/h · {requirementText(rentalClass)}
        </p>
        <div className="mt-auto flex items-baseline justify-between gap-4 border-b border-line pt-4 pb-4 group-hover:border-ink">
          <p className="whitespace-nowrap">
            <span className="text-sm text-muted">ab </span>
            <span className="figure text-[1.75rem] leading-none">
              {formatEuro(rentalClass.pricePerDay)}
            </span>
            <span className="text-sm text-muted"> / Tag</span>
          </p>
          <p className="inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand">
            Buchen
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-150 group-hover:translate-x-1"
            />
          </p>
        </div>
      </div>
    </Link>
  );
}
