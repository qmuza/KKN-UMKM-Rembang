"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/features/auth/queries";
import { parseUmkmForm, type UmkmFieldErrors } from "@/features/umkm/lib/form-data";
import { slugify } from "@/features/umkm/lib/slug";
import { getText } from "@/lib/form-data";
import { createSessionClient } from "@/lib/supabase/server";

type SaveUmkmState = {
  error?: string;
  fieldErrors?: UmkmFieldErrors;
};

type UploadUmkmPhotoResult = { url: string; error?: never } | { url?: never; error: string };

const allowedImageTypes: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

const maxImageBytes = 5 * 1024 * 1024;

function returnToDashboard(): never {
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function uploadUmkmPhotoAction(formData: FormData): Promise<UploadUmkmPhotoResult> {
  await requireAdmin();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "Pilih file gambar terlebih dahulu." };
  }

  const ext = allowedImageTypes[file.type];
  if (!ext) {
    return { error: "Format foto harus JPG, PNG, WebP, atau AVIF." };
  }

  if (file.size > maxImageBytes) {
    return { error: "Ukuran foto maksimal 5 MB." };
  }

  const path = `umkm/${crypto.randomUUID()}.${ext}`;
  const supabase = await createSessionClient();
  const { error } = await supabase.storage.from("umkm-images").upload(path, file, {
    contentType: file.type,
    cacheControl: "31536000",
    upsert: false,
  });

  if (error) {
    return { error: `Gagal mengunggah foto: ${error.message}` };
  }

  const { data } = supabase.storage.from("umkm-images").getPublicUrl(path);
  return { url: data.publicUrl };
}

export async function saveUmkmAction(formData: FormData): Promise<SaveUmkmState> {
  await requireAdmin();

  const { values, fieldErrors } = parseUmkmForm(formData);
  if (fieldErrors) return { fieldErrors };

  const id = getText(formData, "id");
  const supabase = await createSessionClient();

  if (id) {
    const { error } = await supabase.from("umkm").update(values).eq("id", id);
    if (error) {
      return { error: `Gagal menyimpan data: ${error.message}` };
    }
  } else {
    const slug = `${slugify(values.nama) || "umkm"}-${crypto.randomUUID().slice(0, 6)}`;
    const { error } = await supabase.from("umkm").insert({ ...values, slug });
    if (error) {
      return { error: `Gagal menambah data: ${error.message}` };
    }
  }

  returnToDashboard();
}

export async function deleteUmkmAction(formData: FormData) {
  await requireAdmin();

  const supabase = await createSessionClient();
  const { error } = await supabase.from("umkm").delete().eq("id", getText(formData, "id"));
  if (error) throw new Error("Gagal menghapus UMKM", { cause: error });

  returnToDashboard();
}
