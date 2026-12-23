import Link from "next/link";

import { DeleteUmkmButton } from "@/features/umkm/components/delete-umkm-button";
import { formatCoordinates, getCoordinates } from "@/features/umkm/location";
import type { Umkm } from "@/features/umkm/types";
import { cn } from "@/lib/cn";

const dateFormatter = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" });

export function UmkmTable({ data }: { data: Umkm[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] text-left text-sm">
        <thead className="bg-slate-50 text-xs tracking-wide text-slate-500 uppercase">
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
          {data.map((item) => {
            const coordinates = getCoordinates(item);

            return (
              <tr key={item.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-900">{item.nama}</p>
                  <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-slate-500">
                    {item.alamat || "Alamat belum diisi"}
                  </p>
                </td>
                <td className="px-4 py-3 text-slate-600">{item.kategori}</td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
                      item.is_published
                        ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                        : "bg-amber-50 text-amber-700 ring-amber-200",
                    )}
                  >
                    {item.is_published ? "Tayang" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-slate-500">
                  {coordinates ? (
                    <span>{formatCoordinates(coordinates)}</span>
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
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
