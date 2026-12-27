import { siteConfig } from "@/config/site";
import { getCoordinates } from "@/features/umkm/lib/location";
import { getPhotoUrl } from "@/features/umkm/lib/photo";
import type { Umkm } from "@/features/umkm/types";

/** Structured data (schema.org LocalBusiness) for Google Search indexing on `/umkm/[slug]`. */
export function UmkmJsonLd({ umkm }: { umkm: Umkm }) {
  const coords = getCoordinates(umkm);
  const url = `${siteConfig.metadataBase.origin}/umkm/${umkm.slug}`;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: umkm.nama,
    url,
    description: umkm.deskripsi ?? `${umkm.kategori} di ${siteConfig.villageFullName}`,
  };

  if (umkm.foto_path) schema.image = getPhotoUrl(umkm.foto_path);
  if (umkm.kontak) schema.telephone = umkm.kontak;
  if (umkm.alamat) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: umkm.alamat,
      addressLocality: siteConfig.villageFullName,
      ...(siteConfig.regency ? { addressRegion: siteConfig.regency } : {}),
      addressCountry: "ID",
    };
  }
  if (coords) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: coords[0],
      longitude: coords[1],
    };
  }

  // Escape "<" so embedded user text can never terminate the script tag.
  const json = JSON.stringify(schema).replace(/</g, "\\u003c");

  return <script type="application/ld+json">{json}</script>;
}
