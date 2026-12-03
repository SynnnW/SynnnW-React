# Anatomy Lab — Sumber Materi & Status Aset

## Materi akademik

Semua konten anatomi di `src/data/anatomy-lab/systems/*.js` diekstrak langsung dari modul praktikum IBD
kampus (bukan dikarang dari pengetahuan umum AI). Setiap struktur punya metadata `source` (file + halaman)
dan `verificationStatus`.

| Sistem | Sumber | Status data |
|---|---|---|
| Skeletal / Rangka | MODUL DAN LKP PRAKTIKUM SISTEM RANGKA.pdf | ✅ tersedia, 13 struktur |
| Saraf Pusat | MODUL & LKP SISTEM SARAF.pdf | ⏳ pending |
| Respirasi | MODUL LKP_Respirasi.docx | ⏳ pending |
| Pencernaan | MODUL DAN LEMBAR KERJA PRAKTIKUM PENCERNAAN.pdf | ⏳ pending |
| Kardiovaskular | MODUL DAN LKP KARDIOVASKULAR.pdf | ⏳ pending |
| Perkemihan | MODUL PERKEMIHAN.pdf | ⏳ pending |
| Sistem Indera | Salinan MODUL_DAN_LKP_SISTEM_PEGINDERAAN_revisi.docx | ⏳ pending |
| Endokrin | MODUL DAN LAPORAN KERJA PRAKTIKUM SISTEM ENDOKRINE.pdf | ⏳ pending |
| Saraf Tepi | MODUL & LKP SISTEM SARAF.pdf | ⏳ pending |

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
