import type { Umkm } from "@/features/umkm/types";

/**
 * Finds the businesses that mention the query in their name, description, address or category. When
 * none contains the phrase itself, it finds those that contain each of its words.
 */
export function searchUmkm(data: Umkm[], query: string) {
  const phrase = query.trim().toLowerCase();
  const entries = data.map((umkm) => ({
    umkm,
    text: [umkm.nama, umkm.deskripsi, umkm.alamat, umkm.kategori].join("\n").toLowerCase(),
  }));

  const exact = entries.filter(({ text }) => text.includes(phrase));
  const words = phrase.split(/\s+/);
  const matches =
    exact.length > 0
      ? exact
      : entries.filter(({ text }) => words.every((word) => text.includes(word)));

  return matches.map(({ umkm }) => umkm);
}
