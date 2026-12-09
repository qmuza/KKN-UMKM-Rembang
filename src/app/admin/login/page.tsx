import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { siteConfig } from "@/config/site";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Masuk Admin",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  const configured = isSupabaseConfigured();

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-emerald-50/80 transition hover:text-white"
        >
          <span aria-hidden="true">←</span> Kembali ke katalog
        </Link>

        <div className="rounded-3xl border border-white/15 bg-white p-7 shadow-2xl shadow-emerald-950/30 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="size-5"
              >
                <rect x="4" y="10" width="16" height="10" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>
            </span>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                Dashboard Admin
              </h1>
              <p className="text-xs text-slate-500">
                Pengelolaan Katalog UMKM {siteConfig.villageName}
              </p>
            </div>
          </div>

          {!configured ? (
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">Supabase belum dikonfigurasi</p>
              <p className="mt-1 leading-6">
                Salin <code>.env.example</code> menjadi <code>.env.local</code>,
                lalu isi URL dan anon key project Supabase. Setelah itu jalankan
                migrasi di folder <code>supabase/migrations</code>.
              </p>
            </div>
          ) : (
            <div className="mt-6">
              <LoginForm />
              <p className="mt-5 text-center text-xs leading-5 text-slate-500">
                Akun administrator dibuat melalui Supabase Auth. Aktifkan
                pendaftaran hanya saat membuat akun pertama, lalu nonaktifkan
                kembali.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
