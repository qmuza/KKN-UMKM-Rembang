import { matchCategory } from "@/features/umkm/lib/categories";
import { photoBucket, photoExtensions } from "@/features/umkm/lib/photo";
import {
  getCategories,
  removePhotos,
  runUmkmBatchImport,
  type UmkmUpdate,
} from "@/features/umkm/lib/procedure-helpers";
import { slugify } from "@/features/umkm/lib/slug";
import {
  umkmBatchDeleteInput,
  umkmBatchImportInput,
  umkmBatchUpdateInput,
  umkmIdInput,
  umkmInput,
  umkmPhotoInput,
} from "@/features/umkm/schema";
import { adminProcedure } from "@/rpc/base";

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
      await removePhotos(context.db, [previous.foto_path]);
    }

    return data;
  });

export const updateUmkmBatch = adminProcedure
  .input(umkmBatchUpdateInput)
  .handler(async ({ input, context }) => {
    const { action, ids } = input;
    let payload: UmkmUpdate;

    if (action.type === "publish") {
      payload = { is_published: true };
    } else if (action.type === "unpublish") {
      payload = { is_published: false };
    } else {
      const kategori = matchCategory(action.kategori, await getCategories(context.db));
      payload = { kategori };
    }

    const { data, error } = await context.db
      .from("umkm")
      .update(payload)
      .in("id", ids)
      .select("id");

    if (error) throw error;

    return { count: data.length };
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

    await removePhotos(context.db, [data.foto_path]);

    return { id: data.id };
  });

export const deleteUmkmBatch = adminProcedure
  .input(umkmBatchDeleteInput)
  .handler(async ({ input, context }) => {
    const { data, error } = await context.db
      .from("umkm")
      .delete()
      .in("id", input.ids)
      .select("id, foto_path");

    if (error) throw error;

    await removePhotos(
      context.db,
      data.map((row) => row.foto_path),
    );

    return { count: data.length };
  });

export const createUmkmBatch = adminProcedure
  .input(umkmBatchImportInput)
  .handler(({ input, context }) => runUmkmBatchImport(context.db, input));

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
