import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = siteConfig.appName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The link preview for the site: the hero, drawn without the stylesheet. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        paddingBottom: 90,
        backgroundColor: "#008238",
        backgroundImage:
          "radial-gradient(ellipse 480px 250px at 50% 108%, #e9f2a8 0%, #dcea7c 55%, rgba(203, 224, 74, 0.5) 80%, rgba(203, 224, 74, 0) 100%)",
        color: "#ffffff",
        fontSize: 88,
        letterSpacing: "-0.03em",
        lineHeight: 1.1,
        textAlign: "center",
      }}
    >
      <div>Usaha warga</div>
      <div>{siteConfig.villageFullName}</div>
    </div>,
    size,
  );
}
