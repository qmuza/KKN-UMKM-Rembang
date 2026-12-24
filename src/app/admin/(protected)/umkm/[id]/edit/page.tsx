import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/page-header";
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
    <div className="max-w-3xl space-y-6">
      <PageHeader title={umkm.nama} parent={{ href: "/admin", label: "Daftar UMKM" }} />
      <UmkmForm initial={umkm} />
    </div>
  );
}
