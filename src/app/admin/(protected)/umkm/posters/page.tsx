import type { Metadata } from "next";
import { headers } from "next/headers";
import { toString as qrToString } from "qrcode";

import { PageHeader } from "@/components/page-header";
import {
  type PosterSheetItem,
  UmkmPosterSheet,
} from "@/features/umkm/components/umkm-poster-sheet";
import { getAdminUmkm } from "@/features/umkm/queries";

export const metadata: Metadata = {
  title: "Cetak Poster QR",
};

async function resolveOrigin() {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "https";
  return host ? `${proto}://${host}` : "https://umkm.desa.id";
}

type PostersPageProps = {
  searchParams: Promise<{ ids?: string }>;
};

export default async function AdminPostersPage({ searchParams }: PostersPageProps) {
  const [{ ids }, allUmkm, origin] = await Promise.all([
    searchParams,
    getAdminUmkm(),
    resolveOrigin(),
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

  const items: PosterSheetItem[] = await Promise.all(
    selected.map(async (umkm) => {
      const url = `${origin}/umkm/${umkm.slug}`;
      const svg = await qrToString(url, {
        type: "svg",
        margin: 1,
        width: 160,
        color: { dark: "#0a0a0a", light: "#ffffff" },
      });
      return {
        umkm,
        qrDataUrl: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
      };
    }),
  );

  return (
    <div className="space-y-6 print:space-y-0">
      <div className="print:hidden">
        <PageHeader title="Lembar poster QR" parent={{ href: "/admin", label: "Daftar UMKM" }} />
      </div>
      <UmkmPosterSheet items={items} />
    </div>
  );
}
