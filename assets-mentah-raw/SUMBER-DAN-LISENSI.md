# Aset 3D Mentah — Sumber & Lisensi

Folder ini kumpulan model 3D mentah dari beberapa repo open-source, ditarik langsung
(bukan cuma link) supaya AI yang mengerjakan (Gemini dkk) bisa langsung proses tanpa
perlu akses internet/GitHub lagi. Baca file ini dulu sebelum proses apa pun.

---

## 1. `anatomi-lengkap/` — sumber: ashemag/human-atlas
https://github.com/ashemag/human-atlas

**Isi:** `atlas.json` (manifest 1.3MB) + 15 file `body-*.bin` (geometri batched,
~56MB total) + folder `scripts/` (skrip Node & Python buat convert/optimize/compress).

**PENTING — formatnya BUKAN glTF per-mesh biasa.** Ini geometri yang di-*batch*
jadi beberapa draw call besar, lalu tiap struktur individual (2.234 mesh, 3.432
konsep bernama, 15 sistem anatomi) dipisah pakai GPU texture untuk translasi/
visibility/seleksi — bukan 1 file = 1 organ. Supaya bisa dipecah jadi file GLB
per-organ terpisah (sesuai rencana "tebak organ"), kemungkinan perlu:
- Baca `atlas.json` buat tahu mapping nama struktur -> index geometri
- Pakai/adaptasi skrip di `scripts/` (`convert-anatomy.py`, `optimize-anatomy.mjs`,
  `compress-models.mjs`) buat extract per-struktur jadi GLB sendiri
- Kalau skrip aslinya butuh file sumber BodyParts3D OBJ mentah yang nggak ikut
  kebawa (karena itu proses build dari awal), kemungkinan harus proses dari
  `atlas.json` + `body-*.bin` yang sudah jadi, bukan dari nol

**Lisensi:** kode aplikasi asli MIT. Data anatominya sendiri **BodyParts3D 4.0,
CC BY 4.0** (Database Center for Life Science) — WAJIB cantumkan atribusi kalau
dipakai/didistribusi ulang. Detail lengkap di `ATTRIBUTION.md` di folder ini.

**Kenapa dipakai:** 2.234 mesh / 15 sistem jauh lebih lengkap dari 147 struktur
yang sekarang dipakai di anatomy lab (open-anatomy-3d). Prioritas: pakai ini buat
melengkapi meshKey yang masih kosong.

---

## 2. `fisiologi/` — sumber: kwibuloy/Oralis
https://github.com/kwibuloy/Oralis

**Isi:**
- `physiology.glb` (~11MB) — pembuluh darah, jantung, otak+saraf, saluran napas,
  usus, saluran kemih, otot, SEMUA BERANIMASI (aliran darah, sinyal saraf, napas,
  pencernaan, urin). Ini yang paling berguna buat materi fisiologi dinamis.
- `histology.glb` (232KB, ringan!) — model histologi umum & oral.
- `general.glb` (~11MB) — anatomi umum (dari BodyParts3D juga, lewat human-atlas).
- `genetics.glb` (~12MB) — materi genetika.
- (sengaja TIDAK diambil: `cariology.glb` dan `dental.glb` karena spesifik
  kedokteran gigi, kurang relevan buat keperawatan umum — kalau ternyata perlu,
  tinggal download ulang dari repo sumbernya)

**Lisensi:** kode MIT. Anatomi umum & oral: BodyParts3D 4.0, CC BY 4.0 (lewat
human-atlas, sama kayak di atas — WAJIB atribusi). Histologi: dibuat sendiri oleh
pembuat Oralis di Blender khusus buat project itu — cek ulang ke pembuatnya kalau
mau redistribusi, nggak disebutkan lisensi eksplisit buat model ini.

---

## 3. `biologi-sel/3dcell/` — sumber: hqman/3dcell
https://github.com/hqman/3dcell

**Isi:** `animal-cell.glb`, `plant-cell.glb`, `neuron.glb`, `muscle-cell.glb`,
`white-blood-cell.glb` (~28MB total). Model dibuat lewat AI image-to-3D (Tripo3D
dari keyframe GPT image), jadi gaya visualnya stilasi/artistik, bukan hasil scan
mikroskopis — cocok buat ilustrasi edukasi, bukan akurasi klinis presisi.

**Lisensi:** MIT (lihat `LICENSE` di folder ini). Catatan: foto referensi
mikroskop di repo asli (tidak diikutkan di sini) punya lisensi masing-masing,
tapi model GLB-nya sendiri ikut MIT.

---

## 4. `biologi-sel/learningcell/` — sumber: GordenSun/LearningCell
https://github.com/GordenSun/LearningCell

**Isi:** `plant-cell.glb`, `animal-cell.glb`, `white-blood-cell.glb`, `neuron.glb`,
`dna.glb` (~43MB total).

**⚠️ LISENSI PERLU HATI-HATI.** README asli cuma bilang: "model & gambar sumber
di repo ini berasal dari materi ajar yang disediakan sendiri oleh pemilik repo,
hanya untuk pengajaran kelas & demonstrasi sains populer" — TIDAK ada lisensi
terbuka eksplisit (bukan MIT/CC). Artinya status pakai-ulangnya ambigu. Saran:
- Kalau cuma dipakai buat belajar pribadi / internal kampus, risikonya kecil
- Kalau mau dipublish di synnnw.com yang diakses publik, sebaiknya cek ke
  pemilik repo dulu (lewat Issues GitHub) atau ganti ke sumber lain yang
  lisensinya jelas (3dcell di atas, atau cari langsung di NIH 3D)
- Jangan diklaim sebagai milik sendiri di credits

---

## 5. `organ-terpisah/human-organ3d/` — sumber: yihalem123/Human-Organ3D
https://github.com/yihalem123/Human-Organ3D

**Isi:** `heart.glb`, `lung.glb`, `liver.glb`, `kidney.glb`, `stomach.glb`
(~65MB total — lumayan berat per file, 7-22MB masing-masing, jadi tetap perlu
dioptimasi/compress ulang kalau mau dipakai buat loading cepat per-organ).
Sengaja TIDAK diikutkan: `divide_within_-_medical.glb` (36MB) — itu cuma model
dekoratif "efek scanning medis", bukan struktur anatomi beneran.

**Lisensi:** MIT.

---

## Yang BELUM bisa ditarik otomatis (perlu manual)

- **NIH 3D (3d.nih.gov)** — 12.000+ model biomedis gratis (bakteri, virus,
  protein, DNA, alat medis), tapi domainnya nggak bisa diakses otomatis dari
  sini. Kalau butuh model bakteri/virus spesifik (E. coli, Streptococcus
  pneumoniae, Vibrio cholerae, dll) buat materi mikrobiologi, download manual
  dari situ lalu taruh di folder baru `biologi-sel/mikrobiologi/`.
- **Cults3D** (cults3d.com) — koleksi model bakteri patogen individual,
  sama-sama perlu download manual (sebagian berbayar/donasi, cek lisensi tiap
  model satu-satu).

## Catatan umum lisensi
Setiap folder yang datanya CC BY 4.0 (human-atlas, dan general.glb/physiology.glb
di Oralis yang juga dari BodyParts3D) **WAJIB** dicantumkan atribusinya di
`docs/ANATOMY_ASSET_CREDITS.md` project SynnnW-React — jangan dihapus pas
mengolah ulang modelnya.
