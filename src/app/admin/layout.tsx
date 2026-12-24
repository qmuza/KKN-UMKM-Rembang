import { QueryProvider } from "@/components/query-provider";

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}
