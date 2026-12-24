import Link from "next/link";

import { GridFrame } from "@/components/grid-frame";
import { Typography } from "@/components/ui/typography";
import { UmkmLinks } from "@/features/umkm/components/umkm-links";
import { UmkmMap } from "@/features/umkm/components/umkm-map";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import { getCoordinates } from "@/features/umkm/lib/location";
import type { Umkm } from "@/features/umkm/types";

/** The page of one business. */
export function UmkmProfile({ umkm }: { umkm: Umkm }) {
  return (
    <GridFrame className="lg:grid-cols-2">
      <div>
        <div className="relative aspect-3/2 overflow-hidden">
          <UmkmPhoto
            umkm={umkm}
            loading="eager"
            sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-col items-start gap-6 p-6 sm:p-8">
        <Link href="/#katalog" className="text-muted-foreground hover:underline">
          Kembali ke katalog
        </Link>
        <div className="max-w-full space-y-2">
          <Typography variant="h1" className="break-words">
            {umkm.nama}
          </Typography>
          <Typography variant="muted" className="break-words">
            {[umkm.kategori, umkm.alamat].filter(Boolean).join(" · ")}
          </Typography>
        </div>
        {umkm.deskripsi && (
          <Typography className="max-w-full break-words whitespace-pre-line">
            {umkm.deskripsi}
          </Typography>
        )}
        <div className="flex w-full max-w-sm flex-wrap gap-2">
          <UmkmLinks umkm={umkm} />
        </div>
      </div>

      {getCoordinates(umkm) && (
        <div className="h-72 lg:col-span-2 lg:h-96">
          <UmkmMap umkm={[umkm]} selectedId={umkm.id} />
        </div>
      )}
    </GridFrame>
  );
}
