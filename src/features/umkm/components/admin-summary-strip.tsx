"use client";

import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cn } from "cn";

import { Skeleton } from "@/components/ui/skeleton";
import type { AdminView } from "@/features/umkm/lib/dashboard";

type SummaryCounts = {
  total: number;
  published: number;
  draft: number;
  incomplete: number;
};

type AdminSummaryStripProps = {
  /** Omit while loading so skeletons reserve the exact tile height. */
  summary?: SummaryCounts;
  activeView: AdminView;
  onSelectView: (view: AdminView) => void;
};

const tiles: { view: AdminView; label: string; key: keyof SummaryCounts }[] = [
  { view: "all", label: "Total UMKM", key: "total" },
  { view: "published", label: "Tayang", key: "published" },
  { view: "draft", label: "Draft", key: "draft" },
  { view: "incomplete", label: "Perlu dilengkapi", key: "incomplete" },
];

function countTone(view: AdminView, count: number) {
  if (count === 0) return "text-muted-foreground";
  if (view === "incomplete") return "text-warning";
  return "text-foreground";
}

/**
 * Compact 4-tile operational recap strip. Clicking a tile filters the table directly;
 * clicking an active non-"all" tile toggles back to "all".
 */
export function AdminSummaryStrip({ summary, activeView, onSelectView }: AdminSummaryStripProps) {
  return (
    <section
      aria-label="Ringkasan UMKM"
      aria-busy={!summary || undefined}
      className="grid grid-cols-2 overflow-hidden rounded-lg border bg-background lg:grid-cols-4"
    >
      {tiles.map(({ view, label, key }, index) => {
        const active = Boolean(summary) && activeView === view;
        const count = summary?.[key];

        return (
          <ButtonPrimitive
            key={view}
            type="button"
            disabled={!summary}
            aria-pressed={active}
            onClick={() => onSelectView(active && view !== "all" ? "all" : view)}
            className={cn(
              "flex min-h-18 min-w-0 flex-col items-start justify-between gap-1 px-4 py-3 text-left transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
              index % 2 === 1 && "border-l",
              index >= 2 && "max-lg:border-t",
              index > 0 && "lg:border-l",
              active ? "bg-muted" : "hover:bg-elevated",
            )}
          >
            <span className="text-xs font-medium text-muted-foreground">{label}</span>
            {count === undefined ? (
              <Skeleton className="h-6 w-10" />
            ) : (
              <span
                className={cn(
                  "font-heading text-xl font-semibold tracking-tight tabular-nums",
                  countTone(view, count),
                )}
              >
                {count.toLocaleString("id-ID")}
              </span>
            )}
          </ButtonPrimitive>
        );
      })}
    </section>
  );
}
