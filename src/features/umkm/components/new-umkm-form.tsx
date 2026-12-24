"use client";

import { useEffect, useState } from "react";

import { UmkmForm } from "@/features/umkm/components/umkm-form";

/** Starts over with an empty form after "Simpan dan tambah lagi". */
export function NewUmkmForm() {
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    if (savedCount > 0) document.getElementById("nama")?.focus();
  }, [savedCount]);

  return <UmkmForm key={savedCount} onAddAnother={() => setSavedCount(savedCount + 1)} />;
}
