import type { Umkm } from "@/features/umkm/types";

type DemoFields = Pick<
  Umkm,
  "slug" | "nama" | "kategori" | "deskripsi" | "alamat" | "latitude" | "longitude"
> & { foto_url?: string };

function demo(fields: DemoFields): Umkm {
  return {
    id: fields.slug,
    foto_url: null,
    kontak: null,
    is_published: true,
    created_at: "2026-12-08T00:00:00Z",
    updated_at: "2026-12-08T00:00:00Z",
    ...fields,
  };
}

// Same fictional businesses as supabase/seed.sql, shown until Supabase is configured.
export const demoUmkm: Umkm[] = [
  demo({
    slug: "demo-anyaman-bambu-lestari",
    nama: "Demo · Anyaman Bambu Lestari",
    kategori: "Kriya",
    deskripsi: "Contoh pengrajin keranjang, tampah, dan suvenir dari bambu.",
    alamat: "Alamat simulasi: Dusun Contoh A",
    latitude: -6.746127,
    longitude: 111.42396,
  }),
  demo({
    slug: "demo-dapur-roti-sendang",
    nama: "Demo · Dapur Roti Sendang",
    kategori: "Kuliner",
    deskripsi:
      "Contoh usaha rumahan yang menawarkan roti manis, bolu, dan paket kudapan. Foto ilustrasi.",
    alamat: "Alamat simulasi: Dusun Contoh A",
    foto_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&q=80",
    latitude: -6.744802,
    longitude: 111.424138,
  }),
  demo({
    slug: "demo-jahit-rapi",
    nama: "Demo · Jahit Rapi",
    kategori: "Jasa",
    deskripsi: "Contoh jasa jahit seragam, permak pakaian, dan pembuatan tas kain.",
    alamat: "Alamat simulasi: Dusun Contoh B",
    latitude: -6.74585,
    longitude: 111.424562,
  }),
  demo({
    slug: "demo-kebun-sayur-tunas-hijau",
    nama: "Demo · Kebun Sayur Tunas Hijau",
    kategori: "Pertanian",
    deskripsi:
      "Contoh usaha budidaya sayuran yang menawarkan paket panen mingguan. Foto ilustrasi.",
    alamat: "Alamat simulasi: Dusun Contoh C",
    foto_url: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80",
    latitude: -6.744278,
    longitude: 111.425607,
  }),
  demo({
    slug: "demo-kedai-kopi-pagi",
    nama: "Demo · Kedai Kopi Pagi",
    kategori: "Kuliner",
    deskripsi:
      "Contoh kedai yang menawarkan kopi seduh, minuman rempah, dan jajanan desa. Foto ilustrasi.",
    alamat: "Alamat simulasi: Dusun Contoh B",
    foto_url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80",
    latitude: -6.74534,
    longitude: 111.425287,
  }),
  demo({
    slug: "demo-mebel-kayu-rimba",
    nama: "Demo · Mebel Kayu Rimba",
    kategori: "Furnitur",
    deskripsi: "Contoh bengkel mebel yang membuat rak, meja, dan kursi sesuai pesanan.",
    alamat: "Alamat simulasi: Dusun Contoh C",
    latitude: -6.746402,
    longitude: 111.425318,
  }),
];
