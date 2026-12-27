import type { z } from "zod";

import { parseCoordinates } from "@/features/umkm/lib/location";
import { umkmImportRowInput } from "@/features/umkm/schema";
import type { Umkm } from "@/features/umkm/types";

type ImportRowValue = z.infer<typeof umkmImportRowInput>;

export type ParsedImportRow = {
  rowNumber: number;
  rawNama: string;
  rawKategori: string;
  values: ImportRowValue | null;
  errors: string[];
  matchId: string | null;
};

type HeaderKey =
  | "nama"
  | "kategori"
  | "deskripsi"
  | "alamat"
  | "kontak"
  | "latitude"
  | "longitude"
  | "koordinat"
  | "status";

const headerAliases: [HeaderKey, string[]][] = [
  ["nama", ["nama usaha", "nama", "usaha", "business name", "name"]],
  ["kategori", ["kategori", "category", "jenis"]],
  ["deskripsi", ["deskripsi", "keterangan", "description"]],
  ["alamat", ["alamat", "lokasi", "address"]],
  ["kontak", ["nomor whatsapp", "whatsapp", "kontak", "telepon", "hp", "no hp", "phone"]],
  ["latitude", ["latitude", "lat"]],
  ["longitude", ["longitude", "lng", "lon", "long"]],
  ["koordinat", ["koordinat", "coordinates"]],
  ["status", ["status", "tayang", "published"]],
];

function matchHeader(raw: string): HeaderKey | null {
  const normalized = raw.trim().toLowerCase().replace(/\s+/g, " ");
  for (const [key, aliases] of headerAliases) {
    if (aliases.includes(normalized)) return key;
  }
  return null;
}

function cellToString(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "";
}

function parseNumberCell(raw: string): number | null {
  if (!raw) return null;
  const num = Number(raw.replace(",", "."));
  return Number.isFinite(num) ? num : Number.NaN;
}

function parsePublishedCell(raw: string): boolean {
  const normalized = raw.trim().toLowerCase();
  if (!normalized) return true;
  return !["draft", "false", "0", "tidak", "nonaktif"].includes(normalized);
}

function pushNonEmptyRow(rows: string[][], row: string[]) {
  if (row.some((value) => value.trim() !== "")) rows.push(row);
}

function isCsvSeparator(char: string) {
  return char === "," || char === ";";
}

function isLineBreak(char: string) {
  return char === "\r" || char === "\n";
}

/** Minimal RFC-4180 CSV parser supporting quoted commas, newlines, and escaped quotes. */
export function parseCsvText(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;
  const clean = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < clean.length; i += 1) {
    const char = clean[i] ?? "";
    const next = clean[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        cell += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (!inQuotes && isCsvSeparator(char)) {
      row.push(cell);
      cell = "";
    } else if (!inQuotes && isLineBreak(char)) {
      if (char === "\r" && next === "\n") i += 1;
      row.push(cell);
      pushNonEmptyRow(rows, row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  row.push(cell);
  pushNonEmptyRow(rows, row);
  return rows;
}

function resolveRowCoords(rawKoordinat: string, rawLat: string, rawLng: string) {
  if (rawKoordinat) {
    const parsed = parseCoordinates(rawKoordinat);
    return parsed
      ? { latitude: parsed[0], longitude: parsed[1], errors: [] }
      : { latitude: null, longitude: null, errors: ["Format koordinat tidak valid."] };
  }

  if (!rawLat && !rawLng) return { latitude: null, longitude: null, errors: [] };

  const latitude = parseNumberCell(rawLat);
  const longitude = parseNumberCell(rawLng);
  if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
    return { latitude: null, longitude: null, errors: ["Latitude atau longitude bukan angka."] };
  }
  return { latitude, longitude, errors: [] };
}

function buildRowCandidate(
  get: (key: HeaderKey) => string,
  coords: { latitude: number | null; longitude: number | null },
) {
  return {
    nama: get("nama"),
    kategori: get("kategori"),
    deskripsi: get("deskripsi") || null,
    alamat: get("alamat") || null,
    kontak: get("kontak") || null,
    latitude: coords.latitude,
    longitude: coords.longitude,
    is_published: parsePublishedCell(get("status")),
  };
}

type RowParseContext = {
  row: unknown[];
  rowNumber: number;
  columnMap: Map<HeaderKey, number>;
  existingByName: Map<string, string>;
};

function parseSingleRow({
  row,
  rowNumber,
  columnMap,
  existingByName,
}: RowParseContext): ParsedImportRow {
  function get(key: HeaderKey) {
    const idx = columnMap.get(key);
    return idx === undefined ? "" : cellToString(row[idx]);
  }

  const rawNama = get("nama");
  const rawKategori = get("kategori");
  const coords = resolveRowCoords(get("koordinat"), get("latitude"), get("longitude"));
  const parsed = umkmImportRowInput.safeParse(buildRowCandidate(get, coords));

  const schemaErrors = parsed.success ? [] : parsed.error.issues.map((issue) => issue.message);
  const errors = [...coords.errors, ...schemaErrors];
  const matchId = rawNama ? (existingByName.get(rawNama.toLowerCase()) ?? null) : null;

  return {
    rowNumber,
    rawNama,
    rawKategori,
    values: errors.length === 0 && parsed.success ? parsed.data : null,
    errors,
    matchId,
  };
}

/** Converts a 2D sheet matrix into validated import rows with duplicate-name matching. */
export function parseImportMatrix(
  matrix: unknown[][],
  existing: Pick<Umkm, "id" | "nama">[],
): ParsedImportRow[] {
  if (matrix.length < 2) return [];

  const columnMap = new Map<HeaderKey, number>();
  (matrix[0] ?? []).forEach((cell, index) => {
    const key = matchHeader(cellToString(cell));
    if (key && !columnMap.has(key)) columnMap.set(key, index);
  });

  const existingByName = new Map(existing.map((item) => [item.nama.trim().toLowerCase(), item.id]));
  const results: ParsedImportRow[] = [];

  for (let i = 1; i < matrix.length; i += 1) {
    const row = matrix[i] ?? [];
    if (row.every((cell) => cellToString(cell) === "")) continue;
    results.push(parseSingleRow({ row, rowNumber: i + 1, columnMap, existingByName }));
  }

  return results;
}

/** Reads an uploaded `.xlsx` or `.csv` file in the browser into a 2D cell matrix. */
export async function readSpreadsheetFile(file: File): Promise<unknown[][]> {
  if (file.name.toLowerCase().endsWith(".csv")) {
    return parseCsvText(await file.text());
  }
  const { default: readXlsxFile } = await import("read-excel-file/browser");
  const sheets = await readXlsxFile(file);
  return sheets[0]?.data ?? [];
}

/** Downloads an empty template spreadsheet matching the importer's column headers. */
export async function downloadImportTemplate() {
  const { default: writeExcelFile } = await import("write-excel-file/browser");
  const sample = [
    {
      nama: "Warung Kopi Maju",
      kategori: "Kuliner",
      deskripsi: "Kopi tubruk dan jajanan tradisional",
      alamat: "Dusun Krajan RT 02 RW 01",
      kontak: "081234567890",
      latitude: -6.74534,
      longitude: 111.425287,
      status: "Tayang",
    },
  ];
  await writeExcelFile(sample, {
    sheet: "Template UMKM",
    stickyRowsCount: 1,
    columns: [
      { header: { value: "Nama usaha", fontWeight: "bold" }, width: 28, cell: (r) => r.nama },
      { header: { value: "Kategori", fontWeight: "bold" }, width: 16, cell: (r) => r.kategori },
      { header: { value: "Deskripsi", fontWeight: "bold" }, width: 40, cell: (r) => r.deskripsi },
      { header: { value: "Alamat", fontWeight: "bold" }, width: 32, cell: (r) => r.alamat },
      {
        header: { value: "Nomor WhatsApp", fontWeight: "bold" },
        width: 18,
        cell: (r) => r.kontak,
      },
      { header: { value: "Latitude", fontWeight: "bold" }, width: 12, cell: (r) => r.latitude },
      { header: { value: "Longitude", fontWeight: "bold" }, width: 12, cell: (r) => r.longitude },
      { header: { value: "Status", fontWeight: "bold" }, width: 12, cell: (r) => r.status },
    ],
  }).toFile("Template Impor UMKM.xlsx");
}
