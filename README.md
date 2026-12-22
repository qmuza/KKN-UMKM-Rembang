# Katalog UMKM Desa

Template aplikasi Next.js untuk website profil desa: **Katalog Digital UMKM dan Peta Digital Terintegrasi**.

Katalog dan peta berada dalam satu halaman. Pengunjung dapat mencari usaha, memfilter kategori, melihat detail, lalu menyorot lokasi usaha pada peta. Administrator desa mengelola data melalui dashboard. Satu codebase dapat dipakai untuk banyak desa dengan mengganti konfigurasi lingkungan saat deployment.

## Fitur

- Halaman publik katalog UMKM + peta Leaflet/OpenStreetMap terintegrasi.
- Pencarian, filter kategori, detail usaha, tautan WhatsApp, dan navigasi Google Maps.
- Dashboard admin dengan autentikasi Supabase.
- CRUD data UMKM: tambah, edit, hapus, dan status tayang/draft.
- Row Level Security: publik hanya bisa membaca data yang tayang.
- Identitas desa, kecamatan, kabupaten, dan pusat peta diatur melalui environment variable.
- Siap deploy ke Vercel.

## Tech stack

- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind CSS 4)
- **Database & Auth:** Supabase (PostgreSQL)
- **Peta:** Leaflet + React Leaflet + OpenStreetMap
- **Deployment:** Vercel

## Menjalankan proyek

Prasyarat: Node.js 20+ dan akun Supabase.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Buka `http://localhost:3000`.

## Konfigurasi environment

Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

NEXT_PUBLIC_VILLAGE_NAME=NamaDesa
NEXT_PUBLIC_VILLAGE_TYPE=Desa
NEXT_PUBLIC_DISTRICT=Kecamatan
NEXT_PUBLIC_REGENCY=Kabupaten
NEXT_PUBLIC_PROGRAM_NAME=KKN-PPM UGM
NEXT_PUBLIC_MAP_CENTER_LAT=-2.5489
NEXT_PUBLIC_MAP_CENTER_LNG=118.0149
```

| Variabel | Keterangan |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL Supabase. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon/public key Supabase. |
| `NEXT_PUBLIC_VILLAGE_NAME` | Nama desa tanpa kata "Desa". Contoh: `Sukamaju`. |
| `NEXT_PUBLIC_VILLAGE_TYPE` | Jenis wilayah: `Desa` atau `Kelurahan`. |
| `NEXT_PUBLIC_DISTRICT` | Nama kecamatan tanpa kata "Kecamatan". |
| `NEXT_PUBLIC_REGENCY` | Nama kabupaten tanpa kata "Kabupaten". |
| `NEXT_PUBLIC_PROGRAM_NAME` | Nama program KKN yang ditampilkan di halaman publik. |
| `NEXT_PUBLIC_MAP_CENTER_LAT` | Latitude pusat awal peta. |
| `NEXT_PUBLIC_MAP_CENTER_LNG` | Longitude pusat awal peta. |

Nilai `NEXT_PUBLIC_*` disematkan saat build. Karena itu, setiap desa perlu deployment/build sendiri dengan env yang sesuai.

## Setup Supabase

1. Buat project baru di [supabase.com](https://supabase.com).
2. Salin `Project URL` dan publishable key (atau legacy `anon` key) ke `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local`.
3. Buka **SQL Editor**, tempel isi file `supabase/migrations/20261208000000_init_umkm.sql`, lalu jalankan.

Migrasi tersebut membuat:

- tabel `profiles` dan trigger profil otomatis,
- tabel `umkm` beserta index dan trigger `updated_at`,
- kebijakan Row Level Security,
- bucket Storage `umkm-images` untuk foto produk.

Jika memakai Supabase CLI:

```bash
supabase link --project-ref <project-ref>
supabase db push
```

## Membuat akun administrator

Di dashboard Supabase, nonaktifkan pendaftaran publik di pengaturan **Authentication**. Buka **Authentication → Users → Add user**, lalu buat akun dengan email dan password. Akun baru mendapat role `user`. Untuk menetapkan administrator secara eksplisit, jalankan SQL berikut dengan email akun yang sudah dibuat:

```sql
insert into public.profiles (id, role)
select id, 'admin'
from auth.users
where email = 'admin@desa.id'
on conflict (id) do update set role = excluded.role;
```

Masuk ke dashboard melalui `/admin/login`.

## Perintah

```bash
npm run dev        # server pengembangan
npm run build      # build produksi
npm run start      # menjalankan hasil build
npm run lint       # ESLint
npm run typecheck  # cek TypeScript
```

## Struktur proyek

```text
src/
  app/
    page.tsx                     # halaman publik katalog + peta
    admin/
      login/page.tsx             # login admin
      (protected)/               # halaman yang wajib login admin
        layout.tsx
        page.tsx                 # dashboard daftar UMKM
        umkm/new/page.tsx        # tambah UMKM
        umkm/[id]/edit/page.tsx  # edit UMKM
      actions.ts                 # server actions auth & CRUD
  components/
    umkm/                        # katalog, kartu, peta
    admin/                       # form & komponen dashboard
  config/
    site.ts                      # identitas desa dari environment variable
  lib/
    supabase/                    # client Supabase (browser/server/public)
    data/umkm.ts                 # query data UMKM
    auth.ts                      # cek user & role admin
    types.ts
  proxy.ts                       # refresh sesi & proteksi /admin
supabase/
  migrations/                    # skema database + RLS + storage
```

## Sumber data

Semua data UMKM berasal dari tabel `umkm` di Supabase. Tidak ada data contoh yang di-hardcode di aplikasi. Jika database masih kosong atau Supabase belum dikonfigurasi, halaman publik menampilkan status kosong dan dashboard admin dapat digunakan untuk menambah data pertama.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | uuid | Primary key |
| `nama` | text | Nama usaha |
| `slug` | text | Identifier unik |
| `kategori` | text | Kategori usaha |
| `deskripsi` | text | Deskripsi singkat |
| `alamat` | text | Alamat usaha |
| `kontak` | text | Nomor WhatsApp/kontak |
| `foto_url` | text | URL foto produk |
| `latitude`, `longitude` | double precision | Koordinat peta |
| `is_published` | boolean | Tampil di katalog publik |
| `created_at`, `updated_at` | timestamptz | Audit waktu |

## Deployment per desa

1. Import repository ini ke Vercel.
2. Isi semua environment variable pada project Vercel sesuai desa.
3. Deploy.
4. Buat project Supabase terpisah atau gunakan database yang sama dengan data UMKM masing-masing desa.
5. Jalankan migrasi pada database tujuan.

Tidak perlu konfigurasi tambahan untuk peta karena memakai OpenStreetMap.

## Catatan pengembangan lanjutan

- Form saat ini menerima **URL foto**. Agar perangkat desa bisa mengunggah langsung, tambahkan upload ke bucket `umkm-images` dari dashboard.
- Detail usaha masih berupa panel di halaman yang sama. Jika perlu halaman terpisah, buat route `umkm/[slug]`.
- Untuk wilayah dengan banyak UMKM, pertimbangkan marker clustering dan pencarian berbasis radius.
- Halaman publik memakai `force-dynamic` agar perubahan admin langsung tampil. Untuk trafik tinggi, pertimbangkan caching dan revalidasi.
- Pastikan data kontak, foto, dan lokasi usaha dipublikasikan setelah memperoleh persetujuan pemilik usaha.
