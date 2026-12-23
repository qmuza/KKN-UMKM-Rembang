import { expect, test } from "bun:test";

import { ALL_CATEGORIES, filterCatalog, listCategories } from "@/features/umkm/lib/catalog";
import { demoUmkm } from "@/features/umkm/lib/demo-data";

function search(query: string, category = ALL_CATEGORIES) {
  return filterCatalog(demoUmkm, { query, category }).map((item) => item.slug);
}

test("lists each category once, after the catch-all", () => {
  expect(listCategories(demoUmkm)).toEqual([
    "Semua",
    "Furnitur",
    "Jasa",
    "Kriya",
    "Kuliner",
    "Pertanian",
  ]);
});

test("a blank search keeps every business", () => {
  expect(search("  ")).toHaveLength(demoUmkm.length);
});

test("searches name and description regardless of case", () => {
  expect(search("JAHIT RAPI")).toEqual(["demo-jahit-rapi"]);
  expect(search("rempah")).toEqual(["demo-kedai-kopi-pagi"]);
});

test("combines the search with the category", () => {
  expect(search("dusun contoh a", "Kuliner")).toEqual(["demo-dapur-roti-sendang"]);
  expect(search("bambu", "Kuliner")).toEqual([]);
});
