"use client";

import Link from "next/link";
import { useActionState } from "react";

import { buttonClass } from "@/components/button-class";
import { controlClass, Field, FormError } from "@/components/form";
import { siteConfig } from "@/config/site";
import { saveUmkmAction } from "@/features/umkm/actions";
import { suggestedCategories } from "@/features/umkm/categories";
import type { Umkm } from "@/features/umkm/types";
import { cn } from "@/lib/cn";
import { getText } from "@/lib/form-data";

const inputClass = cn("h-10", controlClass);

type TextFieldName =
  "nama" | "kategori" | "deskripsi" | "alamat" | "kontak" | "foto_url" | "latitude" | "longitude";

type FormState = Awaited<ReturnType<typeof saveUmkmAction>> & { submitted?: FormData };

async function submitForm(_state: FormState, formData: FormData): Promise<FormState> {
  return { ...(await saveUmkmAction(formData)), submitted: formData };
}

export function UmkmForm({ initial }: { initial?: Umkm }) {
  const [state, formAction, pending] = useActionState(submitForm, {});
  const { error, fieldErrors, submitted } = state;

  // React resets the form after every action, so a rejected submission is restored from its own data.
  function control(name: TextFieldName) {
    return {
      id: name,
      name,
      defaultValue: submitted ? getText(submitted, name) : (initial?.[name] ?? ""),
    };
  }

  const isPublished = submitted
    ? submitted.get("is_published") === "on"
    : (initial?.is_published ?? true);
  const submitLabel = initial ? "Simpan Perubahan" : "Tambah UMKM";

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="id" value={initial?.id ?? ""} />

      <FormError message={error} />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Informasi usaha</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field name="nama" label="Nama usaha" required error={fieldErrors?.nama}>
            <input
              {...control("nama")}
              required
              className={inputClass}
              placeholder="Contoh: Keripik Pisang Sri Rejeki"
            />
          </Field>

          <Field name="kategori" label="Kategori" required error={fieldErrors?.kategori}>
            <input
              {...control("kategori")}
              required
              className={inputClass}
              placeholder="Kuliner, Kriya, Jasa, Furnitur..."
              list="kategori-options"
            />
            <datalist id="kategori-options">
              {suggestedCategories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </datalist>
          </Field>

          <Field name="deskripsi" label="Deskripsi singkat" className="sm:col-span-2">
            <textarea
              {...control("deskripsi")}
              rows={4}
              className={cn("py-2", controlClass)}
              placeholder="Jelaskan produk atau layanan usaha secara singkat."
            />
          </Field>

          <Field name="alamat" label="Alamat" className="sm:col-span-2">
            <input
              {...control("alamat")}
              className={inputClass}
              placeholder={`Dusun, RT/RW, ${siteConfig.villageFullName}`}
            />
          </Field>

          <Field
            name="kontak"
            label="Kontak / WhatsApp"
            hint="Nomor akan diubah otomatis menjadi tautan wa.me."
          >
            <input {...control("kontak")} className={inputClass} placeholder="0812-3456-7890" />
          </Field>

          <Field
            name="foto_url"
            label="URL foto produk"
            hint="Gunakan URL publik dari Supabase Storage atau layanan lain."
          >
            <input
              {...control("foto_url")}
              type="url"
              className={inputClass}
              placeholder="https://.../foto-umkm.jpg"
            />
          </Field>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">Lokasi usaha</h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Ambil koordinat dari Google Maps: klik kanan pada titik lokasi, lalu salin angka latitude
          dan longitude. Isi keduanya atau kosongkan keduanya.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field name="latitude" label="Latitude" error={fieldErrors?.latitude}>
            <input
              {...control("latitude")}
              type="number"
              step="any"
              className={inputClass}
              placeholder="-6.740500"
            />
          </Field>

          <Field name="longitude" label="Longitude" error={fieldErrors?.longitude}>
            <input
              {...control("longitude")}
              type="number"
              step="any"
              className={inputClass}
              placeholder="111.414200"
            />
          </Field>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="is_published"
            defaultChecked={isPublished}
            className="mt-0.5 size-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-500"
          />
          <span>
            <span className="block text-sm font-medium text-slate-800">
              Tayangkan di katalog publik
            </span>
            <span className="block text-xs text-slate-500">
              Jika tidak dicentang, data disimpan sebagai draft dan tidak tampil di halaman utama.
            </span>
          </span>
        </label>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/admin" className={buttonClass("outline", "md")}>
          Batal
        </Link>
        <button type="submit" disabled={pending} className={buttonClass("primary", "md")}>
          {pending ? "Menyimpan..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
