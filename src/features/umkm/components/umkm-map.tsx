"use client";

import dynamic from "next/dynamic";

export const UmkmMap = dynamic(
  async () => (await import("@/features/umkm/components/umkm-map-canvas")).UmkmMapCanvas,
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-canvas bg-dots" />,
  },
);
