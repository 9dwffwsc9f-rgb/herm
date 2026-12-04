export function PageHeader({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-forest-950 text-white">
      <div aria-hidden className="hero-glow absolute inset-0 opacity-70" />
      <div aria-hidden className="grid-lines absolute inset-0" />
      <div className="container-page animate-rise relative py-14 sm:py-20">
        <p className="text-[0.8125rem] font-semibold tracking-[0.14em] text-mint-300 uppercase">
          {eyebrow}
        </p>
        <h1 className="h-display mt-3 max-w-3xl text-4xl sm:text-6xl">
          {title}
        </h1>
        {text && (
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            {text}
          </p>
        )}
      </div>
    </section>
  );
}
