import Link from "next/link";

import { StoreIcon } from "@/components/icons";
import { siteConfig } from "@/config/site";

const sections = [
  { href: "#katalog", label: "Katalog" },
  { href: "#tentang", label: "Tentang" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-700 text-white shadow-sm">
            <StoreIcon className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-tight text-slate-900">
              {siteConfig.headerBrand}
            </span>
            <span className="block text-xs text-slate-500">
              Katalog &amp; Peta Digital {siteConfig.villageType}
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {sections.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="hidden rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:block"
            >
              {label}
            </a>
          ))}
          <Link
            href="/admin"
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
