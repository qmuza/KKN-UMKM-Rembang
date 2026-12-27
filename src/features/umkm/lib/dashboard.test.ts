import { describe, expect, test } from "bun:test";

import {
  filterAdminUmkm,
  getMissingFields,
  summarizeDashboard,
} from "@/features/umkm/lib/dashboard";
import type { Umkm } from "@/features/umkm/types";

function makeUmkm(overrides: Partial<Umkm>): Umkm {
  return {
    id: "1",
    nama: "Warung Kopi",
    slug: "warung-kopi",
    kategori: "Kuliner",
    deskripsi: "Kopi tubruk",
    alamat: "Dusun Krajan",
    kontak: "081234567890",
    foto_path: "umkm/photo.jpg",
    latitude: -6.74,
    longitude: 111.41,
    is_published: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

describe("dashboard helpers", () => {
  test("detects missing photo, contact, and coordinates", () => {
    const complete = makeUmkm({});
    const incomplete = makeUmkm({
      foto_path: null,
      kontak: "belum ada",
      latitude: null,
      longitude: null,
    });

    expect(getMissingFields(complete)).toEqual([]);
    expect(getMissingFields(incomplete)).toEqual(["foto", "kontak", "koordinat"]);
  });

  test("summarizes total, published, draft, and incomplete counts", () => {
    const items = [
      makeUmkm({ id: "1" }),
      makeUmkm({ id: "2", foto_path: null, is_published: false }),
      makeUmkm({ id: "3", kontak: null }),
    ];

    expect(summarizeDashboard(items)).toEqual({
      total: 3,
      published: 2,
      draft: 1,
      incomplete: 2,
    });
  });

  test("filters by view and search query", () => {
    const items = [
      makeUmkm({ id: "1", nama: "Roti Sendang", is_published: true }),
      makeUmkm({ id: "2", nama: "Bambu Lestari", foto_path: null, is_published: false }),
    ];

    expect(filterAdminUmkm(items, "published", "").map((item) => item.id)).toEqual(["1"]);
    expect(filterAdminUmkm(items, "draft", "bambu").map((item) => item.id)).toEqual(["2"]);
    expect(filterAdminUmkm(items, "incomplete", "").map((item) => item.id)).toEqual(["2"]);
    expect(filterAdminUmkm(items, "all", "sendang").map((item) => item.id)).toEqual(["1"]);
  });
});
