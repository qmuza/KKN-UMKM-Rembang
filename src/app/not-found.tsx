import { Store01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export default function NotFound() {
  return (
    <main className="flex flex-1 bg-dots">
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <HugeiconsIcon icon={Store01Icon} aria-hidden="true" strokeWidth={1.75} />
          </EmptyMedia>
          <EmptyTitle>Halaman tidak ditemukan</EmptyTitle>
          <EmptyDescription>
            Halaman yang Anda cari mungkin sudah dipindahkan atau tidak tersedia.
          </EmptyDescription>
        </EmptyHeader>
        <Button render={<Link href="/" />}>Kembali ke katalog</Button>
      </Empty>
    </main>
  );
}
