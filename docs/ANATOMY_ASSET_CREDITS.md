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

## Aset 3D — Open Anatomy 3D (terintegrasi)

Model dari [Open Anatomy 3D](https://github.com/MervinR07/open-anatomy-3d) sudah diintegrasikan di
`/anatomy-lab/explorer`.

**Yang dipakai:**
- `packages/open-anatomy-3d/models/anatomy-male.glb` (7,6 MB) dan `anatomy-female.glb` (8,1 MB) →
  disalin ke `public/anatomy-lab/models/`.
- `packages/open-anatomy-3d/catalog.json` (147 struktur bernama, tipe: skin/skeleton/muscles/organs/
  vessels/nerves/joints) → disalin verbatim ke `src/data/anatomy-lab/openAnatomyCatalog.json`, diakses
  lewat `src/lib/anatomy3d/catalog.js`.

**Yang TIDAK dipakai:** paket React resmi `open-anatomy-3d-react`. Peer dependency-nya adalah
React ^18 + `@react-three/fiber` ^8 + `@react-three/drei` ^9.88, sedangkan project ini memakai
React 19.2 + `@react-three/fiber` 9.8 (lihat `package.json`) — tidak kompatibel. Sesuai instruksi
MASTER PROMPT bagian 7 ("Buat viewer sendiri yang kompatibel dengan stack existing apabila viewer
bawaan tidak kompatibel"), viewer ditulis sendiri di `src/pages/anatomy-lab/AnatomyViewer3D.jsx`
(R3F murni, tanpa drei) + loader khusus `src/lib/anatomy3d/loadAnatomyModel.js` yang menangani
`EXT_meshopt_compression` lewat `MeshoptDecoder` dari `three/examples/jsm/libs/meshopt_decoder.module.js`
— model ini TIDAK bisa dimuat GLTFLoader biasa tanpa decoder ini.

**Pemetaan `meshKey`:** hanya 69 dari seluruh struktur di `src/data/anatomy-lab/systems/*.js` yang
punya `meshKey` terisi — sisanya sengaja dibiarkan `null` karena memang tidak ada mesh terpisah untuk
struktur itu di model (contoh: nefron, sel saraf individual, tunas pengecap, tiroid/paratiroid —
kelenjar tiroid & paratiroid TIDAK ada di catalog 147 struktur ini). Setiap `meshKey` yang terisi sudah
diverifikasi ada di `catalog.json` lewat skrip pemetaan (tidak ada key yang dikarang). Beberapa struktur
berbagi satu mesh yang sama secara jujur (mis. semua ruang/katup/nodus jantung → `meshKey: 'heart'`,
karena model hanya punya satu mesh jantung utuh, bukan per-ruang) — dicatat di komentar masing-masing
file data sistem.

**Status bodi:** male & female keduanya tersedia, bisa ditukar dari UI (`Model Pria` / `Model Wanita`).

## Kredit (CC BY 4.0, wajib dipertahankan)

> Anatomy: BodyParts3D © The Database Center for Life Science (CC BY 4.0); female organs: Human
> Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0); female body: MakeHuman (CC0). Modified by
> open-anatomy-3d (https://github.com/MervinR07/open-anatomy-3d), CC BY 4.0.

Rincian sumber per bagian (BodyParts3D, Human Reference Atlas/HuBMAP, MakeHuman) dan daftar modifikasi
pipeline ada di `ATTRIBUTION.md` milik repo sumbernya — lisensi kode `open-anatomy-3d` sendiri (MIT)
terpisah dari lisensi model (CC BY 4.0).

## Google Model Viewer & Z-Anatomy

Belum dipakai. Open Anatomy 3D sudah mencukupi kebutuhan viewer interaktif dengan mesh terpisah per
struktur, jadi Google Model Viewer (untuk organ tunggal tanpa pemilihan mesh) belum diperlukan — sesuai
instruksi "jangan memasang dua viewer berbeda secara berlebihan apabila satu solusi sudah mencukupi".
Z-Anatomy belum diaudit sama sekali (lisensi CC BY-SA 4.0 dengan kemungkinan ketentuan non-commercial
pada sebagian aset, perlu dicek per-aset sebelum dipakai).


## Pemecahan Aset 3D Per-Organ & Ekspansi 5 Sumber Aset Mentah (`public/anatomy-lab/organs/`)

Mulai pembaruan arsitektur per-organ, model 3D tidak lagi harus mengunduh file gabungan penuh (`anatomy-male.glb` 7,6 MB / `anatomy-female.glb` 8,1 MB) ketika pengguna hanya ingin melihat atau berlatih 1 struktur spesifik. Skrip `scripts/build-anatomy-organs.mjs` (menggunakan `@gltf-transform/core`, `prune()`, `dedup()`, `simplify()`, dan kompresi `EXT_meshopt_compression`) menghasilkan **181 file `.glb` per-bagian** di `public/anatomy-lab/organs/{system}/{meshKey}.glb` beserta indeks ukuran byte di `src/data/anatomy-lab/organAssetsManifest.json`.

File gabungan lama (`public/anatomy-lab/models/anatomy-male.glb` dan `anatomy-female.glb`) **tetap dipertahankan utuh** untuk mode **"Lihat Seluruh Tubuh"**, sementara mode **"Mode Per-Organ (Cepat)"** dan **"Tebak Organ 3D"** memuat file spesifik lewat `src/lib/anatomy3d/loadOrganModel.js` (dengan cache per-`meshKey` dan estimasi unduhan `estimateDownloadSize(meshKeys[])` untuk bar **"Download All Assets"** pada mode sistem penuh).

### Rincian 5 Sumber Aset Mentah (sudah dikompilasi ke `public/anatomy-lab/organs/`)

> Catatan penyimpanan: folder sumber mentah `assets-mentah-raw/` (~124 MB) sudah selesai diekstrak, dikompresi ke Meshopt GLB, dan dihapus dari repositori agar ukuran repo dan workspace tetap ramping. Seluruh atribusi & lisensi sumbernya dipertahankan di bawah ini.

1. **Anatomi Lengkap — `ashemag/human-atlas`**
   - **Sumber**: [github.com/ashemag/human-atlas](https://github.com/ashemag/human-atlas) — berbasis dataset **BodyParts3D 4.0 © The Database Center for Life Science (DBCLS)** ([Lisensi DBCLS](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html), [Mitsuhashi et al., 2009](https://doi.org/10.1093/nar/gkn613)).
   - **Lisensi**: **CC BY 4.0** ([creativecommons.org/licenses/by/4.0/](https://creativecommons.org/licenses/by/4.0/)) — kode proyek MIT, data 3D CC BY 4.0 (wajib atribusi BodyParts3D / DBCLS).
   - **Pemanfaatan**: Format binary batched (`atlas.json` + `body-0.bin` s/d `body-14.bin`) diekstrak menjadi 32 struktur anatomi spesifik yang sebelumnya belum terpisah di model gabungan (kolumna vertebralis, diskus intervertebralis, 4 lobus serebri, talamus, hipotalamus, pons, medula oblongata, mesensefalon, konka nasalis, rektum, sfingter ani, 4 ruang jantung terpisah, 4 katup jantung terpisah, uretra, 8 struktur detail mata termasuk kornea/lensa/iris/retina/saraf optik, dan testis).

2. **Fisiologi Dinamis & Histologi — `kwibuloy/Oralis`**
   - **Sumber**: [github.com/kwibuloy/Oralis](https://github.com/kwibuloy/Oralis) oleh Keagan Wibuloy.
   - **Lisensi**: **MIT License** (model dibuat orisinal di Blender oleh pembuatnya).
   - **Pemanfaatan**: Digunakan pada sistem baru **`fisiologi-dinamis`** (`src/data/anatomy-lab/systems/fisiologi-dinamis.js`), mencakup model potongan melintang histologi 9 jaringan gigi & periodonsium (`physio_histology_tooth.glb`) serta 5 bundel alur fisiologi dinamis (`physio_cardio_flow.glb`, `physio_respiratory_flow.glb`, `physio_neural_pathway.glb`, `physio_digestive_tract.glb`, `physio_renal_filtration.glb`).

3. **Biologi Sel — `hqman/3dcell`**
   - **Sumber**: [github.com/hqman/3dcell](https://github.com/hqman/3dcell).
   - **Lisensi**: **MIT License**.
   - **Pemanfaatan**: Digunakan pada sistem baru **`biologi-sel`** (`src/data/anatomy-lab/systems/biologi-sel.js`) serta pemetaan sel saraf pada `saraf-tepi.js`:
     - `cell_animal.glb` (Sel Hewan Eukariotik)
     - `cell_plant.glb` (Sel Tumbuhan)
     - `cell_muscle.glb` (Sel Otot / Miosit)
     - `cell_neuron.glb` (Sel Saraf / Neuron)
     - `cell_wbc.glb` (Sel Darah Putih / Leukosit)

4. **Biologi Molekuler (DNA) — `GordenSun/LearningCell`**
   - **Sumber**: [github.com/GordenSun/LearningCell](https://github.com/GordenSun/LearningCell).
   - **Lisensi**: **BELUM TERVERIFIKASI / AMBIGU** (`package.json` mencantumkan ISC untuk kerangka kode, namun tidak ada file `LICENSE` eksplisit untuk aset 3D).
   - **Catatan Kehati-hatian**: File `cell_dna.glb` (`dna.glb`) ditandai dengan `verificationStatus: 'unverified_license_internal_only'` di `biologi-sel.js`. Hanya digunakan untuk demonstrasi edukasi internal; jangan dipublikasikan ke produksi komersial/publik tanpa konfirmasi lisensi dari pembuat aslinya.

5. **Organ Terpisah High-Detail (Fitur Tebak Organ) — `yihalem123/Human-Organ3D`**
   - **Sumber**: [github.com/yihalem123/Human-Organ3D](https://github.com/yihalem123/Human-Organ3D).
   - **Lisensi**: **MIT License**.
   - **Pemanfaatan**: Model organ terpisah bertekstur PBR (`organ_heart_isolated.glb` dan `organ_kidney_isolated.glb`) dioptimasi untuk mode **"Tebak Organ 3D"** di `/anatomy-lab/latihan`.
