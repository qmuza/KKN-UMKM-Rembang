import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Katalog Digital UMKM Desa Sendangagung",
    template: "%s | UMKM Sendangagung",
  },
  description:
    "Katalog digital dan peta lokasi UMKM Desa Sendangagung, Kecamatan Pamotan, Kabupaten Rembang.",
  keywords: [
    "UMKM Sendangagung",
    "Katalog Digital",
    "Peta UMKM",
    "Desa Sendangagung",
    "Rembang",
    "KKN UGM",
  ],
};

export const viewport: Viewport = {
  themeColor: "#047857",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="h-full scroll-smooth">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        {children}
      </body>
    </html>
  );
}
