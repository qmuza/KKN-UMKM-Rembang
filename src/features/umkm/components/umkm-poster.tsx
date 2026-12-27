"use client";

import {
  ArrowLeft01Icon,
  Copy01Icon,
  Download01Icon,
  PrinterIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import type { Umkm } from "@/features/umkm/types";

type UmkmPosterProps = {
  umkm: Pick<Umkm, "nama" | "slug" | "kategori" | "alamat" | "kontak">;
  canonicalUrl: string;
  qrDataUrl: string;
  qrSvg: string;
};

function handlePrint() {
  window.print();
}

/** Printable A4/A5 QR poster for stall owners. Always uses a light paper surface so scans work. */
export function UmkmPoster({ umkm, canonicalUrl, qrDataUrl, qrSvg }: UmkmPosterProps) {
  function handleDownloadSvg() {
    const blob = new Blob([qrSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `qr-${umkm.slug}.svg`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      toast.success("Tautan disalin");
    } catch {
      toast.error("Gagal menyalin tautan");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-4 px-4 py-5 sm:px-0 print:max-w-none print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
        <Button
          variant="ghost"
          size="sm"
          icon={<HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden="true" strokeWidth={2} />}
          render={<Link href={`/umkm/${umkm.slug}`} />}
        >
          Kembali
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            icon={<HugeiconsIcon icon={Copy01Icon} aria-hidden="true" strokeWidth={1.75} />}
            onClick={handleCopyLink}
          >
            Salin tautan
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            icon={<HugeiconsIcon icon={Download01Icon} aria-hidden="true" strokeWidth={1.75} />}
            onClick={handleDownloadSvg}
          >
            Unduh SVG
          </Button>
          <Button
            type="button"
            size="sm"
            icon={<HugeiconsIcon icon={PrinterIcon} aria-hidden="true" strokeWidth={1.75} />}
            onClick={handlePrint}
          >
            Cetak poster
          </Button>
        </div>
      </div>

      {/* Forced light paper surface so dark mode never inverts printed QR codes. */}
      <article className="mx-auto flex w-full max-w-lg flex-col justify-between overflow-hidden rounded-xl poster-paper p-6 shadow-sm sm:poster-sheet sm:p-8 print:poster-print print:max-w-none print:rounded-none print:border-0 print:p-16 print:shadow-none">
        <div className="flex items-center justify-between gap-2 border-b poster-divider pb-3">
          <span className="shrink-0 text-sm font-semibold tracking-tight poster-brand">
            {siteConfig.appName}
          </span>
          <span className="max-w-48 truncate rounded-full poster-pill px-3 py-1 text-xs font-medium">
            {umkm.kategori}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-5 py-4 text-center">
          <div className="w-full min-w-0 space-y-1.5 break-words">
            <Typography variant="h1" clamp={3}>
              {umkm.nama}
            </Typography>
            {umkm.alamat && (
              <div className="line-clamp-2 text-sm break-words poster-muted">{umkm.alamat}</div>
            )}
          </div>

          <div className="rounded-2xl poster-qr-frame p-4">
            <Image
              src={qrDataUrl}
              alt={`Kode QR ${umkm.nama}`}
              width={220}
              height={220}
              unoptimized
              className="size-48 sm:size-56"
            />
          </div>

          <div className="space-y-1">
            <Typography variant="h3" as="p">
              Pindai untuk buka katalog
            </Typography>
            <div className="text-xs poster-muted">
              Lihat informasi usaha di katalog {siteConfig.villageFullName}.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t poster-divider pt-3 text-xs poster-muted">
          <span>{siteConfig.villageFullName}</span>
          {umkm.kontak && <span className="tabular-nums">{umkm.kontak}</span>}
        </div>
      </article>
    </div>
  );
}
