import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Cog,
  Fuel,
  Users,
  Zap,
} from "lucide-react";
import { formatEuro } from "@/lib/booking";
import type { Vehicle } from "@/lib/fleet";
import { CarIllustration } from "./car-illustration";

export function VehicleSpecs({ vehicle }: { vehicle: Vehicle }) {
  const DriveIcon = vehicle.drive === "Elektro" ? Zap : Fuel;
  const specs = [
    { icon: Users, label: `${vehicle.seats} Sitze` },
    { icon: BriefcaseBusiness, label: `${vehicle.bags} Koffer` },
    { icon: Cog, label: vehicle.transmission },
    { icon: DriveIcon, label: vehicle.drive },
  ];

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
      {specs.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-2">
          <Icon
            aria-hidden
            className="size-4 shrink-0 text-forest-500"
            strokeWidth={2}
          />
          {label}
        </li>
      ))}
    </ul>
  );
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <article className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-float">
      <div className="relative bg-gradient-to-b from-sand-100 to-sand-50 px-6 pt-6 pb-2">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-sand-200 bg-white px-3 py-1 text-xs font-semibold text-muted">
            {vehicle.category}
          </span>
          {vehicle.drive === "Elektro" && (
            <span className="inline-flex items-center gap-1 rounded-full bg-mint-100 px-3 py-1 text-xs font-semibold text-forest-600">
              <Zap aria-hidden className="size-3" strokeWidth={2.5} /> Elektro
            </span>
          )}
        </div>
        <CarIllustration
          body={vehicle.body}
          color={vehicle.color}
          className="mx-auto mt-2 w-full max-w-[19rem] transition duration-500 group-hover:translate-x-1.5"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold tracking-tight">
          {vehicle.name}
        </h3>
        <p className="mt-0.5 text-sm text-subtle">oder ähnlich</p>
        <p className="mt-3 text-[0.9375rem] leading-snug text-muted">
          {vehicle.highlight}
        </p>

        <div className="my-5 h-px bg-sand-200" />
        <VehicleSpecs vehicle={vehicle} />

        <div className="mt-auto flex items-end justify-between gap-3 pt-6">
          <p className="leading-tight whitespace-nowrap">
            <span className="block text-xs text-subtle">ab</span>
            <span className="font-display text-2xl font-extrabold tracking-tight">
              {formatEuro(vehicle.pricePerDay)}
            </span>
            <span className="text-sm text-muted"> / Tag</span>
          </p>
          <Link
            href={`/buchen?fahrzeug=${vehicle.id}`}
            className="btn btn-primary h-11 px-4"
            aria-label={`${vehicle.name} buchen`}
          >
            Buchen <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
