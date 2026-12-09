"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveUmkmAction } from "@/app/admin/actions";
import { siteConfig } from "@/config/site";
import type { ActionState, Umkm } from "@/lib/types";

const inputClass =
  "h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100";

type UmkmFormProps = {
  initial?: Umkm | null;
};

const initialState: ActionState = {};

export function UmkmForm({ initial }: UmkmFormProps) {
  const [state, formAction, pending] = useActionState(
    saveUmkmAction,
    initialState,
  );
  const isEdit = Boolean(initial?.id);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="id" value={initial?.id ?? ""} />
      <input type="hidden" name="slug" value={initial?.slug ?? ""} />

      {state.error && (
        <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {state.error}
        </p>
      )}

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">
          Informasi usaha
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="nama"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Nama usaha <span className="text-rose-500">*</span>
            </label>
            <input
              id="nama"
              name="nama"
              required
              defaultValue={initial?.nama ?? ""}
              className={inputClass}
              placeholder="Contoh: Keripik Pisang Sri Rejeki"
            />
            {state.fieldErrors?.nama && (
              <p className="mt-1 text-xs text-rose-600">
                {state.fieldErrors.nama}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="kategori"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Kategori <span className="text-rose-500">*</span>
            </label>
            <input
              id="kategori"
              name="kategori"
              required
              defaultValue={initial?.kategori ?? ""}
              className={inputClass}
              placeholder="Kuliner, Kriya, Jasa, Furnitur..."
              list="kategori-options"
            />
            <datalist id="kategori-options">
              <option value="Kuliner" />
              <option value="Kriya" />
              <option value="Furnitur" />
              <option value="Jasa" />
              <option value="Pertanian" />
            </datalist>
            {state.fieldErrors?.kategori && (
              <p className="mt-1 text-xs text-rose-600">
                {state.fieldErrors.kategori}
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="deskripsi"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Deskripsi singkat
            </label>
            <textarea
              id="deskripsi"
              name="deskripsi"
              rows={4}
              defaultValue={initial?.deskripsi ?? ""}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              placeholder="Jelaskan produk atau layanan usaha secara singkat."
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="alamat"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Alamat
            </label>
            <input
              id="alamat"
              name="alamat"
              defaultValue={initial?.alamat ?? ""}
              className={inputClass}
              placeholder={`Dusun, RT/RW, ${siteConfig.villageFullName}`}
            />
          </div>

          <div>
            <label
              htmlFor="kontak"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Kontak / WhatsApp
            </label>
            <input
              id="kontak"
              name="kontak"
              defaultValue={initial?.kontak ?? ""}
              className={inputClass}
              placeholder="0812-3456-7890"
            />
            <p className="mt-1 text-xs text-slate-400">
              Nomor akan diubah otomatis menjadi tautan wa.me.
            </p>
          </div>

          <div>
            <label
              htmlFor="foto_url"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              URL foto produk
            </label>
            <input
              id="foto_url"
              name="foto_url"
              type="url"
              defaultValue={initial?.foto_url ?? ""}
              className={inputClass}
              placeholder="https://.../foto-umkm.jpg"
            />
            <p className="mt-1 text-xs text-slate-400">
              Gunakan URL publik dari Supabase Storage atau layanan lain.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-900">
          Lokasi usaha
        </h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Ambil koordinat dari Google Maps: klik kanan pada titik lokasi, lalu
          salin angka latitude dan longitude. Isi keduanya atau kosongkan
          keduanya.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="latitude"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Latitude
            </label>
            <input
              id="latitude"
              name="latitude"
              type="number"
              step="any"
              defaultValue={initial?.latitude ?? ""}
              className={inputClass}
              placeholder="-6.740500"
            />
            {state.fieldErrors?.latitude && (
              <p className="mt-1 text-xs text-rose-600">
                {state.fieldErrors.latitude}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="longitude"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Longitude
            </label>
            <input
              id="longitude"
              name="longitude"
              type="number"
              step="any"
              defaultValue={initial?.longitude ?? ""}
              className={inputClass}
              placeholder="111.414200"
            />
            {state.fieldErrors?.longitude && (
              <p className="mt-1 text-xs text-rose-600">
                {state.fieldErrors.longitude}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="is_published"
            defaultChecked={initial ? initial.is_published : true}
            className="mt-0.5 size-4 rounded border-slate-300 text-emerald-700 focus:ring-emerald-500"
          />
          <span>
            <span className="block text-sm font-medium text-slate-800">
              Tayangkan di katalog publik
            </span>
            <span className="block text-xs text-slate-500">
              Jika tidak dicentang, data disimpan sebagai draft dan tidak tampil
              di halaman utama.
            </span>
          </span>
        </label>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link
          href="/admin"
          className="flex h-10 items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
        >
          Batal
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="flex h-10 items-center justify-center rounded-xl bg-emerald-700 px-5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending
            ? "Menyimpan..."
            : isEdit
              ? "Simpan Perubahan"
              : "Tambah UMKM"}
        </button>
      </div>
    </form>
  );
}
