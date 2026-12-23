import type { Metadata } from "next";
import Link from "next/link";

import { buttonClass } from "@/components/button-class";
import { UmkmTable } from "@/features/umkm/components/umkm-table";
import { getCoordinates } from "@/features/umkm/location";
import { getAdminUmkm } from "@/features/umkm/queries";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Dashboard Admin",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const data = await getAdminUmkm();

  const published = data.filter((item) => item.is_published).length;
  const draft = data.length - published;
  const withoutLocation = data.filter((item) => !getCoordinates(item)).length;

  const stats = [
    { label: "Total UMKM", value: data.length, tone: "bg-slate-900" },
    { label: "Tayang", value: published, tone: "bg-emerald-700" },
    { label: "Draft", value: draft, tone: "bg-amber-600" },
    {
      label: "Tanpa koordinat",
      value: withoutLocation,
      tone: "bg-rose-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${item.tone}`} />
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
            </div>
            <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-base font-semibold text-slate-900">Daftar UMKM</h1>
            <p className="text-xs text-slate-500">
              Kelola informasi usaha, foto, kontak, dan koordinat lokasi.
            </p>
          </div>
          <Link href="/admin/umkm/new" className={buttonClass("primary", "sm")}>
            + Tambah UMKM
          </Link>
        </div>

        {data.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="text-3xl">🏪</p>
            <p className="mt-2 font-semibold text-slate-800">Belum ada data</p>
            <p className="mt-1 text-sm text-slate-500">
              Tambahkan UMKM pertama untuk mulai mengisi katalog desa.
            </p>
            <Link href="/admin/umkm/new" className={cn("mt-4", buttonClass("primary", "md"))}>
              Tambah UMKM
            </Link>
          </div>
        ) : (
          <UmkmTable data={data} />
        )}
      </div>
    </div>
  );
}
