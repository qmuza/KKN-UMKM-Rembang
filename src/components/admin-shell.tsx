"use client";

import {
  ArrowUpRight01Icon,
  Logout01Icon,
  Menu01Icon,
  SidebarLeftIcon,
  Store01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

import { Brand } from "@/components/brand";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

type AdminShellProps = {
  brandName: string;
  signOutAction: () => Promise<void>;
  children: React.ReactNode;
};

const navItems = [{ href: "/admin", label: "Daftar UMKM", icon: Store01Icon }];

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
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            title={collapsed ? label : undefined}
            aria-label={collapsed ? label : undefined}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
            className={cn(
              "flex h-8.5 items-center rounded-lg font-medium transition-colors duration-150 outline-none focus-visible:outline-2 focus-visible:outline-ring",
              collapsed ? "justify-center px-0" : "gap-2.5 px-3",
              active ? "bg-muted" : "hover:bg-muted",
            )}
          >
            <HugeiconsIcon
              icon={icon}
              aria-hidden="true"
              className="size-4 shrink-0"
              strokeWidth={1.75}
            />
            {!collapsed && <span className="truncate">{label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminShell({ brandName, signOutAction, children }: AdminShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signingOut, startSignOut] = useTransition();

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
    <div className="flex min-h-dvh bg-background">
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r bg-background sidebar-width lg:flex",
          collapsed ? "w-14" : "w-60",
        )}
      >
        <div
          className={cn(
            "flex h-14 shrink-0 items-center border-b",
            collapsed ? "justify-center px-2" : "px-4",
          )}
        >
          <Link href="/admin" className="min-w-0" aria-label={brandName}>
            {collapsed ? (
              <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <HugeiconsIcon
                  icon={Store01Icon}
                  aria-hidden="true"
                  className="size-4"
                  strokeWidth={1.75}
                />
              </span>
            ) : (
              <Brand name={brandName} />
            )}
          </Link>
        </div>

        <SidebarNav pathname={pathname} collapsed={collapsed} />

        <div
          className={cn(
            "mt-auto flex h-12 shrink-0 items-center border-t",
            collapsed ? "justify-center px-2" : "px-3",
          )}
        >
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
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 flex min-h-14 shrink-0 items-center justify-between gap-4 border-b bg-background px-4 safe-top sm:px-6">
          <div className="flex min-w-0 items-center gap-2 lg:hidden">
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

          <div className="ml-auto flex shrink-0 items-center gap-1">
            <Button
              size="sm"
              variant="ghost"
              icon={
                <HugeiconsIcon icon={ArrowUpRight01Icon} aria-hidden="true" strokeWidth={1.75} />
              }
              iconPosition="end"
              render={<Link href="/" />}
            >
              <span className="max-sm:sr-only">Lihat situs</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="icon-sm" aria-label="Menu akun" />}
              >
                <HugeiconsIcon icon={UserIcon} aria-hidden="true" strokeWidth={1.75} />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  variant="destructive"
                  disabled={signingOut}
                  onClick={() => startSignOut(() => signOutAction())}
                >
                  <HugeiconsIcon icon={Logout01Icon} aria-hidden="true" strokeWidth={1.75} />
                  <span>Keluar</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {children}
        </main>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" showCloseButton={false}>
          <SheetTitle className="sr-only">Menu admin</SheetTitle>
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
        </SheetContent>
      </Sheet>
    </div>
  );
}
