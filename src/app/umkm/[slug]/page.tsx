import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageSection } from "@/components/page-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UmkmJsonLd } from "@/features/umkm/components/umkm-json-ld";
import { UmkmProfile } from "@/features/umkm/components/umkm-profile";
import { UmkmRelated } from "@/features/umkm/components/umkm-related";
import { getRelatedUmkm, getUmkmBySlug, getUmkmMetadata } from "@/features/umkm/queries";

type UmkmPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: UmkmPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getUmkmMetadata(slug);
}

export default async function UmkmPage({ params }: UmkmPageProps) {
  const { slug } = await params;
  const umkm = await getUmkmBySlug(slug);
  if (!umkm) notFound();

  const related = await getRelatedUmkm(umkm);

  return (
    <>
      <UmkmJsonLd umkm={umkm} />
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        <PageSection id="usaha">
          <div className="py-4 sm:py-8">
            <UmkmProfile umkm={umkm} />
            <UmkmRelated kategori={umkm.kategori} items={related} />
          </div>
        </PageSection>
      </main>
      <SiteFooter />
    </>
  );
}
