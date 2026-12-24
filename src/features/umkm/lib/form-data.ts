import { z } from "zod";

import { parseCoordinates } from "@/features/umkm/lib/location";
import { umkmInput } from "@/features/umkm/schema";
import { getText } from "@/lib/form-data";

type UmkmFormValues = z.infer<typeof umkmInput>;

export type UmkmFieldErrors = Partial<Record<keyof UmkmFormValues | "koordinat", string[]>>;

type ParsedUmkmForm =
  | { values: UmkmFormValues; fieldErrors?: never }
  | { values?: never; fieldErrors: UmkmFieldErrors };

function getOptionalText(formData: FormData, name: string) {
  return getText(formData, name) || null;
}

export function parseUmkmForm(formData: FormData): ParsedUmkmForm {
  const koordinat = getText(formData, "koordinat");
  const position = parseCoordinates(koordinat);
  const { data, error } = umkmInput.safeParse({
    nama: getText(formData, "nama"),
    kategori: getText(formData, "kategori"),
    deskripsi: getOptionalText(formData, "deskripsi"),
    alamat: getOptionalText(formData, "alamat"),
    kontak: getOptionalText(formData, "kontak"),
    foto_path: getOptionalText(formData, "foto_path"),
    latitude: position?.[0] ?? null,
    longitude: position?.[1] ?? null,
    is_published: formData.get("is_published") === "on",
  });

  const fieldErrors: UmkmFieldErrors = error ? z.flattenError(error).fieldErrors : {};
  if (koordinat && !position) {
    fieldErrors.koordinat = ["Salin koordinat dari Google Maps, contoh: -6.740500, 111.414200."];
  }

  return error || fieldErrors.koordinat ? { fieldErrors } : { values: data };
}
