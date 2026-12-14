// src/data/quiziz/ikm/materi/bab-tm3-puskesmas.js
export default {
  id: 'tm3-puskesmas',
  title: 'Puskesmas, Basic Six, Program Gizi & Manajemen P1–P3',
  sumber: 'TM 3 IKM — Dessya Putri Ayu, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 3 Ilmu Kesehatan Masyarakat — Dessya Putri Ayu, S.KM., M.Kes.*' },
    { t: 'h', x: 'Fungsi UKM–UKP, 6 Prinsip & Kategori Wilayah (Permenkes 43/2019)' },
    { t: 'p', x: 'Puskesmas adalah fasilitas pelayanan kesehatan yang menyelenggarakan **Upaya Kesehatan Masyarakat (UKM)** dan **Upaya Kesehatan Perseorangan (UKP)** tingkat pertama, dengan lebih **mengutamakan upaya promotif dan preventif** di wilayah kerjanya.' },
    {
      t: 'ul',
      items: [
        '**6 Prinsip Penyelenggaraan**: (1) Paradigma sehat, (2) Pertanggungjawaban wilayah, (3) Kemandirian masyarakat, (4) Ketersediaan akses pelayanan, (5) Teknologi tepat guna, (6) Keterpaduan dan kesinambungan.',
        '**4 Kategori Wilayah (Permenkes 43/2019)**: Puskesmas **Perkotaan**, **Pedesaan**, **Terpencil**, dan **Sangat Terpencil**.',
        '**Basic Six Programs**: Promosi Kesehatan, Kesehatan Lingkungan, P2PM (Pencegahan & Pengendalian Penyakit), Perbaikan Gizi Masyarakat, Penyembuhan/Yankes Dasar, serta KIA–KB.',
      ],
    },
    { t: 'h', x: 'Empat Pilar Kegiatan Gizi Puskesmas' },
    {
      t: 'table',
      head: ['Program Gizi', 'Sasaran & Kegiatan Inti'],
      rows: [
        ['**UPGK** (Usaha Perbaikan Gizi Keluarga)', 'Pembinaan rumah tangga menuju Keluarga Sadar Gizi (**KADARZI**)'],
        ['**UPGI** (Usaha Perbaikan Gizi Institusi)', 'Pembinaan penyelenggaraan gizi di sekolah, pondok pesantren, panti asuhan, dan pabrik'],
        ['**Penanggulangan Kelainan Gizi**', 'Tatalaksana gizi buruk, pencegahan GAKY (yodium), KVA (vitamin A), dan anemia gizi besi'],
        ['**SKPG** (Sistem Kewaspadaan Pangan & Gizi)', 'Pemantauan Status Gizi (PSG), TB anak sekolah, IMT, survei cepat saat krisis pangan/KLB'],
      ],
    },
    { t: 'box', v: 'tip', x: '**Administrasi Gizi Puskesmas:** Pencatatan kegiatan gizi dilakukan secara **harian** dan dilaporkan setiap **bulan** ke Dinas Kesehatan Kabupaten/Kota.' },
    { t: 'h', x: 'Manajemen Puskesmas (P1–P2–P3) & Pola Hubungan Kerja' },
    {
      t: 'ol',
      items: [
        '**P1 (Perencanaan)**: penyusunan Rencana Usulan Kegiatan (RUK) dan Rencana Pelaksanaan Kegiatan (RPK).',
        '**P2 (Penggerakan & Pelaksanaan)**: melalui **Lokakarya Mini (Lokmin)** bulanan intern dan Lokmin triwulanan lintas sektor.',
        '**P3 (Pengawasan, Pengendalian & Penilaian Kinerja)**: audit capaian dan Penilaian Kinerja Puskesmas (PKP).',
      ],
    },
    {
      t: 'table',
      head: ['Instansi Jejaring', 'Sifat Hubungan Kerja Puskesmas'],
      rows: [
        ['**Dinas Kesehatan Kab/Kota**', 'Pertanggungjawaban & pembinaan teknis/administratif'],
        ['**Kecamatan & Lintas Sektor**', 'Koordinasi lintas sektor'],
        ['**Faskes Strata I Swasta (Klinik/DPM)**', 'Kemitraan pelayanan primer'],
        ['**FKRTL / Rumah Sakit**', 'Kerja sama sistem rujukan'],
      ],
    },
    {
      t: 'quiz',
      id: 'ikm-m3-q1',
      q: 'Pembinaan standar gizi di pondok pesantren dan panti asuhan termasuk kegiatan gizi Puskesmas yang mana?',
      opts: ['UPGK', 'UPGI', 'SKPG', 'P3 (PKP)', 'KADARZI'],
      ans: 1,
      exp: 'UPGI (Usaha Perbaikan Gizi Institusi) menyasar lembaga seperti sekolah, pesantren, panti asuhan, dan pabrik; UPGK menyasar keluarga (KADARZI).',
    },
  ],
};
