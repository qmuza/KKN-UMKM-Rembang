import type { Metadata } from "next";
import { renderSVG } from "uqr";

import { PageHeader } from "@/components/page-header";
import { siteConfig } from "@/config/site";
import {
  type PosterSheetItem,
  UmkmPosterSheet,
} from "@/features/umkm/components/umkm-poster-sheet";
import { getAdminUmkm } from "@/features/umkm/queries";
import { resolveRequestOrigin } from "@/lib/request-origin";

export const metadata: Metadata = {
  title: "Cetak Poster QR",
};

type PostersPageProps = {
  searchParams: Promise<{ ids?: string }>;
};

export default async function AdminPostersPage({ searchParams }: PostersPageProps) {
  const [{ ids }, allUmkm, origin] = await Promise.all([
    searchParams,
    getAdminUmkm(),
    resolveRequestOrigin(siteConfig.metadataBase.origin),
  ]);

  const idFilter = ids
    ? new Set(
        ids
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean),
      )
    : null;

  const selected = idFilter
    ? allUmkm.filter((item) => idFilter.has(item.id))
    : allUmkm.filter((item) => item.is_published);

  const items: PosterSheetItem[] = selected.map((umkm) => {
    const url = `${origin}/umkm/${umkm.slug}`;
    const svg = renderSVG(url, {
      ecc: "M",
      border: 1,
      blackColor: "#0a0a0a",
      whiteColor: "#ffffff",
    });
    return {
      umkm,
      qrDataUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
    };
  });

  return (
    <div className="space-y-6 print:space-y-0">
      <div className="print:hidden">
        <PageHeader title="Lembar poster QR" parent={{ href: "/admin", label: "Daftar UMKM" }} />
      </div>
      <UmkmPosterSheet items={items} />
    </div>
  );
}
