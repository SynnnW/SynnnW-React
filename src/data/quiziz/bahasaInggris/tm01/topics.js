// Daftar topik materi Bahasa Inggris (KKA1105): Grammar & Combos, General Academic / Non-FKEP, Vocabulary, serta Reading, Netiquette & RTM.
// Semua id topik lama dipertahankan agar progres belajar dan tautan lama tetap kompatibel.
export const topics = [
  {
    category: 'GRAMMAR & COMBO RULES', icon: '✍️', color: '#8b5cf6',
    topics: [
      { id: 'grammar-combos', label: 'Kamus Combo Grammar & Error Analysis', tm: 'Inti Kelas' },
      { id: 'tenses',         label: 'Tenses (Simple Present – Future Perf.)', tm: 'TM 1' },
      { id: 'verbforms',      label: 'Verb Forms V1–V5',                       tm: 'TM 1' },
      { id: 'modal',          label: 'Modal Verbs',                            tm: 'TM 2' },
      { id: 'sva',            label: 'Subject-Verb Agreement & Jebakan "Of"',  tm: 'TM 2' },
      { id: 'conditional',    label: 'Conditional Sentences & Inversi Had',    tm: 'TM 3' },
      { id: 'passive',        label: 'Passive Voice (Active -> Passive)',      tm: 'TM 3' },
      { id: 'gerund',         label: 'Gerund (V-ing) vs Infinitive (to + V1)', tm: 'TM 4' },
      { id: 'relative',       label: 'Relative Pronouns (Who / Which / Whose)',tm: 'TM 4' },
      { id: 'subjunctive',    label: 'Subjunctive Mood (Insist/Require + V1)', tm: 'TM 5' },
      { id: 'comparative',    label: 'Comparative & Double Comparative',       tm: 'TM 5' },
      { id: 'preposition',    label: 'Prepositions & Clause vs Phrase',        tm: 'TM 6' },
    ],
  },
  {
    category: 'GENERAL ACADEMIC & NON-FKEP', icon: '🌐', color: '#0ea5e9',
    topics: [
      { id: 'nonfkep-campus',          label: 'Student Organizations & Exchange Program', tm: 'Non-FKEP' },
      { id: 'nonfkep-listening',       label: 'Academic Listening & Campus Note-Taking',tm: 'Non-FKEP' },
      { id: 'nonfkep-general-grammar', label: 'Word Families, Uncountable & Writing',   tm: 'Non-FKEP' },
    ],
  },
  {
    category: 'VOCABULARY', icon: '📖', color: '#10b981',
    topics: [
      { id: 'vocab-campus',  label: 'Campus Life & Student Orgs',       tm: 'TM 1' },
      { id: 'vocab-tech',    label: 'Technology, AI & Digital Ethics',  tm: 'TM 2' },
      { id: 'vocab-env',     label: 'Environment & Sustainable Living', tm: 'TM 3' },
      { id: 'vocab-nursing', label: 'Nursing & Agronursing',            tm: 'TM 4–7' },
    ],
  },
  {
    category: 'READING, NETIQUETTE & RTM', icon: '📚', color: '#a78bfa',
    topics: [
      { id: 'reading-tfng-headings', label: 'Matching Headings, T/F/NG & Netiquette', tm: 'Reading PDF' },
      { id: 'rtm-projects',          label: 'Panduan RTM 1–3 & Rubrik Penilaian',     tm: 'RTM 1–3' },
      { id: 'reading-short',         label: 'Short Text Strategy',                    tm: 'TM 6' },
      { id: 'reading-long',          label: 'Long Text Strategy',                     tm: 'TM 7' },
      { id: 'reading-dina',          label: 'Contoh Long Text & Analisis',            tm: 'TM 7' },
      { id: 'reading-practice',      label: 'Latihan Membaca (50 Contoh Soal)',       tm: 'TM 6–7' },
    ],
  },
];
