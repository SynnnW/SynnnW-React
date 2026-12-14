// src/data/quiziz/ikm/materi/bab-tm4-rs-pgrs.js
export default {
  id: 'tm4-rs-pgrs',
  title: 'Rumah Sakit, PGRS 2013, 4 Langkah PAGT & Penyelenggaraan Makanan',
  sumber: 'TM 4 IKM — Dessya Putri Ayu, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 4 Ilmu Kesehatan Masyarakat — Dessya Putri Ayu, S.KM., M.Kes.*' },
    { t: 'h', x: 'Sejarah, UU No. 44/2009 & Klasifikasi Permenkes 30/2019' },
    { t: 'p', x: 'Perkembangan RS di Indonesia dimulai dari **RS VOC (1626)**, masa Raffles, RS Keagamaan, hingga **CBZ Jakarta** yang memberikan layanan gratis bagi pribumi dan masyarakat miskin. Meski tata kelola RS bergeser dari **normatif** (amal sosial) menuju **utilitarian** (manajemen profesional-efisien), **UU No. 44 Tahun 2009** menetapkan bahwa setiap RS wajib berasaskan Pancasila, menyelenggarakan **pelayanan paripurna** (rawat inap, rawat jalan, gawat darurat), serta menjalankan **fungsi sosial**.' },
    {
      t: 'table',
      head: ['Kategori RS', 'Klasifikasi & Bentuk Pengelolaan'],
      rows: [
        ['**RS Umum (RSU)**', 'Kelas **A, B, C, dan D** (Permenkes No. 30/2019)'],
        ['**RS Khusus (RSK)**', 'Kelas **A, B, dan C** (tidak memiliki Kelas D)'],
        ['**RS Publik**', 'Dikelola pemerintah/pemda/badan nirlaba (pola keuangan **BLU/BLUD**)'],
        ['**RS Privat**', 'Dikelola swasta berbadan hukum **PT / Persero** (tetap wajib fungsi sosial)'],
      ],
    },
    { t: 'h', x: 'PGRS 2013 & 4 Langkah PAGT (ADIME)' },
    {
      t: 'ol',
      items: [
        '**Assesmen Gizi**: mengumpulkan 5 kelompok data (antropometri, biokimia, fisik-klinis, riwayat makan, dan riwayat personal).',
        '**Diagnosis Gizi (3 Domain — format PES)**: **Asupan (NI)**, **Klinis (NC)**, serta **Perilaku dan Lingkungan (NB)** (misalnya mitos/pantangan makan keliru).',
        '**Intervensi Gizi**: terdiri dari **Perencanaan** (tujuan & preskripsi diet) serta **Implementasi** (edukasi, konseling, pemberian diet, koordinasi tim).',
        '**Monitoring & Evaluasi (Monev)**: memantau perkembangan, mengukur indikator, mengevaluasi keberhasilan target, serta mencatat dan melapor.',
      ],
    },
    { t: 'h', x: 'Penyelenggaraan Makanan RS, Litbang Gizi & RD vs TRD' },
    { t: 'p', x: '**Alur 8 Tahap Penyelenggaraan Makanan**: Perencanaan Menu → Perhitungan Kebutuhan Bahan → Perencanaan Anggaran → Pengadaan → Penerimaan & Penyimpanan → Persiapan & Pengolahan → Distribusi → Evaluasi (termasuk sisa makanan / *plate waste*).' },
    {
      t: 'ul',
      items: [
        '**Swakelola**: seluruh kegiatan produksi dan distribusi dikelola penuh oleh instalasi gizi RS sendiri.',
        '**Diborongkan (Outsourcing)**: seluruh/sebagian besar diserahkan kepada perusahaan jasa boga rekanan.',
        '**Kombinasi**: memanfaatkan jasa boga untuk sebagian produksi massal sementara kendali menu, diet khusus, dan supervisi mutu tetap dipegang RS.',
        '**Litbang Gizi**: alur *Proposal → Pelaksanaan → Laporan* pada ruang lingkup Asuhan Gizi (Rawat Jalan/Inap) maupun Penyelenggaraan Makanan.',
        '**RD vs TRD**: **Registered Dietitian (RD)** (S.Gz + Profesi Dietisien) berwenang penuh atas kasus klinis kompleks/risiko tinggi (ICU, malnutrisi berat); **TRD** (D3 Gizi) berwenang pada kasus standar atau bekerja dalam kolaborasi/supervisi RD.',
      ],
    },
    {
      t: 'quiz',
      id: 'ikm-m4-q1',
      q: 'Keyakinan keliru keluarga bahwa pasien pasca-operasi dilarang makan ikan termasuk domain Diagnosis Gizi PAGT yang mana?',
      opts: ['Domain Asupan (NI)', 'Domain Klinis (NC)', 'Domain Perilaku dan Lingkungan (NB)', 'Tahap Monitoring', 'Tahap Distribusi'],
      ans: 2,
      exp: 'Pengetahuan, keyakinan/mitos keliru, dan akses pangan keluarga masuk dalam Domain Perilaku dan Lingkungan (NB).',
    },
  ],
};
