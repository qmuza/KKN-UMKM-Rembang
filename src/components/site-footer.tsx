import Link from "next/link";

import { Brand } from "@/components/brand";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

const links = [
  { href: "#katalog", label: "Jelajahi katalog" },
  { href: "#tentang", label: "Tentang program" },
  { href: "/admin", label: "Masuk sebagai admin" },
];

export function SiteFooter() {
  return (
    <footer className="border-t safe-bottom">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-10 sm:flex-row sm:justify-between sm:px-8">
        <div className="space-y-4">
          <Brand name={siteConfig.appName} />
          <Typography variant="muted">
            {siteConfig.programName} · {siteConfig.villageFullName}
            {siteConfig.regency ? `, ${siteConfig.regency}` : ""}
          </Typography>
        </div>

        <div className="flex flex-col gap-2 text-sm sm:items-end">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="transition-colors hover:text-primary">
              {label}
            </Link>
          ))}
          <Typography variant="muted" className="mt-3">
            &copy; {new Date().getFullYear()} {siteConfig.copyright}
          </Typography>
        </div>
      </div>
    </footer>
  );
}
