const noticeClass = "mb-4 rounded-2xl border px-4 py-3 text-sm font-semibold";

export function CatalogNotice({ status }: { status: "demo" | "ready" | "failed" }) {
  if (status === "demo") {
    return (
      <p className={`${noticeClass} border-amber-200 bg-amber-50 text-amber-900`}>
        Menampilkan data contoh
      </p>
    );
  }

  if (status === "failed") {
    return (
      <p className={`${noticeClass} border-rose-200 bg-rose-50 text-rose-800`}>
        Gagal memuat data UMKM
      </p>
    );
  }

  return null;
}
