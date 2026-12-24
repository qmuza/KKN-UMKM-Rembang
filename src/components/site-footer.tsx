import Image from "next/image";
import Link from "next/link";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

const links = [
  { href: "/#katalog", label: "Jelajahi katalog" },
  { href: "/#tentang", label: "Tentang katalog" },
];

/** Always dark: a ribbon crosses the closing call to action, and its reflection lights the links. */
export function SiteFooter() {
  return (
    <footer className="dark bg-night text-foreground">
      <div className="relative h-112 overflow-hidden sm:px-8">
        {/* Drawn 650px wide on a phone. The smaller size saves 75 KB, and the grain hides it. */}
        <Image
          src="/ribbon.webp"
          alt=""
          width={1800}
          height={820}
          sizes="(min-width: 1280px) 984px, 420px"
          className="footer-art bottom-0"
        />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-6 px-4 pt-14 sm:px-0 xl:pt-24">
          <Typography variant="display" as="h2" className="max-w-md">
            Belanja dari warga desa
          </Typography>
          <Button variant="bracket" size="lg" shape="square" render={<Link href="/#katalog" />}>
            Jelajahi katalog
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-line safe-bottom sm:px-8">
        <Image
          src="/ribbon-glow.webp"
          alt=""
          width={450}
          height={205}
          unoptimized
          className="footer-art top-0 fade-bottom"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-0">
          <div className="flex flex-col gap-10 py-14 sm:flex-row sm:justify-between">
            <div className="space-y-4">
              <Brand name={siteConfig.headerBrand} />
              <Typography>
                {siteConfig.programName} · {siteConfig.villageFullName}
                {siteConfig.regency ? `, ${siteConfig.regency}` : ""}
              </Typography>
            </div>
            <nav aria-label="Tautan situs" className="flex flex-col items-start gap-3">
              {links.map(({ href, label }) => (
                <Link key={href} href={href} className="hover:underline">
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line py-6">
            <Typography>
              &copy; {new Date().getFullYear()} {siteConfig.copyright}
            </Typography>
            <Link href="/admin" className="hover:underline">
              Masuk sebagai admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
