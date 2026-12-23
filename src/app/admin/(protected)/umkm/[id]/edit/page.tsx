import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Typography } from "@/components/ui/typography";
import { UmkmForm } from "@/features/umkm/components/umkm-form";
import { getUmkmById } from "@/features/umkm/queries";

export const metadata: Metadata = {
  title: "Edit UMKM",
  robots: { index: false, follow: false },
};

export default async function EditUmkmPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const umkm = await getUmkmById(id);

  if (!umkm) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Typography variant="h1">Edit {umkm.nama}</Typography>
      <UmkmForm initial={umkm} />
    </div>
  );
}
