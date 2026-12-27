import { describe, expect, test } from "bun:test";

import { getCategoryIcon, matchCategory } from "@/features/umkm/lib/categories";

describe("category helpers", () => {
  test("normalizes case against suggested and existing categories", () => {
    expect(matchCategory("kuliner", [])).toBe("Kuliner");
    expect(matchCategory("konveksi", ["Konveksi"])).toBe("Konveksi");
    expect(matchCategory("Elektronik", ["Konveksi"])).toBe("Elektronik");
  });

  test("falls back to a default icon for custom categories", () => {
    expect(getCategoryIcon("Kuliner")).toBeDefined();
    expect(getCategoryIcon("Kategori Baru")).toBeDefined();
  });
});
