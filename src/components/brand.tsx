import { Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

export function Brand({ name }: { name: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <HugeiconsIcon icon={Store01Icon} aria-hidden="true" className="size-4" strokeWidth={2} />
      </span>
      <span className="truncate font-medium tracking-tight">{name}</span>
    </span>
  );
}
