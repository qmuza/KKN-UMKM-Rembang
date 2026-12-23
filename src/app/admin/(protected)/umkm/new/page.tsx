import type { Metadata } from "next";

import { Typography } from "@/components/ui/typography";
import { UmkmForm } from "@/features/umkm/components/umkm-form";

export const metadata: Metadata = {
  title: "Tambah UMKM",
  robots: { index: false, follow: false },
};

export default function NewUmkmPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Typography variant="h1">Tambah UMKM</Typography>
      <UmkmForm />
    </div>
  );
}
