import { searchUmkm } from "@/features/umkm/lib/search";
import type { Umkm } from "@/features/umkm/types";

export const ALL_CATEGORIES = "Semua";

type CatalogFilter = { query: string; category: string };

export function listCategories(data: Umkm[]) {
  const categories = new Set(data.map((item) => item.kategori));
  return [ALL_CATEGORIES, ...[...categories].toSorted((a, b) => a.localeCompare(b, "id"))];
}

export function filterCatalog(data: Umkm[], { query, category }: CatalogFilter) {
  const inCategory = data.filter(
    (item) => category === ALL_CATEGORIES || item.kategori === category,
  );
  return searchUmkm(inCategory, query);
}
