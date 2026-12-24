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

export const createUmkm = adminProcedure.input(umkmInput).handler(async ({ input, context }) => {
  const slug = `${slugify(input.nama) || "umkm"}-${crypto.randomUUID().slice(0, 6)}`;
  const { data, error } = await context.db
    .from("umkm")
    .insert({ ...input, slug })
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

    // Supabase reports no error when nothing matches, so the returned row proves the write.
    const { data, error } = await context.db
      .from("umkm")
      .update(input.values)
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
