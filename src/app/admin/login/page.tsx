import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Brand } from "@/components/brand";
import { GridFrame } from "@/components/grid-frame";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import { LoginForm } from "@/features/auth/components/login-form";
import { getAdminProfile } from "@/features/auth/queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Masuk Admin",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (await getAdminProfile()) redirect("/admin");

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-40 border-b bg-background/90 safe-top backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-8">
          <Link href="/">
            <Brand name={siteConfig.headerBrand} />
          </Link>
          <Button variant="outline" render={<Link href="/" />}>
            Kembali ke katalog
          </Button>
        </div>
      </header>

      <main className="flex flex-1 bg-dots">
        <div className="mx-auto flex w-full max-w-7xl flex-1 items-center justify-center bg-background rails px-4 py-12 sm:px-8">
          <div className="w-full max-w-4xl">
            <GridFrame className="lg:grid-cols-5">
              <div className="p-3 lg:col-span-2">
                <div className="flex h-full min-h-56 flex-col justify-between rounded-xl bg-brand-glow p-8 text-primary-foreground">
                  <Typography variant="h1" as="div">
                    Portal admin {siteConfig.villageFullName}
                  </Typography>
                  <div className="mt-8 border-t border-primary-foreground/20 pt-4 text-xs text-primary-foreground/80">
                    {siteConfig.programName} · {siteConfig.copyright}
                  </div>
                </div>
              </div>

              <div className="p-8 sm:p-12 lg:col-span-3">
                <Typography variant="h1">Masuk ke dashboard</Typography>
                <div className="mt-8">
                  {isSupabaseConfigured() ? (
                    <LoginForm />
                  ) : (
                    <Alert variant="warning">
                      <AlertTitle>Supabase belum dikonfigurasi</AlertTitle>
                      <AlertDescription>
                        Salin <code>.env.example</code> menjadi <code>.env.local</code>, lalu isi
                        URL dan anon key project Supabase. Setelah itu jalankan migrasi di folder{" "}
                        <code>supabase/migrations</code>.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
                <div className="mt-6 border-t pt-4">
                  <Typography variant="muted">Akses khusus perangkat desa terdaftar.</Typography>
                </div>
              </div>
            </GridFrame>
          </div>
        </div>
      </main>
    </div>
  );
}
