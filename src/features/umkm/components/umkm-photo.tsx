import { Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

import { getPhotoUrl } from "@/features/umkm/lib/photo";
import type { Umkm } from "@/features/umkm/types";

type UmkmPhotoProps = {
  umkm: Umkm;
  sizes: string;
};

/** Fills its parent, which sets the size and must be positioned. */
export function UmkmPhoto({ umkm, sizes }: UmkmPhotoProps) {
  if (!umkm.foto_path) {
    return (
      <div className="flex h-full items-center justify-center bg-muted text-muted-foreground">
        <HugeiconsIcon icon={Store01Icon} aria-hidden="true" className="size-1/4" strokeWidth={1} />
      </div>
    );
  }

  return (
    <Image
      src={getPhotoUrl(umkm.foto_path)}
      alt={`Foto ${umkm.nama}`}
      fill
      sizes={sizes}
      className="object-cover"
    />
  );
}
