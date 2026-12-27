"use client";

import { PrinterIcon, Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import type { Umkm } from "@/features/umkm/types";

export type PosterSheetItem = {
  umkm: Pick<Umkm, "id" | "nama" | "slug" | "kategori" | "alamat" | "kontak">;
  qrDataUrl: string;
};

function handlePrint() {
  window.print();
}

/** Multi-card A4 print sheet (4 QR cards per page) for village-wide stall distribution. */
export function UmkmPosterSheet({ items }: { items: PosterSheetItem[] }) {
  if (items.length === 0) {
    return (
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <HugeiconsIcon icon={Store01Icon} aria-hidden="true" strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>Belum ada UMKM yang tayang</EmptyTitle>
          <EmptyDescription>
            Tayangkan UMKM terlebih dahulu untuk mencetak lembar poster QR.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="space-y-6 print:space-y-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Typography variant="muted">
          <span className="tabular-nums">{items.length}</span> kartu QR siap dicetak (4 kartu per
          halaman A4).
        </Typography>
        <Button
          type="button"
          icon={<HugeiconsIcon icon={PrinterIcon} aria-hidden="true" strokeWidth={1.75} />}
          onClick={handlePrint}
        >
          Cetak semua
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-4 print:p-6">
        {items.map(({ umkm, qrDataUrl }) => (
          <article
            key={umkm.id}
            className="flex min-w-0 break-inside-avoid flex-col justify-between gap-4 overflow-hidden rounded-xl poster-paper p-5 shadow-xs print:shadow-none"
          >
            <div className="flex items-center justify-between gap-2 border-b poster-divider pb-2.5">
              <span className="truncate text-xs font-semibold tracking-tight poster-brand">
                {siteConfig.headerBrand}
              </span>
              <span className="max-w-40 shrink-0 truncate rounded-full poster-pill px-2.5 py-0.5 text-xs font-medium">
                {umkm.kategori}
              </span>
            </div>

            <div className="flex w-full min-w-0 flex-col items-center gap-3 text-center">
              <div className="w-full min-w-0 space-y-0.5 break-words">
                <Typography variant="h3" as="h2" clamp={2}>
                  {umkm.nama}
                </Typography>
                {umkm.alamat && <div className="truncate text-xs poster-muted">{umkm.alamat}</div>}
              </div>

              <div className="rounded-xl poster-qr-frame p-2.5">
                <Image
                  src={qrDataUrl}
                  alt={`Kode QR ${umkm.nama}`}
                  width={148}
                  height={148}
                  unoptimized
                  className="size-36"
                />
              </div>

              <div className="text-xs font-medium">Pindai untuk buka katalog</div>
            </div>

            <div className="flex items-center justify-between gap-2 border-t poster-divider pt-2.5 text-xs poster-muted">
              <span className="truncate">{siteConfig.villageFullName}</span>
              {umkm.kontak && <span className="shrink-0 tabular-nums">{umkm.kontak}</span>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
