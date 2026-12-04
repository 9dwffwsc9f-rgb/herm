import { CalendarDays, MapPin } from "lucide-react";
import { CarIllustration } from "@/components/car-illustration";
import {
  formatDate,
  formatEuro,
  type Extra,
  type Protection,
  type Station,
} from "@/lib/booking";
import type { Vehicle } from "@/lib/fleet";

export type Quote = {
  days: number;
  vehicleTotal: number;
  protectionTotal: number;
  extraTotals: { extra: Extra; total: number }[];
  total: number;
};

export function BookingSummary({
  vehicle,
  station,
  fromDate,
  fromTime,
  toDate,
  toTime,
  protection,
  quote,
}: {
  vehicle?: Vehicle;
  station: Station;
  fromDate: string;
  fromTime: string;
  toDate: string;
  toTime: string;
  protection: Protection;
  quote: Quote;
}) {
  const hasPeriod = quote.days > 0;

  return (
    <aside aria-label="Ihre Buchung" className="card overflow-hidden">
      <div className="bg-gradient-to-b from-sand-100 to-sand-50 px-6 pt-5 pb-3">
        <h2 className="text-[0.8125rem] font-semibold tracking-[0.14em] text-muted uppercase">
          Ihre Buchung
        </h2>
        {vehicle ? (
          <>
            <CarIllustration
              body={vehicle.body}
              color={vehicle.color}
              className="mx-auto mt-1 w-full max-w-[15rem]"
            />
            <p className="font-display text-lg font-bold tracking-tight">
              {vehicle.name}
            </p>
            <p className="text-sm text-subtle">
              {vehicle.category} · oder ähnlich
            </p>
          </>
        ) : (
          <p className="mt-3 pb-2 text-[0.9375rem] text-muted">
            Noch kein Fahrzeug gewählt.
          </p>
        )}
      </div>

      <div className="space-y-5 p-6">
        <ul className="space-y-3 text-[0.9375rem]">
          <li className="flex gap-3">
            <MapPin
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-forest-500"
            />
            <span>
              <span className="block font-semibold">{station.name}</span>
              <span className="text-sm text-muted">{station.address}</span>
            </span>
          </li>
          <li className="flex gap-3">
            <CalendarDays
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-forest-500"
            />
            {hasPeriod ? (
              <span>
                <span className="block">
                  <span className="font-semibold">{formatDate(fromDate)}</span>,{" "}
                  {fromTime} Uhr
                </span>
                <span className="block">
                  <span className="font-semibold">{formatDate(toDate)}</span>,{" "}
                  {toTime} Uhr
                </span>
              </span>
            ) : (
              <span className="text-muted">Zeitraum noch offen</span>
            )}
          </li>
        </ul>

        {vehicle && hasPeriod && (
          <>
            <dl className="space-y-2.5 border-t border-sand-200 pt-5 text-[0.9375rem]">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">
                  {quote.days} {quote.days === 1 ? "Tag" : "Tage"} ×{" "}
                  {formatEuro(vehicle.pricePerDay)}
                </dt>
                <dd className="font-medium tabular-nums">
                  {formatEuro(quote.vehicleTotal)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Schutz „{protection.name}“</dt>
                <dd className="font-medium tabular-nums">
                  {quote.protectionTotal
                    ? formatEuro(quote.protectionTotal)
                    : "inklusive"}
                </dd>
              </div>
              {quote.extraTotals.map(({ extra, total }) => (
                <div key={extra.id} className="flex justify-between gap-4">
                  <dt className="text-muted">{extra.name}</dt>
                  <dd className="font-medium tabular-nums">
                    {formatEuro(total)}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex items-end justify-between gap-4 border-t border-sand-200 pt-5">
              <div>
                <p className="font-display font-bold tracking-tight">
                  Gesamtpreis
                </p>
                <p className="text-xs text-subtle">
                  inkl. MwSt. · Zahlung bei Abholung
                </p>
              </div>
              <p className="font-display text-3xl font-extrabold tracking-tight tabular-nums">
                {formatEuro(quote.total)}
              </p>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
