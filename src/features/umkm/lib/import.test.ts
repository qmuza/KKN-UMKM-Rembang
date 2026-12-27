import { describe, expect, test } from "bun:test";

import { parseCsvText, parseImportMatrix } from "@/features/umkm/lib/import";

describe("spreadsheet import helpers", () => {
  test("parses CSV with quoted commas and escaped quotes", () => {
    const csv = 'Nama usaha,Kategori,Deskripsi\n"Warung ""Maju"", Jaya",Kuliner,"Kopi, teh"\n';
    expect(parseCsvText(csv)).toEqual([
      ["Nama usaha", "Kategori", "Deskripsi"],
      ['Warung "Maju", Jaya', "Kuliner", "Kopi, teh"],
    ]);
  });

  test("validates rows, flags errors, and matches existing businesses by name", () => {
    const matrix = [
      ["Nama usaha", "Kategori", "Nomor WhatsApp", "Status"],
      ["Kedai Kopi", "Kuliner", "0812-3456-7890", "Tayang"],
      ["", "Kriya", "", "Draft"],
    ];

    const rows = parseImportMatrix(matrix, [{ id: "existing-1", nama: "kedai kopi" }]);
    expect(rows).toHaveLength(2);
    expect(rows[0]?.matchId).toBe("existing-1");
    expect(rows[0]?.values?.is_published).toBe(true);
    expect(rows[1]?.values).toBeNull();
    expect(rows[1]?.errors.length).toBeGreaterThan(0);
  });
});
