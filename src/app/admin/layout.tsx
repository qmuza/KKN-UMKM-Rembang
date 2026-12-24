import type { Metadata } from "next";

import { QueryProvider } from "@/components/query-provider";
import { Toaster } from "@/components/ui/toast";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <Toaster>{children}</Toaster>
    </QueryProvider>
  );
}
