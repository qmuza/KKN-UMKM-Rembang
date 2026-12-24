import { cn } from "cn";

const node = "absolute size-3 rounded-xs border bg-background max-sm:hidden";

type GridFrameProps = {
  className?: string;
  children: React.ReactNode;
};

/** A hairline grid with a square node on each corner. Its children are the cells. */
export function GridFrame({ className, children }: GridFrameProps) {
  return (
    <div className="relative">
      <div className={cn("grid gap-px border bg-border *:bg-background", className)}>
        {children}
      </div>
      <span aria-hidden="true" className={cn(node, "-top-1.5 -left-1.5")} />
      <span aria-hidden="true" className={cn(node, "-top-1.5 -right-1.5")} />
      <span aria-hidden="true" className={cn(node, "-bottom-1.5 -left-1.5")} />
      <span aria-hidden="true" className={cn(node, "-right-1.5 -bottom-1.5")} />
    </div>
  );
}
