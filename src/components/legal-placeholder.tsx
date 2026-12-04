import { PageHeader } from "./page-header";

/** Platzhalterseite – die rechtlichen Texte müssen vor dem Livegang ergänzt werden. */
export function LegalPlaceholder({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <>
      <PageHeader eyebrow="Rechtliches" title={title} />
      <section className="container-page py-12 sm:py-16">
        <div className="card max-w-2xl p-8">
          <h2 className="font-display text-xl font-bold tracking-tight">
            Diese Seite ist in Arbeit
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Die Website befindet sich im Aufbau. Vor der Veröffentlichung werden
            hier folgende Angaben ergänzt:
          </p>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-muted">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
