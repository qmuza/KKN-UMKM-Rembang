import type { Metadata } from "next";

import { PageHeader } from "@/components/page-header";
import { ImportUmkmView } from "@/features/umkm/components/import-umkm-view";
import { getAdminUmkm } from "@/features/umkm/queries";

export const metadata: Metadata = {
  title: "Impor UMKM",
};

export default async function ImportUmkmPage() {
  const existing = await getAdminUmkm();

  return (
    <div className="space-y-6">
      <PageHeader title="Impor data UMKM" parent={{ href: "/admin", label: "Daftar UMKM" }} />
      <ImportUmkmView existing={existing.map(({ id, nama }) => ({ id, nama }))} />
    </div>
  );
}
