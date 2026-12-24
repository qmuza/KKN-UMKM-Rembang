import type { NextConfig } from "next";

import { getSupabaseUrl } from "./src/lib/supabase/config";

const supabaseUrl = getSupabaseUrl();

const nextConfig: NextConfig = {
  // The default corner covers the sidebar toggle.
  devIndicators: { position: "bottom-right" },
  reactCompiler: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: supabaseUrl
      ? [new URL("/storage/v1/object/public/umkm-images/**", supabaseUrl)]
      : [],
    // `supabase start` serves photos from this machine.
    dangerouslyAllowLocalIP: supabaseUrl?.startsWith("http://127.0.0.1:") ?? false,
  },
  turbopack: {
    root: import.meta.dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  experimental: {
    turbopackRustReactCompiler: true,
  },
};

export default nextConfig;
