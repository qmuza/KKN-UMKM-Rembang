"use client";

import dynamic from "next/dynamic";

export const LocationPicker = dynamic(
  async () =>
    (await import("@/features/umkm/components/location-picker-canvas")).LocationPickerCanvas,
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-muted text-sm text-muted-foreground">
        Memuat peta...
      </div>
    ),
  },
);
