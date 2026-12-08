insert into public.umkm
  (nama, slug, kategori, deskripsi, alamat, kontak, foto_url, latitude, longitude, is_published)
values
  (
    'Batik Tulis Sendangagung',
    'batik-tulis-sendangagung',
    'Kriya',
    'Batik tulis dengan motif khas pesisir Rembang. Dikerjakan secara manual oleh pengrajin lokal.',
    'Dusun Krajan, Desa Sendangagung',
    '0812-3456-7890',
    'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=900&q=80',
    -6.7391,
    111.4128,
    true
  ),
  (
    'Kopi Robusta Lereng Desa',
    'kopi-robusta-lereng-desa',
    'Kuliner',
    'Biji kopi robusta yang ditanam dan disangrai oleh petani Desa Sendangagung.',
    'Dusun Ngemplak, Desa Sendangagung',
    '0821-9876-5432',
    'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
    -6.7425,
    111.4092,
    true
  ),
  (
    'Keripik Pisang Sri Rejeki',
    'keripik-pisang-sri-rejeki',
    'Kuliner',
    'Aneka keripik pisang dengan varian rasa original, cokelat, dan pedas.',
    'Dusun Tegalrejo, Desa Sendangagung',
    '0857-1122-3344',
    'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=900&q=80',
    -6.7367,
    111.4175,
    true
  ),
  (
    'Meubel Kayu Jati',
    'meubel-kayu-jati',
    'Furnitur',
    'Produksi meja, kursi, dan lemari kayu jati dengan desain custom.',
    'Dusun Sumberan, Desa Sendangagung',
    '0813-5566-7788',
    'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
    -6.7452,
    111.4183,
    true
  ),
  (
    'Tahu Tempe Bu Siti',
    'tahu-tempe-bu-siti',
    'Kuliner',
    'Produsen tahu dan tempe rumahan yang diproduksi setiap hari.',
    'Dusun Krajan, Desa Sendangagung',
    '0878-2233-4455',
    'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80',
    -6.7388,
    111.4151,
    true
  ),
  (
    'Anyaman Bambu Lestari',
    'anyaman-bambu-lestari',
    'Kriya',
    'Kerajinan anyaman bambu berupa tampah, keranjang, dan besek.',
    'Dusun Ngemplak, Desa Sendangagung',
    '0895-6677-8899',
    'https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&w=900&q=80',
    -6.7441,
    111.4144,
    true
  )
on conflict (slug) do nothing;
