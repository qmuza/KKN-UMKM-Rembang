import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { getCatalog } from "@/features/umkm/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.metadataBase.origin;
  const { data } = await getCatalog();

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...data.map((umkm) => ({
      url: `${base}/umkm/${umkm.slug}`,
      lastModified: new Date(umkm.updated_at),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
