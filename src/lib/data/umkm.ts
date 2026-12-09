import { createPublicClient } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import type { Umkm } from "@/lib/types";

function normalizeUmkm(row: Umkm): Umkm {
  return {
    ...row,
    latitude: row.latitude === null ? null : Number(row.latitude),
    longitude: row.longitude === null ? null : Number(row.longitude),
  };
}

export type UmkmResult = {
  data: Umkm[];
  configured: boolean;
  error?: string;
};

export async function getPublishedUmkm(): Promise<UmkmResult> {
  if (!isSupabaseConfigured()) {
    return { data: [], configured: false };
  }

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("umkm")
      .select("*")
      .eq("is_published", true)
      .order("nama", { ascending: true });

    if (error) {
      return { data: [], configured: true, error: error.message };
    }

    return {
      data: (data ?? []).map(normalizeUmkm),
      configured: true,
    };
  } catch {
    return {
      data: [],
      configured: true,
      error: "Tidak dapat terhubung ke Supabase.",
    };
  }
}

export async function getAdminUmkm(): Promise<Umkm[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("umkm")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) throw new Error(error.message);

  return (data ?? []).map(normalizeUmkm);
}

export async function getUmkmById(id: string): Promise<Umkm | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("umkm")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  if (!data) return null;

  return normalizeUmkm(data);
}
