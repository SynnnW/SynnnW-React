// src/data/quiziz/picoMateriSearch.js
// Mesin pencarian materi otomatis lintas matkul untuk Pico AI 2D.
// Meskipun pengguna tidak sedang membuka halaman Materi (mis. di beranda Quiziz, menu UAS, atau Latsol),
// Pico AI otomatis memindai seluruh indeks materi (Komdas, FTK, IBD, Kesehatan Global, KDK, Bahasa Inggris),
// memuat 1–2 bab paling relevan via lazy import, dan mengirim isinya sebagai grounding ke server AI.
import { MATERI } from './materi/registry';
import { SUBJECTS } from './registry';
import { babPath } from './routes';
import { blocksToText } from '../../components/quiz/MateriKit';
import { topics as INGGRIS_TOPICS } from './bahasaInggris/tm01/topics';
import { CATALOG_TEXT } from './leoHome';
import { RECALL_PARAGRAPHS_BY_ID } from './recallParagraphs';
import { UAS_SUBJECTS, formatExamDate } from './uasSchedule';
import { searchSitePages } from './picoPagesIndex';
import { ILMU_GIZI_SECTIONS } from './ilmuGizi200';
import { ANFIS_SECTIONS } from './anfis200';

// Stopwords umum Bahasa Indonesia agar pencocokan fokus pada istilah akademik/keperawatan
const STOPWORDS = new Set([
  'apa', 'apakah', 'itu', 'ini', 'yang', 'dan', 'atau', 'di', 'ke', 'dari', 'untuk', 'pada',
  'dengan', 'dalam', 'adalah', 'ialah', 'yaitu', 'bisa', 'dapat', 'cara', 'gimana', 'bagaimana',
  'kenapa', 'mengapa', 'tolong', 'bantu', 'coba', 'jelasin', 'jelaskan', 'kasih', 'dong', 'nih',
  'ya', 'sih', 'gak', 'ga', 'tidak', 'bukan', 'ada', 'aja', 'saja', 'aku', 'saya', 'kamu', 'kita',
  'tentang', 'soal', 'materi', 'ringkas', 'rangkum', 'singkat', 'contoh', 'beda', 'bedanya',
  'perbedaan', 'maksud', 'arti', 'artinya', 'definisi', 'fungsi', 'tujuan', 'tanya', 'pico', 'ai',
  'dimana', 'mana', 'halaman', 'bagian', 'cari', 'carikan', 'saran',
]);

// Kata kunci tambahan per matkul & bab agar istilah medis/tokoh/singkatan langsung nyantol
const SUBJECT_KEYWORDS = {
  komdas: ['komdas', 'komunikasi', 'terapeutik', 'sbar', 'ipass', 'i-pass', 'tbak', 'spikes', 'tuckman', 'soler', 'desc', '7c', 'fcc', 'verbal', 'nonverbal', 'agronursing', 'multidisiplin', 'keluarga', 'kelompok', 'klien', 'pasien', 'pr 10', 'handover', 'timbang terima', 'mendengar aktif', 'empati'],
  ftk: ['ftk', 'falsafah', 'teori keperawatan', 'paradigma', 'holistic', 'holisme', 'humanisme', 'nightingale', 'henderson', 'orem', 'self care', 'roy', 'adaptasi', 'neuman', 'stressor', 'kolcaba', 'comfort', 'kenyamanan', 'pender', 'promosi kesehatan', 'peplau', 'interpersonal', 'sistem', 'bertalanffy', 'jurnal'],
  ibd: ['ibd', 'biomedik', 'anatomi', 'fisiologi', 'saraf', 'persarafan', 'otak', 'neuron', 'pencernaan', 'gizi', 'biokimia', 'endokrin', 'hormon', 'rangka', 'tulang', 'otot', 'muskuloskeletal', 'kardiovaskular', 'jantung', 'pembuluh darah', 'indera', 'mata', 'telinga', 'perkemihan', 'ginjal', 'urinaria', 'pernapasan', 'respirasi', 'paru', 'reproduksi', 'hematologi', 'darah', 'limfatik', 'imun', 'imunologi', 'integumen', 'kulit', 'cairan', 'elektrolit', 'asam basa', 'agd', 'ph', 'homeostasis'],
  kesglob: ['kesglob', 'kesehatan global', 'global health', 'gho', 'daly', 'qaly', 'uhc', 'phc', 'amr', 'antimikroba', 'antibiotik', 'aware', 'one health', 'ipc', 'ppi', 'daur hidup', 'kelompok rentan', 'ketenagaan', 'brain drain', 'emerging', 're-emerging', 'ptm', 'penyakit tidak menular', 'surveilans', 'wabah', 'migran', 'iklim', 'heatstroke', 'heat exhaustion', 'sphere', 'start', 'pfa', 'leininger', 're-aim', 'policy brief', 'who', 'sdgs', 'imr', 'mmr'],
  kdk: ['kdk', 'konsep dasar', 'caring', 'watson', 'swanson', 'paradigma', 'profesi', 'standar praktik', 'kode etik', 'icn', 'etika', 'moral', 'otonomi', 'beneficence', 'nonmaleficence', 'justice', 'veracity', 'fidelity', 'advokasi', 'sdki', 'slki', 'siki', 'dnr', 'informed consent'],
  bahasainggris: ['inggris', 'english', 'grammar', 'tenses', 'present', 'past', 'future', 'perfect', 'verb', 'modal', 'sva', 'subject verb', 'conditional', 'passive', 'gerund', 'infinitive', 'relative', 'pronoun', 'subjunctive', 'comparative', 'preposition', 'vocab', 'vocabulary', 'reading', 'netiquette', 'rtm'],
  'gizi-klinik': [
    'gizi', 'gizi klinik', 'ilmu gizi', 'nutrisi', 'diet', 'dietetik', 'asuhan gizi', 'ncp', 'adime',
    'antropometri', 'imt', 'lila', 'tkpi', 'dkbm', 'dbmp', 'bdd', 'pgs', 'gizi seimbang',
    'isi piringku', 'tumpeng gizi', 'g4g1l5', 'label pangan', 'bpom', 'akg', 'tbw', 'icf', 'ecf',
    'mineral mikro', 'zat besi', 'zink', 'seng', 'iodium', 'selenium', 'fluor', 'stunting',
    'wasting', 'underweight', 'marasmus', 'kwashiorkor', 'triple burden', 'obesitas', 'diabetes',
    'hipertensi', 'dash', 'ginjal', 'ckd', 'hepar', 'enteral', 'parenteral', 'malnutrisi', 'anfis',
  ],
};

const BAB_EXTRA_TAGS = {
  'komdas:terapeutik': 'prainteraksi orientasi kerja terminasi johari window empati genuineness soler',
  'komdas:perawat-perawat': 'sbar situation background assessment recommendation ipass i-pass desc tbak handover timbang terima asertif',
  'komdas:keluarga': '7c fcc family centered care keluarga spikes breaking bad news',
  'komdas:jenis': 'verbal nonverbal kinesik proksemik paralinguistik sentuhan',
  'komdas:faktor': 'hambatan komunikasi disabilitas lansia anak bahasa',
  'komdas:agronursing': 'agronursing petani pertanian budaya pedesaan teach back',
  'ftk:buku-bab-06': 'florence nightingale lingkungan ventilasi cahaya kebersihan',
  'ftk:buku-bab-07': 'virginia henderson 14 kebutuhan dasar manusia kemandirian',
  'ftk:buku-bab-08': 'dorothea orem self care deficit wholly partly supportive educative dependent care agency',
  'ftk:buku-bab-09': 'callista roy adaptasi fisiologis konsep diri peran interdependensi focal contextual residual regulator cognator',
  'ftk:buku-bab-10': 'betty neuman sistem stresor garis pertahanan fleksibel normal resisten primer sekunder tersier',
  'ftk:buku-bab-11': 'katharine kolcaba comfort kenyamanan relief ease transcendence taksonomi',
  'ftk:buku-bab-12': 'nola pender health promotion model perilaku kesehatan competing demands preferences',
  'ftk:buku-bab-13': 'hildegard peplau interpersonal orientasi identifikasi eksploitasi resolusi stranger surrogate kecemasan',
  'ftk:buku-bab-14': 'pendekatan sistem bertalanffy input throughput output feedback equifinality entropy negentropy',
  'ibd:cairan': 'asam basa asidosis alkalosis respiratorik metabolik agd natrium kalium kalsium osmosis',
  'ibd:kardiovaskular': 'jantung atrium ventrikel katup siklus jantung curah jantung tekanan darah arteri vena',
  'ibd:pernapasan': 'paru alveolus ventilasi difusi perfusi hemoglobin oksigen co2 spirometri',
  'ibd:perkemihan': 'ginjal nefron glomerulus filtrasi reabsorpsi sekresi urin adh aldosteron',
  'ibd:persarafan': 'otak serebrum serebelum batang otak saraf kranial simpatis parasimpatis sinaps',
  'ibd:endokrin': 'hipofisis tiroid pankreas insulin glukagon adrenal kortisol umpan balik negatif',
  'kesglob:indikator': 'daly yll yld gho uhc index angka kematian bayi ibu harapan hidup',
  'kesglob:amr-ipc': 'resistensi antimikroba antibiotik aware one health ipc ppi cuci tangan five moments who',
  'kesglob:phc-uhc': 'primary health care alma ata astana universal health coverage cakupan semesta',
  'kdk:etika-moral': 'autonomy beneficence nonmaleficence justice veracity fidelity confidentiality dilema etik dnr informed consent',
  'kdk:kode-etik': 'icn international council of nurses kode etik ppni',
  'kdk:caring': 'jean watson kristen swanson caring carative factors',
};

// Ringkasan ringkas materi Bahasa Inggris agar tetap bisa dirujuk otomatis di luar halaman Bahasa Inggris
const INGGRIS_SUMMARY = {
  tenses: 'Tenses: Simple Present (V1/s/es, kebiasaan/fakta), Present Continuous (am/is/are+V-ing, sedang berlangsung), Present Perfect (have/has+V3, since/for/pengalaman relevan kini), Simple Past (V2, waktu lampau spesifik seperti yesterday/last week), Past Continuous (was/were+V-ing), Past Perfect (had+V3, lebih dulu di masa lalu), Simple Future (will+V1), Future Perfect (will have+V3).',
  verbforms: 'Verb Forms: V1 (dasar, setelah modal/to), V2 (Simple Past), V3 (Perfect have/has/had + Passive be+V3), V-ing (Continuous/Gerund/setelah preposisi), V5 (V1+s/es untuk he/she/it Simple Present).',
  modal: 'Modal Verbs: can/could (kemampuan/izin/lebih sopan), may/might (kemungkinan/izin formal), must/have to (keharusan kuat vs aturan luar), should/ought to (saran/kewajiban moral). Modal+have+V3 untuk masa lalu: must have+V3 (dugaan kuat), should have+V3 (seharusnya dilakukan tapi tidak), could have+V3 (mungkin terjadi tapi tidak).',
  sva: 'Subject-Verb Agreement: frasa tambahan (along with/together with) tidak mengubah subjek; each/every/everyone/uncountable noun selalu tunggal; "the number of" tunggal vs "a number of" jamak; neither..nor / either..or ikuti subjek terdekat.',
  conditional: 'Conditional Sentences: Zero (If Present, Present — fakta/SOP), First (If Present, will+V1 — kemungkinan nyata, JANGAN pakai will di if-clause), Second (If Past/were, would+V1 — tidak nyata sekarang), Third (If Past Perfect had+V3, would have+V3 — penyesalan masa lalu).',
  passive: 'Passive Voice: be + V3. Present: am/is/are+V3; Continuous: is/are+being+V3; Perfect: have/has+been+V3; Past: was/were+V3; Future/Modal: will/modal+be+V3.',
  gerund: 'Gerund (V-ing) setelah avoid, finish, enjoy, suggest, recommend, consider, practice, mind, preposisi. Infinitive (to+V1) setelah want, need, hope, decide, plan, agree, expect, refuse. Berubah makna: stop+V-ing (berhenti melakukan) vs stop+to-V1 (berhenti untuk melakukan lain); remember+V-ing (ingat pernah) vs remember+to-V1 (ingat harus).',
  relative: 'Relative Pronouns: who (orang, subjek), whom (orang, objek), which (benda/hewan), that (orang/benda restrictive tanpa koma), whose (kepemilikan), where (tempat).',
  subjunctive: 'Subjunctive Mood: setelah suggest/recommend/insist/demand/advise/it is essential that + Subject + V1 murni (bare infinitive tanpa s/es, atau "be") untuk semua subjek.',
  comparative: 'Comparative & Superlative: 1 suku kata (-er/-est), ≥2 suku kata (more/most), pola parallel "the more..., the more...", equal "as + adj + as".',
  preposition: 'Prepositions & Fixed Expressions: at (jam/titik spesifik), on (hari/tanggal/permukaan), in (bulan/tahun/ruang). Fixed: interested in, responsible for, allergic to, suffer from, depend on.',
};

const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const tokenize = (s) =>
  norm(s)
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOPWORDS.has(w));

function resolveRecallMeta(id) {
  if (/^bab\d+$/i.test(id)) {
    return { slug: 'ftk', matkul: 'FTK', short: 'FTK', badge: 'Ringkas Mengingat', to: '/quizizuas/ftk?tab=ringkas' };
  }
  if (/^tm0?\d+$/i.test(id)) {
    return { slug: 'kesglob', matkul: 'Kesehatan Global', short: 'KesGlob', badge: 'Ringkas Mengingat', to: '/quiziz/kesglob?tab=ringkas' };
  }
  if (/^tm\d+[ab]?-/i.test(id)) {
    return { slug: 'komdas', matkul: 'Komunikasi Dasar Keperawatan', short: 'Komdas', badge: 'Ringkas Mengingat', to: '/quizizuas/komdas?tab=ringkas' };
  }
  if (id.startsWith('ibd-')) {
    return { slug: 'ibd', matkul: 'Ilmu Biomedik Dasar', short: 'IBD', badge: 'Ringkas Mengingat', to: '/quiziz/ibd?tab=ringkas' };
  }
  if (id.startsWith('kdk-')) {
    return { slug: 'kdk', matkul: 'Konsep Dasar Keperawatan', short: 'KDK', badge: 'Ringkas Mengingat', to: '/quiziz/kdk?tab=ringkas' };
  }
  return { slug: 'bahasainggris', matkul: 'Bahasa Inggris', short: 'Bahasa Inggris', badge: 'Ringkas Mengingat', to: '/quiziz/bahasainggris?tab=ringkas' };
}

let recallEntriesCache = null;
function getRecallEntries() {
  if (recallEntriesCache) return recallEntriesCache;
  recallEntriesCache = Object.entries(RECALL_PARAGRAPHS_BY_ID).map(([id, paragraphs]) => {
    const meta = resolveRecallMeta(id);
    const fullText = Array.isArray(paragraphs) ? paragraphs.join('\n\n') : String(paragraphs || '');
    return {
      id,
      ...meta,
      text: fullText,
      normText: norm(`${id} ${meta.matkul} ${meta.short} ${fullText}`),
    };
  });
  return recallEntriesCache;
}

// Indeks metadata ringan semua bab lintas matkul (dibangun sekali, tidak memuat isi file dulu)
let allEntriesCache = null;

function getAllEntries() {
  if (allEntriesCache) return allEntriesCache;
  const list = [];

  for (const [slug, cfg] of Object.entries(MATERI)) {
    const subj = SUBJECTS.find((s) => s.slug === slug);
    const shortName = subj?.short || cfg.title;
    const subjKw = (SUBJECT_KEYWORDS[slug] || []).join(' ');

    const groups = [
      ['materi', cfg.manifest || []],
      ['praktikum', cfg.praktikum || []],
    ];

    for (const [mode, manifest] of groups) {
      for (const g of manifest) {
        for (const b of g.babs || []) {
          if (b.segera || !b.load) continue;
          const extra = BAB_EXTRA_TAGS[`${slug}:${b.id}`] || '';
          list.push({
            key: `${slug}:${mode}:${b.id}`,
            slug,
            mode,
            id: b.id,
            label: b.label,
            badge: b.badge || '',
            category: g.category || '',
            matkul: cfg.title,
            short: shortName,
            to: babPath(slug, mode, b.id),
            load: b.load,
            searchBlob: norm(`${b.label} ${b.badge || ''} ${g.category || ''} ${cfg.title} ${shortName} ${extra}`),
            titleNorm: norm(`${b.label} ${b.badge || ''} ${extra}`),
            subjNorm: norm(`${cfg.title} ${shortName} ${subjKw}`),
          });
        }
      }
    }
  }

  // Tambahkan topik Bahasa Inggris agar lintas matkul mencakup semua 6 matkul utama
  for (const cat of INGGRIS_TOPICS) {
    for (const t of cat.topics) {
      const summary = INGGRIS_SUMMARY[t.id] || `Topik ${t.label} (${cat.category}, ${t.tm}) pada materi Bahasa Inggris Keperawatan.`;
      list.push({
        key: `bahasainggris:materi:${t.id}`,
        slug: 'bahasainggris',
        mode: 'materi',
        id: t.id,
        label: t.label,
        badge: t.tm || cat.category,
        category: cat.category,
        matkul: 'Bahasa Inggris',
        short: 'Bahasa Inggris',
        to: babPath('bahasainggris', 'materi', t.id),
        inlineText: summary,
        searchBlob: norm(`${t.label} ${t.tm || ''} ${cat.category} bahasa inggris english ${summary}`),
        titleNorm: norm(`${t.label} ${t.tm || ''} ${cat.category}`),
        subjNorm: norm(`bahasa inggris english ${(SUBJECT_KEYWORDS.bahasainggris || []).join(' ')}`),
      });
    }
  }

  // Tambahkan ringkasan peta topik Prodi Gizi Klinik (hanya deskripsi publik — tanpa membocorkan kunci soal berkode)
  for (const sec of ILMU_GIZI_SECTIONS) {
    const count = sec.range ? sec.range[1] - sec.range[0] + 1 : 40;
    const summary = `Topik Ilmu Gizi (Prodi Gizi Klinik · ${count} soal latihan berkode di /quiziz/gizi-klinik/ilmu-gizi): ${sec.title} — ${sec.desc}. Catatan: modul bacaan teks panjang Ilmu Gizi belum tersedia di web, gunakan pencarian/referensi gizi klinis untuk penjelasan konsep detail.`;
    list.push({
      key: `gizi-klinik:ilmu-gizi:${sec.id}`,
      slug: 'gizi-klinik',
      mode: 'materi',
      id: sec.id,
      label: `${sec.title} (Ilmu Gizi)`,
      badge: 'Gizi Klinik',
      category: 'Prodi Gizi Klinik · Ilmu Gizi',
      matkul: 'Gizi Klinik · Ilmu Gizi',
      short: 'Gizi Klinik',
      to: '/quiziz/gizi-klinik',
      inlineText: summary,
      searchBlob: norm(`${sec.title} ${sec.materiName} ${sec.desc} ilmu gizi prodi gizi klinik ${summary}`),
      titleNorm: norm(`${sec.title} ${sec.materiName} ilmu gizi gizi klinik`),
      subjNorm: norm(`gizi klinik ilmu gizi ${(SUBJECT_KEYWORDS['gizi-klinik'] || []).join(' ')}`),
    });
  }

  const anfisSummary = `Topik Anatomi & Fisiologi (ANFIS · Prodi Gizi Klinik, 200 soal HOTS di /quiziz/anfis): ${ANFIS_SECTIONS.map((s) => s.title).join(', ')}.`;
  list.push({
    key: 'gizi-klinik:anfis:overview',
    slug: 'gizi-klinik',
    mode: 'materi',
    id: 'anfis-overview',
    label: 'Anatomi & Fisiologi (ANFIS · 7 Bagian)',
    badge: 'ANFIS',
    category: 'Prodi Gizi Klinik · ANFIS',
    matkul: 'Gizi Klinik · ANFIS',
    short: 'ANFIS Gizi',
    to: '/quiziz/anfis',
    inlineText: anfisSummary,
    searchBlob: norm(`anfis anatomi fisiologi gizi klinik ${ANFIS_SECTIONS.map((s) => s.title).join(' ')}`),
    titleNorm: norm('anfis anatomi fisiologi gizi klinik'),
    subjNorm: norm(`gizi klinik anfis ${(SUBJECT_KEYWORDS['gizi-klinik'] || []).join(' ')}`),
  });

  allEntriesCache = list;
  return list;
}

// Cache isi teks bab yang sudah di-load agar pertanyaan berikutnya instan
const loadedTextCache = new Map();

async function loadEntryText(entry) {
  if (entry.inlineText) return entry.inlineText;
  if (loadedTextCache.has(entry.key)) return loadedTextCache.get(entry.key);
  try {
    const mod = await entry.load();
    const bab = mod?.default || mod;
    const text = bab?.blocks ? blocksToText(bab.blocks) : '';
    const trimmed = text.trim();
    loadedTextCache.set(entry.key, trimmed);
    return trimmed;
  } catch {
    return '';
  }
}

/** Deteksi apakah pertanyaan menyinggung daftar matkul / fitur website / jadwal */
function asksAboutCatalog(qNorm) {
  return /(materi apa|matkul apa|latsol mana|ada apa aja|mulai dari mana|jadwal uas|kapan uas|jam berapa|sesi 1|sesi 2|cara pakai|fitur|daftar matkul|list matkul|menu uas)/.test(qNorm);
}

function asksAboutSchedule(qNorm) {
  return /(jadwal|kapan|tanggal|jam\s+berapa|countdown|sesi\s*1|sesi\s*2|hari\s+apa)\b/.test(qNorm);
}

/** Deteksi apakah pertanyaan jelas mengacu ke halaman/bab yang sedang dibuka sekarang */
function refersToCurrentPage(qNorm) {
  return /(bab ini|materi ini|halaman ini|tm ini|di sini|rangkum ini|ringkas ini|poin penting ini|soal ini|opsi|pilihan|clue|kunci|jawaban)/.test(qNorm);
}

/** Deteksi matkul apa saja yang disebut eksplisit dalam pertanyaan */
function detectMentionedSlugs(qNorm) {
  const padded = ` ${qNorm} `;
  const found = new Set();
  for (const [slug, kws] of Object.entries(SUBJECT_KEYWORDS)) {
    for (const kw of kws) {
      const nkw = norm(kw);
      if (nkw.length >= 3 && padded.includes(` ${nkw} `)) {
        found.add(slug);
        break;
      }
    }
  }
  return found;
}

function scoreEntryMetadata(entry, { tokens, explicitBadge, mentionedSlugs, activeSlug }) {
  let score = 0;

  if (explicitBadge) {
    const bNorm = norm(entry.badge).replace(/\b0(\d)\b/g, '$1');
    if (bNorm === explicitBadge || bNorm.includes(explicitBadge)) {
      score += mentionedSlugs.has(entry.slug) ? 24 : activeSlug === entry.slug ? 16 : 8;
    }
  }

  for (const tok of tokens) {
    if (entry.titleNorm.includes(tok)) {
      score += tok.length >= 5 ? 9 : 6;
    } else if (entry.searchBlob.includes(tok)) {
      score += tok.length >= 5 ? 5 : 3;
    } else if (entry.subjNorm.includes(tok)) {
      score += 2;
    }
  }

  for (let i = 0; i < tokens.length - 1; i += 1) {
    const bigram = `${tokens[i]} ${tokens[i + 1]}`;
    if (entry.titleNorm.includes(bigram)) score += 10;
    else if (entry.searchBlob.includes(bigram)) score += 5;
  }

  if (mentionedSlugs.has(entry.slug)) score += 6;

  if (activeSlug && entry.slug === activeSlug && (mentionedSlugs.size === 0 || mentionedSlugs.has(activeSlug))) {
    score += 2;
  }

  if (entry.slug === 'ftk' && entry.id.startsWith('buku-')) score += 1.2;
  if (entry.slug === 'kesglob' && entry.category.toLowerCase().includes('dosen')) score += 1.2;

  return score;
}

/** Cari kecocokan langsung di bank ringkasan multi-paragraf (RECALL_PARAGRAPHS_BY_ID) */
function searchRecallParagraphs(tokens, mentionedSlugs, activeSlug) {
  if (!tokens.length) return [];
  const entries = getRecallEntries();
  return entries
    .map((rec) => {
      let score = 0;
      for (const tok of tokens) {
        if (rec.normText.includes(tok)) {
          score += tok.length >= 5 ? 6 : 3;
        }
      }
      for (let i = 0; i < tokens.length - 1; i += 1) {
        if (rec.normText.includes(`${tokens[i]} ${tokens[i + 1]}`)) score += 8;
      }
      if (mentionedSlugs.has(rec.slug)) score += 4;
      else if (activeSlug && rec.slug === activeSlug && mentionedSlugs.size === 0) score += 1.5;
      return { rec, score };
    })
    .filter((item) => item.score >= 8)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);
}

/**
 * Cari materi & halaman aplikasi paling relevan secara otomatis dari SELURUH matkul dan rute website.
 *
 * @param {object} opts
 * @param {string} opts.query            Pesan pengguna
 * @param {object} [opts.activeMateri]   { slug, matkul, bab, babId, to, text } jika sedang buka reader Materi
 * @param {string} [opts.activeSlug]     Slug matkul aktif (mis. dari halaman latsol/materi)
 * @returns {Promise<{ materiText: string, pagesText: string, sources: Array<{label:string, matkul:string, badge:string, section?:string, kind?:string, to:string}> }>}
 */
export async function resolveAutoMateri({ query, activeMateri, activeSlug, topicScope = 'all' }) {
  const qNorm = norm(query);
  const tokens = tokenize(query);
  const mentionedSlugs = detectMentionedSlugs(qNorm);
  if (topicScope === 'gizi-klinik' && mentionedSlugs.size === 0) {
    mentionedSlugs.add('gizi-klinik');
  }
  const effectiveActiveSlug = activeSlug || (topicScope === 'gizi-klinik' ? 'gizi-klinik' : '');
  const entries = getAllEntries();

  // 0. Cari halaman & bagian spesifik website terlebih dahulu
  const { pages: pageMatches, pagesText, hasNavIntent } = searchSitePages(query, {
    activeSlug: effectiveActiveSlug,
    mentionedSlugs,
    limit: 3,
  });

  // Cek pola eksplisit "TM 14" atau "BAB 8"
  const tmMatch = qNorm.match(/\b(tm|bab|minggu)\s*0?(\d{1,2})\b/);
  const explicitBadge = tmMatch ? `${tmMatch[1]} ${Number(tmMatch[2])}` : '';

  // 1. Skoring metadata tiap bab di seluruh matkul
  const allScored = entries.map((entry) => {
    let score = scoreEntryMetadata(entry, {
      tokens,
      explicitBadge,
      mentionedSlugs,
      activeSlug: effectiveActiveSlug,
    });
    if (topicScope === 'gizi-klinik' && entry.slug === 'gizi-klinik') score += 4;
    if (topicScope === 'keperawatan' && entry.slug === 'gizi-klinik') score -= 3;
    return { entry, score };
  });

  let scored = allScored
    .filter((item) => item.score >= 7)
    .sort((a, b) => b.score - a.score);

  // 2. Jika metadata belum menemukan cukup bab kuat, pindai isi teks kandidat (deep search-first)
  if (scored.length < 2 && tokens.length > 0 && !hasNavIntent) {
    const deepPool = allScored
      .filter((item) => {
        if (scored.some((s) => s.entry.key === item.entry.key)) return false;
        if (mentionedSlugs.size > 0) return mentionedSlugs.has(item.entry.slug);
        if (activeSlug && item.entry.slug === activeSlug) return true;
        return item.score >= 2;
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);

    if (deepPool.length > 0) {
      const scanned = await Promise.all(
        deepPool.map(async ({ entry, score }) => {
          const text = await loadEntryText(entry);
          const lower = text.toLowerCase();
          let bodyScore = score;
          for (const tok of tokens) {
            if (lower.includes(tok)) bodyScore += tok.length >= 5 ? 5 : 2.5;
          }
          for (let i = 0; i < tokens.length - 1; i += 1) {
            if (lower.includes(`${tokens[i]} ${tokens[i + 1]}`)) bodyScore += 7;
          }
          return { entry, score: bodyScore, preloadedText: text };
        })
      );
      const extraHits = scanned.filter((item) => item.score >= 9);
      scored = [...scored, ...extraHits].sort((a, b) => b.score - a.score);
    }
  }

  // 3. Cari pula di bank ringkasan mengingat multi-paragraf (sangat lengkap untuk topik HOTS UAS)
  const recallHits = searchRecallParagraphs(tokens, mentionedSlugs, activeSlug);

  const chunks = [];
  const materiSources = [];
  const addedKeys = new Set();
  const MAX_TOTAL_CHARS = 6200;
  let usedChars = 0;

  // 3a. Jika sedang buka halaman Materi dan pertanyaan mengacu ke bab tersebut (atau tidak menanyakan matkul lain)
  const askingOtherSubject =
    activeMateri?.slug && mentionedSlugs.size > 0 && !mentionedSlugs.has(activeMateri.slug);

  if (activeMateri?.text && (!askingOtherSubject || refersToCurrentPage(qNorm))) {
    const cap = scored.length > 0 ? 3000 : 4600;
    const slice = activeMateri.text.slice(0, cap);
    chunks.push(
      `[MATERI YANG SEDANG DIBUKA: ${activeMateri.matkul} — ${activeMateri.bab || 'Ringkasan'}]\n${slice}`
    );
    usedChars += slice.length;
    if (activeMateri.slug && activeMateri.babId) {
      addedKeys.add(`${activeMateri.slug}:materi:${activeMateri.babId}`);
      addedKeys.add(`${activeMateri.slug}:praktikum:${activeMateri.babId}`);
    }
    if (activeMateri.to && activeMateri.bab) {
      materiSources.push({
        label: activeMateri.bab,
        matkul: activeMateri.matkul,
        badge: 'Sedang dibuka',
        kind: 'materi',
        to: activeMateri.to,
      });
    }
  }

  // 3b. Muat otomatis 1–2 bab terbaik lintas matkul dari hasil scoring (cuplikan relevan hemat token)
  const topCandidates = scored.filter((s) => !addedKeys.has(s.entry.key)).slice(0, 2);
  if (topCandidates.length > 0) {
    const loaded = await Promise.all(
      topCandidates.map(async ({ entry, preloadedText }) => ({
        entry,
        text: preloadedText || (await loadEntryText(entry)),
      }))
    );

    for (const { entry, text } of loaded) {
      if (!text || usedChars >= MAX_TOTAL_CHARS) continue;
      const remaining = MAX_TOTAL_CHARS - usedChars;
      const perBabCap = Math.min(remaining, topCandidates.length > 1 ? 2500 : 4000);
      if (perBabCap < 400) break;

      let excerpt = text;
      if (text.length > perBabCap) {
        const intro = text.slice(0, Math.floor(perBabCap * 0.42));
        const lower = text.toLowerCase();
        let bestPos = -1;
        for (const tok of tokens) {
          const idx = lower.indexOf(tok, Math.floor(perBabCap * 0.3));
          if (idx > 0) {
            bestPos = idx;
            break;
          }
        }
        if (bestPos > 0) {
          const restLen = perBabCap - intro.length - 40;
          const start = Math.max(intro.length, bestPos - 260);
          excerpt = `${intro}\n...\n${text.slice(start, start + restLen)}`;
        } else {
          excerpt = text.slice(0, perBabCap);
        }
      }

      chunks.push(
        `[MATERI LINTAS MATKUL OTOMATIS: ${entry.matkul} · ${entry.badge ? `${entry.badge} — ` : ''}${entry.label}]\n${excerpt}`
      );
      usedChars += excerpt.length;
      materiSources.push({
        label: entry.label,
        matkul: entry.short,
        badge: entry.badge || (entry.mode === 'praktikum' ? 'Praktikum' : 'Materi'),
        kind: 'materi',
        to: entry.to,
      });
    }
  }

  // 3c. Sisipkan ringkasan multi-paragraf bila cocok dan masih ada ruang
  for (const { rec } of recallHits) {
    if (usedChars >= MAX_TOTAL_CHARS) break;
    const remaining = MAX_TOTAL_CHARS - usedChars;
    if (remaining < 450) break;
    const slice = rec.text.slice(0, Math.min(remaining, 1800));
    chunks.push(
      `[RINGKASAN MENGINGAT (${rec.short} · ${rec.id} · Buka di ${rec.to})]\n${slice}`
    );
    usedChars += slice.length;
  }

  // 4. Jadwal UAS nyata bila pengguna menanyakan tanggal/jam/sesi ujian
  if (asksAboutSchedule(qNorm)) {
    const schedLines = UAS_SUBJECTS.map((s) => {
      const s1 = s.sesi1Iso ? formatExamDate(s.sesi1Iso) : 'Menyusul';
      const s2 = s.sesi2Iso ? formatExamDate(s.sesi2Iso) : 'Menyusul';
      return `- ${s.short} (${s.name}): Sesi 1 (A/B) ${s1} | Sesi 2 (C/D) ${s2} → ${s.to}`;
    });
    chunks.push(`[JADWAL UAS RESMI FKEP 2026]\n${schedLines.join('\n')}`);
  }

  // 5. Tambahkan status Gizi Klinik jika fokus atau menyinggung Gizi Klinik
  if (topicScope === 'gizi-klinik' || mentionedSlugs.has('gizi-klinik')) {
    chunks.push(
      `[CATATAN GIZI KLINIK]\nModul bacaan Gizi Klinik di website memang masih tahap penyusunan (belum lengkap seperti Keperawatan), sementara bank latihan soal berkode tersedia di /quiziz/gizi-klinik (Ilmu Gizi 5 topik & ANFIS 7 bagian). Gunakan pencarian Google (googleSearch) untuk menjawab pertanyaan Gizi Klinik (ADIME/NCP, dietetik penyakit, perhitungan kebutuhan energi/zat gizi, TKPI/DBMP, PGS, label pangan) secara akurat!`
    );
  }

  // 6. Tambahkan katalog ringkas jika user menanyakan daftar matkul/fitur atau belum ada materi yang cocok
  if (asksAboutCatalog(qNorm) || chunks.length === 0) {
    chunks.push(`[KATALOG QUIZIZ]\n${CATALOG_TEXT}`);
  }

  // 6. Gabungkan sumber: halaman/tab aplikasi yang relevan + bab materi (tanpa duplikat URL)
  const mergedSources = [];
  const seenTo = new Set();
  const ordered = hasNavIntent
    ? [...pageMatches, ...materiSources]
    : [...materiSources, ...pageMatches];

  for (const src of ordered) {
    if (!src?.to || seenTo.has(src.to)) continue;
    seenTo.add(src.to);
    mergedSources.push(src);
    if (mergedSources.length >= 4) break;
  }

  return {
    materiText: chunks.join('\n\n'),
    pagesText,
    sources: mergedSources,
  };
}

/** Pembuat judul instan di sisi client sebelum server menyempurnakannya */
export function makeInstantTitle(message, fallbackMatkul = '') {
  const cleaned = String(message || '')
    .replace(/^(tolong|bantu|coba|jelasin|jelaskan|kasih|apa\s+itu|apa\s+sih|gimana|bagaimana|kenapa|mengapa|dong|ya|plis|please|pico|ai)\b[\s,:-]*/gi, '')
    .replace(/[?!.]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const base = cleaned || (fallbackMatkul ? `Tanya ${fallbackMatkul}` : 'Obrolan Baru');
  const words = base.split(' ').slice(0, 5).join(' ');
  const titled = words.charAt(0).toUpperCase() + words.slice(1);
  return titled.length > 38 ? `${titled.slice(0, 37).trim()}…` : titled;
}
