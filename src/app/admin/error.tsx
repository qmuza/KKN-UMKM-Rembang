"use client";

import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";

export default function AdminError({ retry }: { retry: () => void }) {
  return (
    <main className="flex min-h-dvh bg-canvas bg-dots">
      <Empty>
        <EmptyHeader>
          <EmptyTitle>Halaman gagal dimuat</EmptyTitle>
          <EmptyDescription>Server tidak dapat dihubungi. Coba lagi sebentar.</EmptyDescription>
        </EmptyHeader>
        <Button onClick={retry}>Coba lagi</Button>
      </Empty>
    </main>
  );
}
