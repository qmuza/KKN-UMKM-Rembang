import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex flex-1 border-t bg-dots">
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Halaman tidak ditemukan</EmptyTitle>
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
