import MiniSearch, { type SearchOptions } from "minisearch";

import type { Umkm } from "@/features/umkm/types";

const fields = ["nama", "kategori", "alamat", "deskripsi"];

/** From strict to loose. A looser search only runs when the ones before it find nothing. */
const attempts: SearchOptions[] = [
  { combineWith: "AND" },
  // One typo in a word of four letters, two in longer ones. Short words and numbers have to match.
  { combineWith: "AND", fuzzy: (term) => (/^\p{L}{4,}$/u.test(term) ? 0.3 : false) },
  { combineWith: "OR" },
];

const indexes = new WeakMap<Umkm[], MiniSearch<Umkm>>();

function getIndex(data: Umkm[]) {
  let index = indexes.get(data);
  if (!index) {
    index = new MiniSearch<Umkm>({
      fields,
      searchOptions: { prefix: true, boost: { nama: 4, kategori: 2 } },
    });
    index.addAll(data);
    indexes.set(data, index);
  }
  return index;
}

function mentions(umkm: Umkm, phrase: string) {
  return [umkm.nama, umkm.kategori, umkm.alamat, umkm.deskripsi].some((text) =>
    text?.toLowerCase().includes(phrase),
  );
}

/**
 * Finds the included businesses that mention the query, best match first. When none contains the
 * phrase itself, it looks for all of its words, then allows typos, then accepts any of its words.
 *
 * Pass the same array each time, because its search index is kept.
 */
export function searchUmkm(data: Umkm[], query: string, isIncluded: (umkm: Umkm) => boolean) {
  const included = data.filter((umkm) => isIncluded(umkm));
  const phrase = query.trim().toLowerCase();
  if (!phrase) return included;

  const index = getIndex(data);
  const byID = new Map<unknown, Umkm>(included.map((umkm) => [umkm.id, umkm]));

  function search(options: SearchOptions) {
    return index.search(phrase, options).flatMap(({ id }) => byID.get(id) ?? []);
  }

  const exact = included.filter((umkm) => mentions(umkm, phrase));
  if (exact.length > 0) {
    // The index does not find a phrase that starts inside a word, so those come last.
    const ranked = search({ combineWith: "AND" }).filter((umkm) => exact.includes(umkm));
    return [...new Set([...ranked, ...exact])];
  }

  for (const options of attempts) {
    const found = search(options);
    if (found.length > 0) return found;
  }
  return [];
}
