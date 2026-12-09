// src/data/quiziz/materi/registry.js
// Daftar matkul yang punya halaman Materi. Manifest tiap matkul DIHASILKAN oleh scripts/materi/build.py
// dan hanya berisi bab yang kontennya sudah ada (bab "segera" ditandai `segera: true`).
import kdk from '../kdk/materi/manifest';
import komdas from '../komdas/materi/manifest';
import komdasPraktikum from '../komdas/materi/manifest-praktikum';
import ibd from '../ibd/materi/manifest';
import ibdPraktikum from '../ibd/materi/manifest-praktikum';
import kesglob from '../kesglob/materi/manifest';
import ftk from '../ftk/materi/manifest';

export const MATERI = {
  komdas:  { slug: 'komdas',  title: 'Komunikasi Dasar Keperawatan',   sub: 'Komunikasi terapeutik, budaya & multidisiplin', icon: '💬', manifest: komdas,  praktikum: komdasPraktikum },
  ibd:     { slug: 'ibd',     title: 'Ilmu Biomedik Dasar',            sub: 'Anatomi & fisiologi 12 sistem tubuh',            icon: '🧬', manifest: ibd,     praktikum: ibdPraktikum },
  kesglob: { slug: 'kesglob', title: 'Kesehatan Global',               sub: 'Indikator, AMR, PHC/UHC, ketenagaan',            icon: '🌍', manifest: kesglob,
           note: 'Presentasi dan makalah kelompok adalah karya mahasiswa, bukan materi dosen, jadi isinya belum tentu seluruhnya akurat. Untuk acuan, utamakan grup "Materi dosen".' },
  kdk:     { slug: 'kdk',     title: 'Konsep Dasar Keperawatan',       sub: 'Caring, profesi, etika & advokasi',              icon: '📋', manifest: kdk },
  ftk:     { slug: 'ftk',     title: 'Falsafah dan Teori Keperawatan', sub: 'Buku Teori Keperawatan + PPT Dosen (BAB 1–14)', icon: '🩺', manifest: ftk,
           note: 'Seluruh BAB 1–14 sudah menggabungkan isi Buku Teori Keperawatan dengan materi PPT dosen dan potret tokoh keperawatan lengkap berikut 10 latihan soal di tiap bab.' },
};

export const hasBabs = (manifest = []) => manifest.some((g) => g.babs.some((b) => !b.segera));
export const countBabs = (manifest = []) => manifest.reduce((n, g) => n + g.babs.filter((b) => !b.segera).length, 0);
