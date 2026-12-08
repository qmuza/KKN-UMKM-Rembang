import type { Umkm } from "@/lib/types";

const now = new Date().toISOString();

export const sampleUmkm: Umkm[] = [
  {
    id: "demo-1",
    nama: "Batik Tulis Sendangagung",
    slug: "batik-tulis-sendangagung",
    kategori: "Kriya",
    deskripsi:
      "Batik tulis dengan motif khas pesisir Rembang. Dikerjakan secara manual oleh pengrajin lokal dengan pewarna alami dan sintetis.",
    alamat: "Dusun Krajan, Desa Sendangagung",
    kontak: "0812-3456-7890",
    foto_url:
      "https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=900&q=80",
    latitude: -6.7391,
    longitude: 111.4128,
    is_published: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "demo-2",
    nama: "Kopi Robusta Lereng Desa",
    slug: "kopi-robusta-lereng-desa",
    kategori: "Kuliner",
    deskripsi:
      "Biji kopi robusta yang ditanam dan disangrai oleh petani Desa Sendangagung. Tersedia dalam bentuk biji dan bubuk.",
    alamat: "Dusun Ngemplak, Desa Sendangagung",
    kontak: "0821-9876-5432",
    foto_url:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80",
    latitude: -6.7425,
    longitude: 111.4092,
    is_published: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "demo-3",
    nama: "Keripik Pisang Sri Rejeki",
    slug: "keripik-pisang-sri-rejeki",
    kategori: "Kuliner",
    deskripsi:
      "Aneka keripik pisang dengan varian rasa original, cokelat, dan pedas. Cocok untuk oleh-oleh khas desa.",
    alamat: "Dusun Tegalrejo, Desa Sendangagung",
    kontak: "0857-1122-3344",
    foto_url:
      "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80",
    latitude: -6.7367,
    longitude: 111.4175,
    is_published: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "demo-4",
    nama: "Meubel Kayu Jati",
    slug: "meubel-kayu-jati",
    kategori: "Furnitur",
    deskripsi:
      "Produksi meja, kursi, dan lemari kayu jati dengan desain custom. Melayani pesanan untuk rumah maupun usaha.",
    alamat: "Dusun Sumberan, Desa Sendangagung",
    kontak: "0813-5566-7788",
    foto_url:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
    latitude: -6.7452,
    longitude: 111.4183,
    is_published: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "demo-5",
    nama: "Tahu Tempe Bu Siti",
    slug: "tahu-tempe-bu-siti",
    kategori: "Kuliner",
    deskripsi:
      "Produsen tahu dan tempe rumahan yang diproduksi setiap hari. Melayani pembelian eceran dan pesanan warung.",
    alamat: "Dusun Krajan, Desa Sendangagung",
    kontak: "0878-2233-4455",
    foto_url:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    latitude: -6.7388,
    longitude: 111.4151,
    is_published: true,
    created_at: now,
    updated_at: now,
  },
  {
    id: "demo-6",
    nama: "Anyaman Bambu Lestari",
    slug: "anyaman-bambu-lestari",
    kategori: "Kriya",
    deskripsi:
      "Kerajinan anyaman bambu berupa tampah, keranjang, dan besek. Dibuat oleh kelompok pengrajin ibu-ibu desa.",
    alamat: "Dusun Ngemplak, Desa Sendangagung",
    kontak: "0895-6677-8899",
    foto_url:
      "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=80",
    latitude: -6.7441,
    longitude: 111.4144,
    is_published: true,
    created_at: now,
    updated_at: now,
  },
];
