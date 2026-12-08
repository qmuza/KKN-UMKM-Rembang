import type { Metadata } from "next";
import Link from "next/link";
import { DeleteUmkmButton } from "@/components/admin/delete-umkm-button";
import { getAdminUmkm } from "@/lib/data/umkm";
import { formatCoordinate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Dashboard Admin",
  robots: { index: false, follow: false },
};

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
});

export default async function AdminDashboardPage() {
  const data = await getAdminUmkm();

  const published = data.filter((item) => item.is_published).length;
  const draft = data.length - published;
  const withoutLocation = data.filter(
    (item) => item.latitude === null || item.longitude === null,
  ).length;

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
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-base font-semibold text-slate-900">
              Daftar UMKM
            </h1>
            <p className="text-xs text-slate-500">
              Kelola informasi usaha, foto, kontak, dan koordinat lokasi.
            </p>
          </div>
          <Link
            href="/admin/umkm/new"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white transition hover:bg-emerald-800"
          >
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
            <Link
              href="/admin/umkm/new"
              className="mt-4 inline-flex h-10 items-center justify-center rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Tambah UMKM
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Usaha</th>
                  <th className="px-4 py-3 font-semibold">Kategori</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Koordinat</th>
                  <th className="px-4 py-3 font-semibold">Diperbarui</th>
                  <th className="px-4 py-3 text-right font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-900">
                        {item.nama}
                      </p>
                      <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-slate-500">
                        {item.alamat || "Alamat belum diisi"}
                      </p>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {item.kategori}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          item.is_published
                            ? "rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200"
                            : "rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-200"
                        }
                      >
                        {item.is_published ? "Tayang" : "Draft"}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">
                      {item.latitude !== null && item.longitude !== null ? (
                        <span>
                          {formatCoordinate(item.latitude)},{" "}
                          {formatCoordinate(item.longitude)}
                        </span>
                      ) : (
                        <span className="text-rose-500">Belum diisi</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {dateFormatter.format(new Date(item.updated_at))}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/admin/umkm/${item.id}/edit`}
                          className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
                        >
                          Edit
                        </Link>
                        <DeleteUmkmButton id={item.id} nama={item.nama} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
