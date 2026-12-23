import { expect, test } from "bun:test";

import { slugify } from "@/features/umkm/lib/slug";

test("turns a business name into a URL-safe slug", () => {
  expect(slugify("  Kedai Kopi & Café #1! ")).toBe("kedai-kopi-cafe-1");
});

test("never ends in a dash after truncation", () => {
  expect(slugify(`${"a".repeat(59)} toko`)).toBe("a".repeat(59));
});
