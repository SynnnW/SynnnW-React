#!/usr/bin/env python3
"""
scripts/materi/build.py
Mengubah file markdown di scripts/materi/src/ jadi data per bab di
src/data/quiziz/<slug>/materi/ (bab-*.js + manifest.js).

Pakai:  python3 scripts/materi/build.py
Format blok (dibaca oleh src/components/quiz/MateriKit.jsx):
  {t:'h', x}  {t:'p', x}  {t:'ul'|'ol', items:[]}  {t:'table', head:[], rows:[[]]}
  {t:'box', v:'tip'|'warn'|'ex', x}  {t:'img', src, alt, cap}
  {t:'quiz', id, q, opts:[], ans:<index>, exp?:string}
Teks inline boleh memakai **tebal**, *miring*, `kode`.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'src')
OUT = os.path.join(HERE, '..', '..', 'src', 'data', 'quiziz')

# ── konfigurasi: (file, regex judul "## ...", id bab, label, badge, grup)
KDK_UTS, KDK_UAS = 'Sebelum UTS (TM 1–7)', 'Setelah UTS'
CONFIG = {
  'kdk': {
    'title': 'Konsep Dasar Keperawatan', 'sub': 'Gabungan lengkap TM 1–15: Caring, Sistem Yankes, Profesi, Etik-Legal, Advokasi, Berduka & IPE-CP',
    'icon': '📋', 'color': 'var(--accent-text)',
    'items': [
      ('materi-kdk-lengkap.md', r'^TM 1 ',  'kontrak-pengenalan', 'Kontrak Kuliah & Pengenalan KDK', 'TM 1', KDK_UTS),
      ('materi-kdk-lengkap.md', r'^TM 2 ',  'caring',             'Konsep dan Teori Caring dalam Keperawatan', 'TM 2', KDK_UTS),
      ('materi-kdk-lengkap.md', r'^TM 3 ',  'paradigma',          'Paradigma Keperawatan & LKM 1: Caring', 'TM 3', KDK_UTS),
      ('materi-kdk-lengkap.md', r'^TM 4 ',  'pelayanan',          'Pelayanan Keperawatan dalam Sistem Kesehatan', 'TM 4', KDK_UTS),
      ('materi-kdk-lengkap.md', r'^TM 5 ',  'profesi',            'Keperawatan sebagai Profesi', 'TM 5', KDK_UTS),
      ('materi-kdk-lengkap.md', r'^TM 6 ',  'standar',            'Standar Praktik Keperawatan Profesional', 'TM 6', KDK_UTS),
      ('materi-kdk-lengkap.md', r'^TM 7 ',  'kode-etik',          'Kode Etik ICN & LKM 2: Perilaku Profesional', 'TM 7', KDK_UTS),
      ('materi-kdk-lengkap.md', r'^TM 9 ',  'etika-moral',        'Prinsip Moral, Etika & Kode Etik Indonesia', 'TM 9', KDK_UAS),
      ('materi-kdk-lengkap.md', r'^TM 10 ', 'aspek-legal',        'Aspek Legal, Regulasi UU 17/2023 & Hukum Keperawatan', 'TM 10', KDK_UAS),
      ('materi-kdk-lengkap.md', r'^TM 11 ', 'advokasi',           'Advokasi dalam Keperawatan', 'TM 11', KDK_UAS),
      ('materi-kdk-lengkap.md', r'^TM 12 ', 'lkm3-etis-legal',    'LKM 3: Dilema Etis-Legal & Sengketa Hukum', 'TM 12', KDK_UAS),
      ('materi-kdk-lengkap.md', r'^TM 13 ', 'kehilangan-berduka', 'Konsep Kehilangan & Berduka (Loss & Grief)', 'TM 13', KDK_UAS),
      ('materi-kdk-lengkap.md', r'^TM 14 ', 'lkm4-kasus-bullying','LKM 4: Praktik Berduka & Pencegahan Bullying Remaja', 'TM 14', KDK_UAS),
      ('materi-kdk-lengkap.md', r'^TM 15 ', 'ipe-cp',             'Interprofessional Education & Collaborative Practice (IPE-CP)', 'TM 15', KDK_UAS),
      ('materi-kdk-lengkap.md', r'^Ringkasan Studi Kasus LKM', 'studi-kasus-lkm', 'Kompilasi Studi Kasus LKM 1–4', 'LKM 1–4', 'Kompilasi Studi Kasus'),
    ],
  },
  'komdas': {
    'title': 'Komunikasi Dasar Keperawatan', 'sub': 'Komunikasi terapeutik, budaya & multidisiplin',
    'icon': '💬', 'color': 'var(--accent-text)',
    'items': [
      ('materi-komdas.md', r'^TM 1 ',  'konsep-dasar',   'Konsep Dasar Komunikasi', 'TM 1', 'Sebelum UTS (TM 1–7)'),
      ('materi-komdas.md', r'^TM 2 ',  'jenis',          'Jenis Komunikasi: Verbal & Non-Verbal', 'TM 2', 'Sebelum UTS (TM 1–7)'),
      ('materi-komdas.md', r'^TM 3 ',  'terapeutik',     'Konsep Komunikasi Terapeutik', 'TM 3', 'Sebelum UTS (TM 1–7)'),
      ('materi-komdas.md', r'^TM 4 ',  'faktor',         'Faktor yang Memengaruhi Komunikasi Efektif', 'TM 4', 'Sebelum UTS (TM 1–7)'),
      ('materi-komdas-tambahan.md', r'^TM 5 ', 'sosial-budaya', 'Komunikasi dalam Konteks Sosial & Budaya', 'TM 5', 'Sebelum UTS (TM 1–7)'),
      ('materi-komdas.md', r'^TM 6 ',  'agronursing',    'Nilai, Norma & Komunikasi Budaya Agronursing', 'TM 6', 'Sebelum UTS (TM 1–7)'),
      ('materi-komdas.md', r'^TM 7 ',  'multidisiplin',  'Komunikasi dalam Pelayanan Multidisiplin', 'TM 7', 'Sebelum UTS (TM 1–7)'),
      ('materi-komdas.md', r'^TM 9 ',  'tren-isu',       'Perspektif, Tren & Isu Komunikasi Pelayanan Kesehatan', 'TM 9', 'Setelah UTS'),
      ('materi-komdas.md', r'^TM 10 ', 'tren-agronursing','Tren & Isu Komunikasi Agronursing', 'TM 10', 'Setelah UTS'),
      ('materi-komdas.md', r'^TM 11 ', 'klien',          'Komunikasi Efektif dengan Klien', 'TM 11', 'Setelah UTS'),
      ('materi-komdas-tm12-tm13.md', r'^TM 13 ', 'kelompok', 'Komunikasi Efektif dengan Kelompok', 'TM 13', 'Setelah UTS'),
    ],
    # halaman materi praktikum (route /quiziz/komdas/praktikum)
    'items_files': [
      ('komdas-tm12-materi.md', 'keluarga', 'Komunikasi Efektif dengan Keluarga (PPT)', 'TM 12', 'Setelah UTS'),
      ('komdas-pr10-kasus.md', 'pr10-kasus', 'PR 10: Kasus Komunikasi dengan Pasien', 'PR 10', 'Studi kasus'),
    ],
    'praktikum': [
      ('materi-komdas-tambahan.md', r'^TM 7 \(Praktikum\)', 'sbar-tbak', 'Ringkasan SBAR & TBAK', 'TM 7 ringkasan', 'Praktikum Komdas'),
    ],
    'praktikum_files': [
      ('komdas-tm12-sop.md', 'sop-keluarga', 'SOP Praktikum: Komunikasi dengan Keluarga (TM 12)', 'TM 12', 'Praktikum Komdas'),
      ('komdas-prak-tm5.md', 'tm5', 'Praktikum Komunikasi Sosial Budaya (TM 5)', 'TM 5', 'Praktikum Komdas'),
      ('komdas-prak-tm7-a.md', 'tm7a', 'Praktikum Komunikasi Multidisiplin: Slide 1–7 (TM 7)', 'TM 7', 'Praktikum Komdas'),
      ('komdas-prak-tm7-b.md', 'tm7b', 'Praktikum Komunikasi Multidisiplin: Slide 8–13 (TM 7)', 'TM 7', 'Praktikum Komdas'),
    ],
  },
  'ibd': {
    'title': 'Ilmu Biomedik Dasar', 'sub': 'Anatomi, fisiologi 12 sistem tubuh & praktikum biomedik',
    'icon': '🧬', 'color': 'var(--accent-text)',
    'items': [
      ('materi-ibd-uts.md', r'^1\. ', 'konsep-dasar', 'Konsep Dasar Ilmu Biomedik (TM 1)', 'UTS · TM 1', 'Cakupan UTS (TM 1–7)'),
      ('materi-ibd-uts.md', r'^2\. ', 'persarafan',   'Sistem Persarafan (TM 2)', 'UTS · TM 2', 'Cakupan UTS (TM 1–7)'),
      ('materi-ibd-uts.md', r'^3\. ', 'pencernaan',   'Sistem Pencernaan, Biokimia & Gizi (TM 3)', 'UTS · TM 3', 'Cakupan UTS (TM 1–7)'),
      ('materi-ibd-uts.md', r'^4\. ', 'endokrin',     'Sistem Endokrin (TM 4)', 'UTS · TM 4', 'Cakupan UTS (TM 1–7)'),
      ('materi-ibd-uts.md', r'^5\. ', 'rangka',       'Sistem Rangka (TM 5)', 'UTS · TM 5', 'Cakupan UTS (TM 1–7)'),
      ('materi-ibd-uts.md', r'^6\. ', 'otot',         'Sistem Otot (TM 6)', 'UTS · TM 6', 'Cakupan UTS (TM 1–7)'),
      ('materi-ibd-uts.md', r'^7\. ', 'kardiovaskular','Sistem Kardiovaskular (TM 7)', 'UTS · TM 7', 'Cakupan UTS (TM 1–7)'),
      ('materi-ibd-uas.md', r'^5\. ', 'hematologi',   'Hematologi, Limfatik & Imunologi Dasar (TM 9)', 'UAS · TM 9', 'Cakupan UAS (TM 9–15)'),
      ('materi-ibd-uas.md', r'^2\. ', 'perkemihan',   'Sistem Perkemihan (TM 10)', 'UAS · TM 10', 'Cakupan UAS (TM 9–15)'),
      ('materi-ibd-integumen-cairan.md', r'^Keseimbangan Cairan', 'cairan', 'Keseimbangan Cairan, Elektrolit & Asam-Basa (TM 10)', 'UAS · TM 10', 'Cakupan UAS (TM 9–15)'),
      ('materi-ibd-uas.md', r'^1\. ', 'indera',       'Sistem Penginderaan (TM 11)', 'UAS · TM 11', 'Cakupan UAS (TM 9–15)'),
      ('materi-ibd-uas.md', r'^3\. ', 'pernapasan',   'Sistem Pernapasan (TM 12)', 'UAS · TM 12', 'Cakupan UAS (TM 9–15)'),
      ('materi-ibd-uas.md', r'^4\. ', 'reproduksi',   'Sistem Reproduksi (TM 13)', 'UAS · TM 13', 'Cakupan UAS (TM 9–15)'),
      ('materi-ibd-integumen-cairan.md', r'^Sistem Integumen', 'integumen', 'Sistem Integumen (TM 14)', 'UAS · TM 14', 'Cakupan UAS (TM 9–15)'),
      ('materi-ibd-uas.md', r'^6\. ', 'homeostasis',  'Integrasi 12 Sistem Tubuh & Homeostasis (TM 15)', 'UAS · TM 15', 'Cakupan UAS (TM 9–15)'),
    ],
    'praktikum': [],
    # 14 modul praktikum berdiri sendiri (satu-satu, tidak digabung) + 8 panduan LKP
    'praktikum_files': [
      ('ibd-prak-sel-genetika.md',  'sel-genetika',   'Prak 1: Biologi Sel & Konsep Genetika', 'Prak 1', '14 Modul Praktikum'),
      ('ibd-prak-konsep-anatomi.md','konsep-anatomi', 'Prak 2: Konsep Anatomi Fisiologi & Terminologi Dasar', 'Prak 2', '14 Modul Praktikum'),
      ('ibd-prak-saraf.md',         'saraf',          'Prak 3: Sistem Saraf & Biolistrik', 'Prak 3', '14 Modul Praktikum'),
      ('ibd-prak-pencernaan.md',    'pencernaan',     'Prak 4: Sistem Pencernaan, Gizi & POCT', 'Prak 4', '14 Modul Praktikum'),
      ('ibd-prak-endokrin.md',      'endokrin',       'Prak 5: Sistem Endokrin & Umpan Balik', 'Prak 5', '14 Modul Praktikum'),
      ('ibd-prak-rangka.md',        'rangka',         'Prak 6: Sistem Rangka & Sendi', 'Prak 6', '14 Modul Praktikum'),
      ('ibd-prak-otot.md',          'otot',           'Prak 7: Sistem Otot & Kontraksi', 'Prak 7', '14 Modul Praktikum'),
      ('ibd-prak-kardiovaskular.md','kardiovaskular', 'Prak 8: Sistem Kardiovaskular & Konduksi', 'Prak 8', '14 Modul Praktikum'),
      ('ibd-prak-hematologi.md',    'hematologi',     'Prak 9: Hematologi (Golongan Darah ABO & Rhesus)', 'Prak 9', '14 Modul Praktikum'),
      ('ibd-prak-respirasi.md',     'respirasi',      'Prak 10: Sistem Respirasi & Pertukaran Gas', 'Prak 10', '14 Modul Praktikum'),
      ('ibd-prak-perkemihan.md',    'perkemihan',     'Prak 11: Sistem Perkemihan & Nefron', 'Prak 11', '14 Modul Praktikum'),
      ('ibd-prak-penginderaan.md',  'penginderaan',   'Prak 12: Sistem Penginderaan & Bio-optik/Akustik', 'Prak 12', '14 Modul Praktikum'),
      ('ibd-prak-reproduksi.md',    'reproduksi',     'Prak 13: Sistem Reproduksi & Siklus Haid', 'Prak 13', '14 Modul Praktikum'),
      ('ibd-prak-integumen.md',     'integumen',      'Prak 14: Sistem Integumen & Kulit', 'Prak 14', '14 Modul Praktikum'),
      ('ibd-pandu-umum.md','pandu-umum','Panduan Pengerjaan Tugas LKP (umum)','Panduan', 'Panduan pengerjaan LKP'),
      ('ibd-pandu-endokrin.md','pandu-endokrin','Panduan LKP Endokrin','Panduan', 'Panduan pengerjaan LKP'),
      ('ibd-pandu-otot.md','pandu-otot','Panduan LKP Otot','Panduan', 'Panduan pengerjaan LKP'),
      ('ibd-pandu-pencernaan.md','pandu-pencernaan','Panduan LKP Pencernaan','Panduan', 'Panduan pengerjaan LKP'),
      ('ibd-pandu-kardiovaskular.md','pandu-kardiovaskular','Panduan LKP Kardiovaskular','Panduan', 'Panduan pengerjaan LKP'),
      ('ibd-pandu-pernapasan.md','pandu-pernapasan','Panduan LKP Pernapasan','Panduan', 'Panduan pengerjaan LKP'),
      ('ibd-pandu-perkemihan.md','pandu-perkemihan','Panduan LKP Perkemihan','Panduan', 'Panduan pengerjaan LKP'),
      ('ibd-pandu-penginderaan.md','pandu-penginderaan','Petunjuk LKP Penginderaan','Panduan', 'Panduan pengerjaan LKP'),
    ],
  },
  'kesglob': {
    'title': 'Kesehatan Global', 'sub': 'Indikator, AMR, PHC/UHC, ketenagaan',
    'icon': '🌍', 'color': 'var(--accent-text)',
    'items': [
      ('materi-kesglob.md', r'^Minggu 1 ', 'konsep',      'Konsep, Sejarah, Ruang Lingkup & Prinsip', 'Minggu 1', 'Materi dosen'),
      ('materi-kesglob.md', r'^Minggu 2 ', 'indikator',   'Indikator Kesehatan Global, GHO, DALY & UHC Index', 'Minggu 2', 'Materi dosen'),
      ('materi-kesglob.md', r'^Minggu 5 ', 'amr-ipc',     'Resistensi Antimikroba & IPC', 'Minggu 5', 'Materi dosen'),
      ('materi-kesglob.md', r'^Minggu 6 ', 'daur-hidup',  'Daur Kehidupan & Kelompok Rentan', 'Minggu 6', 'Materi dosen'),
      ('materi-kesglob.md', r'^Minggu 7 ', 'phc-uhc',     'Sistem Kesehatan, PHC & UHC', 'Minggu 7', 'Materi dosen'),
      ('materi-kesglob.md', r'^Minggu 9 ', 'ketenagaan',  'Ketenagaan Kesehatan Global', 'Minggu 9', 'Materi dosen'),
    ],
    'items_files': [
      ('kesglob-emerging.md', 'emerging', 'Emerging dan Re-emerging Diseases', 'Dokumen', 'Dokumen kuliah tambahan'),
      ('kesglob-ptm.md', 'ptm', 'Penyakit Tidak Menular', 'Dokumen', 'Dokumen kuliah tambahan'),
      ('kesglob-panduan-ptm.md', 'panduan-ptm', 'Panduan PTM dan Faktor Risiko', 'Panduan', 'Dokumen kuliah tambahan'),
      ('kesglob-lkm.md', 'lkm', 'LKM Kesehatan Global', 'LKM', 'Dokumen kuliah tambahan'),
      ('kesglob-klp1.md', 'klp1', 'Penyakit Menular, Keamanan Kesehatan, Surveilans, dan Kesiapan Wabah', 'Kelompok 1', 'Presentasi kelompok mahasiswa'),
      ('kesglob-klp2.md', 'klp2', 'Keperawatan Migran pada Bencana, Konflik, dan Krisis Kemanusiaan', 'Kelompok 2', 'Presentasi kelompok mahasiswa'),
      ('kesglob-klp3.md', 'klp3', 'Perubahan Iklim, Kesehatan Lingkungan, dan Panas Ekstrem', 'Kelompok 3', 'Presentasi kelompok mahasiswa'),
      ('kesglob-klp4.md', 'klp4', 'Ketenagaan, Migrasi, dan Resistensi Antimikroba', 'Kelompok 4', 'Presentasi kelompok mahasiswa'),
      ('kesglob-mk2.md', 'mk2', 'Makalah Kelompok 2: Keperawatan Migran pada Bencana dan Konflik', 'Kelompok 2', 'Makalah kelompok mahasiswa'),
      ('kesglob-mk4.md', 'mk4', 'Makalah Kelompok 4: Ketenagaan Keperawatan Global, Migrasi, dan AMR', 'Kelompok 4', 'Makalah kelompok mahasiswa'),
    ],
  },
  'ftk': {
    'title': 'Falsafah dan Teori Keperawatan', 'sub': 'Acuan ujian: Buku Teori Keperawatan (dosen)',
    'icon': '🩺', 'color': 'var(--text)',
    'items': [
      ('materi-ftk-tambahan-uas.md', r'^TM 9 ',  'orem',    'Teori Dorothea Orem (ringkasan PPT)', 'PPT TM 9', 'PPT dosen / sumber tambahan'),
      ('materi-ftk-tambahan-uas.md', r'^TM 12 ', 'kolcaba', 'Teori Katharine Kolcaba (ringkasan PPT)', 'PPT TM 12', 'PPT dosen / sumber tambahan'),
    ],
    'items_files': [
      ('ftk-lkm.md', 'lkm', 'LKM 1–3 FTK (studi kasus)', 'LKM', 'PPT dosen / sumber tambahan'),
    ],
    # BAB 1–14 buku: ditampilkan sebagai daftar "segera" sampai isinya dimasukkan (lihat catatan hak cipta)
    'buku_placeholder': [
      ('bab-01','Pengenalan Jurnal Keperawatan sebagai Referensi'), ('bab-02','Konsep Falsafah Keperawatan'),
      ('bab-03','Konsep Paradigma Keperawatan'), ('bab-04','Holistic Care: Holisme dan Humanisme'),
      ('bab-05','Konsep Teori Keperawatan'), ('bab-06','Teori Florence Nightingale'),
      ('bab-07','Teori Virginia Henderson'), ('bab-08','Teori Dorothea E. Orem'),
      ('bab-09','Teori Sister Callista Roy'), ('bab-10','Teori Betty Neuman'),
      ('bab-11','Teori Katharine Kolcaba'), ('bab-12','Teori Nola J. Pender'),
      ('bab-13','Teori Hildegard E. Peplau'), ('bab-14','Konsep Sistem dan Pendekatan Sistem'),
    ],
  },
}

# ───────────────────────── parser markdown → blok
def split_sections(text):
    secs, cur = [], None
    for line in text.split('\n'):
        m = re.match(r'^## (.*)$', line)
        if m:
            cur = {'title': m.group(1).strip(), 'lines': []}
            secs.append(cur)
        elif cur is not None:
            cur['lines'].append(line)
    return secs

def clean_inline(s):
    s = s.strip()
    s = re.sub(r'\\([\\*_`#])', r'\1', s)
    return s

def is_sep_row(line):
    return re.match(r'^\s*\|?\s*:?-{2,}', line) is not None and set(line.replace('|', '').strip()) <= set('-: ')

def parse_row(line):
    line = line.strip()
    if line.startswith('|'): line = line[1:]
    if line.endswith('|'): line = line[:-1]
    return [clean_inline(c) for c in line.split('|')]

def parse_blocks(lines):
    blocks, i, n = [], 0, len(lines)
    para = []
    def flush():
        nonlocal para
        if para:
            txt = clean_inline(' '.join(p.strip() for p in para))
            if txt:
                if txt.startswith('⚠'):
                    blocks.append({'t': 'box', 'v': 'warn', 'x': txt.lstrip('⚠️ ').strip()})
                elif re.match(r'^\*\(.*\)\*$', txt) or re.match(r'^\*[^*].*[^*]\*$', txt) and len(txt) < 400 and txt.startswith('*(') :
                    blocks.append({'t': 'box', 'v': 'tip', 'x': txt.strip('*')})
                else:
                    blocks.append({'t': 'p', 'x': txt})
            para = []
    while i < n:
        line = lines[i]
        s = line.strip()
        if not s:
            flush(); i += 1; continue
        if s == '---' or s.startswith('```'):
            flush(); i += 1; continue
        m = re.match(r'^(#{3,6})\s+(.*)$', s)
        if m:
            flush(); blocks.append({'t': 'h', 'x': clean_inline(m.group(2))}); i += 1; continue
        mi = re.match(r'^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$', s)
        if mi:
            flush()
            raw_alt, src, title_cap = mi.group(1), mi.group(2), mi.group(3)
            if '|' in raw_alt:
                alt_txt, cap_txt = [x.strip() for x in raw_alt.split('|', 1)]
            else:
                alt_txt, cap_txt = raw_alt.strip(), (title_cap or raw_alt).strip()
            blocks.append({'t': 'img', 'src': src, 'alt': alt_txt, 'cap': cap_txt}); i += 1; continue
        if s.startswith('|') and i + 1 < n and is_sep_row(lines[i + 1]):
            flush()
            head = parse_row(s); rows = []; i += 2
            while i < n and lines[i].strip().startswith('|'):
                rows.append(parse_row(lines[i])); i += 1
            w = len(head)
            rows = [(r + [''] * w)[:w] for r in rows]
            blocks.append({'t': 'table', 'head': head, 'rows': rows}); continue
        if s.startswith('>'):
            flush(); buf = []
            while i < n and lines[i].strip().startswith('>'):
                buf.append(lines[i].strip().lstrip('>').strip()); i += 1
            blocks.append({'t': 'box', 'v': 'ex', 'x': clean_inline(' '.join(buf))}); continue
        mo = re.match(r'^(\s*)(\d+)[\.\)]\s+(.*)$', line)
        mu = re.match(r'^(\s*)[-*+]\s+(.*)$', line)
        if mo or mu:
            flush(); ordered = bool(mo); items = []
            while i < n:
                l2 = lines[i]
                a = re.match(r'^(\s*)(\d+)[\.\)]\s+(.*)$', l2); b = re.match(r'^(\s*)[-*+]\s+(.*)$', l2)
                if a or b:
                    indent = len((a or b).group(1)); txt = (a.group(3) if a else b.group(2))
                    txt = clean_inline(txt)
                    items.append(('– ' + txt) if indent >= 2 and items else txt); i += 1
                elif l2.strip() and l2.startswith('  ') and items:
                    items[-1] += ' ' + clean_inline(l2); i += 1
                else:
                    break
            blocks.append({'t': 'ol' if ordered else 'ul', 'items': items}); continue
        para.append(line); i += 1
    flush()
    return blocks

def js(obj):
    return json.dumps(obj, ensure_ascii=False, indent=1)

def build():
    cache = {}
    made = {}
    def sections(f):
        if f not in cache: cache[f] = split_sections(open(os.path.join(SRC, f), encoding='utf-8').read())
        return cache[f]
    summary = {}
    for slug, cfg in CONFIG.items():
        base = os.path.join(OUT, slug, 'materi'); os.makedirs(base, exist_ok=True)
        for old in os.listdir(base):
            if old.startswith('bab-') and old.endswith('.js'): os.remove(os.path.join(base, old))
        def make(items, tag):
            entries = []
            for (f, rx, bid, label, badge, group) in items:
                sec = next((s for s in sections(f) if re.search(rx, s['title'])), None)
                if sec is None:
                    print(f'!! tidak ketemu: {f} {rx}', file=sys.stderr); continue
                key = (slug, f, rx)
                if key in made:            # isi sama dengan bab lain: pakai ulang file-nya
                    entries.append((tag + bid, label, badge, group, made[key])); continue
                blocks = parse_blocks(sec['lines'])
                fn = f'bab-{tag}{bid}.js'
                with open(os.path.join(base, fn), 'w', encoding='utf-8') as fh:
                    fh.write('// DIHASILKAN oleh scripts/materi/build.py — jangan edit manual, ubah sumbernya di scripts/materi/src/\n')
                    fh.write('export default ' + js({'id': tag + bid, 'title': label, 'sumber': sec['title'], 'blocks': blocks}) + ';\n')
                made[key] = fn
                entries.append((tag + bid, label, badge, group, fn))
            return entries
        def make_files(items, tag='p-'):
            entries = []
            for (f, bid, label, badge, group) in items:
                text = open(os.path.join(SRC, f), encoding='utf-8').read()
                lines = [l for l in text.split('\n') if not l.startswith('# ')]
                lines = [('### ' + l[3:]) if l.startswith('## ') else l for l in lines]
                blocks = parse_blocks(lines)
                fn = f'bab-{tag}{bid}.js'
                with open(os.path.join(base, fn), 'w', encoding='utf-8') as fh:
                    fh.write('// DIHASILKAN oleh scripts/materi/build.py — jangan edit manual, ubah sumbernya di scripts/materi/src/\n')
                    fh.write('export default ' + js({'id': tag + bid, 'title': label, 'sumber': f, 'blocks': blocks}) + ';\n')
                entries.append((tag + bid, label, badge, group, fn))
            return entries
        main = make(cfg['items'], '')
        prak = make(cfg.get('praktikum', []), 'p-') if cfg.get('praktikum') is not None else []
        main += make_files(cfg.get('items_files', []), '')
        prak += make_files(cfg.get('praktikum_files', []))
        def manifest_js(name, entries, extra=''):
            groups = []
            for (_id, label, badge, group, fn) in entries:
                g = next((x for x in groups if x['category'] == group), None)
                if not g: g = {'category': group, 'babs': []}; groups.append(g)
                g['babs'].append((_id, label, badge, fn))
            for g in groups:
                nums = [re.search(r'(\d+)', b[2]) for b in g['babs']]
                if all(nums): g['babs'] = [b for _, b in sorted(zip([int(n.group(1)) for n in nums], g['babs']), key=lambda x: x[0])]
            out = [f"// DIHASILKAN oleh scripts/materi/build.py", f"const {name} = ["]
            if extra: out.append(extra)
            for g in groups:
                out.append(f"  {{ category: {json.dumps(g['category'], ensure_ascii=False)}, babs: [")
                for (_id, label, badge, fn) in g['babs']:
                    out.append(f"    {{ id: {json.dumps(_id)}, label: {json.dumps(label, ensure_ascii=False)}, badge: {json.dumps(badge, ensure_ascii=False)}, load: () => import('./{fn}') }},")
                out.append('  ] },')
            out.append('];'); out.append(f'export default {name};')
            return '\n'.join(out) + '\n'
        extra = ''
        if slug == 'ftk':
            idx_path = os.path.join(HERE, 'ftk-buku-index.json')
            if os.path.exists(idx_path):      # hasil build-ftk-buku.py: bab buku sungguhan
                idx = json.load(open(idx_path, encoding='utf-8'))
                lines = ["  { category: 'Buku Teori Keperawatan (acuan utama ujian)', babs: ["]
                for e in idx:
                    portrait_prop = f", portrait: {json.dumps(e['portrait'])}" if e.get('portrait') else ''
                    lines.append(f"    {{ id: {json.dumps(e['id'])}, label: {json.dumps(e['label'], ensure_ascii=False)}, badge: {json.dumps(e['badge'])}{portrait_prop}, load: () => import('./{e['file']}') }},")
            else:                             # belum ada bukunya: daftar "Segera"
                lines = ["  { category: 'Buku Teori Keperawatan (acuan utama ujian)', segera: true, babs: ["]
                for (bid, label) in cfg['buku_placeholder']:
                    lines.append(f"    {{ id: {json.dumps(bid)}, label: {json.dumps(label, ensure_ascii=False)}, badge: {json.dumps(bid.upper().replace('-', ' '))}, segera: true }},")
            lines.append('  ] },')
            extra = '\n'.join(lines)
        text = manifest_js('manifest', main, extra)
        if slug == 'ftk':  # grup buku tampil di atas grup PPT
            text = text.replace('const manifest = [', 'const manifest = [', 1)
        open(os.path.join(base, 'manifest.js'), 'w', encoding='utf-8').write(text)
        if cfg.get('praktikum') is not None:
            open(os.path.join(base, 'manifest-praktikum.js'), 'w', encoding='utf-8').write(manifest_js('manifestPraktikum', prak))
        summary[slug] = (len(main), len(prak))
    print(summary)
    # Bangun ulang 14 bab resmi PPT Dosen Kesehatan Global (tm01..tm15) & kelengkapan TM 1-14 Komdas
    import subprocess
    subprocess.run(['node', os.path.join(HERE, 'build-kesglob-tm.mjs')], check=True)

if __name__ == '__main__':
    build()
