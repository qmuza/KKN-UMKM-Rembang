# Katalog UMKM Desa

Template aplikasi Next.js untuk website profil desa: **Katalog Digital UMKM dan Peta Digital Terintegrasi**.

Katalog dan peta berada dalam satu halaman. Pengunjung dapat mencari usaha, memfilter kategori, melihat detail, lalu menyorot lokasi usaha pada peta. Administrator desa mengelola data melalui dashboard. Satu codebase dapat dipakai untuk banyak desa dengan mengganti konfigurasi lingkungan saat deployment.

## Fitur

- Halaman publik katalog UMKM + peta Leaflet/OpenStreetMap terintegrasi.
- Pencarian, filter kategori, detail usaha, tautan WhatsApp, dan navigasi Google Maps.
- Halaman setiap usaha di `/umkm/<slug>`, dengan pratinjau saat tautannya dibagikan.
- Dashboard admin dengan autentikasi Supabase.
- CRUD data UMKM: tambah, edit, hapus, dan status tayang/draft.
- Unduh semua data UMKM sebagai file Excel.
- Row Level Security: publik hanya bisa membaca data yang tayang.
- Identitas desa, kecamatan, kabupaten, dan pusat peta diatur melalui environment variable.
- Siap deploy ke Vercel.

## Tech stack

- **Framework:** Next.js 16 (App Router, TypeScript, Tailwind CSS 4)
- **Database & Auth:** Supabase (PostgreSQL)
- **RPC:** oRPC v2 (beta), Zod, TanStack Query
- **Peta:** Leaflet + React Leaflet + OpenStreetMap
- **Deployment:** Vercel

## Menjalankan proyek

Prasyarat: [Bun](https://bun.com) 1.5+. Tanpa konfigurasi Supabase, katalog menampilkan data contoh dan dashboard admin tidak dapat dipakai.

```bash
bun install
cp .env.example .env.local
bun run dev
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
NEXT_PUBLIC_MAP_CENTER_LAT=
NEXT_PUBLIC_MAP_CENTER_LNG=
```

| Variabel                        | Keterangan                                           |
| ------------------------------- | ---------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Project URL Supabase.                                |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon/public key Supabase.                            |
| `NEXT_PUBLIC_VILLAGE_NAME`      | Nama desa tanpa kata "Desa". Contoh: `Sukamaju`.     |
| `NEXT_PUBLIC_VILLAGE_TYPE`      | Jenis wilayah: `Desa` atau `Kelurahan`.              |
| `NEXT_PUBLIC_DISTRICT`          | Nama kecamatan tanpa kata "Kecamatan".               |
| `NEXT_PUBLIC_REGENCY`           | Nama kabupaten tanpa kata "Kabupaten".               |
| `NEXT_PUBLIC_PROGRAM_NAME`      | Nama program KKN yang ditampilkan di halaman publik. |
| `NEXT_PUBLIC_MAP_CENTER_LAT`    | Latitude pusat awal peta. Kosong: seluruh Indonesia. |
| `NEXT_PUBLIC_MAP_CENTER_LNG`    | Longitude pusat awal peta.                           |

Nilai `NEXT_PUBLIC_*` disematkan saat build. Karena itu, setiap desa perlu deployment/build sendiri dengan env yang sesuai.

## Setup Supabase

1. Buat project baru di [supabase.com](https://supabase.com).
2. Salin `Project URL` dan publishable key (atau legacy `anon` key, jangan secret key) ke `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local`.
3. Buka **SQL Editor**, jalankan isi setiap file di `supabase/migrations` satu per satu, sesuai urutan nama file. Jalankan setiap file satu kali saja.

Migrasi tersebut membuat:

- tabel `profiles` dan trigger profil otomatis,
- tabel `umkm` beserta index dan trigger `updated_at`,
- kebijakan Row Level Security,
- bucket Storage `umkm-images` untuk foto produk (JPG, PNG, WebP, atau AVIF, maksimal 5 MB).

Sebagai pengganti langkah 3, dengan Supabase CLI:

```bash
supabase link --project-ref <project-ref>
supabase db push
```

Jika halaman menampilkan "Gagal memuat data UMKM", lihat kode di log server (terminal, atau **Logs** di Vercel). `PGRST205` berarti migrasi belum dijalankan. `PGRST301` berarti key salah.

## Membuat akun administrator

Di dashboard Supabase, nonaktifkan pendaftaran publik di pengaturan **Authentication**. Buka **Authentication → Users → Add user**, lalu buat akun dengan email dan password. Akun baru mendapat role `user`. Untuk menetapkan administrator secara eksplisit, jalankan SQL berikut dengan email akun yang sudah dibuat:

```sql
insert into public.profiles (id, role)
select id, 'admin'
from auth.users
where email = 'admin@desa.id'
on conflict (id) do update set role = excluded.role
returning id, role;
```

Jika hasilnya kosong, email tersebut tidak cocok dengan akun mana pun.

Masuk ke dashboard melalui `/admin/login`.

Untuk melihat halaman admin tanpa login saat pengembangan, setel `DEV_SKIP_ADMIN_CHECK=true` di `.env.local`, lalu jalankan ulang `bun run dev`. Pengaturan ini hanya melewati pemeriksaan di aplikasi. Data tetap dilindungi RLS Supabase, sehingga draft tidak tampil dan perubahan tidak tersimpan tanpa login. Build produksi mengabaikannya.

## Perintah

```bash
bun run dev        # server pengembangan
bun run build      # build produksi
bun run start      # menjalankan hasil build
bun run verify     # semua pemeriksaan CI selain build
bun lint --fix     # perbaiki masalah lint
bun fmt            # format kode
```

`bun run verify` menjalankan `bun lint`, `bun fmt --check`, `bun run typecheck`, `bun test`, `knip` (kode tak terpakai), dan `jscpd` (kode duplikat).

## Struktur proyek

```text
lint/             # plugin lint khusus (struktur file, batas impor, server module)
src/
  app/            # route; hanya menyusun komponen fitur
  features/
    auth/         # sesi admin, login, logout
    home/         # bagian halaman publik
    umkm/         # procedures.ts, queries.ts, schema.ts, components/, lib/
  rpc/            # setup oRPC, router, dan client
  components/     # komponen UI bersama dan primitif shadcn di components/ui/
  config/site.ts  # identitas desa dari environment variable
  lib/            # helper umum dan client Supabase
  proxy.ts        # refresh sesi dan proteksi /admin
supabase/
  migrations/     # skema database + RLS + storage
```

## Sumber data

Data UMKM berasal dari tabel `umkm` di Supabase. Jika Supabase belum dikonfigurasi, halaman publik menampilkan data contoh dari `src/features/umkm/lib/demo-data.ts`.

| Kolom                      | Tipe             | Keterangan               |
| -------------------------- | ---------------- | ------------------------ |
| `id`                       | uuid             | Primary key              |
| `nama`                     | text             | Nama usaha               |
| `slug`                     | text             | Alamat halaman usaha     |
| `kategori`                 | text             | Kategori usaha           |
| `deskripsi`                | text             | Deskripsi singkat        |
| `alamat`                   | text             | Alamat usaha             |
| `kontak`                   | text             | Nomor WhatsApp/kontak    |
| `foto_path`                | text             | Path foto di Storage     |
| `latitude`, `longitude`    | double precision | Koordinat peta           |
| `is_published`             | boolean          | Tampil di katalog publik |
| `created_at`, `updated_at` | timestamptz      | Audit waktu              |

## Deployment per desa

1. Buat project Supabase khusus untuk desa ini, jalankan migrasi, lalu buat akun administrator. Jangan memakai satu database untuk beberapa desa, karena semua data akan tercampur.
2. Import repository ini ke Vercel.
3. Isi semua environment variable pada project Vercel sesuai desa.
4. Deploy. Setiap kali environment variable diubah, lakukan **Redeploy**.

Tidak perlu konfigurasi tambahan untuk peta karena memakai OpenStreetMap.

## Catatan pengembangan lanjutan

- Untuk wilayah dengan banyak UMKM, pertimbangkan marker clustering dan pencarian berbasis radius.
- Halaman publik memakai `force-dynamic` agar perubahan admin langsung tampil. Untuk trafik tinggi, pertimbangkan caching dan revalidasi.
- Pastikan data kontak, foto, dan lokasi usaha dipublikasikan setelah memperoleh persetujuan pemilik usaha.
