import type { Metadata } from "next";
import { UmkmForm } from "@/components/admin/umkm-form";

export const metadata: Metadata = {
  title: "Tambah UMKM",
  robots: { index: false, follow: false },
};

export default function NewUmkmPage() {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-bold tracking-tight text-slate-900">
          Tambah UMKM
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Lengkapi informasi usaha, kontak, dan koordinat lokasi.
        </p>
      </div>
      <UmkmForm />
    </div>
  );
}
