import { cn } from "cn";

/** The logo: a market awning in three stripes. src/app/icon.svg holds the same paths. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 20" aria-hidden="true" className={cn("shrink-0", className)}>
      <path className="fill-primary" d="M6.6 1H12l-1.6 13a5.2 5.2 0 0 1-10.3 0c0-.7.2-1.3.4-2Z" />
      <path className="fill-glow" d="M13 1h6l1.6 13a4.6 5.2 0 0 1-9.2 0Z" />
      <path className="fill-primary" d="M20 1h5.4l6.1 11c.2.7.4 1.3.4 2a5.2 5.2 0 0 1-10.3 0Z" />
    </svg>
  );
}
