"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

/** Whether the page before this one is the catalog. Browsers without the Navigation API say no. */
function cameFromCatalog() {
  if (!("navigation" in window)) return false;

  const { currentEntry } = window.navigation;
  const previous = window.navigation.entries()[(currentEntry?.index ?? 0) - 1];
  return Boolean(previous?.url && new URL(previous.url).pathname === "/");
}

/** Goes back to the same place in the list, or to its top for someone who opened a shared link. */
export function CatalogLink() {
  const router = useRouter();

  return (
    <Link
      href="/#katalog"
      onNavigate={(event) => {
        if (!cameFromCatalog()) return;
        event.preventDefault();
        router.back();
      }}
      className="text-muted-foreground hover:underline"
    >
      Kembali ke katalog
    </Link>
  );
}
