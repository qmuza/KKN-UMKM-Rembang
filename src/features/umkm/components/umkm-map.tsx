"use client";

import dynamic from "next/dynamic";

export const UmkmMap = dynamic(
  async () => (await import("@/features/umkm/components/umkm-map-canvas")).UmkmMapCanvas,
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-xl bg-slate-100 text-sm text-slate-500">
        Memuat peta...
      </div>
    ),
  },
);
