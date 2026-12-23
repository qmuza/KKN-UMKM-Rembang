import Link from "next/link";

import { buttonClass } from "@/components/button-class";
import { cn } from "@/lib/cn";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
      <p className="text-5xl">🏪</p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        Halaman yang Anda cari mungkin sudah dipindahkan atau tidak tersedia.
      </p>
      <Link href="/" className={cn("mt-6", buttonClass("primary", "md"))}>
        Kembali ke katalog
      </Link>
    </main>
  );
}
