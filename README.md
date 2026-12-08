# KKN UMKM Rembang — Katalog Digital & Peta UMKM Sendangagung

Template aplikasi Next.js untuk program kerja KKN-PPM UGM: **Katalog Digital UMKM dan Peta Digital Terintegrasi pada Website Profil Desa Sendangagung**.

Katalog dan peta berada dalam satu halaman. Pengunjung dapat mencari usaha, memfilter kategori, melihat detail, lalu menyorot lokasi usaha pada peta. Administrator desa dapat mengelola data melalui dashboard.

## Fitur

- Halaman publik katalog UMKM + peta Leaflet/OpenStreetMap terintegrasi.
- Pencarian, filter kategori, detail usaha, tautan WhatsApp, dan navigasi Google Maps.
- Dashboard admin dengan autentikasi Supabase.
- CRUD data UMKM: tambah, edit, hapus, dan status tayang/draft.
- Row Level Security: publik hanya bisa membaca data yang tayang.
- Mode demo otomatis memakai data contoh jika Supabase belum dikonfigurasi.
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

Buka `http://localhost:3000`. Tanpa konfigurasi Supabase, halaman publik tetap berjalan dengan data demo.

### 1. Konfigurasi Supabase

1. Buat project baru di [supabase.com](https://supabase.com).
2. Buka **Project Settings → API**, salin `Project URL` dan `anon public key`.
3. Isi `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

### 2. Jalankan migrasi database

Cara termudah: buka **SQL Editor** di dashboard Supabase, tempel isi file berikut, lalu jalankan.

```text
supabase/migrations/20261208000000_init_umkm.sql
```

File tersebut membuat:

- tabel `profiles` dan trigger profil otomatis,
- tabel `umkm` beserta index dan trigger `updated_at`,
- kebijakan Row Level Security,
- bucket Storage `umkm-images` untuk foto produk.

Opsional, isi data contoh:

```text
supabase/seed.sql
```

Jika memakai Supabase CLI:

```bash
supabase link --project-ref <project-ref>
supabase db push
```

### 3. Membuat akun administrator

Di dashboard Supabase, buka **Authentication → Users → Add user**, lalu buat akun email + password.

- Pengguna **pertama** otomatis mendapat role `admin` melalui trigger.
- Pengguna berikutnya otomatis menjadi `user`. Untuk menjadikannya admin, jalankan di SQL Editor:

```sql
update public.profiles
set role = 'admin'
where id = (select id from auth.users where email = 'admin@desa.id');
```

Setelah akun pertama dibuat, **nonaktifkan pendaftaran publik** di **Authentication → Providers → Email** agar tidak ada akun baru yang dibuat sendiri.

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
  lib/
    supabase/                    # client Supabase (browser/server/public)
    data/umkm.ts                 # query data UMKM
    auth.ts                      # cek user & role admin
    mock-data.ts                 # data demo
    types.ts
  proxy.ts                       # refresh sesi & proteksi /admin
supabase/
  migrations/                    # skema database + RLS + storage
  seed.sql                       # data contoh opsional
```

## Model data `umkm`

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

## Deploy ke Vercel

1. Import repository ini ke Vercel.
2. Tambahkan environment variable `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` pada project settings.
3. Deploy. Tidak perlu konfigurasi tambahan untuk peta karena memakai OpenStreetMap.

## Catatan pengembangan lanjutan

- Form saat ini menerima **URL foto**. Agar perangkat desa bisa mengunggah langsung, tambahkan upload ke bucket `umkm-images` dari dashboard.
- Detail usaha masih berupa panel di halaman yang sama. Jika perlu halaman terpisah, buat route `umkm/[slug]`.
- Untuk wilayah dengan banyak UMKM, pertimbangkan marker clustering dan pencarian berbasis radius.
- Halaman publik memakai `force-dynamic` agar perubahan admin langsung tampil. Untuk trafik tinggi, pertimbangkan caching dan revalidasi.
- Pastikan data kontak, foto, dan lokasi usaha dipublikasikan setelah memperoleh persetujuan pemilik usaha.
