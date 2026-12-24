import { ALL_CATEGORIES, filterCatalog, listCategories } from "@/features/umkm/lib/catalog";
import type { Umkm } from "@/features/umkm/types";
import { createRememberedState } from "@/lib/remembered-state";

const [useQuery] = createRememberedState("");
const [useCategory] = createRememberedState(ALL_CATEGORIES);

export function useCatalogFilter(data: Umkm[]) {
  const [query, setQuery] = useQuery();
  const [savedCategory, setCategory] = useCategory();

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
