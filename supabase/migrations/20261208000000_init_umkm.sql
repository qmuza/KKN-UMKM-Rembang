create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  role text not null default 'user' check (role in ('admin', 'user')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
grant select on table public.profiles to authenticated;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create table if not exists public.umkm (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  slug text not null unique,
  kategori text not null,
  deskripsi text,
  alamat text,
  kontak text,
  foto_url text,
  latitude double precision check (latitude between -90 and 90),
  longitude double precision check (longitude between -180 and 180),
  is_published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists umkm_kategori_idx on public.umkm (kategori);
create index if not exists umkm_published_idx on public.umkm (is_published);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_umkm_updated_at on public.umkm;
create trigger set_umkm_updated_at
  before update on public.umkm
  for each row execute function public.set_updated_at();

alter table public.umkm enable row level security;
grant select on table public.umkm to anon;
grant select, insert, update, delete on table public.umkm to authenticated;

drop policy if exists "Published umkm are public" on public.umkm;
create policy "Published umkm are public"
  on public.umkm
  for select
  to anon, authenticated
  using (is_published = true);

drop policy if exists "Admins can read all umkm" on public.umkm;
create policy "Admins can read all umkm"
  on public.umkm
  for select
  to authenticated
  using (public.is_admin());

drop policy if exists "Admins can insert umkm" on public.umkm;
create policy "Admins can insert umkm"
  on public.umkm
  for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "Admins can update umkm" on public.umkm;
create policy "Admins can update umkm"
  on public.umkm
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete umkm" on public.umkm;
create policy "Admins can delete umkm"
  on public.umkm
  for delete
  to authenticated
  using (public.is_admin());

insert into storage.buckets (id, name, public)
values ('umkm-images', 'umkm-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can read umkm images" on storage.objects;
create policy "Public can read umkm images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'umkm-images');

drop policy if exists "Admins can upload umkm images" on storage.objects;
create policy "Admins can upload umkm images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'umkm-images' and public.is_admin());

drop policy if exists "Admins can update umkm images" on storage.objects;
create policy "Admins can update umkm images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'umkm-images' and public.is_admin())
  with check (bucket_id = 'umkm-images' and public.is_admin());

drop policy if exists "Admins can delete umkm images" on storage.objects;
create policy "Admins can delete umkm images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'umkm-images' and public.is_admin());
