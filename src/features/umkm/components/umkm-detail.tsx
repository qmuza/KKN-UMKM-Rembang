import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { ShareUmkmButton } from "@/features/umkm/components/share-umkm-button";
import { UmkmLinks } from "@/features/umkm/components/umkm-links";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import type { Umkm } from "@/features/umkm/types";

type UmkmDetailProps = {
  umkm: Umkm;
  distanceLabel?: string | null;
  onClose: () => void;
};

export function UmkmDetail({ umkm, distanceLabel, onClose }: UmkmDetailProps) {
  return (
    <div>
      <div className="flex items-start gap-4">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border">
          <UmkmPhoto umkm={umkm} sizes="64px" />
        </div>
        <div className="min-w-0 flex-1">
          <Typography variant="h3" as="h2" clamp={2}>
            {umkm.nama}
          </Typography>
          <div className="mt-0.5 tabular-nums">
            <Typography variant="caption" clamp={2}>
              {[umkm.kategori, umkm.alamat, distanceLabel].filter(Boolean).join(" · ")}
            </Typography>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <ShareUmkmButton nama={umkm.nama} slug={umkm.slug} kategori={umkm.kategori} compact />
          <Button variant="ghost" size="icon-sm" aria-label="Tutup detail" onClick={onClose}>
            <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" strokeWidth={2} />
          </Button>
        </div>
      </div>

      {umkm.deskripsi && (
        <Typography variant="body" clamp={3} className="mt-4">
          {umkm.deskripsi}
        </Typography>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <UmkmLinks umkm={umkm} />
        <Button variant="outline" className="flex-1" render={<Link href={`/umkm/${umkm.slug}`} />}>
          Lihat selengkapnya
        </Button>
      </div>
    </div>
  );
}
