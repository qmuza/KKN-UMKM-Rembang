import Image from "next/image";

import { PinIcon } from "@/components/icons";
import { categoryStyle } from "@/features/umkm/categories";
import { getCoordinates } from "@/features/umkm/location";
import type { Umkm } from "@/features/umkm/types";
import { cn } from "@/lib/cn";

type UmkmCardProps = {
  umkm: Umkm;
  isActive: boolean;
  onSelect: (id: string) => void;
};

export function UmkmCard({ umkm, isActive, onSelect }: UmkmCardProps) {
  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border bg-white shadow-sm transition",
        isActive
          ? "border-emerald-400 ring-2 ring-emerald-100"
          : "border-slate-200 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md",
      )}
    >
      <button type="button" onClick={() => onSelect(umkm.id)} className="block w-full text-left">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
          {umkm.foto_url ? (
            <Image
              src={umkm.foto_url}
              alt={`Foto ${umkm.nama}`}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-50 to-amber-50 text-4xl">
              🏪
            </div>
          )}
          <span
            className={cn(
              "absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
              categoryStyle(umkm.kategori),
            )}
          >
            {umkm.kategori}
          </span>
        </div>

        <div className="p-4">
          <h3 className="line-clamp-1 text-base font-semibold text-slate-900">{umkm.nama}</h3>
          <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">
            {umkm.deskripsi || "Belum ada deskripsi usaha."}
          </p>
          <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-500">
            <PinIcon className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
            <span className="line-clamp-1">{umkm.alamat || "Alamat belum diisi"}</span>
          </p>
        </div>
      </button>

      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
        <span className="text-xs text-slate-400">
          {getCoordinates(umkm) ? "Lokasi tersedia" : "Lokasi belum diisi"}
        </span>
        <button
          type="button"
          onClick={() => onSelect(umkm.id)}
          className="text-xs font-semibold text-emerald-700 transition hover:text-emerald-900"
        >
          Lihat detail →
        </button>
      </div>
    </article>
  );
}
