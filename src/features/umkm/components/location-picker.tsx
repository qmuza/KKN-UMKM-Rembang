"use client";

import dynamic from "next/dynamic";

export const LocationPicker = dynamic(
  async () =>
    (await import("@/features/umkm/components/location-picker-canvas")).LocationPickerCanvas,
  {
    ssr: false,
    loading: () => <div className="h-full w-full bg-canvas bg-dots" />,
  },
);
