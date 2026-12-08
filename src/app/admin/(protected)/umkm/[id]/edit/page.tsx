import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UmkmForm } from "@/components/admin/umkm-form";
import { getUmkmById } from "@/lib/data/umkm";

export const metadata: Metadata = {
  title: "Edit UMKM",
  robots: { index: false, follow: false },
};

export default async function EditUmkmPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const umkm = await getUmkmById(id);

  if (!umkm) notFound();

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/admin"
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
        >
          ← Kembali ke dashboard
        </Link>
        <h1 className="mt-2 text-lg font-bold tracking-tight text-slate-900">
          Edit UMKM
        </h1>
        <p className="mt-1 text-sm text-slate-500">{umkm.nama}</p>
      </div>
      <UmkmForm initial={umkm} />
    </div>
  );
}
