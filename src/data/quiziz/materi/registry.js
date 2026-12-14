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
import ikm from '../ikm/materi/manifest';

export const MATERI = {
  komdas:  { slug: 'komdas',  title: 'Komunikasi Dasar Keperawatan',   sub: 'Komunikasi terapeutik, budaya & multidisiplin', icon: '💬', manifest: komdas,  praktikum: komdasPraktikum },
  ibd:     { slug: 'ibd',     title: 'Ilmu Biomedik Dasar',            sub: 'Anatomi & fisiologi 12 sistem tubuh',            icon: '🧬', manifest: ibd,     praktikum: ibdPraktikum },
  kesglob: { slug: 'kesglob', title: 'Kesehatan Global',               sub: 'Materi PPT Dosen Lengkap TM 1–7 (UTS) & TM 9–15 (UAS)', icon: '🌍', manifest: kesglob,
           note: 'Seluruh 14 bab (TM 1–7 dan TM 9–15) disusun murni dari materi PPT dosen pengampu (tanpa PPT/makalah tambahan kelompok mahasiswa), dilengkapi skema visual SVG interaktif dan latihan soal terverifikasi.' },
  kdk:     { slug: 'kdk',     title: 'Konsep Dasar Keperawatan',       sub: 'Caring, profesi, etika & advokasi',              icon: '📋', manifest: kdk },
  ftk:     { slug: 'ftk',     title: 'Falsafah dan Teori Keperawatan', sub: 'Buku Teori Keperawatan + PPT Dosen (BAB 1–14)', icon: '🩺', manifest: ftk,
           note: 'Seluruh BAB 1–14 sudah menggabungkan isi Buku Teori Keperawatan dengan materi PPT dosen dan potret tokoh keperawatan lengkap berikut 10 latihan soal di tiap bab.' },
  ikm:     { slug: 'ikm',     title: 'Ilmu Kesehatan Masyarakat (IKM)', sub: 'Prodi Gizi Klinik · Materi Lengkap 8 TM (5 PPT Kuliah)', icon: '🏥', manifest: ikm,
           latsolPath: '/quiziz/gizi-klinik/ikm',
           latsolLabel: 'Latsol IKM (350 Soal)',
           backPath: '/quiziz/gizi-klinik/ikm',
           backLabel: '← Kembali ke Hub IKM',
           note: 'Seluruh 8 bab materi bacaan (TM 1–8) disusun murni dari 5 PPT Kuliah Ilmu Kesehatan Masyarakat Prodi Gizi Klinik (Dessya Putri Ayu, S.KM., M.Kes & Dahlia Indah Amareta, S.KM., M.Kes), terhubung dengan 350 soal & 9 diagram SVG.' },
};

export const hasBabs = (manifest = []) => manifest.some((g) => g.babs.some((b) => !b.segera));
export const countBabs = (manifest = []) => manifest.reduce((n, g) => n + g.babs.filter((b) => !b.segera).length, 0);
