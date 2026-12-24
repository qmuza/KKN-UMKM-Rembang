import { z } from "zod";

import { umkmInput } from "@/features/umkm/schema";
import { getText } from "@/lib/form-data";

type UmkmFormValues = z.infer<typeof umkmInput>;

export type UmkmFieldErrors = Partial<Record<keyof UmkmFormValues, string[]>>;

type ParsedUmkmForm =
  | { values: UmkmFormValues; fieldErrors?: never }
  | { values?: never; fieldErrors: UmkmFieldErrors };

function getCoordinate(formData: FormData, name: string) {
  const raw = getText(formData, name).replace(",", ".");
  return raw ? Number(raw) : null;
}

export function parseUmkmForm(formData: FormData): ParsedUmkmForm {
  const { data, error } = umkmInput.safeParse({
    nama: getText(formData, "nama"),
    kategori: getText(formData, "kategori"),
    deskripsi: getText(formData, "deskripsi") || null,
    alamat: getText(formData, "alamat") || null,
    kontak: getText(formData, "kontak") || null,
    foto_path: getText(formData, "foto_path") || null,
    latitude: getCoordinate(formData, "latitude"),
    longitude: getCoordinate(formData, "longitude"),
    is_published: formData.get("is_published") === "on",
  });

  return error ? { fieldErrors: z.flattenError(error).fieldErrors } : { values: data };
}
