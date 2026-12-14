// src/data/quiziz/ikm/materi/bab-tm2-posyandu-ilp.js
export default {
  id: 'tm2-posyandu-ilp',
  title: 'Posyandu, Posbindu PTM, Posyandu Remaja & Era ILP',
  sumber: 'TM 2 IKM — Dessya Putri Ayu, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 2 Ilmu Kesehatan Masyarakat — Dessya Putri Ayu, S.KM., M.Kes.*' },
    { t: 'h', x: 'Sejarah, Konsep UKBM & 5 Kegiatan Utama Posyandu' },
    { t: 'p', x: 'Posyandu berawal dari embrio **PKMD (Pembangunan Kesehatan Masyarakat Desa)** tahun **1975** di **Banjarnegara, Jawa Tengah**, lalu diintegrasikan secara nasional pada **1984** melalui **SKB Menkes, BKKBN, dan Mendagri**. Posyandu merupakan **UKBM** (Upaya Kesehatan Bersumberdaya Masyarakat) yang dikelola **dari, oleh, untuk, dan bersama masyarakat** guna mempercepat penurunan **AKI, AKB, dan AKABA**.' },
    {
      t: 'ul',
      items: [
        '**KIA**: pemantauan kehamilan, nifas, dan tumbuh kembang bayi/balita.',
        '**KB**: kader hanya membagikan kondom & pil ulangan; **suntik KB wajib oleh tenaga kesehatan**.',
        '**Imunisasi (<1 tahun — 5 dasar lengkap)**: Hepatitis B, Polio, BCG, DPT-HB-HiB, dan Campak.',
        '**Perbaikan Gizi**: penimbangan rutin, KMS/Buku KIA, PMT lokal, kapsul vitamin A, TTD.',
        '**Penanggulangan Diare**: penyuluhan higiene, oralit, dan rujukan tanda bahaya dehidrasi.',
      ],
    },
    { t: 'h', x: 'Sistem 5 Meja Posyandu (Kader vs Tenaga Kesehatan)' },
    {
      t: 'table',
      head: ['Meja', 'Kegiatan Utama', 'Pelaksana'],
      rows: [
        ['**Meja 1**', 'Pendaftaran sasaran (bayi, balita, ibu hamil)', 'Kader'],
        ['**Meja 2**', 'Penimbangan BB & pengukuran TB/PB/LILA', 'Kader'],
        ['**Meja 3**', 'Pencatatan hasil ke KMS / Buku KIA & register', 'Kader'],
        ['**Meja 4**', 'Penyuluhan perorangan, konseling dasar & pemberian PMT', 'Kader'],
        ['**Meja 5**', 'Pelayanan kesehatan: Imunisasi, pemeriksaan KIA, KB suntik, pengobatan dasar', '**Tenaga Kesehatan (Bidan/Perawat/Dokter)**'],
      ],
    },
    { t: 'h', x: 'Posbindu PTM & Posyandu Remaja (10–18 Tahun)' },
    { t: 'p', x: '**Posbindu PTM** mendeteksi dini faktor risiko Penyakit Tidak Menular: faktor melekat (usia, genetik), perilaku (rokok, diet, kurang gerak), dan lingkungan → memicu faktor antara (obesitas sentral, hipertensi, hiperglikemia, dislipidemia) → PTM (stroke, DM, PJK, ginjal, kanker). Pemeriksaan mencakup BB, TB, IMT, lingkar perut, TD, GDS, kolesterol, **Peakflowmeter** (fungsi paru), serta **IVA** (deteksi kanker serviks **hanya oleh bidan/dokter terlatih**).' },
    {
      t: 'ol',
      items: [
        '**Langkah 1 (Posyandu Remaja 10–18 th inklusif disabilitas)**: Pendaftaran + pengisian kuesioner kecerdasan majemuk.',
        '**Langkah 2**: Pengukuran BB, TB, TD, LILA, lingkar perut, dan skrining tanda anemia.',
        '**Langkah 3**: Pencatatan pada buku register Posyandu Remaja.',
        '**Langkah 4**: Pelayanan kesehatan (konseling gizi/kespro, pemberian TTD, rujukan oleh nakes).',
        '**Langkah 5**: KIE kelompok, Pendidikan Keterampilan Hidup Sehat (PKHS), dan aktivitas fisik/senam.',
      ],
    },
    { t: 'h', x: 'Pendanaan, SIP/SIM & Transformasi Posyandu Era ILP' },
    { t: 'p', x: 'Sumber dana Posyandu berasal dari **swadaya masyarakat, swasta/CSR, Kelompok Usaha Bersama (KUB), dan pemerintah**, dengan administrasi berbasis **SIP/SIM Posyandu**. Pada **Era Integrasi Layanan Primer (ILP)**, Posyandu bertransformasi melayani **seluruh siklus hidup** dalam satu wadah terpadu, terhubung langsung dengan **Pustu**, serta diperkuat **kunjungan rumah terjadwal** oleh kader.' },
    { t: 'box', v: 'warn', x: '**Jebakan Ujian:** Kader tidak pernah berwenang melakukan tindakan invasif (suntik KB, imunisasi) maupun pemeriksaan spekulum IVA!' },
    {
      t: 'quiz',
      id: 'ikm-m2-q1',
      q: 'Manakah yang merupakan ciri utama transformasi Posyandu pada Era Integrasi Layanan Primer (ILP)?',
      opts: [
        'Hanya melayani bayi 0–11 bulan',
        'Menyatukan layanan seluruh siklus hidup, terhubung dengan Pustu, plus kunjungan rumah terjadwal',
        'Menghapus seluruh peran kader desa',
        'Memindahkan seluruh layanan ke rumah sakit tipe A',
        'Menghentikan pencatatan register sasaran',
      ],
      ans: 1,
      exp: 'Posyandu Era ILP mengintegrasikan layanan lintas siklus hidup (hamil, balita, remaja, usia produktif, lansia) terhubung dengan Pustu serta kunjungan rumah terjadwal.',
    },
  ],
};
