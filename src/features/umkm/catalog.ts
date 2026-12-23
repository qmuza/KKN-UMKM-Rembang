import type { Umkm } from "@/features/umkm/types";

export const ALL_CATEGORIES = "Semua";

type CatalogFilter = { query: string; category: string };

export function listCategories(data: Umkm[]) {
  const categories = new Set(data.map((item) => item.kategori));
  return [ALL_CATEGORIES, ...[...categories].toSorted((a, b) => a.localeCompare(b, "id"))];
}

export function filterCatalog(data: Umkm[], { query, category }: CatalogFilter) {
  const keyword = query.trim().toLowerCase();

  return data.filter((item) => {
    if (category !== ALL_CATEGORIES && item.kategori !== category) return false;

    return [item.nama, item.deskripsi, item.alamat, item.kategori].some((value) =>
      value?.toLowerCase().includes(keyword),
    );
  });
}
