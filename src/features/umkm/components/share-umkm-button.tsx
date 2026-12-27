"use client";

import { Share08Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { siteConfig } from "@/config/site";

type ShareUmkmButtonProps = {
  nama: string;
  slug: string;
  kategori: string;
  compact?: boolean;
};

/** Shares a business page via Web Share API on mobile, falling back to clipboard copy. */
export function ShareUmkmButton({ nama, slug, kategori, compact = false }: ShareUmkmButtonProps) {
  async function handleShare() {
    const url = `${window.location.origin}/umkm/${slug}`;
    const text = `${nama} (${kategori}) di ${siteConfig.villageFullName}`;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: nama, text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      toast.success("Tautan disalin");
    } catch {
      toast.error("Gagal menyalin tautan");
    }
  }

  if (compact) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`Bagikan ${nama}`}
        onClick={() => void handleShare()}
      >
        <HugeiconsIcon icon={Share08Icon} aria-hidden="true" strokeWidth={1.75} />
      </Button>
    );
  }

  return (
    <Button
      type="button"
      variant="outline"
      icon={<HugeiconsIcon icon={Share08Icon} aria-hidden="true" strokeWidth={1.75} />}
      onClick={() => void handleShare()}
    >
      Bagikan
    </Button>
  );
}
