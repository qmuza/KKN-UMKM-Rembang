import { getCoordinates } from "@/features/umkm/lib/location";
import { searchUmkm } from "@/features/umkm/lib/search";
import { whatsappLink } from "@/features/umkm/lib/whatsapp";
import type { Umkm } from "@/features/umkm/types";

export type MissingField = "foto" | "kontak" | "koordinat";
export type AdminView = "all" | "published" | "draft" | "incomplete";

export function getMissingFields(umkm: Umkm): MissingField[] {
  const missing: MissingField[] = [];
  if (!umkm.foto_path) missing.push("foto");
  if (!whatsappLink(umkm.kontak)) missing.push("kontak");
  if (!getCoordinates(umkm)) missing.push("koordinat");
  return missing;
}

export function summarizeDashboard(data: Umkm[]) {
  let published = 0;
  let draft = 0;
  let incomplete = 0;

  for (const item of data) {
    if (item.is_published) published += 1;
    else draft += 1;
    if (getMissingFields(item).length > 0) incomplete += 1;
  }

  return {
    total: data.length,
    published,
    draft,
    incomplete,
  };
}

export function filterAdminUmkm(data: Umkm[], view: AdminView, query: string): Umkm[] {
  return searchUmkm(data, query, (item) => {
    if (view === "published" && !item.is_published) return false;
    if (view === "draft" && item.is_published) return false;
    if (view === "incomplete" && getMissingFields(item).length === 0) return false;
    return true;
  });
}
