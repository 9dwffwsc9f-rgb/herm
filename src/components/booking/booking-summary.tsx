import { VehicleImage } from "@/components/vehicle-image";
import {
  formatDate,
  formatEuro,
  type Extra,
  type Protection,
  type Station,
} from "@/lib/booking";
import type { Category } from "@/lib/fleet";

export type Quote = {
  days: number;
  vehicleTotal: number;
  protectionTotal: number;
  extraTotals: { extra: Extra; total: number }[];
  total: number;
};

export function BookingSummary({
  category,
  station,
  fromDate,
  fromTime,
  toDate,
  toTime,
  protection,
  quote,
}: {
  category?: Category;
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
    <aside aria-label="Ihre Buchung" className="bg-panel p-6">
      <h2 className="text-lg font-bold">Ihre Buchung</h2>

      {category ? (
        <div className="mt-3 border-b border-line pb-5">
          <VehicleImage
            vehicle={category.vehicle}
            sizes="17rem"
            className="w-full max-w-[17rem]"
          />
          <p className="mt-2 font-bold">{category.name}</p>
          <p className="text-sm text-muted">
            {category.modelLabel} · {category.vehicle.ps} PS
          </p>
        </div>
      ) : (
        <p className="mt-3 border-b border-line pb-5 text-[0.9375rem] text-muted">
          Noch keine Klasse gewählt.
        </p>
      )}

      <dl className="space-y-4 py-5 text-[0.9375rem]">
        <div>
          <dt className="text-sm text-muted">Station</dt>
          <dd className="font-semibold">{station.name}</dd>
          <dd className="text-muted">{station.address}</dd>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-muted">Abholung</dt>
            <dd className="font-semibold">
              {hasPeriod ? formatDate(fromDate) : "offen"}
            </dd>
            {hasPeriod && <dd className="text-muted">{fromTime} Uhr</dd>}
          </div>
          <div>
            <dt className="text-sm text-muted">Rückgabe</dt>
            <dd className="font-semibold">
              {hasPeriod ? formatDate(toDate) : "offen"}
            </dd>
            {hasPeriod && <dd className="text-muted">{toTime} Uhr</dd>}
          </div>
        </div>
      </dl>

      {category && hasPeriod && (
        <>
          <dl className="space-y-2 border-t border-line py-5 text-[0.9375rem]">
            <div className="flex justify-between gap-4">
              <dt>
                {quote.days} {quote.days === 1 ? "Tag" : "Tage"} ×{" "}
                {formatEuro(category.pricePerDay)}
              </dt>
              <dd className="tabular-nums">{formatEuro(quote.vehicleTotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Schutz „{protection.name}“</dt>
              <dd className="tabular-nums">
                {quote.protectionTotal
                  ? formatEuro(quote.protectionTotal)
                  : "inklusive"}
              </dd>
            </div>
            {quote.extraTotals.map(({ extra, total }) => (
              <div key={extra.id} className="flex justify-between gap-4">
                <dt>{extra.name}</dt>
                <dd className="tabular-nums">{formatEuro(total)}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-end justify-between gap-4 border-t-2 border-ink pt-4">
            <div>
              <p className="font-bold">Gesamtpreis</p>
              <p className="text-sm text-muted">
                inkl. MwSt., Zahlung bei Abholung
              </p>
            </div>
            <p className="figure text-4xl leading-none">
              {formatEuro(quote.total)}
            </p>
          </div>
        </>
      )}
    </aside>
  );
}
