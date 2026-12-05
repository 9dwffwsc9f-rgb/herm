import { fleet, rentalClasses } from "@/lib/fleet";

/** Alle Klassen mit Modellen, Mindestalter und nötiger Führerscheindauer. */
export function ClassTable() {
  return (
    <div className="border-t border-ink">
      <div className="hidden grid-cols-[1.3fr_1.5fr_0.7fr_0.8fr] gap-6 border-b border-line py-3 text-sm font-semibold text-muted md:grid">
        <span>Klasse</span>
        <span>Modelle</span>
        <span>Mindestalter</span>
        <span>Führerschein seit</span>
      </div>
      {rentalClasses.map((item) => (
        <dl
          key={item.code}
          className="grid grid-cols-2 gap-x-6 gap-y-2 border-b border-line py-4 md:grid-cols-[1.3fr_1.5fr_0.7fr_0.8fr]"
        >
          <div className="col-span-2 md:col-span-1">
            <dt className="sr-only">Klasse</dt>
            <dd className="font-bold">
              {item.name}{" "}
              <span className="font-normal text-muted">({item.code})</span>
            </dd>
          </div>
          <div className="col-span-2 md:col-span-1">
            <dt className="sr-only">Modelle</dt>
            <dd className="text-muted">
              {fleet
                .filter((vehicle) => vehicle.rentalClass === item)
                .map((vehicle) => vehicle.name)
                .join(", ")}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted md:sr-only">Mindestalter</dt>
            <dd className="figure text-xl">{item.minAge} Jahre</dd>
          </div>
          <div>
            <dt className="text-sm text-muted md:sr-only">Führerschein seit</dt>
            <dd className="figure text-xl">
              {item.minLicenseMonths > 0
                ? `${item.minLicenseMonths} Monaten`
                : "egal"}
            </dd>
          </div>
        </dl>
      ))}
    </div>
  );
}
