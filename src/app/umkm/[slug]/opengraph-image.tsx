import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";
import { getUmkmBySlug } from "@/features/umkm/queries";

export const alt = siteConfig.appName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type OpenGraphImageProps = {
  params: Promise<{ slug: string }>;
};

/** Dynamic Open Graph card for an individual business page. */
export default async function OpenGraphImage({ params }: OpenGraphImageProps) {
  const { slug } = await params;
  const umkm = await getUmkmBySlug(slug);

  const title = umkm?.nama ?? siteConfig.appName;
  const subtitle = umkm
    ? [umkm.kategori, umkm.alamat].filter(Boolean).join(" · ")
    : siteConfig.villageFullName;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 72px",
        backgroundColor: "#008238",
        backgroundImage:
          "radial-gradient(ellipse 520px 280px at 85% 110%, #e9f2a8 0%, #dcea7c 50%, rgba(203, 224, 74, 0.35) 80%, rgba(203, 224, 74, 0) 100%)",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 28,
          opacity: 0.9,
          letterSpacing: "-0.01em",
        }}
      >
        {siteConfig.appName}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 32, opacity: 0.92 }}>{subtitle}</div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 24,
          opacity: 0.85,
        }}
      >
        <div>{siteConfig.villageFullName}</div>
      </div>
    </div>,
    size,
  );
}
