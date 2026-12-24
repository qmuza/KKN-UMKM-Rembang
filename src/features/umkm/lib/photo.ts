import { getImageProps } from "next/image";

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

/** The bucket rejects larger files. */
const maxPhotoBytes = 5 * 1024 * 1024;
const maxPhotoSide = 1600;

export function isPhotoType(type: string): type is PhotoType {
  return type in photoExtensions;
}

export async function getPhotoFileError(file: File) {
  if (!isPhotoType(file.type)) return "Pilih foto JPG, PNG, WebP, atau AVIF.";

  try {
    const image = await createImageBitmap(file);
    image.close();
    return null;
  } catch {
    return "Foto tidak dapat dibuka. Pilih foto lain.";
  }
}

/** Scales a large photo down to a JPEG, so a phone photo uploads quickly and fits the bucket. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, maxPhotoSide / Math.max(image.width, image.height));
  if (scale === 1 && file.size <= maxPhotoBytes) return file;

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("This browser cannot resize photos");

  // JPEG has no transparency, and clear pixels would turn black.
  context.fillStyle = "white";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Failed to resize the photo"))),
      "image/jpeg",
      0.85,
    );
  });
}

/** Without Supabase, the demo catalog serves its photos from `public/`. */
export function getPhotoUrl(path: string) {
  const supabaseUrl = getSupabaseUrl();
  return supabaseUrl
    ? `${supabaseUrl}/storage/v1/object/public/${photoBucket}/${path}`
    : `/${path}`;
}

/**
 * A copy for link previews, made by the image optimizer. It is a JPEG or PNG for apps that do not
 * ask for WebP, and small enough for WhatsApp to show.
 */
export function getPhotoPreviewUrl(path: string) {
  // The optimizer doubles the width for sharp screens, so this requests 1200 pixels.
  return getImageProps({ src: getPhotoUrl(path), alt: "", width: 600, height: 400 }).props.src;
}
