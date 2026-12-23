import Image from "next/image";

import { buttonClass } from "@/components/button-class";
import { CloseIcon } from "@/components/icons";
import { directionsLink, getCoordinates } from "@/features/umkm/location";
import type { Umkm } from "@/features/umkm/types";
import { whatsappLink } from "@/features/umkm/whatsapp";

type UmkmDetailProps = {
  umkm: Umkm;
  onClose: () => void;
};

const unavailableClass =
  "flex h-9 items-center justify-center rounded-lg bg-slate-100 px-3 text-xs font-medium text-slate-400";

export function UmkmDetail({ umkm, onClose }: UmkmDetailProps) {
  const contactHref = whatsappLink(umkm.kontak);
  const coordinates = getCoordinates(umkm);

  return (
    <div>
      <div className="flex items-start gap-3">
        <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
          {umkm.foto_url ? (
            <Image
              src={umkm.foto_url}
              alt={`Foto ${umkm.nama}`}
              fill
              sizes="56px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xl">🏪</div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold tracking-wide text-emerald-700 uppercase">
            {umkm.kategori}
          </p>
          <h3 className="truncate font-semibold text-slate-900">{umkm.nama}</h3>
          <p className="truncate text-xs text-slate-500">{umkm.alamat || "Alamat belum diisi"}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail"
          className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <CloseIcon className="size-4" />
        </button>
      </div>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
        {umkm.deskripsi || "Belum ada deskripsi usaha."}
      </p>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {contactHref ? (
          <a
            href={contactHref}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("primary", "sm")}
          >
            Hubungi via WhatsApp
          </a>
        ) : (
          <span className={unavailableClass}>Kontak belum tersedia</span>
        )}
        {coordinates ? (
          <a
            href={directionsLink(coordinates)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
          >
            Buka Google Maps
          </a>
        ) : (
          <span className={unavailableClass}>Koordinat belum diisi</span>
        )}
      </div>
    </div>
  );
}
