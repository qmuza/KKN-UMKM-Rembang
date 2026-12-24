import "server-only";
import type { Metadata, ResolvingMetadata } from "next";
import { cache } from "react";

import { siteConfig } from "@/config/site";
import { requireAdmin } from "@/features/auth/queries";
import { demoUmkm } from "@/features/umkm/lib/demo-data";
import { getPhotoPreviewUrl } from "@/features/umkm/lib/photo";
import { umkmIdInput } from "@/features/umkm/schema";
import type { Umkm } from "@/features/umkm/types";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { getPublicClient } from "@/lib/supabase/public";
import { createSessionClient } from "@/lib/supabase/server";

type Catalog = { data: Umkm[]; status: "demo" | "ready" | "failed" };

export async function getCatalog(): Promise<Catalog> {
  if (!isSupabaseConfigured()) return { data: demoUmkm, status: "demo" };

  const { data, error } = await getPublicClient()
    .from("umkm")
    .select("*")
    .eq("is_published", true)
    .order("nama", { ascending: true });

  if (error) {
    console.error("Failed to load the public catalog", error);
    return { data: [], status: "failed" };
  }

  return { data, status: "ready" };
}

/** Finds a published business. Its page and metadata share one read. */
export const getUmkmBySlug = cache(async (slug: string) => {
  if (!isSupabaseConfigured()) return demoUmkm.find((item) => item.slug === slug) ?? null;

  const { data, error } = await getPublicClient()
    .from("umkm")
    .select("*")
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) throw new Error(`Failed to load the page of ${slug}`, { cause: error });

  return data;
});

/** Describes a business to search engines and link previews. */
export async function getUmkmMetadata(slug: string, parent: ResolvingMetadata): Promise<Metadata> {
  const umkm = await getUmkmBySlug(slug);
  if (!umkm) return {};

  const description = umkm.deskripsi ?? `${umkm.kategori} di ${siteConfig.villageFullName}`;
  const images = umkm.foto_path
    ? [{ url: getPhotoPreviewUrl(umkm.foto_path), alt: `Foto ${umkm.nama}` }]
    : (await parent).openGraph?.images;

  return {
    title: umkm.nama,
    description,
    openGraph: { ...siteConfig.openGraph, title: umkm.nama, description, images },
  };
}

export async function getAdminUmkm() {
  await requireAdmin();

  const supabase = await createSessionClient();
  const { data, error } = await supabase
    .from("umkm")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) throw new Error("Failed to load the UMKM list", { cause: error });

  return data;
}

export async function getUmkmByID(id: string) {
  await requireAdmin();

  // The ID comes from the URL, and Postgres rejects a malformed UUID with an error.
  if (!umkmIdInput.safeParse({ id }).success) return null;

  const supabase = await createSessionClient();
  const { data, error } = await supabase.from("umkm").select("*").eq("id", id).maybeSingle();

  if (error) throw new Error(`Failed to load UMKM ${id}`, { cause: error });

  return data;
}
