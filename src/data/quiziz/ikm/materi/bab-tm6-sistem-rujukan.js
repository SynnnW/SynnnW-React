// src/data/quiziz/ikm/materi/bab-tm6-sistem-rujukan.js
export default {
  id: 'tm6-sistem-rujukan',
  title: 'Sistem Rujukan Kesehatan & 5 Level Prevention Leavell–Clark',
  sumber: 'TM 6 IKM — Dahlia Indah Amareta, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 6 Sistem Rujukan Kesehatan — Dahlia Indah Amareta, S.KM., M.Kes.*' },
    { t: 'h', x: 'Definisi (Depkes RI 2009) & 5 Level Prevention (Leavell & Clark)' },
    { t: 'p', x: 'Menurut **Depkes RI (2009)**, sistem rujukan adalah penyelenggaraan pelayanan kesehatan yang mengatur **pelimpahan tugas dan tanggung jawab secara timbal balik**, baik vertikal maupun horizontal, demi memastikan pasien memperoleh penanganan sesuai kompetensi fasilitas.' },
    {
      t: 'ol',
      items: [
        '**Health Promotion**: peningkatan derajat kesehatan umum (edukasi gizi seimbang, perilaku hidup bersih).',
        '**Specific Protection**: perlindungan spesifik sebelum sakit (imunisasi, suplementasi, APD, sanitasi).',
        '**Early Diagnosis & Prompt Treatment**: deteksi dini dan pengobatan segera (skrining Posbindu, pemeriksaan TCM TB).',
        '**Disability Limitation**: pembatasan kecacatan pada penyakit lanjut (perawatan ulkus DM mencegah amputasi).',
        '**Rehabilitation**: pemulihan fungsi fisik, mental, dan sosial pasca-sakit/kecacatan (fisioterapi, prostesis).',
      ],
    },
    { t: 'h', x: 'Rujukan Medik vs Rujukan Kesehatan Masyarakat' },
    {
      t: 'table',
      head: ['Rumpun Rujukan', 'Tujuan Utama', '3 Sub-Jenis'],
      rows: [
        ['**Rujukan Medik**', 'Pengobatan & pemulihan individu sakit (kuratif–rehabilitatif)', '**Penderita** (transfer pasien), **Pengetahuan** (konsul/tenaga ahli klinis), **Bahan Pemeriksaan** (spesimen lab)'],
        ['**Rujukan Kesehatan Masyarakat**', 'Pencegahan & promosi kesehatan komunitas (promotif–preventif)', '**Teknologi** (alat/metode), **Sarana** (mobil lab/logistik), **Operasional** (tenaga ahli epidemiologi/dana lapangan)'],
      ],
    },
    { t: 'h', x: 'Skema Berjenjang & Rujukan Vertikal, Horizontal, Parsial' },
    { t: 'p', x: '**Alur Rujukan Indonesia**: Masyarakat → Posyandu → Pustu / DPS / BPS → Puskesmas (FKTP) → RS Tipe C/D (FKRTL Sekunder) → RS Tipe B → RS Tipe A / Rujukan Nasional (FKRTL Tersier). Pada **FKRTL Tersier**, tersedia kompetensi subspesialis seperti **Sp.PD-KEMD, Geriatri, Hemato-Onkologi**, **Konservasi Gigi (Restorasi/Endodontik)**, serta **KGA (Tumbuh Kembang, ABK, Jaringan Keras-Lunak)**.' },
    {
      t: 'ul',
      items: [
        '**Rujukan Vertikal**: lintas jenjang — **Naik** (FKTP → FKRTL) maupun **Rujuk Balik** (FKRTL → FKTP setelah pasien kronis terkontrol stabil).',
        '**Rujukan Horizontal**: antar-faskes setingkat (misal FKTP → FKTP) akibat keterbatasan SDM/sarana sementara atau menetap. Memberi **5 manfaat**: 3 bagi peserta (dekat/cepat, hemat biaya/waktu, mutu terjaga) dan 2 bagi FKTP (efisiensi alat/SDM & kontinuitas layanan).',
        '**Rujukan Parsial**: pengiriman spesimen laboratorium atau pemeriksaan penunjang saja ke faskes lain dalam **1 episode pelayanan** tanpa memindahkan pasiennya.',
      ],
    },
    { t: 'h', x: '4 Langkah Prosedur & Hambatan Nyata di Lapangan' },
    { t: 'p', x: '**4 Langkah Rujukan**: (1) Menentukan indikasi/kegawatdaruratan, (2) Stabilisasi & menetapkan faskes tujuan, (3) Menyiapkan surat rujukan serta edukasi/informasi pasien-keluarga, (4) Pengiriman aman dan umpan balik rujuk balik.' },
    { t: 'box', v: 'warn', x: '**Hambatan Sistem Rujukan (Studi Kasus Antrean Loket BPJS RSD dr. Soebandi):** Birokrasi yang dirasa berbelit memicu **self-referral** (pasien kasus ringan langsung ke RS), keterbatasan SDM/obat di FKTP, serta risiko **fraud klaim JKN**.' },
    {
      t: 'quiz',
      id: 'ikm-m6-q1',
      q: 'Puskesmas mengirim sampel dahak pasien suspek TB ke lab RSUD untuk pemeriksaan TCM tanpa memindahkan pasien. Ini disebut rujukan apa?',
      opts: ['Rujukan Horizontal', 'Rujukan Parsial', 'Rujukan Balik', 'Rujukan Kesehatan Masyarakat', 'Self-Referral'],
      ans: 1,
      exp: 'Pengiriman spesimen atau pemeriksaan penunjang saja dalam satu episode layanan tanpa memindahkan pasien disebut Rujukan Parsial.',
    },
  ],
};
