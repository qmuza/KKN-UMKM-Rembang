import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cn } from "cn";

import { Typography } from "@/components/ui/typography";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import type { Umkm } from "@/features/umkm/types";

type UmkmCardProps = {
  umkm: Umkm;
  isActive: boolean;
  onSelect: (id: string) => void;
};

export function UmkmCard({ umkm, isActive, onSelect }: UmkmCardProps) {
  return (
    <article
      className={cn(
        "relative min-w-0 p-4 transition-colors duration-150 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-inset",
        isActive ? "bg-muted" : "hover:bg-elevated",
      )}
    >
      <div className="relative aspect-3/2 overflow-hidden rounded-lg border">
        <UmkmPhoto umkm={umkm} sizes="(max-width: 640px) 100vw, 360px" />
      </div>
      <Typography variant="h3" clamp={1} className="mt-3">
        <ButtonPrimitive
          aria-pressed={isActive}
          onClick={() => onSelect(umkm.id)}
          className="text-left outline-none after:absolute after:inset-0"
        >
          {umkm.nama}
        </ButtonPrimitive>
      </Typography>
      <Typography variant="caption" clamp="truncate" className="mt-0.5">
        {[umkm.kategori, umkm.alamat].filter(Boolean).join(" · ")}
      </Typography>
      {umkm.deskripsi && (
        <Typography variant="body" clamp={2} className="mt-2">
          {umkm.deskripsi}
        </Typography>
      )}
    </article>
  );
}
