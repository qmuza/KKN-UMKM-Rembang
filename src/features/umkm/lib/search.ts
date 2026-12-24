import type { Umkm } from "@/features/umkm/types";

function splitWords(text: string) {
  return text.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

/**
 * Finds the businesses that mention the query in their name, description, address or category. When
 * none contains the phrase itself, it finds those with words that start with each word of the query.
 */
export function searchUmkm(data: Umkm[], query: string) {
  const phrase = query.trim().toLowerCase();
  const entries = data.map((umkm) => ({
    umkm,
    text: [umkm.nama, umkm.deskripsi, umkm.alamat, umkm.kategori].join("\n").toLowerCase(),
  }));

  const exact = entries.filter(({ text }) => text.includes(phrase));
  const words = splitWords(phrase);
  const matches =
    exact.length > 0
      ? exact
      : entries.filter(({ text }) => {
          const textWords = splitWords(text);
          return (
            words.length > 0 &&
            words.every((word) => textWords.some((other) => other.startsWith(word)))
          );
        });

  return matches.map(({ umkm }) => umkm);
}
