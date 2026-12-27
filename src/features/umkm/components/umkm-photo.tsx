import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

import { getCategoryIcon } from "@/features/umkm/lib/categories";
import { getPhotoUrl } from "@/features/umkm/lib/photo";
import type { Umkm } from "@/features/umkm/types";

type UmkmPhotoProps = {
  umkm: Umkm;
  sizes: string;
  /** Pass "eager" for the main photo of a page. */
  loading?: "eager" | "lazy";
};

/** Fills its parent, which sets the size and must be positioned. */
export function UmkmPhoto({ umkm, sizes, loading }: UmkmPhotoProps) {
  if (!umkm.foto_path) {
    return (
      <div className="flex h-full items-center justify-center bg-elevated bg-dots text-muted-foreground">
        <HugeiconsIcon
          icon={getCategoryIcon(umkm.kategori)}
          aria-hidden="true"
          className="size-1/5 min-h-6 min-w-6"
          strokeWidth={1.25}
        />
      </div>
    );
  }

  return (
    <Image
      src={getPhotoUrl(umkm.foto_path)}
      alt={`Foto ${umkm.nama}`}
      fill
      sizes={sizes}
      loading={loading}
      fetchPriority={loading === "eager" ? "high" : undefined}
      className="object-cover"
    />
  );
}
