// src/data/quiziz/ikm/materi/bab-tm7-wabah-surveilens.js
export default {
  id: 'tm7-wabah-surveilens',
  title: 'Wabah, KLB, Rumus AR–CFR, PE & Surveilens Epidemiologi',
  sumber: 'TM 7 IKM — Dahlia Indah Amareta, S.KM., M.Kes (Prodi Gizi Klinik Polije)',
  blocks: [
    { t: 'p', x: '*Sumber: Slide Kuliah TM 7 Wabah & Surveilens Epidemiologi — Dahlia Indah Amareta, S.KM., M.Kes.*' },
    { t: 'h', x: 'Endemi, KLB, Epidemi, Pandemi & Regulasi Penyakit Wabah' },
    {
      t: 'table',
      head: ['Istilah', 'Makna Epidemiologi'],
      rows: [
        ['**Endemi**', 'Penyakit selalu hadir dengan frekuensi stabil/biasa pada wilayah tertentu sepanjang waktu'],
        ['**KLB (Kejadian Luar Biasa)**', 'Timbulnya atau meningkatnya kejadian kesakitan/kematian yang bermakna secara epidemiologi pada suatu daerah & kurun waktu tertentu'],
        ['**Epidemi / Wabah**', 'Lonjakan kasus penyakit menular melebihi perkiraan normal di suatu populasi/wilayah luas'],
        ['**Pandemi**', 'Epidemi yang meluas melintasi batas banyak negara dan benua secara global'],
      ],
    },
    { t: 'p', x: 'Berdasarkan **Permenkes No. 82/2014** dan **Permenkes No. 1501/2010**, penyakit menular tertentu potensial wabah antara lain **Kolera, Pes, DBD, Campak, Polio, Difteri, Malaria, dan Hepatitis**. Wabah menimbulkan **5 dimensi dampak**: *Kesehatan, Sosial, Ekonomi, Pendidikan, dan Pelayanan Kesehatan*.' },
    { t: 'h', x: 'Rumus Wajib Attack Rate (AR) & Case Fatality Rate (CFR)' },
    {
      t: 'box',
      v: 'ex',
      x: '**Rumus Attack Rate (AR):** `(Jumlah Kasus Baru ÷ Populasi Berisiko) × 100%` — contoh: 50 sakit dari 200 terpapar = **25%**.  \n**Rumus CFR:** `(Jumlah Meninggal ÷ Jumlah Kasus Sakit) × 100%` — contoh: 2 meninggal dari 50 sakit = **4%**.',
    },
    { t: 'h', x: '4 Kriteria Penetapan KLB & 9 Tahapan Penyelidikan Epidemiologi (PE)' },
    {
      t: 'ul',
      items: [
        '**Kriteria 1**: Timbulnya penyakit menular tertentu yang sebelumnya tidak ada di suatu daerah.',
        '**Kriteria 2**: Peningkatan kejadian kesakitan terus-menerus selama **3 kurun waktu berturut-turut** (jam, hari, atau minggu).',
        '**Kriteria 3**: Peningkatan kejadian kesakitan **≥ 2 kali lipat** dibandingkan periode sebelumnya.',
        '**Kriteria 4**: Peningkatan angka kematian kasus (**CFR**) sebesar **≥ 50%** dibandingkan periode sebelumnya.',
      ],
    },
    { t: 'p', x: '**Analisis Person–Place–Time (Contoh Dusun Krajan):** 40 kasus diare dalam 1 minggu dengan onset 1–3 hari pascamakan bersama menunjukkan **Common Source Outbreak** (sumber paparan tunggal). **9 Tahapan PE**: Persiapan → Konfirmasi diagnosis & kebenaran KLB → Definisi & pencarian kasus → Deskripsi Person–Place–Time → Susun hipotesis → Uji hipotesis → Penanggulangan/tindakan → Komunikasi laporan → Evaluasi/surveilens lanjutan.' },
    { t: 'h', x: 'Survey vs Surveilens Epidemiologi (Thacker 2010 & Lapau 2013)' },
    { t: 'p', x: '**Survey** hanya mengambil potret data sesaat (*cross-sectional*). Sebaliknya, **Surveilens Epidemiologi** adalah pengumpulan, pengolahan, analisis, dan interpretasi data kesehatan secara **sistematis dan terus-menerus** yang **wajib disertai diseminasi tepat waktu** kepada pengambil keputusan (*information for action*) untuk 5 tujuan utama: deteksi dini KLB, memantau tren penyakit, mengevaluasi intervensi, menyusun prioritas program, dan dasar penelitian.' },
    {
      t: 'quiz',
      id: 'ikm-m7-q1',
      q: 'Dari 160 orang yang makan gulai, 64 orang sakit dan 4 orang di antaranya meninggal. Berapa Food-Specific AR dan CFR kelompok tersebut?',
      opts: ['AR 25% · CFR 2,5%', 'AR 40% · CFR 6,25%', 'AR 64% · CFR 4%', 'AR 32% · CFR 8%', 'AR 40% · CFR 2,5%'],
      ans: 1,
      exp: 'Food-Specific AR = (64 ÷ 160) × 100% = 40%. CFR = (4 ÷ 64) × 100% = 6,25%.',
    },
  ],
};
