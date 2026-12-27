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
  isHovered?: boolean;
  /** Formatted distance ("240 m", "1,4 km"), appended inline so card height never shifts. */
  distanceLabel?: string | null;
  onSelect: (id: string) => void;
  onHover?: (id: string | null) => void;
};

function isPlainPointerClick(event: React.MouseEvent) {
  return event.detail > 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

function cardSurfaceClass(isActive: boolean, isHovered: boolean) {
  if (isActive) return "bg-muted";
  if (isHovered) return "bg-elevated";
  return "hover:bg-elevated active:bg-muted";
}

export function UmkmCard({
  umkm,
  isActive,
  isHovered = false,
  distanceLabel,
  onSelect,
  onHover,
}: UmkmCardProps) {
  const caption = umkm
    ? [umkm.kategori, umkm.alamat, distanceLabel].filter(Boolean).join(" · ")
    : "";

  return (
    <article
      data-umkm-id={umkm?.id}
      className={cn(
        "relative flex min-w-0 gap-4 p-4 transition-colors duration-150 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-inset sm:flex-col sm:gap-3",
        cardSurfaceClass(isActive, isHovered),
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
              aria-current={isActive ? "true" : undefined}
              onMouseEnter={() => onHover?.(umkm.id)}
              onMouseLeave={() => onHover?.(null)}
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
          <div className="mt-0.5 tabular-nums">
            <Typography variant="caption" clamp="truncate">
              {caption}
            </Typography>
          </div>
          {umkm.deskripsi && (
            <Typography variant="body" clamp={2} className="mt-1.5 sm:mt-2">
              {umkm.deskripsi}
            </Typography>
          )}
        </div>
      ) : (
        <div className="min-w-0 flex-1 space-y-2 py-0.5">
          <Skeleton className="h-4.5 w-3/5" />
          <Skeleton className="h-3.5 w-4/5" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      )}
    </article>
  );
}
