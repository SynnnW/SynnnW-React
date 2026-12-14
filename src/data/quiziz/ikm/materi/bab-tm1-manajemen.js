// src/data/quiziz/ikm/materi/bab-tm1-manajemen.js
export default {
  id: 'tm1-manajemen',
  title: 'Manajemen Pelayanan Kesehatan (6M, POACE & Sistem)',
  sumber: 'TM 1 IKM — Dessya Putri Ayu, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 1 Ilmu Kesehatan Masyarakat — Dessya Putri Ayu, S.KM., M.Kes.*' },
    { t: 'h', x: 'Hakikat Manajemen: Efektif vs Efisien' },
    { t: 'p', x: 'Manajemen pelayanan kesehatan adalah seni dan ilmu mengelola sumber daya kesehatan secara sistematis melalui fungsi perencanaan hingga evaluasi agar program mencapai derajat kesehatan masyarakat setinggi-tingginya. Dua indikator utamanya adalah **efektivitas** dan **efisiensi**.' },
    {
      t: 'table',
      head: ['Aspek', 'Fokus Penilaian', 'Contoh Nyata pada Program Gizi'],
      rows: [
        ['**Efektif**', 'Ketercapaian tujuan/target yang ditetapkan', 'Target cakupan penimbangan balita ≥85% benar-benar tercapai'],
        ['**Efisien**', 'Penggunaan sumber daya (biaya, waktu, tenaga) secara hemat & optimal', 'Pelaksanaan kelas ibu hamil hemat biaya tanpa duplikasi pemeriksaan yang tak perlu'],
      ],
    },
    { t: 'box', v: 'tip', x: '**Aturan Emas Ujian:** Hemat biaya tetapi target gagal = **Efisien namun tidak efektif**. Target tercapai tetapi biaya membengkak jauh di atas standar = **Efektif namun tidak efisien**.' },
    { t: 'h', x: 'Enam Unsur Sumber Daya Manajemen (6M)' },
    {
      t: 'ul',
      items: [
        '**Man**: sumber daya manusia pelaksana (dokter, nutrisionis, bidan, perawat, kader, staf administrasi).',
        '**Money**: sumber pembiayaan, anggaran operasional, BOK, JKN, atau dana swadaya.',
        '**Material**: bahan habis pakai dan logistik (PMT lokal, kapsul vitamin A, TTD, media edukasi).',
        '**Machine**: peralatan dan instrumen teknis (dacin, microtoise, infantometer, alat cek Hb, komputer).',
        '**Method**: prosedur baku, SOP, pedoman klinis, jadwal kegiatan, dan strategi komunikasi.',
        '**Market**: kelompok sasaran atau pengguna jasa layanan kesehatan (balita, ibu hamil, remaja, pasien klinik).',
      ],
    },
    { t: 'h', x: 'Lima Fungsi Manajemen POACE' },
    {
      t: 'ol',
      items: [
        '**Planning (Perencanaan)**: menetapkan tujuan, target, prioritas, jadwal, dan kebutuhan anggaran sebelum program dimulai.',
        '**Organizing (Pengorganisasian)**: menyusun struktur, pembagian tugas, wewenang, dan tanggung jawab tim.',
        '**Actuating (Penggerakan/Pelaksanaan)**: menggerakkan SDM menjalankan rencana di lapangan melalui motivasi, arahan, dan koordinasi.',
        '**Controlling (Pengawasan & Pengendalian)**: memantau jalannya program secara rutin untuk mendeteksi penyimpangan dan segera melakukan koreksi.',
        '**Evaluating (Evaluasi)**: menilai keberhasilan akhir (output/outcome/impact) terhadap target sebagai dasar perbaikan siklus Planning berikutnya.',
      ],
    },
    { t: 'h', x: 'Pendekatan Sistem (Input → Impact) & 3 Tingkatan Yankes' },
    {
      t: 'table',
      head: ['Tahap Sistem', 'Makna & Contoh Indikator Program Gizi'],
      rows: [
        ['**Input**', 'Sumber daya 6M: tenaga gizi, dana, antropometri kit, SOP'],
        ['**Process**', 'Pelaksanaan kegiatan: penimbangan, konseling, demo masak MP-ASI'],
        ['**Output**', 'Keluaran langsung layanan: 92% balita ditimbang, 500 ibu hamil menerima TTD'],
        ['**Outcome**', 'Perubahan jangka menengah: 70% ibu mampu menyusun menu protein hewani sesuai usia'],
        ['**Impact**', 'Dampak jangka panjang: prevalensi stunting kabupaten turun dari 22% menjadi 14%'],
      ],
    },
    {
      t: 'ul',
      items: [
        '**Pelayanan Primer**: garda terdepan promotif-preventif & pengobatan dasar (Posyandu, Puskesmas, Klinik Pratama).',
        '**Pelayanan Sekunder**: pelayanan spesialistik dasar & rawat inap rujukan tingkat kabupaten/kota (RS Tipe B/C/D).',
        '**Pelayanan Tersier**: pelayanan subspesialistik kompleks & teknologi tinggi (RS Tipe A / Rujukan Nasional).',
      ],
    },
    {
      t: 'quiz',
      id: 'ikm-m1-q1',
      q: 'Cakupan penimbangan balita 92% per bulan termasuk komponen sistem manajemen yang mana?',
      opts: ['Input', 'Process', 'Output', 'Outcome', 'Impact'],
      ans: 2,
      exp: 'Cakupan balita yang berhasil diukur adalah keluaran langsung kegiatan (Output); perubahan perilaku ibu adalah Outcome; turunnya angka stunting jangka panjang adalah Impact.',
    },
  ],
};
