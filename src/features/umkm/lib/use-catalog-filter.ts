import { useEffect, useRef } from "react";

import { ALL_CATEGORIES, filterCatalog, listCategories } from "@/features/umkm/lib/catalog";
import type { Umkm } from "@/features/umkm/types";
import { createRememberedState } from "@/lib/remembered-state";

const [useQuery] = createRememberedState("");
const [useCategory] = createRememberedState(ALL_CATEGORIES);

function syncCatalogUrl(query: string, category: string) {
  const url = new URL(window.location.href);
  const trimmed = query.trim();

  if (trimmed) url.searchParams.set("q", trimmed);
  else url.searchParams.delete("q");

  if (category && category !== ALL_CATEGORIES) url.searchParams.set("kategori", category);
  else url.searchParams.delete("kategori");

  const next = `${url.pathname}${url.search}${url.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (next !== current) window.history.replaceState(null, "", next);
}

export function useCatalogFilter(data: Umkm[]) {
  const [query, setQueryState] = useQuery();
  const [savedCategory, setCategoryState] = useCategory();
  const initializedFromUrl = useRef(false);

  // Hydrate initial filter from shareable URL query params (?q=...&kategori=...) once on mount.
  useEffect(() => {
    if (initializedFromUrl.current) return;
    initializedFromUrl.current = true;
    const params = new URLSearchParams(window.location.search);
    const urlQuery = params.get("q");
    const urlCategory = params.get("kategori");
    if (urlQuery !== null) setQueryState(urlQuery);
    if (urlCategory) setCategoryState(urlCategory);
  }, [setQueryState, setCategoryState]);

  // The remembered category disappears with its last business.
  const categories = listCategories(data);
  const category = categories.includes(savedCategory) ? savedCategory : ALL_CATEGORIES;

  function setQuery(next: string) {
    setQueryState(next);
    syncCatalogUrl(next, category);
  }

  function setCategory(next: string) {
    setCategoryState(next);
    syncCatalogUrl(query, next);
  }

  function reset() {
    setQueryState("");
    setCategoryState(ALL_CATEGORIES);
    syncCatalogUrl("", ALL_CATEGORIES);
  }

  return {
    query,
    setQuery,
    category,
    setCategory,
    reset,
    categories,
    filtered: filterCatalog(data, { query, category }),
  };
}
