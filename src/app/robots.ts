import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/rpc"],
    },
    sitemap: `${siteConfig.metadataBase.origin}/sitemap.xml`,
  };
}
