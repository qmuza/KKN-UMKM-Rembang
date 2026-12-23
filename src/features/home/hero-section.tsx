import { siteConfig } from "@/config/site";
import { getCoordinates } from "@/features/umkm/location";
import type { Umkm } from "@/features/umkm/types";

export function HeroSection({ data }: { data: Umkm[] }) {
  const stats = [
    { label: "UMKM terdata", value: data.length },
    { label: "Kategori usaha", value: new Set(data.map((item) => item.kategori)).size },
    { label: "Titik lokasi", value: data.filter(getCoordinates).length },
  ];

  return (
    <section className="relative overflow-hidden border-b border-emerald-900/10 bg-gradient-to-br from-emerald-800 via-emerald-700 to-teal-800 text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #ffffff 0, transparent 35%), radial-gradient(circle at 80% 10%, #fbbf24 0, transparent 30%), radial-gradient(circle at 70% 80%, #34d399 0, transparent 40%)",
        }}
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-50 backdrop-blur">
            <span className="size-1.5 rounded-full bg-amber-300" />
            {siteConfig.programName} · {siteConfig.villageFullName}
          </span>
          <h1 className="mt-5 text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            Katalog Digital &amp; Peta UMKM {siteConfig.villageFullName}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-emerald-50/90 sm:text-lg">
            Temukan produk, profil usaha, dan lokasi UMKM desa dalam satu halaman. Katalog dan peta
            terintegrasi agar produk lokal lebih mudah dikenal dan dijangkau.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#katalog"
              className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-5 text-sm font-semibold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
            >
              Jelajahi Katalog
            </a>
            <a
              href="#tentang"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Tentang Program
            </a>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"
              >
                <dt className="text-xs text-emerald-100">{label}</dt>
                <dd className="mt-1 text-2xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
