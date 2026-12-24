import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { Brand } from "@/components/brand";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";
import { LoginForm } from "@/features/auth/components/login-form";
import { getAdminStatus } from "@/features/auth/queries";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = {
  title: "Masuk Admin",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if ((await getAdminStatus()) === "admin") redirect("/admin");

  return (
    <main className="flex min-h-dvh items-center justify-center bg-canvas bg-dots px-4 py-12">
      <div className="w-full max-w-sm">
        <Card>
          <CardHeader>
            <Link href="/" className="min-w-0 py-1">
              <Brand name={siteConfig.headerBrand} />
            </Link>
          </CardHeader>
          <CardContent>
            <Typography variant="h1" className="mb-5">
              Masuk
            </Typography>
            {isSupabaseConfigured() ? (
              <LoginForm />
            ) : (
              <Alert variant="warning">
                <AlertTitle>Supabase belum dikonfigurasi</AlertTitle>
                <AlertDescription>
                  Salin <code>.env.example</code> menjadi <code>.env.local</code>, lalu isi URL dan
                  anon key project Supabase. Setelah itu jalankan migrasi di folder{" "}
                  <code>supabase/migrations</code>.
                </AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
