import Link from "next/link";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const sections = [
  { href: "#katalog", label: "Katalog" },
  { href: "#tentang", label: "Tentang" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/90 safe-top backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-8">
        <Link href="/">
          <Brand name={siteConfig.headerBrand} />
        </Link>

        <nav className="flex items-center gap-1">
          {sections.map(({ href, label }) => (
            <Button
              key={href}
              variant="ghost"
              className="hidden sm:inline-flex"
              render={<a href={href} />}
            >
              {label}
            </Button>
          ))}
          <Button variant="outline" render={<Link href="/admin" />}>
            Admin
          </Button>
        </nav>
      </div>
    </header>
  );
}
