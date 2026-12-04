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
      <PageHeader title={title} />
      <section className="container-page py-12 sm:py-16">
        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed">
            Diese Website befindet sich im Aufbau. Vor der Veröffentlichung
            stehen hier:
          </p>
          <ul className="mt-6 border-t border-ink">
            {items.map((item) => (
              <li key={item} className="border-b border-line py-4 text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
