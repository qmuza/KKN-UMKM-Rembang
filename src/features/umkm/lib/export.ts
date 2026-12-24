import { siteConfig } from "@/config/site";
import { getPhotoUrl } from "@/features/umkm/lib/photo";
import type { Umkm } from "@/features/umkm/types";

// The Swedish locale writes dates as 2026-12-24, which also sorts correctly as text.
const dayFormatter = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Jakarta" });

function toDay(date: Date) {
  return dayFormatter.format(date);
}

function header(value: string) {
  return { value, fontWeight: "bold" as const };
}

/** Downloads the records as an Excel file. Contacts stay text, so they keep their leading zero. */
export async function downloadUmkm(data: Umkm[]) {
  const { default: writeExcelFile } = await import("write-excel-file/browser");

  await writeExcelFile(data, {
    sheet: "UMKM",
    stickyRowsCount: 1,
    columns: [
      { header: header("Nama usaha"), width: 32, cell: (umkm) => umkm.nama },
      { header: header("Kategori"), width: 18, cell: (umkm) => umkm.kategori },
      { header: header("Deskripsi"), width: 48, cell: (umkm) => umkm.deskripsi },
      { header: header("Alamat"), width: 36, cell: (umkm) => umkm.alamat },
      { header: header("Nomor WhatsApp"), width: 18, cell: (umkm) => umkm.kontak },
      { header: header("Latitude"), width: 12, cell: (umkm) => umkm.latitude },
      { header: header("Longitude"), width: 12, cell: (umkm) => umkm.longitude },
      {
        header: header("Status"),
        width: 10,
        cell: (umkm) => (umkm.is_published ? "Tayang" : "Draft"),
      },
      {
        header: header("Foto"),
        width: 24,
        cell: (umkm) => umkm.foto_path && getPhotoUrl(umkm.foto_path),
      },
      {
        header: header("Diperbarui"),
        width: 12,
        cell: (umkm) => toDay(new Date(umkm.updated_at)),
      },
    ],
  }).toFile(`UMKM ${siteConfig.villageName} ${toDay(new Date())}.xlsx`);
}
