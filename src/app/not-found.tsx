import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader } from "@/components/ui/empty";
import { Typography } from "@/components/ui/typography";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex flex-1 border-t bg-dots outline-none">
        <Empty>
          <EmptyHeader>
            <Typography variant="h4" as="h1">
              Halaman tidak ditemukan
            </Typography>
            <EmptyDescription>
              Halaman yang Anda cari mungkin sudah dipindahkan atau tidak tersedia.
            </EmptyDescription>
          </EmptyHeader>
          <Button shape="pill" render={<Link href="/" />}>
            Kembali ke katalog
          </Button>
        </Empty>
      </main>
      <SiteFooter />
    </>
  );
}
