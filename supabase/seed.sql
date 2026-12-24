-- Data demonstrasi; nama, alamat, dan titik peta bukan data usaha nyata.
insert into public.umkm (
  nama, slug, kategori, deskripsi, alamat, latitude, longitude,
  is_published
)
values
  (
    'Demo · Dapur Roti Sendang',
    'demo-dapur-roti-sendang',
    'Kuliner',
    'Contoh usaha rumahan yang menawarkan roti manis, bolu, dan paket kudapan.',
    'Alamat simulasi: Dusun Contoh A',
    -6.744802,
    111.424138,
    true
  ),
  (
    'Demo · Kedai Kopi Pagi',
    'demo-kedai-kopi-pagi',
    'Kuliner',
    'Contoh kedai yang menawarkan kopi seduh, minuman rempah, dan jajanan desa.',
    'Alamat simulasi: Dusun Contoh B',
    -6.745340,
    111.425287,
    true
  ),
  (
    'Demo · Anyaman Bambu Lestari',
    'demo-anyaman-bambu-lestari',
    'Kriya',
    'Contoh pengrajin keranjang, tampah, dan suvenir dari bambu.',
    'Alamat simulasi: Dusun Contoh A',
    -6.746127,
    111.423960,
    true
  ),
  (
    'Demo · Kebun Sayur Tunas Hijau',
    'demo-kebun-sayur-tunas-hijau',
    'Pertanian',
    'Contoh usaha budidaya sayuran yang menawarkan paket panen mingguan.',
    'Alamat simulasi: Dusun Contoh C',
    -6.744278,
    111.425607,
    true
  ),
  (
    'Demo · Jahit Rapi',
    'demo-jahit-rapi',
    'Jasa',
    'Contoh jasa jahit seragam, permak pakaian, dan pembuatan tas kain.',
    'Alamat simulasi: Dusun Contoh B',
    -6.745850,
    111.424562,
    true
  ),
  (
    'Demo · Mebel Kayu Rimba',
    'demo-mebel-kayu-rimba',
    'Furnitur',
    'Contoh bengkel mebel yang membuat rak, meja, dan kursi sesuai pesanan.',
    'Alamat simulasi: Dusun Contoh C',
    -6.746402,
    111.425318,
    true
  )
on conflict (slug) do nothing;
