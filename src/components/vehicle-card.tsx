import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatEuro } from "@/lib/booking";
import type { Vehicle } from "@/lib/fleet";
import { CarIllustration } from "./car-illustration";

/** Kennwerte als eine ruhige Textzeile statt Icon-Raster. */
export function vehicleFacts(vehicle: Vehicle) {
  return [
    `${vehicle.seats} Sitze`,
    `${vehicle.bags} Koffer`,
    vehicle.transmission,
    vehicle.drive,
  ].join(" · ");
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link
      href={`/buchen?fahrzeug=${vehicle.id}`}
      className="group flex flex-col"
      aria-label={`${vehicle.name} buchen, ab ${formatEuro(vehicle.pricePerDay)} pro Tag`}
    >
      <div className="relative bg-panel px-4 pt-9 pb-4">
        <span className="absolute top-3 left-3 text-xs font-semibold tracking-wide text-muted uppercase">
          {vehicle.category}
        </span>
        <CarIllustration
          body={vehicle.body}
          className="mx-auto w-full max-w-[22rem]"
        />
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <h3 className="text-lg leading-snug font-bold">
          {vehicle.name}{" "}
          <span className="text-sm font-normal text-muted">oder ähnlich</span>
        </h3>
        <p className="mt-1 text-sm text-muted">{vehicleFacts(vehicle)}</p>
        <div className="mt-auto flex items-baseline justify-between gap-4 border-b border-line pt-4 pb-4 group-hover:border-ink">
          <p className="whitespace-nowrap">
            <span className="text-sm text-muted">ab </span>
            <span className="figure text-[1.75rem] leading-none">
              {formatEuro(vehicle.pricePerDay)}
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
