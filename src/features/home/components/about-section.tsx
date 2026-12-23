import { GridFrame } from "@/components/grid-frame";
import { PageSection } from "@/components/page-section";
import { Typography } from "@/components/ui/typography";
import { siteConfig } from "@/config/site";

const features = [
  {
    title: "Katalog digital",
    description: "Nama usaha, kategori, deskripsi, foto produk, alamat, dan kontak pelaku usaha.",
  },
  {
    title: "Peta lokasi",
    description: "Marker lokasi UMKM dengan tautan navigasi langsung ke Google Maps.",
  },
  {
    title: "Pencarian dan filter",
    description: "Cari usaha berdasarkan nama, deskripsi, alamat, atau kategori.",
  },
  {
    title: "Pengelolaan data",
    description: "Perangkat desa dapat menambah, mengubah, dan menghapus data UMKM.",
  },
];

export function AboutSection() {
  return (
    <PageSection
      id="tentang"
      title="Tentang katalog UMKM"
      description={`Bagian dari program ${siteConfig.programName} di ${siteConfig.villageFullName}. Data dikelola oleh perangkat desa.`}
    >
      <GridFrame className="sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ title, description }) => (
          <div key={title} className="p-8">
            <Typography variant="h3">{title}</Typography>
            <Typography variant="muted" className="mt-2">
              {description}
            </Typography>
          </div>
        ))}
      </GridFrame>
    </PageSection>
  );
}
