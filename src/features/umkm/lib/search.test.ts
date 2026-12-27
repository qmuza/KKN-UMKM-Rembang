import { describe, expect, test } from "bun:test";

import { demoUmkm } from "@/features/umkm/lib/demo-data";
import { searchUmkm } from "@/features/umkm/lib/search";

describe("searchUmkm", () => {
  test("returns all included records when query is blank", () => {
    const result = searchUmkm(demoUmkm, "   ", (item) => item.kategori === "Kuliner");
    expect(result.every((item) => item.kategori === "Kuliner")).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });

  test("ranks name matches ahead of description-only matches", () => {
    const result = searchUmkm(demoUmkm, "kopi", () => true);
    expect(result[0]?.slug).toBe("demo-kedai-kopi-pagi");
  });

  test("tolerates a single typo in longer Indonesian words", () => {
    const result = searchUmkm(demoUmkm, "anyamn", () => true);
    expect(result.map((item) => item.slug)).toContain("demo-anyaman-bambu-lestari");
  });

  test("respects the inclusion predicate even when other records match", () => {
    const result = searchUmkm(demoUmkm, "kopi", (item) => item.kategori === "Kriya");
    expect(result).toEqual([]);
  });
});
