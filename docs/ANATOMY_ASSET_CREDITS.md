# Anatomy Lab — Sumber Materi & Status Aset

## Materi akademik

Semua konten anatomi di `src/data/anatomy-lab/systems/*.js` diekstrak langsung dari modul praktikum IBD
kampus (bukan dikarang dari pengetahuan umum AI). Setiap struktur punya metadata `source` (file + halaman)
dan `verificationStatus`.

| Sistem | Sumber | Status data |
|---|---|---|
| Skeletal / Rangka | MODUL DAN LKP PRAKTIKUM SISTEM RANGKA.pdf | ✅ tersedia, 13 struktur |
| Saraf Pusat | MODUL & LKP SISTEM SARAF.pdf | ✅ tersedia, 15 struktur |
| Saraf Tepi | MODUL & LKP SISTEM SARAF.pdf | ✅ tersedia, 13 struktur |
| Respirasi | MODUL LKP_Respirasi.docx | ✅ tersedia, 10 struktur |
| Pencernaan | MODUL DAN LEMBAR KERJA PRAKTIKUM PENCERNAAN.pdf | ✅ tersedia, 14 struktur |
| Kardiovaskular | MODUL DAN LKP KARDIOVASKULAR.pdf | ✅ tersedia, 23 struktur |
| Perkemihan | MODUL PERKEMIHAN.pdf | ✅ tersedia, 10 struktur |
| Sistem Indera | Salinan MODUL_DAN_LKP_SISTEM_PEGINDERAAN_revisi.docx | ✅ tersedia, 34 struktur (mata, telinga, hidung, lidah) |
| Endokrin | MODUL DAN LAPORAN KERJA PRAKTIKUM SISTEM ENDOKRINE.pdf | ✅ tersedia, 11 struktur |

Semua 9 sistem kisi-kisi ujian praktikum IBD sudah punya data terstruktur per-tanggal penulisan ini.
Modul tambahan yang ikut tersedia di arsip ZIP tapi belum dibuatkan data terstruktur Anatomy Lab-nya
(di luar 9 sistem wajib kisi-kisi): Sistem Otot, Reproduksi, Integumen, dan SOP pemeriksaan golongan
darah/urine — teks lengkapnya tetap bisa dibaca lewat reader materi praktikum yang sudah ada
(`/quiziz/ibd/praktikum/:babId`).

Beberapa catatan verifikasi (inkonsistensi/ambiguitas di modul asli, dipertahankan apa adanya dan
ditandai, bukan diperbaiki diam-diam) tercatat di field `note` pada entri terkait: Skeletal (sendi pelana
vs peluru), Saraf Pusat (pengelompokan hipotalamus/talamus di bawah "otak kecil"), Kardiovaskular (vena
pulmonalis bermuara ke ventrikel vs atrium kiri).

Catatan verifikasi yang ditemukan sejauh ini dicatat langsung di field `note` pada entri struktur terkait
(lihat `skeletal.js`), bukan diperbaiki diam-diam.

## Aset 3D

**Belum ada aset 3D yang diintegrasikan ke project ini.** Open Anatomy 3D, Google Model Viewer, dan
Z-Anatomy (lihat MASTER PROMPT bagian 2) belum di-clone/diaudit secara terpisah dari sesi pengerjaan materi
ini. Sebelum model dipasang, wajib:

1. Clone & baca README/LICENSE/catalog repo sumber.
2. Verifikasi lisensi tiap aset (Open Anatomy: kode MIT, model CC BY 4.0; Z-Anatomy: CC BY-SA 4.0 dengan
   kemungkinan ketentuan non-commercial pada sebagian aset — harus dicek per-aset).
3. Verifikasi `meshKey` nyata dari catalog sebelum dipetakan ke struktur manapun di data anatomi.

Halaman `/anatomy-lab/explorer` menampilkan status ini apa adanya ke pengguna, dengan fallback ke
Learn by System (daftar struktur berbasis teks modul) — bukan interaksi 3D palsu.

Saat aset 3D benar-benar diintegrasikan, tabel atribusi lengkap (nama aset, pemilik, repo, URL, lisensi,
modifikasi, lokasi file) akan ditambahkan di sini.
