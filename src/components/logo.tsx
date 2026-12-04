export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-baseline font-display text-[1.6rem] leading-none font-extrabold tracking-[-0.06em] ${className}`}
    >
      herm
      <span
        aria-hidden
        className="ml-[0.08em] inline-block size-[0.22em] rounded-full bg-mint-400"
      />
    </span>
  );
}
