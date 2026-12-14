// src/data/quiziz/ikm/materi/bab-tm5-pemberdayaan.js
export default {
  id: 'tm5-pemberdayaan',
  title: 'Pemberdayaan Masyarakat: 5 Prinsip, 5 Tahap & 5 Strategi',
  sumber: 'TM 5 IKM — Dahlia Indah Amareta, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 5 Pemberdayaan Masyarakat — Dahlia Indah Amareta, S.KM., M.Kes.*' },
    { t: 'h', x: 'Definisi (WHO 2020 & Haldane 2019) & 5 Prinsip Pemberdayaan' },
    { t: 'p', x: 'Menurut **WHO (2020)** dan **Haldane (2019)**, pemberdayaan masyarakat adalah proses partisipatif yang menempatkan **masyarakat sebagai pelaku utama** dalam mengidentifikasi masalah, mengambil keputusan, dan mengelola solusi kesehatan secara mandiri—bukan sekadar penerima bantuan pasif.' },
    {
      t: 'ul',
      items: [
        '**Berbasis Kebutuhan Lokal**: program berangkat dari masalah nyata yang dirasakan warga, bukan dipaksakan dari luar.',
        '**Kesetaraan & Kemitraan**: fasilitator dan masyarakat berdiri sejajar, saling menghargai kearifan lokal.',
        '**Kemandirian**: warga mampu mengelola program sendiri tanpa ketergantungan permanen pada donor.',
        '**Keberlanjutan**: program tetap berjalan melalui sumber daya dan kelembagaan desa setelah pendampingan berakhir.',
        '**Monitoring Partisipatif**: masyarakat ikut memantau dan mengevaluasi capaian secara terbuka.',
      ],
    },
    { t: 'h', x: 'Siklus 5 Tahapan Pemberdayaan Masyarakat' },
    {
      t: 'ol',
      items: [
        '**Identifikasi Masalah**: musyawarah warga dan pemetaan data lokal bersama kader & tokoh masyarakat.',
        '**Prioritisasi Masalah**: memilih masalah utama berdasarkan **4 kriteria**: *urgensi (kegawatan), dampak, jumlah terdampak, dan ketersediaan sumber daya*.',
        '**Perencanaan**: menyusun **6 unsur rencana**: *tujuan, sasaran, metode, jadwal, penanggung jawab (PJ), dan indikator keberhasilan*.',
        '**Pelaksanaan**: implementasi aksi nyata bersama warga (contoh: demo masak MP-ASI berbasis pangan lokal).',
        '**Monitoring & Evaluasi**: mengukur 3 indikator bertingkat — *tingkat kehadiran, peningkatan pengetahuan, dan perubahan praktik nyata* di rumah.',
      ],
    },
    { t: 'h', x: '5 Strategi Pemberdayaan & 4 Program Nyata' },
    {
      t: 'table',
      head: ['Strategi', 'Fokus Aksi & Contoh Lapangan'],
      rows: [
        ['**Community Organizing**', 'Membentuk & mengorganisasi kelompok warga peduli gizi di tingkat RT/RW'],
        ['**Community Development**', 'Mengembangkan potensi lokal desa (sarana air, kebun pangan, usaha warga)'],
        ['**Capacity Building**', 'Pelatihan keterampilan kader/warga (kalibrasi dacin, menyusun menu MP-ASI)'],
        ['**Partnership & Networking**', 'Membangun jejaring kerja sama lintas sektor, KUD, UMKM, akademisi, swasta'],
        ['**Community Advocacy**', 'Mendorong kebijakan publik/Perdes dan alokasi Dana Desa untuk gizi'],
      ],
    },
    {
      t: 'ul',
      items: [
        '**Posyandu**: UKBM dasar pemantauan tumbuh kembang dan kesehatan siklus hidup.',
        '**P2L (Pekarangan Pangan Lestari)**: pemanfaatan pekarangan rumah untuk budidaya sayur & ikan keluarga.',
        '**Desa Siaga**: kesiapsiagaan warga terhadap kegawatdaruratan (ambulans desa, donor darah, notifikasi persalinan).',
        '**DASHAT (Dapur Sehat Atasi Stunting)**: dapur komunitas mengolah pangan lokal bergizi bagi keluarga berisiko stunting.',
      ],
    },
    { t: 'box', v: 'tip', x: '**Catatan Praktikum GKL Polije:** Luaran video edukasi pemberdayaan masyarakat dibuat dalam format **portrait (vertikal)** berdurasi ringkas **1–2 menit**.' },
    {
      t: 'quiz',
      id: 'ikm-m5-q1',
      q: 'Mendorong Kepala Desa menerbitkan Perdes alokasi 10% Dana Desa untuk PMT pangan lokal termasuk strategi pemberdayaan apa?',
      opts: ['Capacity Building', 'Community Organizing', 'Community Advocacy', 'Partnership & Networking', 'Community Development'],
      ans: 2,
      exp: 'Upaya memengaruhi pembuat kebijakan agar menerbitkan regulasi/anggaran (Perdes Dana Desa) adalah strategi Community Advocacy.',
    },
  ],
};
