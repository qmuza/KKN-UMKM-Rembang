import { Suspense } from "react";

import { PageSection } from "@/components/page-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { AboutSection } from "@/features/home/components/about-section";
import { HeroSection } from "@/features/home/components/hero-section";
import { CatalogExplorer } from "@/features/umkm/components/catalog-explorer";
import { CatalogNotice } from "@/features/umkm/components/catalog-notice";
import { getCatalog } from "@/features/umkm/queries";

export const dynamic = "force-dynamic";

async function Catalog() {
  const { data, status } = await getCatalog();
  if (status === "failed") return <CatalogNotice status={status} />;

  return (
    <>
      <CatalogNotice status={status} />
      <CatalogExplorer data={data} />
    </>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <HeroSection />
        <PageSection id="katalog">
          <Suspense fallback={<CatalogExplorer />}>
            <Catalog />
          </Suspense>
        </PageSection>
        <AboutSection />
      </main>
      <SiteFooter />
    </>
  );
}
