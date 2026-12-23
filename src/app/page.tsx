import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AboutSection } from "@/features/home/about-section";
import { HeroSection } from "@/features/home/hero-section";
import { SectionHeading } from "@/features/home/section-heading";
import { CatalogExplorer } from "@/features/umkm/components/catalog-explorer";
import { CatalogNotice } from "@/features/umkm/components/catalog-notice";
import { getCatalog } from "@/features/umkm/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { data, status } = await getCatalog();

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        <HeroSection data={data} />

        <section id="katalog" className="scroll-mt-20 bg-slate-50">
          <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionHeading eyebrow="Katalog UMKM" title="Jelajahi usaha lokal desa" />
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-600">
                Gunakan pencarian dan filter kategori, lalu pilih usaha untuk melihat detail serta
                lokasinya pada peta.
              </p>
            </div>

            <CatalogNotice status={status} />
            <CatalogExplorer data={data} />
          </div>
        </section>

        <AboutSection />
      </main>

      <SiteFooter />
    </div>
  );
}
