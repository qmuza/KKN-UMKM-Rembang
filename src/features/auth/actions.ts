"use server";

import { redirect } from "next/navigation";

import { getAdminProfile } from "@/features/auth/queries";
import { getText } from "@/lib/form-data";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSessionClient } from "@/lib/supabase/server";

type SignInState = { error?: string };

export async function signInAction(_state: SignInState, formData: FormData): Promise<SignInState> {
  if (!isSupabaseConfigured()) {
    return { error: "Supabase belum dikonfigurasi." };
  }

  const email = getText(formData, "email");
  const password = formData.get("password");

  if (!email || typeof password !== "string" || !password) {
    return { error: "Email dan password wajib diisi." };
  }

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email atau password salah." };

  if (!(await getAdminProfile())) {
    await supabase.auth.signOut({ scope: "local" });
    return { error: "Akun ini belum diberi akses administrator." };
  }

  redirect("/admin");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createSessionClient();
    await supabase.auth.signOut();
  }

  redirect("/admin/login");
}
