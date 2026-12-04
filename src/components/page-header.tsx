export function PageHeader({ title, text }: { title: string; text?: string }) {
  return (
    <section className="border-b border-line">
      <div className="container-page pt-12 pb-10 sm:pt-16 sm:pb-12">
        <h1 className="display max-w-4xl text-5xl sm:text-7xl">{title}</h1>
        {text && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
