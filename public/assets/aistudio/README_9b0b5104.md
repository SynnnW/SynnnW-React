# PAKET LENGKAP KESGLOB — MATERI + BANK SOAL

## Isi paket

- Materi penjelasan per pertemuan yang tersedia: TM 1–7 dan TM 9–15 (14 modul).
- TM 8 dilewati karena tidak ditemukan PPT/PDF/materi khusus TM 8 di ZIP sumber.
- Bank soal per TM: 30 soal × 14 pertemuan = 420 soal.
- Bank belajar UAS: 150 soal, khusus TM 9–15.
- Simulasi UAS: 50 soal, khusus TM 9–15, durasi 50 menit.
- Setiap soal memiliki lima opsi, kunci, dan pembahasan.

## Folder

- `materi/`: file JavaScript per TM untuk diimpor ke website, versi Markdown untuk dibaca, dan satu file gabungan.
- `soal/per_tm/`: file JavaScript terpisah berisi 30 soal untuk masing-masing TM.
- `soal/uas/`: 150 soal belajar dan 50 soal latihan ujian.
- `soal/KESGLOB_BANK_SOAL_LENGKAP_620.js`: bank gabungan 620 soal.

## Format data materi

Setiap `materi_tmXX.js` mengekspor `materi` yang memiliki `tm`, `title`, `sources`, `intro`, `objectives`, `sections`, `terms`, `visuals`, `commonMistakes`, dan `quickReview`.

## Format data soal

File soal mengekspor `questions`. Properti `correctIndex` memakai indeks 0–4 untuk opsi A–E.

## Dasar sumber

Penjelasan disusun dari PPT/PDF/DOCX yang dikelompokkan pada folder TM di ZIP sumber Kesehatan Global (A), termasuk bagian visual yang diperiksa melalui slide/page render. Beberapa sumber yang mengandung grafik atau diagram dijelaskan ulang sebagai skema teks agar mudah ditampilkan di website.

## Catatan pemetaan

Pemetaan mengikuti folder TM pada arsip kuliah: TM 1 prinsip dan ruang lingkup; TM 2 data, beban penyakit dan UHC; TM 3 determinan sosial; TM 4 penyakit menular/keamanan kesehatan serta PTM dan promosi; TM 5 AMR; TM 6 daur kehidupan dan kelompok rentan; TM 7 PHC/UHC; TM 9 ketenagaan; TM 10 analisis kebutuhan kemanusiaan; TM 11 perubahan iklim; TM 12 AMR/AMS/IPC/One Health; TM 13 keperawatan transkultural; TM 14 intervensi komunitas; TM 15 perancangan proyek. TM 8 tidak memiliki materi khusus dalam ZIP.

## Penggunaan

Contoh import materi:

```js
import materiTM9 from './materi/materi_tm09.js';
```

Contoh import soal per TM:

```js
import questionsTM9 from './soal/per_tm/soal_tm09.js';
```

Untuk simulasi UAS gunakan `soal/uas/uas_latihan_50_tm09-15.js`.

**Catatan akademis:** Paket ini adalah bahan belajar dan latihan berdasarkan sumber kuliah, bukan soal resmi atau jaminan soal ujian. Angka statistik harus dibaca sesuai tahun data pada sumbernya.
