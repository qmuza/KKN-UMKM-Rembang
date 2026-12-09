import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { siteConfig } from "@/config/site";
import { signOutAction } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const profile = await requireAdmin();

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/admin" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-emerald-700 text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="size-4"
                >
                  <path d="M3 9.5 5.2 4h13.6L21 9.5" />
                  <path d="M4 9.5h16V20H4z" />
                  <path d="M9 20v-5h6v5" />
                </svg>
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900">
                  Panel UMKM
                </span>
                <span className="block text-xs text-slate-500">
                  {siteConfig.villageFullName}
                </span>
              </span>
            </Link>
          </div>

          <nav className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin"
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/umkm/new"
              className="rounded-lg bg-emerald-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              + Tambah UMKM
            </Link>
            <Link
              href="/"
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Lihat situs
            </Link>
            <form action={signOutAction}>
              <button
                type="submit"
                className="rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
              >
                Keluar
              </button>
            </form>
          </nav>
        </div>
      </header>

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Masuk sebagai{" "}
            <span className="font-semibold text-slate-800">
              {profile.full_name || "Administrator"}
            </span>
          </p>
          <p className="text-xs text-slate-400">
            Perubahan data langsung tampil di halaman katalog.
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
