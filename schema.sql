-- Jalankan di Supabase SQL Editor.
create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text default '',
  tier text not null default 'C' check (tier in ('S+','S','A+','A','B','C','D')),
  created_at timestamptz not null default now()
);
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text not null default 'INFO' check (category in ('UPDATE','INFO','IMPORTANT')),
  published_at timestamptz not null default now()
);
create table if not exists public.history (
  id uuid primary key default gen_random_uuid(),
  year integer not null,
  title text not null,
  description text default '',
  photo_url text,
  created_at timestamptz not null default now()
);

alter table public.players enable row level security;
alter table public.announcements enable row level security;
alter table public.history enable row level security;

-- Publik hanya bisa membaca.
create policy "public read players" on public.players for select using (true);
create policy "public read announcements" on public.announcements for select using (true);
create policy "public read history" on public.history for select using (true);

-- Hanya user yang login boleh menulis. Buat akun admin di Supabase Auth,
-- lalu gunakan akun itu untuk login ke admin.html.
create policy "authenticated manage players" on public.players for all to authenticated
using (true) with check (true);
create policy "authenticated manage announcements" on public.announcements for all to authenticated
using (true) with check (true);
create policy "authenticated manage history" on public.history for all to authenticated
using (true) with check (true);

-- Untuk dokumentasi foto: buat bucket Storage bernama "history".
-- Atur policy bucket agar hanya authenticated yang boleh upload/delete,
-- sedangkan public boleh membaca file.
