-- supabase/quiz-progress-cache.sql
-- Jalankan di Supabase SQL Editor (Dashboard Supabase -> SQL Editor -> New query -> Run)
-- Menambahkan kolom `quiz_progress` (jsonb) pada tabel `public.quiz_learning_state`
-- untuk menyimpan progres kuis yang sedang dikerjakan (jawaban sementara, nomor soal terakhir,
-- urutan acak opsi A-E, sisa waktu timer, dan state Refleksi 2x) saat user menekan "Yakin Keluar".
-- Catatan: Sebelum SQL ini dijalankan, aplikasi otomatis melakukan fallback penyimpanan ke
-- kolom `quiz_best` (__active_progress__) dan localStorage sehingga fitur langsung berfungsi.

alter table if exists public.quiz_learning_state
  add column if not exists quiz_progress jsonb not null default '{}'::jsonb;
