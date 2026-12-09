import { CatalogExplorer } from "@/components/umkm/catalog-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/config/site";
import { getPublishedUmkm } from "@/lib/data/umkm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data, configured, error } = await getPublishedUmkm();
  const categoryCount = new Set(data.map((item) => item.kategori)).size;

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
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
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Katalog Digital &amp; Peta UMKM {siteConfig.villageFullName}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-emerald-50/90 sm:text-lg">
                Temukan produk, profil usaha, dan lokasi UMKM desa dalam satu
                halaman. Katalog dan peta terintegrasi agar produk lokal lebih
                mudah dikenal dan dijangkau.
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
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <dt className="text-xs text-emerald-100">UMKM terdata</dt>
                  <dd className="mt-1 text-2xl font-bold">{data.length}</dd>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <dt className="text-xs text-emerald-100">Kategori usaha</dt>
                  <dd className="mt-1 text-2xl font-bold">{categoryCount}</dd>
                </div>
                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                  <dt className="text-xs text-emerald-100">Titik lokasi</dt>
                  <dd className="mt-1 text-2xl font-bold">
                    {
                      data.filter(
                        (item) =>
                          item.latitude !== null && item.longitude !== null,
                      ).length
                    }
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="katalog" className="scroll-mt-20 bg-slate-50">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                  Katalog UMKM
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Jelajahi usaha lokal desa
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                Gunakan pencarian dan filter kategori, lalu pilih usaha untuk
                melihat detail serta lokasinya pada peta.
              </p>
            </div>

            <CatalogExplorer
              data={data}
              configured={configured}
              error={error}
            />
          </div>
        </section>

        <section id="tentang" className="scroll-mt-20 border-t border-slate-200 bg-white">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                  Tentang Program
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Satu halaman untuk promosi dan pemetaan UMKM
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  Fitur ini dikembangkan sebagai bagian dari program{" "}
                  {siteConfig.programName} di {siteConfig.villageFullName}.
                  Katalog dan peta digital menggunakan sumber data UMKM yang
                  sama, sehingga informasi usaha dan lokasi selalu selaras.
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Data dikelola oleh administrator atau perangkat desa melalui
                  dashboard sederhana berbasis Supabase.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  {
                    icon: "🗂️",
                    title: "Katalog Digital",
                    description:
                      "Nama usaha, kategori, deskripsi, foto produk, alamat, dan kontak pelaku usaha.",
                  },
                  {
                    icon: "📍",
                    title: "Peta Terintegrasi",
                    description:
                      "Marker lokasi UMKM dengan tautan navigasi langsung ke Google Maps.",
                  },
                  {
                    icon: "🔎",
                    title: "Pencarian & Filter",
                    description:
                      "Temukan usaha berdasarkan kata kunci atau kategori dengan cepat.",
                  },
                  {
                    icon: "🛠️",
                    title: "Pengelolaan Data",
                    description:
                      "Administrator desa dapat menambah, mengubah, dan menghapus data UMKM.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="mt-3 font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
