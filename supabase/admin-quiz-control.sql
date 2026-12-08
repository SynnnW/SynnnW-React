-- supabase/admin-quiz-control.sql
-- Jalankan di Supabase SQL Editor (Dashboard Supabase -> SQL Editor -> New query -> Run).
-- Tujuan:
--   1. Memastikan kolom JSONB `data` tersedia di public.users & public.activities
--      untuk menyimpan riwayat aktivitas, status kick/ban, dan profil Quiziz.
--   2. Memastikan Admin (aldokraksaan@gmail.com / public.is_admin()) memiliki izin penuh
--      membaca, mengedit profil, mengeluarkan (kick/ban), mereset skor leaderboard,
--      serta memantau aktivitas seluruh user.
--   3. Memastikan tabel statistik peserta `qz_community_wrong` dan `quiz_leaderboards`
--      bisa dibaca/dihitung jumlah pesertanya di akhir ulangan/quiz.

-- 1) Pastikan kolom `data` jsonb ada di public.users & public.activities
alter table if exists public.users
  add column if not exists data jsonb not null default '{}'::jsonb;

alter table if exists public.activities
  add column if not exists data jsonb not null default '{}'::jsonb;

-- 2) Pastikan public.is_admin() mengenali email admin utama
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) = 'aldokraksaan@gmail.com';
$$;

-- 3) Izin penuh Admin pada public.users (edit nama/kelas/NIM/prodi, kick, ban, hapus)
alter table if exists public.users enable row level security;

drop policy if exists "users admin all" on public.users;
create policy "users admin all" on public.users
  for all
  using (public.is_admin())
  with check (public.is_admin());

-- 4) Izin baca & tulis log aktivitas pada public.activities
alter table if exists public.activities enable row level security;

drop policy if exists "activities user insert own" on public.activities;
create policy "activities user insert own" on public.activities
  for insert
  with check (auth.uid() = user_id or (data ->> 'userId') = auth.uid()::text);

drop policy if exists "activities user select own" on public.activities;
create policy "activities user select own" on public.activities
  for select
  using (auth.uid() = user_id or (data ->> 'userId') = auth.uid()::text);

drop policy if exists "activities admin all" on public.activities;
create policy "activities admin all" on public.activities
  for all
  using (public.is_admin())
  with check (public.is_admin());

-- 5) Izin baca/tulis/admin pada public.quiz_leaderboards & public.qz_community_wrong
create table if not exists public.qz_community_wrong (
  id   text primary key,
  data jsonb not null default '{}'::jsonb
);

alter table if exists public.qz_community_wrong enable row level security;

drop policy if exists "qz_community_wrong read all" on public.qz_community_wrong;
create policy "qz_community_wrong read all" on public.qz_community_wrong
  for select using (true);

drop policy if exists "qz_community_wrong upsert all" on public.qz_community_wrong;
create policy "qz_community_wrong upsert all" on public.qz_community_wrong
  for insert with check (true);

drop policy if exists "qz_community_wrong update all" on public.qz_community_wrong;
create policy "qz_community_wrong update all" on public.qz_community_wrong
  for update using (true) with check (true);

drop policy if exists "qz_community_wrong admin delete" on public.qz_community_wrong;
create policy "qz_community_wrong admin delete" on public.qz_community_wrong
  for delete using (public.is_admin());

alter table if exists public.quiz_leaderboards enable row level security;

drop policy if exists "quiz_leaderboards admin all" on public.quiz_leaderboards;
create policy "quiz_leaderboards admin all" on public.quiz_leaderboards
  for all
  using (public.is_admin())
  with check (public.is_admin());
