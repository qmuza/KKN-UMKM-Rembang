import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { Host_Grotesk, Inter } from "next/font/google";

import { Toaster } from "@/components/ui/toast";
import { siteConfig } from "@/config/site";
import "@/app/globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });
const heading = Host_Grotesk({ subsets: ["latin"], variable: "--font-host-grotesk" });

export const metadata: Metadata = {
  metadataBase: siteConfig.metadataBase,
  title: {
    default: siteConfig.appName,
    template: `%s | ${siteConfig.headerBrand}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  openGraph: siteConfig.openGraph,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="id"
      suppressHydrationWarning
      className={`${sans.variable} ${heading.variable} h-full scroll-smooth`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider attribute="class" disableTransitionOnChange>
          <Toaster>{children}</Toaster>
        </ThemeProvider>
      </body>
    </html>
  );
}
