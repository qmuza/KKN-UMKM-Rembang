import { describe, expect, test } from "bun:test";

import { planBatchImport } from "@/features/umkm/lib/procedure-helpers";

function row(nama: string, kategori = "Kuliner", deskripsi: string | null = null) {
  return {
    nama,
    kategori,
    deskripsi,
    alamat: null,
    kontak: null,
    latitude: null,
    longitude: null,
    is_published: true,
  };
}

describe("planBatchImport", () => {
  test("separates inserts and updates and normalizes categories", () => {
    const existing = [{ id: "id-1", nama: "Warung Kopi", kategori: "Kuliner" }];
    const plan = planBatchImport(
      [row("warung kopi", "kuliner", "Baru"), row("Batik Rembang", "kuliner")],
      existing,
      true,
    );

    expect(plan.toInsert).toHaveLength(1);
    expect(plan.toInsert[0]?.nama).toBe("Batik Rembang");
    expect(plan.toInsert[0]?.kategori).toBe("Kuliner");

    expect(plan.toUpdate).toHaveLength(1);
    expect(plan.toUpdate[0]?.id).toBe("id-1");
    expect(plan.toUpdate[0]?.payload.kategori).toBe("Kuliner");
    expect(plan.toUpdate[0]?.payload.deskripsi).toBe("Baru");
  });

  test("skips existing matches when updateExisting is false", () => {
    const existing = [{ id: "id-1", nama: "Warung Kopi", kategori: "Kuliner" }];
    const plan = planBatchImport([row("Warung Kopi"), row("Toko Baru")], existing, false);

    expect(plan.toUpdate).toHaveLength(0);
    expect(plan.toInsert).toHaveLength(1);
    expect(plan.toInsert[0]?.nama).toBe("Toko Baru");
  });

  test("merges duplicate new names within the same batch without emitting a bogus update", () => {
    const plan = planBatchImport(
      [row("Soto Kemadu", "Kuliner", "Versi 1"), row("soto kemadu", "Kuliner", "Versi 2")],
      [],
      true,
    );

    expect(plan.toUpdate).toHaveLength(0);
    expect(plan.toInsert).toHaveLength(1);
    expect(plan.toInsert[0]?.deskripsi).toBe("Versi 2");
  });

  test("deduplicates repeated updates to the same existing record (last row wins)", () => {
    const existing = [{ id: "id-1", nama: "Warung Kopi", kategori: "Kuliner" }];
    const plan = planBatchImport(
      [row("Warung Kopi", "Kuliner", "Pertama"), row("Warung Kopi", "Kuliner", "Kedua")],
      existing,
      true,
    );

    expect(plan.toUpdate).toHaveLength(1);
    expect(plan.toUpdate[0]?.payload.deskripsi).toBe("Kedua");
  });
});
