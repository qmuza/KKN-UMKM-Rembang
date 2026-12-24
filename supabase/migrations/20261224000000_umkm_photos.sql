-- Photos are stored as a path in the umkm-images bucket instead of a full URL.
alter table public.umkm
  add column foto_path text
  constraint umkm_foto_path_format
  check (foto_path ~ '^umkm/[0-9a-f-]{36}\.(jpg|png|webp|avif)$');

-- Keep photos that were uploaded from the dashboard. Links to other sites are dropped.
alter table public.umkm disable trigger set_umkm_updated_at;
update public.umkm
set foto_path = substring(
  foto_url from '/storage/v1/object/public/umkm-images/(umkm/[0-9a-f-]{36}\.(?:jpg|png|webp|avif))$'
);
alter table public.umkm enable trigger set_umkm_updated_at;

alter table public.umkm drop column foto_url;

-- The rules the form checks, for writes that bypass the app.
alter table public.umkm
  add constraint umkm_nama_not_blank check (btrim(nama) <> ''),
  add constraint umkm_kategori_not_blank check (btrim(kategori) <> ''),
  add constraint umkm_coordinates_paired check ((latitude is null) = (longitude is null));

update storage.buckets
set
  file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
where id = 'umkm-images';

-- A public bucket serves its files without a select policy. This one only let anyone list them.
-- Administrators still need to see a file to delete it.
drop policy "Public can read umkm images" on storage.objects;
create policy "Admins can read umkm images"
  on storage.objects
  for select
  to authenticated
  using (bucket_id = 'umkm-images' and (select public.is_admin()));

-- Wrapped in a select, the check runs once per query instead of once per row.
alter policy "Users can read own profile" on public.profiles
  using ((select auth.uid()) = id);
alter policy "Admins can read all umkm" on public.umkm
  using ((select public.is_admin()));
alter policy "Admins can insert umkm" on public.umkm
  with check ((select public.is_admin()));
alter policy "Admins can update umkm" on public.umkm
  using ((select public.is_admin()))
  with check ((select public.is_admin()));
alter policy "Admins can delete umkm" on public.umkm
  using ((select public.is_admin()));
