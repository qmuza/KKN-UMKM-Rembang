"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/features/auth/session";
import { parseUmkmForm, type UmkmFieldErrors } from "@/features/umkm/form-data";
import { slugify } from "@/features/umkm/slug";
import { getText } from "@/lib/form-data";
import { createSessionClient } from "@/lib/supabase/server";

type SaveUmkmState = {
  error?: string;
  fieldErrors?: UmkmFieldErrors;
};

function returnToDashboard(): never {
  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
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
