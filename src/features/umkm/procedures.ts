import { matchCategory } from "@/features/umkm/lib/categories";
import { photoBucket, photoExtensions } from "@/features/umkm/lib/photo";
import { slugify } from "@/features/umkm/lib/slug";
import { umkmIdInput, umkmInput, umkmPhotoInput } from "@/features/umkm/schema";
import { adminProcedure, type SessionClient } from "@/rpc/base";

/** Deletes a photo no record uses anymore. The record is already saved, so a failure is only logged. */
async function removePhoto(db: SessionClient, path: string | null) {
  if (!path) return;

  const { error } = await db.storage.from(photoBucket).remove([path]);
  if (error) console.error(`Failed to delete the photo ${path}`, error);
}

/** The categories in use, except by the record being edited, so its own spelling can change. */
async function getCategories(db: SessionClient, exceptId?: string) {
  const { data, error } = await db.from("umkm").select("id, kategori").order("created_at");
  if (error) throw error;

  return data.filter(({ id }) => id !== exceptId).map(({ kategori }) => kategori);
}

export const listUmkmCategories = adminProcedure.handler(async ({ context }) => [
  ...new Set(await getCategories(context.db)),
]);

export const createUmkm = adminProcedure.input(umkmInput).handler(async ({ input, context }) => {
  const kategori = matchCategory(input.kategori, await getCategories(context.db));
  const slug = `${slugify(input.nama) || "umkm"}-${crypto.randomUUID().slice(0, 6)}`;
  const { data, error } = await context.db
    .from("umkm")
    .insert({ ...input, kategori, slug })
    .select("id")
    .single();

  if (error) throw error;

  return data;
});

export const updateUmkm = adminProcedure
  .input(umkmIdInput.extend({ values: umkmInput }))
  .errors({ NOT_FOUND: {} })
  .handler(async ({ input, context, errors }) => {
    const { data: previous, error: readError } = await context.db
      .from("umkm")
      .select("foto_path")
      .eq("id", input.id)
      .maybeSingle();

    if (readError) throw readError;
    if (!previous) throw errors.NOT_FOUND();

    const categories = await getCategories(context.db, input.id);
    const kategori = matchCategory(input.values.kategori, categories);

    // Supabase reports no error when nothing matches, so the returned row proves the write.
    const { data, error } = await context.db
      .from("umkm")
      .update({ ...input.values, kategori })
      .eq("id", input.id)
      .select("id")
      .maybeSingle();

    if (error) throw error;
    if (!data) throw errors.NOT_FOUND();

    if (previous.foto_path !== input.values.foto_path) {
      await removePhoto(context.db, previous.foto_path);
    }

    return data;
  });

export const deleteUmkm = adminProcedure
  .input(umkmIdInput)
  .errors({ NOT_FOUND: {} })
  .handler(async ({ input, context, errors }) => {
    const { data, error } = await context.db
      .from("umkm")
      .delete()
      .eq("id", input.id)
      .select("id, foto_path")
      .maybeSingle();

    if (error) throw error;
    if (!data) throw errors.NOT_FOUND();

    await removePhoto(context.db, data.foto_path);

    return { id: data.id };
  });

/**
 * Reserves a path for a photo. The browser sends the file straight to Storage with `uploadUrl`.
 *
 * The bucket enforces the file type and size.
 */
export const createUmkmPhoto = adminProcedure
  .input(umkmPhotoInput)
  .handler(async ({ input, context }) => {
    const path = `umkm/${crypto.randomUUID()}.${photoExtensions[input.type]}`;
    const { data, error } = await context.db.storage.from(photoBucket).createSignedUploadUrl(path);

    if (error) throw error;

    return { path, uploadUrl: data.signedUrl };
  });
