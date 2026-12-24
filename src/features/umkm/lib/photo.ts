import { getSupabaseUrl } from "@/lib/supabase/config";

export const photoBucket = "umkm-images";

/** Accepted image types and their file extensions. The bucket enforces the same list. */
export const photoExtensions = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
} as const;

export type PhotoType = keyof typeof photoExtensions;

const maxPhotoBytes = 5 * 1024 * 1024;

export function isPhotoType(type: string): type is PhotoType {
  return type in photoExtensions;
}

export function getPhotoFileError(file: File) {
  if (!isPhotoType(file.type)) return "Format foto harus JPG, PNG, WebP, atau AVIF.";
  if (file.size > maxPhotoBytes) return "Ukuran foto maksimal 5 MB.";
  return null;
}

/** Without Supabase, the demo catalog serves its photos from `public/`. */
export function getPhotoUrl(path: string) {
  const supabaseUrl = getSupabaseUrl();
  return supabaseUrl
    ? `${supabaseUrl}/storage/v1/object/public/${photoBucket}/${path}`
    : `/${path}`;
}
