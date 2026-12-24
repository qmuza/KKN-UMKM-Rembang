import { cn } from "cn";
import Link from "next/link";

import { Skeleton } from "@/components/ui/skeleton";
import { Typography } from "@/components/ui/typography";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import type { Umkm } from "@/features/umkm/types";

type UmkmCardProps = {
  /** Omit while loading. */
  umkm?: Umkm;
  isActive: boolean;
  onSelect: (id: string) => void;
};

/**
 * A click shows the business on the map. A new tab opens its page, and so does the keyboard, because
 * the details on the map are many tab stops away from the card.
 */
function isPlainPointerClick(event: React.MouseEvent) {
  return event.detail > 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

export function UmkmCard({ umkm, isActive, onSelect }: UmkmCardProps) {
  return (
    <article
      className={cn(
        "relative flex min-w-0 gap-4 p-4 transition-colors duration-150 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-inset sm:flex-col sm:gap-3",
        isActive ? "bg-muted" : "hover:bg-elevated active:bg-muted",
      )}
    >
      <div className="relative size-24 shrink-0 overflow-hidden rounded-lg border sm:aspect-3/2 sm:h-auto sm:w-full">
        {umkm ? (
          <UmkmPhoto umkm={umkm} sizes="(min-width: 640px) 360px, 96px" />
        ) : (
          <Skeleton className="size-full" />
        )}
      </div>
      {umkm ? (
        <div className="min-w-0">
          <Typography variant="h3" as="h2" clamp={2}>
            <Link
              href={`/umkm/${umkm.slug}`}
              prefetch={false}
              aria-current={isActive}
              onClick={(event) => {
                if (!isPlainPointerClick(event)) return;
                event.preventDefault();
                onSelect(umkm.id);
              }}
              className="outline-none after:absolute after:inset-0"
            >
              {umkm.nama}
            </Link>
          </Typography>
          <Typography variant="caption" clamp="truncate" className="mt-0.5">
            {[umkm.kategori, umkm.alamat].filter(Boolean).join(" · ")}
          </Typography>
          {umkm.deskripsi && (
            <Typography variant="body" clamp={2} className="mt-1.5 sm:mt-2">
              {umkm.deskripsi}
            </Typography>
          )}
        </div>
      ) : (
        <div className="min-w-0 flex-1 space-y-2 py-1">
          <Skeleton className="h-4 w-3/5" />
          <Skeleton className="h-3 w-4/5" />
          <Skeleton className="h-3.5 w-full" />
        </div>
      )}
    </article>
  );
}
