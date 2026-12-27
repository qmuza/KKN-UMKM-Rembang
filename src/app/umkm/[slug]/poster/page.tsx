import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { toString as qrToString } from "qrcode";

import { SiteHeader } from "@/components/site-header";
import { UmkmPoster } from "@/features/umkm/components/umkm-poster";
import { getUmkmBySlug } from "@/features/umkm/queries";

type PosterPageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PosterPageProps): Promise<Metadata> {
  const { slug } = await params;
  const umkm = await getUmkmBySlug(slug);
  if (!umkm) return {};
  return { title: `Poster QR ${umkm.nama}` };
}

async function resolveOrigin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : "https://umkm.desa.id";
}

export default async function UmkmPosterPage({ params }: PosterPageProps) {
  const { slug } = await params;
  const umkm = await getUmkmBySlug(slug);
  if (!umkm) notFound();

  const origin = await resolveOrigin();
  const canonicalUrl = `${origin}/umkm/${umkm.slug}`;
  const qrSvg = await qrToString(canonicalUrl, {
    type: "svg",
    margin: 1,
    width: 240,
    color: { dark: "#0a0a0a", light: "#ffffff" },
  });
  const qrDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg)}`;

  return (
    <>
      <div className="print:hidden">
        <SiteHeader />
      </div>
      <main className="poster-page-bg flex-1 bg-canvas">
        <UmkmPoster umkm={umkm} canonicalUrl={canonicalUrl} qrDataUrl={qrDataUrl} qrSvg={qrSvg} />
      </main>
    </>
  );
}
