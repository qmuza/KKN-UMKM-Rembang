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
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-6 sm:px-6 print:max-w-none print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Button
          variant="ghost"
          size="sm"
          icon={<HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden="true" strokeWidth={2} />}
          render={<Link href={`/umkm/${umkm.slug}`} />}
        >
          Kembali ke halaman usaha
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
      <article className="mx-auto flex w-full max-w-lg flex-col justify-between overflow-hidden rounded-xl poster-paper p-6 shadow-sm sm:poster-sheet sm:p-12 print:poster-print print:max-w-none print:rounded-none print:border-0 print:p-16 print:shadow-none">
        <div className="flex items-center justify-between border-b poster-divider pb-4">
          <span className="text-sm font-semibold tracking-tight poster-brand">
            {siteConfig.appName}
          </span>
          <span className="rounded-full poster-pill px-3 py-1 text-xs font-medium">
            {umkm.kategori}
          </span>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center gap-6 py-6 text-center">
          <div className="max-w-full space-y-2 break-words">
            <Typography variant="h1">{umkm.nama}</Typography>
            {umkm.alamat && <div className="text-sm break-words poster-muted">{umkm.alamat}</div>}
          </div>

          <div className="rounded-2xl poster-qr-frame p-4">
            <Image
              src={qrDataUrl}
              alt={`Kode QR ${umkm.nama}`}
              width={240}
              height={240}
              unoptimized
              className="size-52 sm:size-60"
            />
          </div>

          <div className="space-y-1">
            <Typography variant="h3" as="p">
              Pindai untuk buka katalog
            </Typography>
            <div className="text-xs poster-muted">
              Lihat foto produk, kontak WhatsApp, dan petunjuk arah.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t poster-divider pt-4 text-xs poster-muted">
          <span>{siteConfig.villageFullName}</span>
          {umkm.kontak && <span className="tabular-nums">{umkm.kontak}</span>}
        </div>
      </article>
    </div>
  );
}
