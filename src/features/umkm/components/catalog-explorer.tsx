"use client";

import { useState } from "react";

import { SearchIcon } from "@/components/icons";
import { ALL_CATEGORIES, filterCatalog, listCategories } from "@/features/umkm/catalog";
import { UmkmCard } from "@/features/umkm/components/umkm-card";
import { UmkmDetail } from "@/features/umkm/components/umkm-detail";
import { UmkmMap } from "@/features/umkm/components/umkm-map";
import type { Umkm } from "@/features/umkm/types";
import { cn } from "@/lib/cn";

function EmptyCatalog({ icon, title, hint }: { icon: string; title: string; hint: string }) {
  return (
    <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <p className="text-2xl">{icon}</p>
      <p className="mt-2 font-semibold text-slate-800">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{hint}</p>
    </div>
  );
}

export function CatalogExplorer({ data }: { data: Umkm[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filtered = filterCatalog(data, { query, category });
  const selected = filtered.find((item) => item.id === selectedId);

  function handleSearch(value: string) {
    setQuery(value);
    setSelectedId(null);
  }

  function handleCategory(value: string) {
    setCategory(value);
    setSelectedId(null);
  }

  function renderResults() {
    if (data.length === 0) {
      return (
        <EmptyCatalog
          icon="🏪"
          title="Belum ada UMKM yang tayang"
          hint="Tambahkan data melalui dashboard admin untuk mulai mengisi katalog."
        />
      );
    }

    if (filtered.length === 0) {
      return (
        <EmptyCatalog
          icon="🔍"
          title="Tidak ada UMKM yang cocok"
          hint="Coba kata kunci lain atau pilih kategori Semua."
        />
      );
    }

    return (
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
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="min-w-0">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1">
              <span className="sr-only">Cari UMKM</span>
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(event) => handleSearch(event.target.value)}
                placeholder="Cari nama usaha, produk, atau alamat..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50 pr-3 pl-9 text-sm text-slate-800 transition outline-none placeholder:text-slate-400 focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100"
              />
            </label>
            <p className="shrink-0 text-sm text-slate-500">
              <span className="font-semibold text-slate-800">{filtered.length}</span> usaha
              ditemukan
            </p>
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {listCategories(data).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => handleCategory(item)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 transition ring-inset",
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

        {renderResults()}
      </div>

      <aside className="lg:sticky lg:top-20 lg:h-fit">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="h-[380px] p-2 lg:h-[440px]">
            <UmkmMap umkm={filtered} selectedId={selectedId} onSelect={setSelectedId} />
          </div>

          <div className="border-t border-slate-100 p-4">
            {selected ? (
              <UmkmDetail umkm={selected} onClose={() => setSelectedId(null)} />
            ) : (
              <div className="py-2 text-center">
                <p className="text-sm font-semibold text-slate-800">
                  Pilih UMKM untuk melihat detail
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  Klik kartu usaha atau marker pada peta. Lokasi usaha akan disorot otomatis.
                </p>
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
