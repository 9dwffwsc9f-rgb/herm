import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatEuro } from "@/lib/booking";
import { requirementText, type Category } from "@/lib/fleet";
import { VehicleImage } from "./vehicle-image";

export function CategoryCard({ category }: { category: Category }) {
  const { vehicle } = category;

  return (
    <Link
      href={`/buchen?klasse=${category.code}`}
      className="group flex flex-col"
      aria-label={`${category.name} buchen, ab ${formatEuro(category.pricePerDay)} pro Tag`}
    >
      <div className="relative bg-panel px-4 pt-9 pb-4">
        <span className="absolute top-3 left-3 text-xs font-semibold tracking-wide text-muted uppercase">
          {category.code}
        </span>
        {/* Feste Fläche im Format der Fotos, damit Karten mit Foto und Zeichnung gleich hoch sind. */}
        <div className="mx-auto flex aspect-[940/404] w-full max-w-[22rem] items-end">
          <VehicleImage
            vehicle={vehicle}
            sizes="(min-width: 640px) 22rem, 90vw"
            className="w-full"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-lg leading-snug font-bold">{category.name}</h3>
          <p className="figure shrink-0 text-lg">{vehicle.ps} PS</p>
        </div>
        <p className="mt-1 text-[0.9375rem]">{category.modelLabel}</p>
        <p className="mt-1 text-sm text-muted">
          {vehicle.vmax} km/h · {requirementText(category)}
        </p>
        <div className="mt-auto flex items-baseline justify-between gap-4 border-b border-line pt-4 pb-4 group-hover:border-ink">
          <p className="whitespace-nowrap">
            <span className="text-sm text-muted">ab </span>
            <span className="figure text-[1.75rem] leading-none">
              {formatEuro(category.pricePerDay)}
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
