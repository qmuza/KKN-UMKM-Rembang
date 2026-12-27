"use client";

import {
  FileImportIcon,
  Globe02Icon,
  Menu01Icon,
  QrCodeIcon,
  SidebarLeftIcon,
  Store01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type AdminShellProps = {
  brandName: string;
  accountMenu: React.ReactNode;
  children: React.ReactNode;
};

const navItems = [
  { href: "/admin", label: "Daftar UMKM", icon: Store01Icon },
  { href: "/admin/umkm/import", label: "Impor data", icon: FileImportIcon },
  { href: "/admin/umkm/posters", label: "Poster QR", icon: QrCodeIcon },
];

function isNavActive(pathname: string, href: string) {
  if (href === "/admin") {
    return (
      pathname === "/admin" ||
      (pathname.startsWith("/admin/umkm") &&
        !pathname.startsWith("/admin/umkm/import") &&
        !pathname.startsWith("/admin/umkm/posters"))
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

function SidebarNav({
  pathname,
  collapsed,
  onNavigate,
}: {
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Menu admin" className="flex flex-1 flex-col gap-px p-2">
      {navItems.map(({ href, label, icon }) => {
        const active = isNavActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            title={collapsed ? label : undefined}
            aria-current={active ? "page" : undefined}
            data-collapsed={collapsed}
            onClick={onNavigate}
            className={cn(
              "flex h-8.5 items-center gap-3 overflow-hidden rounded-lg px-2.5 font-medium outline-none focus-visible:outline-2 focus-visible:outline-ring lg:sidebar-link",
              active ? "bg-foreground/6" : "hover:bg-foreground/6 active:bg-foreground/6",
            )}
          >
            <HugeiconsIcon
              icon={icon}
              aria-hidden="true"
              className="size-4 shrink-0"
              strokeWidth={1.75}
            />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell({ brandName, accountMenu, children }: AdminShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "b" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      setCollapsed((prev) => !prev);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-dvh bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-popover focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-lg focus:ring-2 focus:ring-ring print:hidden"
      >
        Lewati ke konten utama
      </a>
      <aside className="fixed inset-y-0 left-0 sidebar-width max-lg:hidden print:hidden">
        <div className="flex h-full flex-col">
          <div className="flex h-14 shrink-0 items-center border-b px-3">
            <Link href="/admin" className="min-w-0" aria-label={brandName}>
              <Brand name={brandName} />
            </Link>
          </div>

          <SidebarNav pathname={pathname} collapsed={collapsed} />

          <div className="flex h-12 shrink-0 items-center border-t px-2.75">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={collapsed ? "Buka sidebar" : "Tutup sidebar"}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed((prev) => !prev)}
            >
              <HugeiconsIcon icon={SidebarLeftIcon} aria-hidden="true" strokeWidth={1.75} />
            </Button>
          </div>
        </div>
      </aside>

      <div
        data-collapsed={collapsed}
        className="relative flex min-h-dvh min-w-0 flex-col bg-background lg:beside-sidebar lg:border-l print:m-0 print:border-0"
      >
        <header className="sticky top-0 z-40 shrink-0 border-b bg-background safe-top print:hidden">
          <div className="flex h-14 items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-1.5 lg:hidden">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Buka menu"
                onClick={() => setMobileOpen(true)}
              >
                <HugeiconsIcon icon={Menu01Icon} aria-hidden="true" strokeWidth={1.75} />
              </Button>
              <Link href="/admin" className="min-w-0">
                <Brand name={brandName} />
              </Link>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1">
              <Button
                size="icon-sm"
                variant="ghost"
                aria-label="Lihat situs"
                className="sm:hidden"
                render={<Link href="/" />}
              >
                <HugeiconsIcon icon={Globe02Icon} aria-hidden="true" strokeWidth={1.75} />
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="max-sm:hidden"
                icon={<HugeiconsIcon icon={Globe02Icon} aria-hidden="true" strokeWidth={1.75} />}
                render={<Link href="/" />}
              >
                Lihat situs
              </Button>
              <ThemeToggle size="icon-sm" />
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={<Button variant="ghost" size="icon-sm" aria-label="Menu akun" />}
                >
                  <HugeiconsIcon icon={UserIcon} aria-hidden="true" strokeWidth={1.75} />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">{accountMenu}</DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 outline-none sm:px-8 sm:py-8"
        >
          {children}
        </main>
      </div>

      <Drawer open={mobileOpen} onOpenChange={setMobileOpen} swipeDirection="left">
        <DrawerContent>
          <DrawerTitle className="sr-only">Menu admin</DrawerTitle>
          <div className="flex flex-1 flex-col">
            <div className="flex h-14 items-center border-b px-4">
              <Link href="/admin" className="min-w-0" onClick={() => setMobileOpen(false)}>
                <Brand name={brandName} />
              </Link>
            </div>
            <SidebarNav
              pathname={pathname}
              collapsed={false}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
