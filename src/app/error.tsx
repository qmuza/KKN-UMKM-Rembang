"use client";

import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader } from "@/components/ui/empty";
import { Typography } from "@/components/ui/typography";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <main className="flex min-h-dvh bg-canvas bg-dots">
      <Empty>
        <EmptyHeader>
          <Typography variant="h4" as="h1">
            Halaman gagal dimuat
          </Typography>
          <EmptyDescription>Server tidak dapat dihubungi. Coba lagi sebentar.</EmptyDescription>
        </EmptyHeader>
        <Button onClick={retry}>Coba lagi</Button>
      </Empty>
    </main>
  );
}
