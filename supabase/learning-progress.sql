-- supabase/learning-progress.sql
-- Jalankan di Supabase SQL Editor (Dashboard Supabase -> SQL Editor -> New query -> Run).
-- Menyimpan fitur belajar & maskot Pico secara permanen di cloud lintas perangkat:
--   1. Streak Harian (api harian, rekor terpanjang, riwayat tanggal, Streak Freeze)
--   2. State Pet / Maskot Pico (emote pilihan, jumlah colek)
--   3. Progress Anatomy Structured Beta (penguasaan flashcard/identifikasi & riwayat ujian)
--   4. Progress Checklist Baca Materi per bab

-- 1) Pastikan kolom `data` jsonb ada di public.users (dipakai oleh riwayat chat Pico AI & profil Quiziz)
alter table if exists public.users
  add column if not exists data jsonb not null default '{}'::jsonb;

-- 2) Tabel khusus progres belajar & streak per akun
create table if not exists public.quiz_learning_state (
  user_id          uuid primary key references auth.users(id) on delete cascade,
  daily_streak     jsonb       not null default '{}'::jsonb,
  pet_state        jsonb       not null default '{}'::jsonb,
  anatomy_progress jsonb       not null default '{}'::jsonb,
  materi_progress  jsonb       not null default '{}'::jsonb,
  quiz_best        jsonb       not null default '{}'::jsonb,
  quiz_progress    jsonb       not null default '{}'::jsonb,
  uas_rapot        jsonb       not null default '{}'::jsonb,
  updated_at       timestamptz not null default now()
);

alter table if exists public.quiz_learning_state
  add column if not exists quiz_best jsonb not null default '{}'::jsonb;

alter table if exists public.quiz_learning_state
  add column if not exists quiz_progress jsonb not null default '{}'::jsonb;

alter table if exists public.quiz_learning_state
  add column if not exists uas_rapot jsonb not null default '{}'::jsonb;

alter table public.quiz_learning_state enable row level security;

drop policy if exists "quiz_learning_state select own" on public.quiz_learning_state;
create policy "quiz_learning_state select own" on public.quiz_learning_state
  for select using (auth.uid() = user_id);

drop policy if exists "quiz_learning_state insert own" on public.quiz_learning_state;
create policy "quiz_learning_state insert own" on public.quiz_learning_state
  for insert with check (auth.uid() = user_id);

drop policy if exists "quiz_learning_state update own" on public.quiz_learning_state;
create policy "quiz_learning_state update own" on public.quiz_learning_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Admin dapat membaca ringkasan belajar untuk pemantauan kelas
drop policy if exists "quiz_learning_state admin read" on public.quiz_learning_state;
create policy "quiz_learning_state admin read" on public.quiz_learning_state
  for select using (lower(coalesce(auth.jwt()->>'email','')) = 'aldokraksaan@gmail.com');

-- Trigger otomatis memperbarui updated_at
create or replace function public.set_quiz_learning_state_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_quiz_learning_state_updated_at on public.quiz_learning_state;
create trigger trg_quiz_learning_state_updated_at
  before update on public.quiz_learning_state
  for each row execute function public.set_quiz_learning_state_updated_at();
