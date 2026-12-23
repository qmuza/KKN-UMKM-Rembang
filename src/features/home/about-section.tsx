import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/features/home/section-heading";

const features = [
  {
    icon: "🗂️",
    title: "Katalog Digital",
    description: "Nama usaha, kategori, deskripsi, foto produk, alamat, dan kontak pelaku usaha.",
  },
  {
    icon: "📍",
    title: "Peta Terintegrasi",
    description: "Marker lokasi UMKM dengan tautan navigasi langsung ke Google Maps.",
  },
  {
    icon: "🔎",
    title: "Pencarian & Filter",
    description: "Temukan usaha berdasarkan kata kunci atau kategori dengan cepat.",
  },
  {
    icon: "🛠️",
    title: "Pengelolaan Data",
    description: "Administrator desa dapat menambah, mengubah, dan menghapus data UMKM.",
  },
];

export function AboutSection() {
  return (
    <section id="tentang" className="scroll-mt-20 border-t border-slate-200 bg-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Tentang Program"
              title="Satu halaman untuk promosi dan pemetaan UMKM"
            />
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Fitur ini dikembangkan sebagai bagian dari program {siteConfig.programName} di{" "}
              {siteConfig.villageFullName}. Katalog dan peta digital menggunakan sumber data UMKM
              yang sama, sehingga informasi usaha dan lokasi selalu selaras.
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Data dikelola oleh administrator atau perangkat desa melalui dashboard sederhana
              berbasis Supabase.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <span className="text-2xl">{item.icon}</span>
                <h3 className="mt-3 font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
