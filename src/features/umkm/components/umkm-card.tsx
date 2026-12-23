import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import { cn } from "cn";

import { Badge } from "@/components/ui/badge";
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
        "relative min-w-0 p-4 transition-colors duration-150 has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-focus-visible:ring-inset sm:p-6",
        isActive ? "bg-accent" : "hover:bg-muted",
      )}
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-lg border">
        <UmkmPhoto umkm={umkm} sizes="(max-width: 640px) 100vw, 360px" />
      </div>
      <Badge variant="outline" className="mt-4 max-w-full">
        <span className="truncate">{umkm.kategori}</span>
      </Badge>
      <Typography variant="h3" clamp={1} className="mt-2">
        <ButtonPrimitive
          aria-pressed={isActive}
          onClick={() => onSelect(umkm.id)}
          className="text-left outline-none after:absolute after:inset-0"
        >
          {umkm.nama}
        </ButtonPrimitive>
      </Typography>
      <Typography variant="muted" clamp={2} className="mt-1 min-h-10">
        {umkm.deskripsi || "Belum ada deskripsi usaha."}
      </Typography>
      <div className="mt-3 flex items-center gap-1.5 text-muted-foreground">
        <HugeiconsIcon
          icon={Location01Icon}
          aria-hidden="true"
          className="size-4 shrink-0"
          strokeWidth={1.5}
        />
        <Typography variant="muted" clamp={1}>
          {umkm.alamat || "Alamat belum diisi"}
        </Typography>
      </div>
    </article>
  );
}
