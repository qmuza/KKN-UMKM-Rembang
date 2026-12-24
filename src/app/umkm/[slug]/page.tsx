import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

import { PageSection } from "@/components/page-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { UmkmProfile } from "@/features/umkm/components/umkm-profile";
import { getUmkmBySlug, getUmkmMetadata } from "@/features/umkm/queries";

type UmkmPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata(
  { params }: UmkmPageProps,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { slug } = await params;
  return getUmkmMetadata(slug, parent);
}

export default async function UmkmPage({ params }: UmkmPageProps) {
  const { slug } = await params;
  const umkm = await getUmkmBySlug(slug);
  if (!umkm) notFound();

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <PageSection id="usaha">
          <div className="py-4 sm:py-8">
            <UmkmProfile umkm={umkm} />
          </div>
        </PageSection>
      </main>
      <SiteFooter />
    </>
  );
}
