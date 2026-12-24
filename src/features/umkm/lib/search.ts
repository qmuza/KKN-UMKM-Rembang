import type { Umkm } from "@/features/umkm/types";

/** Whether a business mentions the query in its name, description, address or category. */
export function matchesSearch(umkm: Umkm, query: string) {
  const keyword = query.trim().toLowerCase();

  return [umkm.nama, umkm.deskripsi, umkm.alamat, umkm.kategori].some((value) =>
    value?.toLowerCase().includes(keyword),
  );
}
