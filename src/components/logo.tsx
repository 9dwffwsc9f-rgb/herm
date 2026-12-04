/** Wortmarke: breit und schwer gesetzt. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-block text-[1.5rem] leading-none font-black tracking-[-0.03em] uppercase [font-stretch:125%] ${className}`}
    >
      Herm
    </span>
  );
}
