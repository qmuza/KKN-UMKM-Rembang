"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { ActionState, UmkmPayload } from "@/lib/types";
import { slugify } from "@/lib/utils";

export async function signInAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        "Supabase belum dikonfigurasi. Isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY terlebih dahulu.",
    };
  }

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email dan password wajib diisi." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: "Email atau password salah." };
  }

  redirect("/admin");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  redirect("/admin/login");
}

function textValue(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  return value || null;
}

function numberValue(formData: FormData, key: string) {
  const raw = String(formData.get(key) ?? "").trim().replace(",", ".");
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export async function saveUmkmAction(
  _prevState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  const nama = String(formData.get("nama") ?? "").trim();
  const kategori = String(formData.get("kategori") ?? "").trim();
  const latitude = numberValue(formData, "latitude");
  const longitude = numberValue(formData, "longitude");

  const fieldErrors: Record<string, string> = {};

  if (!nama) fieldErrors.nama = "Nama usaha wajib diisi.";
  if (!kategori) fieldErrors.kategori = "Kategori wajib diisi.";
  if (latitude !== null && (latitude < -90 || latitude > 90)) {
    fieldErrors.latitude = "Latitude harus berada di antara -90 dan 90.";
  }
  if (longitude !== null && (longitude < -180 || longitude > 180)) {
    fieldErrors.longitude = "Longitude harus berada di antara -180 dan 180.";
  }
  if ((latitude === null) !== (longitude === null)) {
    fieldErrors.latitude =
      "Isi latitude dan longitude sekaligus, atau kosongkan keduanya.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  const existingSlug = String(formData.get("slug") ?? "").trim();
  const slug =
    existingSlug ||
    `${slugify(nama) || "umkm"}-${crypto.randomUUID().slice(0, 6)}`;

  const payload: UmkmPayload = {
    nama,
    slug,
    kategori,
    deskripsi: textValue(formData, "deskripsi"),
    alamat: textValue(formData, "alamat"),
    kontak: textValue(formData, "kontak"),
    foto_url: textValue(formData, "foto_url"),
    latitude,
    longitude,
    is_published: formData.get("is_published") === "on",
  };

  const supabase = await createClient();

  if (id) {
    const { error } = await supabase.from("umkm").update(payload).eq("id", id);
    if (error) return { error: `Gagal menyimpan data: ${error.message}` };
  } else {
    const { error } = await supabase.from("umkm").insert(payload);
    if (error) return { error: `Gagal menambah data: ${error.message}` };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function deleteUmkmAction(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get("id") ?? "").trim();
  if (!id) return;

  const supabase = await createClient();
  await supabase.from("umkm").delete().eq("id", id);

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}
