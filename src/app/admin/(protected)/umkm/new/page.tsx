import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { UmkmForm } from "@/features/umkm/components/umkm-form";

export const metadata: Metadata = {
  title: "Tambah UMKM",
  robots: { index: false, follow: false },
};

export default function NewUmkmPage() {
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="Tambah UMKM" parent={{ href: "/admin", label: "Daftar UMKM" }} />
      <UmkmForm />
    </div>
  );
}
