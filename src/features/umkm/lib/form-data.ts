import type { Umkm } from "@/features/umkm/types";
import { getText } from "@/lib/form-data";

type UmkmFormValues = Omit<Umkm, "id" | "slug" | "created_at" | "updated_at">;

export type UmkmFieldErrors = Partial<
  Record<"nama" | "kategori" | "foto_url" | "latitude" | "longitude", string>
>;

type ParsedUmkmForm =
  | { values: UmkmFormValues; fieldErrors?: never }
  | { values?: never; fieldErrors: UmkmFieldErrors };

function getCoordinate(formData: FormData, name: string) {
  const raw = getText(formData, name).replace(",", ".");
  return raw ? Number(raw) : null;
}

function isWithin(value: number | null, limit: number) {
  return value === null || Math.abs(value) <= limit;
}

export function isSupportedImageUrl(raw: string) {
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:") return false;
    return parsed.hostname === "images.unsplash.com" || parsed.hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

function validateCoordinates(
  latitude: number | null,
  longitude: number | null,
  fieldErrors: UmkmFieldErrors,
) {
  if (!isWithin(latitude, 90)) {
    fieldErrors.latitude = "Latitude harus berada di antara -90 dan 90.";
  }
  if (!isWithin(longitude, 180)) {
    fieldErrors.longitude = "Longitude harus berada di antara -180 dan 180.";
  }
  if ((latitude === null) !== (longitude === null)) {
    fieldErrors.latitude = "Isi latitude dan longitude sekaligus, atau kosongkan keduanya.";
  }
}

export function parseUmkmForm(formData: FormData): ParsedUmkmForm {
  const nama = getText(formData, "nama");
  const kategori = getText(formData, "kategori");
  const fotoUrl = getText(formData, "foto_url");
  const latitude = getCoordinate(formData, "latitude");
  const longitude = getCoordinate(formData, "longitude");

  const fieldErrors: UmkmFieldErrors = {};

  if (!nama) fieldErrors.nama = "Nama usaha wajib diisi.";
  if (!kategori) fieldErrors.kategori = "Kategori wajib diisi.";
  if (fotoUrl && !isSupportedImageUrl(fotoUrl)) {
    fieldErrors.foto_url = "Gunakan fitur unggah foto atau URL HTTPS dari Supabase / Unsplash.";
  }
  validateCoordinates(latitude, longitude, fieldErrors);

  if (Object.keys(fieldErrors).length > 0) return { fieldErrors };

  return {
    values: {
      nama,
      kategori,
      deskripsi: getText(formData, "deskripsi") || null,
      alamat: getText(formData, "alamat") || null,
      kontak: getText(formData, "kontak") || null,
      foto_url: fotoUrl || null,
      latitude,
      longitude,
      is_published: formData.get("is_published") === "on",
    },
  };
}
