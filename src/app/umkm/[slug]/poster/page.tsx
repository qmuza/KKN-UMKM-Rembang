import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderSVG } from "uqr";

import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/config/site";
import { UmkmPoster } from "@/features/umkm/components/umkm-poster";
import { getUmkmBySlug } from "@/features/umkm/queries";
import { resolveRequestOrigin } from "@/lib/request-origin";

type PosterPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PosterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const umkm = await getUmkmBySlug(slug);
  if (!umkm) return {};
  return { title: `Poster QR ${umkm.nama}` };
}

export default async function UmkmPosterPage({ params }: PosterPageProps) {
  const { slug } = await params;
  const umkm = await getUmkmBySlug(slug);
  if (!umkm) notFound();

  const origin = await resolveRequestOrigin(siteConfig.metadataBase.origin);
  const canonicalUrl = `${origin}/umkm/${umkm.slug}`;
  const qrSvg = renderSVG(canonicalUrl, {
    ecc: "M",
    border: 1,
    blackColor: "#0a0a0a",
    whiteColor: "#ffffff",
  });
  const qrDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg)}`;

  return (
    <>
      <div className="print:hidden">
        <SiteHeader />
      </div>
      <main
        id="main-content"
        tabIndex={-1}
        className="poster-page-bg flex-1 bg-canvas outline-none"
      >
        <UmkmPoster umkm={umkm} canonicalUrl={canonicalUrl} qrDataUrl={qrDataUrl} qrSvg={qrSvg} />
      </main>
    </>
  );
}
