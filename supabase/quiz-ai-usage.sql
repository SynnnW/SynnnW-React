-- supabase/quiz-ai-usage.sql
-- Tabel sumber kebenaran limit pemakaian Pico AI: 5x per 3 jam berjalan (sliding window).
-- Jalankan di Supabase SQL Editor (aman dijalankan ulang / idempoten).

create table if not exists public.quiz_ai_usage (
  id         bigserial   primary key,
  user_id    uuid        not null references auth.users(id) on delete cascade,
  used_at    timestamptz not null default now()
);

create index if not exists quiz_ai_usage_user_used_idx
  on public.quiz_ai_usage (user_id, used_at desc);

alter table public.quiz_ai_usage enable row level security;

drop policy if exists "quiz_ai_usage_select_own" on public.quiz_ai_usage;
create policy "quiz_ai_usage_select_own"
  on public.quiz_ai_usage for select
  using (auth.uid() = user_id);

drop policy if exists "quiz_ai_usage_insert_own" on public.quiz_ai_usage;
create policy "quiz_ai_usage_insert_own"
  on public.quiz_ai_usage for insert
  with check (auth.uid() = user_id);

-- Kolom tambahan opsional pada quiz_onboarding untuk jurusan & universitas (jika tabel sudah ada)
do $$
begin
  if exists (
    select 1 from information_schema.tables
    where table_schema = 'public' and table_name = 'quiz_onboarding'
  ) then
    alter table public.quiz_onboarding add column if not exists universitas text default '';
    alter table public.quiz_onboarding add column if not exists jurusan text default '';
  end if;
end $$;
