import Image from "next/image";
import type { Umkm } from "@/lib/types";
import { cn } from "@/lib/utils";

type UmkmCardProps = {
  umkm: Umkm;
  isActive: boolean;
  onSelect: (id: string) => void;
};

const categoryStyles: Record<string, string> = {
  Kuliner: "bg-amber-50 text-amber-700 ring-amber-200",
  Kriya: "bg-rose-50 text-rose-700 ring-rose-200",
  Furnitur: "bg-sky-50 text-sky-700 ring-sky-200",
  Jasa: "bg-violet-50 text-violet-700 ring-violet-200",
  Pertanian: "bg-lime-50 text-lime-700 ring-lime-200",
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
      <button
        type="button"
        onClick={() => onSelect(umkm.id)}
        className="block w-full text-left"
      >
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
              "absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
              categoryStyles[umkm.kategori] ??
                "bg-slate-50 text-slate-700 ring-slate-200",
            )}
          >
            {umkm.kategori || "Lainnya"}
          </span>
        </div>

        <div className="p-4">
          <h3 className="line-clamp-1 text-base font-semibold text-slate-900">
            {umkm.nama}
          </h3>
          <p className="mt-1 line-clamp-2 min-h-10 text-sm leading-5 text-slate-600">
            {umkm.deskripsi || "Belum ada deskripsi usaha."}
          </p>
          <p className="mt-3 flex items-start gap-1.5 text-xs text-slate-500">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="mt-0.5 size-3.5 shrink-0 text-emerald-600"
            >
              <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z" />
              <circle cx="12" cy="10" r="2.4" />
            </svg>
            <span className="line-clamp-1">
              {umkm.alamat || "Alamat belum diisi"}
            </span>
          </p>
        </div>
      </button>

      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
        <span className="text-xs text-slate-400">
          {umkm.latitude !== null && umkm.longitude !== null
            ? "Lokasi tersedia"
            : "Lokasi belum diisi"}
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
