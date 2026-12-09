"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { UmkmCard } from "@/components/umkm/umkm-card";
import { UmkmMapWrapper } from "@/components/umkm/umkm-map-wrapper";
import type { Umkm } from "@/lib/types";
import { cn, mapsLink, whatsappLink } from "@/lib/utils";

type CatalogExplorerProps = {
  data: Umkm[];
  configured: boolean;
  error?: string;
};

export function CatalogExplorer({
  data,
  configured,
  error,
}: CatalogExplorerProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const categories = useMemo(() => {
    const values = Array.from(
      new Set(data.map((item) => item.kategori).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b));
    return ["Semua", ...values];
  }, [data]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();

    return data.filter((item) => {
      const matchCategory = category === "Semua" || item.kategori === category;
      const matchQuery =
        !keyword ||
        [item.nama, item.deskripsi, item.alamat, item.kategori]
          .filter(Boolean)
          .some((value) => value!.toLowerCase().includes(keyword));

      return matchCategory && matchQuery;
    });
  }, [data, query, category]);

  const selected = data.find((item) => item.id === selectedId) ?? null;
  const waLink = selected ? whatsappLink(selected.kontak) : null;
  const directionLink = selected
    ? mapsLink(selected.latitude, selected.longitude)
    : null;

  function handleSearch(value: string) {
    setQuery(value);
    setSelectedId(null);
  }

  function handleCategory(value: string) {
    setCategory(value);
    setSelectedId(null);
  }

  return (
    <div className="space-y-4">
      {!configured && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <p className="font-semibold">Supabase belum dikonfigurasi</p>
          <p className="mt-0.5 text-amber-800">
            Isi <code>NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di <code>.env.local</code>
            , lalu jalankan migrasi database agar katalog dapat menampilkan
            data UMKM.
          </p>
        </div>
      )}

      {configured && error && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800">
          <p className="font-semibold">Gagal memuat data UMKM</p>
          <p className="mt-0.5">{error}</p>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="relative flex-1">
                <span className="sr-only">Cari UMKM</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => handleSearch(event.target.value)}
                  placeholder="Cari nama usaha, produk, atau alamat..."
                  className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                />
              </label>
              <p className="shrink-0 text-sm text-slate-500">
                <span className="font-semibold text-slate-800">
                  {filtered.length}
                </span>{" "}
                usaha ditemukan
              </p>
            </div>

            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => handleCategory(item)}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset transition",
                    category === item
                      ? "bg-emerald-700 text-white ring-emerald-700"
                      : "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50",
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {data.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="text-2xl">🏪</p>
              <p className="mt-2 font-semibold text-slate-800">
                Belum ada UMKM yang tayang
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {configured
                  ? "Tambahkan data melalui dashboard admin untuk mulai mengisi katalog."
                  : "Lengkapi konfigurasi Supabase dan migrasi database terlebih dahulu."}
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
              <p className="text-2xl">🔍</p>
              <p className="mt-2 font-semibold text-slate-800">
                Tidak ada UMKM yang cocok
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Coba kata kunci lain atau pilih kategori Semua.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {filtered.map((item) => (
                <UmkmCard
                  key={item.id}
                  umkm={item}
                  isActive={item.id === selectedId}
                  onSelect={setSelectedId}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-20 lg:h-fit">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="h-[380px] p-2 lg:h-[440px]">
              <UmkmMapWrapper
                umkm={filtered}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>

            <div className="border-t border-slate-100 p-4">
              {selected ? (
                <div>
                  <div className="flex items-start gap-3">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      {selected.foto_url ? (
                        <Image
                          src={selected.foto_url}
                          alt={`Foto ${selected.nama}`}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xl">
                          🏪
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        {selected.kategori}
                      </p>
                      <h3 className="truncate font-semibold text-slate-900">
                        {selected.nama}
                      </h3>
                      <p className="truncate text-xs text-slate-500">
                        {selected.alamat || "Alamat belum diisi"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      aria-label="Tutup detail"
                      className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="size-4"
                      >
                        <path d="m6 6 12 12M18 6 6 18" />
                      </svg>
                    </button>
                  </div>

                  <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {selected.deskripsi || "Belum ada deskripsi usaha."}
                  </p>

                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {waLink ? (
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white transition hover:bg-emerald-800"
                      >
                        Hubungi via WhatsApp
                      </a>
                    ) : (
                      <span className="flex h-9 items-center justify-center rounded-lg bg-slate-100 px-3 text-xs font-medium text-slate-400">
                        Kontak belum tersedia
                      </span>
                    )}
                    {directionLink ? (
                      <a
                        href={directionLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
                      >
                        Buka Google Maps
                      </a>
                    ) : (
                      <span className="flex h-9 items-center justify-center rounded-lg bg-slate-100 px-3 text-xs font-medium text-slate-400">
                        Koordinat belum diisi
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="py-2 text-center">
                  <p className="text-sm font-semibold text-slate-800">
                    Pilih UMKM untuk melihat detail
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    Klik kartu usaha atau marker pada peta. Lokasi usaha akan
                    disorot otomatis.
                  </p>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
