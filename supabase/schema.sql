-- =============================================================================
-- Gallery backend schema for Supabase
-- Run this in: Supabase Dashboard -> SQL Editor -> New query -> Run
-- =============================================================================

-- 1. Table -------------------------------------------------------------------
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('image', 'video')),
  src text not null,
  poster text,
  collection text not null,
  title text not null,
  featured boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- Helpful indexes for the queries the site runs.
create index if not exists gallery_items_featured_idx on public.gallery_items (featured);
create index if not exists gallery_items_sort_idx on public.gallery_items (sort_order, created_at desc);

-- 2. Row Level Security ------------------------------------------------------
alter table public.gallery_items enable row level security;

-- Anyone (anon) can READ gallery items.
drop policy if exists "Public read gallery_items" on public.gallery_items;
create policy "Public read gallery_items"
  on public.gallery_items
  for select
  using (true);

-- Only authenticated admins can INSERT / UPDATE / DELETE.
drop policy if exists "Authenticated write gallery_items" on public.gallery_items;
create policy "Authenticated write gallery_items"
  on public.gallery_items
  for all
  to authenticated
  using (true)
  with check (true);

-- 3. Realtime ----------------------------------------------------------------
-- Enables live updates so uploads reflect without a page reload.
alter publication supabase_realtime add table public.gallery_items;

-- 4. Storage bucket ----------------------------------------------------------
-- Create a public bucket named "gallery".
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

-- Public read of files in the gallery bucket.
drop policy if exists "Public read gallery bucket" on storage.objects;
create policy "Public read gallery bucket"
  on storage.objects
  for select
  using (bucket_id = 'gallery');

-- Only authenticated admins can upload / update / delete files.
drop policy if exists "Authenticated write gallery bucket" on storage.objects;
create policy "Authenticated write gallery bucket"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'gallery')
  with check (bucket_id = 'gallery');
