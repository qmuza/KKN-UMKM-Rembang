import { z } from "zod";

import { whatsappLink } from "@/features/umkm/lib/whatsapp";

const latitudeError = "Latitude harus berada di antara -90 dan 90.";
const longitudeError = "Longitude harus berada di antara -180 dan 180.";
const pairedCoordinatesMessage = "Isi latitude dan longitude sekaligus, atau kosongkan keduanya.";

const baseUmkmFields = {
  nama: z.string().trim().min(1, "Isi nama usaha."),
  kategori: z.string().trim().min(1, "Pilih atau tulis kategori."),
  deskripsi: z.string().nullable(),
  alamat: z.string().nullable(),
  kontak: z
    .string()
    .refine((value) => whatsappLink(value) !== null, "Isi satu nomor, contoh: 0812-3456-7890.")
    .nullable(),
  latitude: z.number(latitudeError).min(-90, latitudeError).max(90, latitudeError).nullable(),
  longitude: z.number(longitudeError).min(-180, longitudeError).max(180, longitudeError).nullable(),
};

/** The editable fields of a UMKM. The form and the procedures validate with the same rules. */
export const umkmInput = z
  .object({
    ...baseUmkmFields,
    foto_path: z
      .string()
      .regex(/^umkm\/[0-9a-f-]{36}\.(?:jpg|png|webp|avif)$/)
      .nullable(),
    is_published: z.boolean(),
  })
  .refine(({ latitude, longitude }) => (latitude === null) === (longitude === null), {
    path: ["latitude"],
    error: pairedCoordinatesMessage,
  });

export const umkmIdInput = z.object({ id: z.uuid() });

export const umkmBatchUpdateInput = z.object({
  ids: z.array(z.uuid()).min(1).max(200),
  action: z.discriminatedUnion("type", [
    z.object({ type: z.literal("publish") }),
    z.object({ type: z.literal("unpublish") }),
    z.object({
      type: z.literal("category"),
      kategori: z.string().trim().min(1, "Isi kategori.").max(80),
    }),
  ]),
});

export const umkmBatchDeleteInput = z.object({
  ids: z.array(z.uuid()).min(1).max(200),
});

export const umkmImportRowInput = z
  .object({
    ...baseUmkmFields,
    is_published: z.boolean().default(true),
  })
  .refine(({ latitude, longitude }) => (latitude === null) === (longitude === null), {
    path: ["latitude"],
    error: pairedCoordinatesMessage,
  });

export const umkmBatchImportInput = z.object({
  rows: z.array(umkmImportRowInput).min(1).max(500),
  updateExisting: z.boolean().default(true),
});

export const umkmPhotoInput = z.object({
  type: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
});
