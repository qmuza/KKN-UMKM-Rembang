import type { z } from "zod";

import { matchCategory } from "@/features/umkm/lib/categories";
import { photoBucket } from "@/features/umkm/lib/photo";
import { slugify } from "@/features/umkm/lib/slug";
import type { umkmBatchImportInput } from "@/features/umkm/schema";
import type { Database } from "@/lib/supabase/database.types";
import type { SessionClient } from "@/rpc/base";

export type UmkmInsert = Database["public"]["Tables"]["umkm"]["Insert"];
export type UmkmUpdate = Database["public"]["Tables"]["umkm"]["Update"];

type ExistingSummary = { id: string; nama: string; kategori: string };
type BatchImportRow = z.infer<typeof umkmBatchImportInput>["rows"][number];

/**
 * Pure planner for spreadsheet batch imports.
 * Deduplicates repeated names within the same file so newly inserted records are never
 * mistakenly scheduled for an UPDATE with a non-UUID slug.
 */
export function planBatchImport(
  rows: BatchImportRow[],
  existingRows: ExistingSummary[],
  updateExisting: boolean,
) {
  const categories = existingRows.map((row) => row.kategori);
  const existingByName = new Map(
    existingRows.map((row) => [row.nama.trim().toLowerCase(), row.id]),
  );
  const pendingInserts = new Map<string, UmkmInsert>();
  const pendingUpdates = new Map<string, UmkmUpdate>();

  for (const row of rows) {
    const kategori = matchCategory(row.kategori, categories);
    categories.push(kategori);
    const key = row.nama.trim().toLowerCase();
    const existingId = existingByName.get(key);

    if (existingId) {
      if (updateExisting) pendingUpdates.set(existingId, { ...row, kategori });
      continue;
    }

    const existingInsert = pendingInserts.get(key);
    if (existingInsert) {
      if (updateExisting) {
        pendingInserts.set(key, { ...row, kategori, slug: existingInsert.slug, foto_path: null });
      }
      continue;
    }

    const slug = `${slugify(row.nama) || "umkm"}-${crypto.randomUUID().slice(0, 6)}`;
    pendingInserts.set(key, { ...row, kategori, slug, foto_path: null });
  }

  return {
    toInsert: [...pendingInserts.values()],
    toUpdate: [...pendingUpdates.entries()].map(([id, payload]) => ({ id, payload })),
  };
}

/** Deletes photos no record uses anymore. The record is already saved, so failures are only logged. */
export async function removePhotos(db: SessionClient, paths: (string | null | undefined)[]) {
  const unique = [...new Set(paths.filter((path): path is string => Boolean(path)))];
  if (unique.length === 0) return;

  const { error } = await db.storage.from(photoBucket).remove(unique);
  if (error) console.error("Failed to delete unused photos", unique, error);
}

/** The categories in use, except by the record being edited, so its own spelling can change. */
export async function getCategories(db: SessionClient, exceptId?: string) {
  const { data, error } = await db.from("umkm").select("id, kategori").order("created_at");
  if (error) throw error;

  return data.filter(({ id }) => id !== exceptId).map(({ kategori }) => kategori);
}

/** Multi-step spreadsheet batch import: inserts new records and optionally updates name matches. */
export async function runUmkmBatchImport(
  db: SessionClient,
  input: z.infer<typeof umkmBatchImportInput>,
) {
  const { data: existingRows, error: existingError } = await db
    .from("umkm")
    .select("id, nama, kategori");

  if (existingError) throw existingError;

  const { toInsert, toUpdate } = planBatchImport(input.rows, existingRows, input.updateExisting);

  if (toInsert.length > 0) {
    const { error } = await db.from("umkm").insert(toInsert);
    if (error) throw error;
  }

  await Promise.all(
    toUpdate.map(async ({ id, payload }) => {
      const { error } = await db.from("umkm").update(payload).eq("id", id);
      if (error) throw error;
    }),
  );

  return { created: toInsert.length, updated: toUpdate.length };
}
