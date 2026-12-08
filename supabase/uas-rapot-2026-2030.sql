-- supabase/uas-rapot-2026-2030.sql
-- Jalankan di Supabase SQL Editor (Dashboard Supabase -> SQL Editor -> New query -> Run).
-- Menyimpan Brankas Nilai UAS & Rapot Akademik Multi-Tahun (Recap 2026 - 2030, Semester 1 s/d 8)
-- secara permanen di cloud Supabase per akun mahasiswa supaya tidak hilang walau cache browser terhapus.
-- Dilindungi Row Level Security (RLS) 100% privat: HANYA pemilik akun (auth.uid() = user_id) yang bisa melihat/mengubah nilainya sendiri.

-- 1) Tabel relasional Rapot Nilai UAS & Recap 2026-2030 per mata kuliah & semester
create table if not exists public.quiz_uas_rapot (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references auth.users(id) on delete cascade,
  term_code      text not null default '2026-S1',
  academic_year  int  not null default 2026 check (academic_year >= 2026 and academic_year <= 2035),
  semester_no    int  not null default 1 check (semester_no >= 1 and semester_no <= 14),
  subject_slug   text not null,
  subject_name   text not null default '',
  score          numeric(5,2) not null check (score >= 0 and score <= 100),
  letter_grade   text not null default '-',
  grade_weight   numeric(3,2) not null default 0,
  sks            int  not null default 3 check (sks >= 1 and sks <= 10),
  note           text not null default '',
  student_name   text not null default '',
  student_class  text not null default '',
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  constraint quiz_uas_rapot_user_term_subj_key unique (user_id, term_code, subject_slug)
);

create index if not exists idx_quiz_uas_rapot_user_term
  on public.quiz_uas_rapot (user_id, term_code, academic_year);

-- 2) Kolom JSONB cadangan di public.quiz_learning_state untuk sinkronisasi instan lintas perangkat
alter table if exists public.quiz_learning_state
  add column if not exists uas_rapot jsonb not null default '{}'::jsonb;

-- 3) Row Level Security (RLS) 100% Privat (Hanya pemilik akun yang dapat membaca/menulis nilainya sendiri)
alter table public.quiz_uas_rapot enable row level security;

drop policy if exists "quiz_uas_rapot select own" on public.quiz_uas_rapot;
create policy "quiz_uas_rapot select own" on public.quiz_uas_rapot
  for select using (auth.uid() = user_id);

drop policy if exists "quiz_uas_rapot insert own" on public.quiz_uas_rapot;
create policy "quiz_uas_rapot insert own" on public.quiz_uas_rapot
  for insert with check (auth.uid() = user_id);

drop policy if exists "quiz_uas_rapot update own" on public.quiz_uas_rapot;
create policy "quiz_uas_rapot update own" on public.quiz_uas_rapot
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "quiz_uas_rapot delete own" on public.quiz_uas_rapot;
create policy "quiz_uas_rapot delete own" on public.quiz_uas_rapot
  for delete using (auth.uid() = user_id);

-- 4) Trigger otomatis memperbarui updated_at setiap nilai diedit
create or replace function public.set_quiz_uas_rapot_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_quiz_uas_rapot_updated_at on public.quiz_uas_rapot;
create trigger trg_quiz_uas_rapot_updated_at
  before update on public.quiz_uas_rapot
  for each row execute function public.set_quiz_uas_rapot_updated_at();
