import Link from "next/link";

import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

const sections = [
  { href: "/#katalog", label: "Katalog" },
  { href: "/#tentang", label: "Tentang" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background safe-top sm:px-8">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-0">
        <Link href="/" className="min-w-0">
          <Brand name={siteConfig.headerBrand} />
        </Link>

        <nav className="flex shrink-0 items-center gap-1">
          {sections.map(({ href, label }) => (
            <Button
              key={href}
              variant="ghost"
              shape="pill"
              className="hidden sm:inline-flex"
              render={<a href={href} />}
            >
              {label}
            </Button>
          ))}
          <ThemeToggle />
          <Button variant="outline" shape="pill" render={<Link href="/admin" />}>
            Admin
          </Button>
        </nav>
      </div>
    </header>
  );
}
