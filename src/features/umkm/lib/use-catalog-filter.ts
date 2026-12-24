import { ALL_CATEGORIES, filterCatalog, listCategories } from "@/features/umkm/lib/catalog";
import type { Umkm } from "@/features/umkm/types";
import { useRememberedState } from "@/lib/use-remembered-state";

export function useCatalogFilter(data: Umkm[]) {
  const [query, setQuery] = useRememberedState("catalog-search", "");
  const [savedCategory, setCategory] = useRememberedState("catalog-category", ALL_CATEGORIES);

  // The remembered category disappears with its last business.
  const categories = listCategories(data);
  const category = categories.includes(savedCategory) ? savedCategory : ALL_CATEGORIES;

  return {
    query,
    setQuery,
    category,
    setCategory,
    categories,
    filtered: filterCatalog(data, { query, category }),
  };
}
