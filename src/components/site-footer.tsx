import Link from "next/link";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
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
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {siteConfig.appName}
              </p>
              <p className="text-xs text-slate-500">
                {siteConfig.programName} · {siteConfig.villageFullName}
                {siteConfig.regency ? `, ${siteConfig.regency}` : ""}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
            Media promosi dan pemetaan usaha lokal yang terintegrasi dalam satu
            halaman. Data UMKM dikelola oleh administrator desa.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-slate-600 md:items-end">
          <a href="#katalog" className="transition hover:text-emerald-700">
            Jelajahi katalog
          </a>
          <a href="#tentang" className="transition hover:text-emerald-700">
            Tentang program
          </a>
          <Link href="/admin" className="transition hover:text-emerald-700">
            Masuk sebagai admin
          </Link>
          <p className="mt-3 text-xs text-slate-400">
            &copy; {new Date().getFullYear()} {siteConfig.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
