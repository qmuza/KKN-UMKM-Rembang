import type { z } from "zod";

import { matchCategory } from "@/features/umkm/lib/categories";
import { photoBucket } from "@/features/umkm/lib/photo";
import { slugify } from "@/features/umkm/lib/slug";
import type { umkmBatchImportInput } from "@/features/umkm/schema";
import type { Database } from "@/lib/supabase/database.types";
import type { SessionClient } from "@/rpc/base";

export type UmkmUpdate = Database["public"]["Tables"]["umkm"]["Update"];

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

  const categories = existingRows.map((row) => row.kategori);
  const byName = new Map(existingRows.map((row) => [row.nama.trim().toLowerCase(), row.id]));
  const toUpdate: { id: string; payload: UmkmUpdate }[] = [];
  const toInsert: Database["public"]["Tables"]["umkm"]["Insert"][] = [];

  for (const row of input.rows) {
    const kategori = matchCategory(row.kategori, categories);
    categories.push(kategori);
    const key = row.nama.trim().toLowerCase();
    const existingId = byName.get(key);

    if (existingId && input.updateExisting) {
      toUpdate.push({ id: existingId, payload: { ...row, kategori } });
    } else if (!existingId) {
      const slug = `${slugify(row.nama) || "umkm"}-${crypto.randomUUID().slice(0, 6)}`;
      byName.set(key, slug);
      toInsert.push({ ...row, kategori, slug, foto_path: null });
    }
  }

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
