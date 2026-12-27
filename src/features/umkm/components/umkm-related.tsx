import Link from "next/link";

import { GridFrame } from "@/components/grid-frame";
import { Typography } from "@/components/ui/typography";
import { UmkmPhoto } from "@/features/umkm/components/umkm-photo";
import type { Umkm } from "@/features/umkm/types";

type UmkmRelatedProps = {
  kategori: string;
  items: Umkm[];
};

/** Same-category discovery strip rendered below the detail map on `/umkm/[slug]`. */
export function UmkmRelated({ kategori, items }: UmkmRelatedProps) {
  if (items.length === 0) return null;

  return (
    <section aria-label={`Usaha lain di ${kategori}`} className="mt-8 space-y-4">
      <div className="px-4 sm:px-0">
        <Typography variant="h2" className="break-words">
          Usaha lain di {kategori}
        </Typography>
      </div>
      <GridFrame className="sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="relative flex min-w-0 flex-col gap-3 p-4 transition-colors duration-150 hover:bg-elevated has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-inset"
          >
            <div className="relative aspect-3/2 w-full overflow-hidden rounded-lg border">
              <UmkmPhoto
                umkm={item}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <div className="min-w-0">
              <Typography variant="h3" as="h3" clamp={2}>
                <Link
                  href={`/umkm/${item.slug}`}
                  className="outline-none after:absolute after:inset-0"
                >
                  {item.nama}
                </Link>
              </Typography>
              {item.alamat && (
                <Typography variant="caption" clamp="truncate" className="mt-0.5">
                  {item.alamat}
                </Typography>
              )}
            </div>
          </article>
        ))}
      </GridFrame>
    </section>
  );
}
