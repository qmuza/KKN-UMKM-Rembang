"use client";

import dynamic from "next/dynamic";
import type { Umkm } from "@/lib/types";

const UmkmMap = dynamic(
  () => import("@/components/umkm/umkm-map").then((mod) => mod.UmkmMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center rounded-xl bg-slate-100 text-sm text-slate-500">
        Memuat peta...
      </div>
    ),
  },
);

type UmkmMapWrapperProps = {
  umkm: Umkm[];
  selectedId: string | null;
  onSelect: (id: string) => void;
};

export function UmkmMapWrapper(props: UmkmMapWrapperProps) {
  return <UmkmMap {...props} />;
}
