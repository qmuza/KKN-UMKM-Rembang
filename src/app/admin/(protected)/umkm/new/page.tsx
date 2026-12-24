import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { NewUmkmForm } from "@/features/umkm/components/new-umkm-form";

export const metadata: Metadata = {
  title: "Tambah UMKM",
};

export default function NewUmkmPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="Tambah UMKM" parent={{ href: "/admin", label: "Daftar UMKM" }} />
      <NewUmkmForm />
    </div>
  );
}
