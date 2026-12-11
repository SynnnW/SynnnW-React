// src/data/quiziz/bahasaInggris/recallAndAgronursingDrills.js
// Bacaan Mengingat Sebelum Ujian (Quick Recall) + 35 Soal UAS Sulit Banget (Agronursing & Nursing English)
// + 3 Latihan Terfokus Agronursing (masing-masing 15 soal):
//   1) engDrillVerb15    — Latihan Verb Agronursing (15 Soal)
//   2) engDrillArrange15 — Latihan Menyusun Kata / Word Order Agronursing (15 Soal)
//   3) engDrillChoice15  — Latihan Memilih Kata / Word & Grammar Choice Agronursing (15 Soal)
//
// Standar ketat:
// - Bahasa soal & opsi konsisten memakai Bahasa Inggris klinis/agronursing (pembahasan jelas).
// - Soal 35 UAS singkat & padat (TANPA bacaan panjang), tingkat kesulitan sangat tinggi.
// - Kesetaraan panjang opsi A–D sangat ketat (sama rata, rasio <= 1.38) agar tidak mudah ditebak.
// - Setiap soal memiliki `materiTag` & `materiSub`.

export const ENG_QUICK_RECALL = {
  subject: 'Bahasa Inggris Keperawatan (Agronursing) — Bacaan Mengingat Sebelum UAS',
  subtitle:
    'Ringkasan cepat 7 pilar Grammar, Verb, Word Order, dan Kosakata Klinis Agronursing untuk mengingat rumus kunci dan jebakan ujian sebelum mengerjakan 35 soal sulit maupun 3 latihan 15 soal.',
  items: [
    {
      id: 'eng-combos',
      code: 'Materi 1 · Verb & Combos',
      title: '12 Grammar Combos & Bentuk Verb (V1–V5)',
      theory: 'Auxiliary + Main Verb Patterns',
      oneLiner:
        'Kunci cepat soal verb adalah mengunci pasangan wajibnya: modal selalu ketemu V1 murni, have/has/had selalu ketemu V3, dan be ketemu V-ing (aktif) atau V3 (pasif).',
      keyPoints: [
        'Modal + V1 Murni: can, could, must, should, may, might, will, would + V1 tanpa -s/-ed/-ing (atau modal + be + V3 untuk pasif).',
        'Perfect (have / has / had + V3): menyatakan aksi yang sudah terjadi atau berdampak sampai sekarang/masa lalu.',
        'Continuous (is / am / are / was / were + V-ing): aksi sedang berlangsung (aktif), sedangkan be + V3 berarti DI- (pasif).',
        'Perfect Passive (have / has / had + been + V3): "The pesticide wound has been irrigated" — jangan lupa "been"!',
        'V5 (V-s/es): hanya dipakai pada Simple Present untuk subjek tunggal orang ketiga (He/She/It/The farmer/A nurse).',
      ],
      examTrap:
        'Jangan terkecoh "to + V-ing"! Setelah "to" biasanya V1, KECUALI frasa preposisi seperti "be used to", "look forward to", "be accustomed to", dan "be exposed to" yang wajib diikuti Noun atau V-ing.',
    },
    {
      id: 'eng-sva',
      code: 'Materi 2 · SVA Traps',
      title: 'Subject–Verb Agreement & Jebakan Frasa "of"',
      theory: 'Singular vs Plural Subject Identification',
      oneLiner:
        'Verb selalu mengikuti INTI SUBJEK di depan preposisi ("of / with / along with / as well as"), bukan kata benda yang kebetulan paling dekat dengan verb.',
      keyPoints: [
        'The number of + Plural Noun → VERB TUNGGAL (is/has/was), sedangkan A number of + Plural Noun → VERB JAMAK (are/have/were).',
        'Each / Every / Either / Neither / Everyone / Much → selalu memakai VERB TUNGGAL.',
        'Neither A nor B & Either A or B: verb mengikuti subjek TERDEKAT (B).',
        'Subjek + along with / together with / as well as + B: verb mengikuti subjek PERTAMA (abaikan frasa sisipan).',
        'Uncountable Nursing Nouns: information, advice, equipment, research, PPE, data (umum tunggal di soal dasar) tidak pakai -s dan berverb tunggal.',
      ],
      examTrap:
        'Pada kalimat "The prevalence of pesticide burns among rural farmers ___ rising", inti subjeknya adalah "The prevalence" (tunggal → IS), bukan "farmers"!',
    },
    {
      id: 'eng-tenses-passive',
      code: 'Materi 3 · Tenses & Passive',
      title: 'Tenses Klinis, Time Markers & Passive Voice',
      theory: 'Timeline Sequence & Active–Passive Shift',
      oneLiner:
        'Tentukan dulu siapa pelaku aksinya (aktif vs pasif) dan penanda waktunya: Past Perfect selalu terjadi lebih dulu sebelum Past Simple.',
      keyPoints: [
        'Simple Past vs Present Perfect: ada waktu lampau spesifik (yesterday, last week, in 2023, two hours ago) → wajib V2 (was/were); ada since/for/already/yet/recently → have/has + V3.',
        'Past Perfect (had + V3) + before/by the time + Past Simple (V2): aksi pertama memakai had + V3, aksi kedua memakai V2.',
        'Reduced Relative Clause (Participle): "Farmers exposed to toxins" (pasif = V3, yang terpapar) vs "Nurses treating farmers" (aktif = V-ing, yang merawat).',
        'Causative Passive (have / get + Object + V3): "The farmer had his wound stitched" (menyuruh lukanya dijahit orang lain).',
        'Passive Reporting: "Organophosphates are known to cause..." atau "It is reported that...".',
      ],
      examTrap:
        'Kalimat dengan "for three days" bisa memakai Present Perfect (masih berlangsung sampai sekarang) ATAU Past Simple (sudah berhenti di masa lalu)—baca konteks kalimat keduanya!',
    },
    {
      id: 'eng-cond-subj',
      code: 'Materi 4 · Conditional & Subjunctive',
      title: 'Conditional, Inversion & Medical Subjunctive',
      theory: 'Hypothetical Logic & Formal Recommendation',
      oneLiner:
        'Pada saran/perintah formal medis (insist/recommend/vital that...), verb selalu kembali ke bentuk dasar (V1 / be + V3) tanpa -s, tanpa is/are, dan tanpa was/were.',
      keyPoints: [
        'Conditional Type 1–3: T1 (If V1, will V1), T2 (If V2/were, would V1), T3 (If had V3, would have V3), Mixed (If had V3, would V1 now).',
        'Conditional Inversion (tanpa "If"): Type 1 → "Should + S + V1", Type 2 → "Were + S + to V1 / Adj", Type 3 → "Had + S + V3".',
        'Subjunctive Verbs/Adjectives: insist, suggest, recommend, demand, require, vital, essential, imperative + that + S + (not) V1 / be + V3.',
        'Negative Inversion di awal kalimat: Rarely / Seldom / Never / Not only / Little / Hardly + Auxiliary (do/did/have/had/can) + Subject + Verb.',
        'Hardly / Scarcely ... when & No sooner ... than: pasangan kata penghubung wajib pada kalimat lampau cepat berurutan.',
      ],
      examTrap:
        '"The doctor insisted that the patient IS hydrated" SALAH! Dalam subjunctive wajib "be hydrated" (tanpa is/was/were dan tanpa -s pada verb aktif).',
    },
    {
      id: 'eng-clause-parallel',
      code: 'Materi 5 · Clause vs Phrase',
      title: 'Connectors, Clause vs Phrase & Parallelism',
      theory: 'Conjunction vs Preposition & Balanced Structure',
      oneLiner:
        'Bedakan penghubung yang butuh Kalimat lengkap (S + V) dengan preposisi yang hanya boleh diikuti Kata Benda / V-ing, serta samakan bentuk kata di kedua sisi konjungsi.',
      keyPoints: [
        'Kontras: Although / Even though / Though + S + V ↔ Despite / In spite of + Noun / V-ing (JANGAN pernah menulis "Despite of"!).',
        'Sebab: Because / Since / As + S + V ↔ Because of / Due to / Owing to + Noun / V-ing.',
        'Parallel Structure: elemen di sekitar "and, or, but, both...and, not only...but also" wajib setara (V-ing dengan V-ing, Noun dengan Noun, Adj dengan Adj).',
        'Relative Pronouns: who (orang-subjek), whom (orang-objek), whose (kepemilikan + noun), which (benda), where (tempat = in which).',
        'Word Family (Suffix): -tion/-ment/-ness/-ity (Noun), -ive/-al/-ous/-ic (Adjective), -ly (Adverb), -ize/-ate/-ify (Verb).',
      ],
      examTrap:
        'Cek apakah ada verb utama setelah koma! Jika sudah ada "Although" di depan, JANGAN tambahkan "but" di klausa kedua ("Although he was dizzy, he kept working" — tanpa "but").',
    },
    {
      id: 'eng-agro-vocab',
      code: 'Materi 6 · Agronursing Vocab',
      title: 'Kosakata Klinis & Preposisi Wajib Agronursing',
      theory: 'Rural Health, Farm Hazards & Clinical Collocations',
      oneLiner:
        'Hafalkan pasangan preposisi dan istilah klinis lahan pertanian: exposed to, allergic to, recover from, comply with, susceptible to, dan prevent ... from.',
      keyPoints: [
        'Hazard Pertanian: pesticide poisoning (keracunan pestisida), organophosphate toxicity, heatstroke/heat exhaustion, leptospirosis (kencing tikus sawah), contact dermatitis, musculoskeletal strain.',
        'Tindakan Perawat Agro: wound irrigation (irigasi luka), decontamination (dekontaminasi), protective gear / PPE (APD), rural home visit, health screening, rehydration therapy.',
        'Preposisi Klinis Wajib: exposed TO toxins, allergic TO pollen, susceptible TO infection, recover FROM heatstroke, comply/adhere WITH/TO therapy, refrain FROM spraying, suffer FROM dehydration.',
        'Collocations Tepat: administer medication, monitor vital signs, alleviate pain, assess symptoms, prevent contamination, sustain an injury.',
        'Pembeda Kata Mirip: affect (verb: memengaruhi) vs effect (noun: dampak); advise (verb) vs advice (noun); breathe (verb) vs breath (noun).',
      ],
      examTrap:
        'Jangan menukar "prevent + O + from + V-ing" dengan "prevent to"! Contoh benar: "Gloves prevent farmers from absorbing pesticides."',
    },
    {
      id: 'eng-order-reading',
      code: 'Materi 7 · Word Order & Reading',
      title: 'Menyusun Kata (Word Order), Indirect Question & T/F/NG',
      theory: 'Syntax Order, Embedded Questions & Academic Netiquette',
      oneLiner:
        'Susunan kalimat standar Inggris adalah S–V–O–Manner–Place–Time; pada pertanyaan tidak langsung, susunan kembali normal (S + V), bukan dibalik seperti pertanyaan biasa.',
      keyPoints: [
        'Urutan Dasar (SVOMPT): Subject + Verb + Object + Manner (cara) + Place (tempat) + Time (waktu). Contoh: "The nurse checked the farmer carefully at the clinic yesterday."',
        'Indirect / Embedded Question: "Could you tell me where the rural clinic is?" (Bukan "where is the rural clinic?").',
        'Adverb of Frequency (always, often, rarely, never): diletakkan SEBELUM verb utama ("Farmers rarely wear masks"), tetapi SETELAH to be ("The clinic is always open").',
        'False vs Not Given (Reading): FALSE = berlawanan langsung dengan teks; NOT GIVEN = informasinya tidak pernah disebut/tidak bisa disimpulkan dari teks.',
        'Netiquette Akademik: subjek email ringkas dan jelas, sapaan formal ("Dear Dr. ..."), isi sopan tanpa ALL CAPS, dan tanda tangan identitas lengkap.',
      ],
      examTrap:
        'Dalam soal menyusun kata, cek dua hal dulu: (1) apakah ini Indirect Question ("Do you know when he arrived?" bukan "when did he arrive?"), dan (2) posisi adverb (before main verb, after "be").',
    },
  ],
  cheatTableHead: ['Tipe Soal / Materi', 'Pemicu / Kata Kunci di Soal', 'Rumus Jawaban Cepat'],
  cheatTableRows: [
    ['Verb Combos', 'modal / have-has-had / to be / passive', 'Modal+V1 · Have+V3 · Be+V-ing (aktif) / Be+V3 (pasif)'],
    ['SVA & "of" Trap', 'The number of / A number of / as well as / neither-nor', 'The number→tunggal · A number→jamak · as well as→ikut subjek 1'],
    ['Subjunctive', 'insist / recommend / suggest / vital / essential + that', 'S + V1 murni (tanpa -s) atau S + be + V3 (tanpa is/was)'],
    ['Inversion', 'Had / Were / Should / Rarely / Not only di awal kalimat', 'Auxiliary + Subject + Verb (tanpa "If" untuk conditional)'],
    ['Clause vs Phrase', 'Although vs Despite · Because vs Because of', 'Although/Because + S+V · Despite/Because of + Noun/V-ing'],
    ['Preposisi Agro', 'exposed / allergic / recover / comply / prevent', 'exposed to · allergic to · recover from · comply with · prevent from'],
    ['Word Order', 'Could you tell me... / Manner-Place-Time / frequency', 'Indirect question pakai S+V biasa · Manner → Place → Time'],
  ],
};

// ══════════════════════════════════════════════════════════════════════════════
// 1. 35 SOAL UAS SULIT BANGET — BAHASA INGGRIS KEPERAWATAN & AGRONURSING
//    - Singkat, padat, TANPA bacaan panjang.
//    - Sangat menantang (HOTS grammar, inversion, subjunctive, nuances, clinical inference).
//    - 4 Opsi A–D dengan panjang SAMA RATA (rasio <= 1.35) & distribusi kunci seimbang [9,9,9,8].
// ══════════════════════════════════════════════════════════════════════════════
export const engUas35Hard = [
  // ── Materi 1: Advanced Verb Combos & Participles (Soal 1–5) ──
  {
    id: 1,
    materiTag: 'Materi 1 · Advanced Verb Combos',
    materiSub: 'Perfect Passive vs Active Verb Form',
    topic: 'Perfect Passive in Clinical Reporting',
    text: 'By the time the rural ambulance arrived at the plantation, the farmer’s contaminated clothing ___ safely by the community nurse.',
    options: [
      'has been removing',
      'had been removed',
      'was being removed',
      'would be removing',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPenanda waktu "By the time + Past Simple (arrived)" menuntut Past Perfect untuk aksi yang sudah tuntas sebelumnya, dan subjek "clothing" bersifat pasif (dilepas) → had been removed (had + been + V3).',
  },
  {
    id: 2,
    materiTag: 'Materi 1 · Advanced Verb Combos',
    materiSub: 'Be Used To + Gerund vs Used To + V1',
    topic: 'Gerund After Preposition "to"',
    text: 'After five years in rural agronursing outreach, Nurse Hana is fully accustomed to ___ early pesticide toxicity under dim lighting.',
    options: [
      'identifying acute signs',
      'identify acute signs',
      'identified acute signs',
      'be identified acutely',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nFrasa "be accustomed to" (sama seperti "be used to" dan "look forward to") menjadikan "to" sebagai preposisi sehingga wajib diikuti Gerund (V-ing) → identifying acute signs.',
  },
  {
    id: 3,
    materiTag: 'Materi 1 · Advanced Verb Combos',
    materiSub: 'Causative Passive Structure',
    topic: 'Causative Have + Object + V3',
    text: 'Following a deep sickle laceration during harvest, the farmworker immediately had his wound ___ at the village clinic.',
    options: [
      'was irrigated and sewn',
      'irrigating and suturing',
      'to irrigate and suture',
      'irrigated and sutured',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPola kausatif pasif adalah "have/get + Object (his wound) + V3" ketika subjek menerima tindakan dari orang lain → irrigated and sutured.',
  },
  {
    id: 4,
    materiTag: 'Materi 1 · Advanced Verb Combos',
    materiSub: 'Reduced Relative Clause (Passive Participle)',
    topic: 'Past Participle Phrase Modifier',
    text: 'Agricultural workers ___ to organophosphates without respirators face a sharply elevated risk of acute cholinergic crisis.',
    options: [
      'repeatedly exposing',
      'who repeatedly exposed',
      'repeatedly exposed',
      'are repeatedly exposed',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKalimat sudah memiliki verb utama "face". Klausa sifat "who are repeatedly exposed" dipersingkat menjadi Past Participle (V3) bermakna pasif ("yang terpapar") → repeatedly exposed.',
  },
  {
    id: 5,
    materiTag: 'Materi 1 · Advanced Verb Combos',
    materiSub: 'Modal Perfect Passive Deduction',
    topic: 'Modal + Have Been + V3',
    text: 'The pesticide canister was completely empty beside the unconscious grower; the toxic vapor ___ inhaled for nearly an hour.',
    options: [
      'should be being',
      'must have been',
      'might have being',
      'could had been',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nSimpulan logis kuat atas kejadian lampau dalam bentuk pasif (diikuti V3 "inhaled") memakai "must have been" (+ V3). Bentuk lain tidak gramatikal ("might have being", "could had been").',
  },

  // ── Materi 2: Subject–Verb Agreement & Quantifier Traps (Soal 6–10) ──
  {
    id: 6,
    materiTag: 'Materi 2 · SVA & Quantifier Traps',
    materiSub: 'The Number Of vs A Number Of',
    topic: 'The Number Of Singular Verb',
    text: 'The number of tobacco farmers reporting dermal rashes after humid spraying shifts ___ risen steadily over three seasons.',
    options: [
      'has continuously',
      'have been rapidly',
      'were noticeably',
      'are consistently',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\n"The number of + plural noun" berarti "jumlah dari..." (subjek tunggal), dan bertemu V3 "risen" serta "over three seasons" (Present Perfect) → has continuously (risen).',
  },
  {
    id: 7,
    materiTag: 'Materi 2 · SVA & Quantifier Traps',
    materiSub: 'Intervening Phrase "As Well As"',
    topic: 'Subject Preceding As Well As',
    text: 'The lead agronurse, as well as four village health cadres, ___ scheduled to audit pesticide storage sheds tomorrow morning.',
    options: [
      'have officially',
      'are officially',
      'were officially',
      'is officially',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nFrasa sisipan "as well as four village health cadres" tidak menjamakkan subjek utama. Verb tetap mengikuti subjek pertama ("The lead agronurse" = tunggal) untuk jadwal besok → is officially.',
  },
  {
    id: 8,
    materiTag: 'Materi 2 · SVA & Quantifier Traps',
    materiSub: 'Neither ... Nor Proximity Rule',
    topic: 'Correlative Conjunction SVA',
    text: 'Neither the expired chemical labels nor the torn rubber glove ___ sufficient protection during concentrated herbicide mixing.',
    options: [
      'provide reliable',
      'are providing true',
      'provides reliable',
      'have provided any',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPada "Neither A nor B", verb mengikuti subjek yang terdekat dengannya ("the torn rubber glove" = tunggal) untuk fakta umum → provides reliable.',
  },
  {
    id: 9,
    materiTag: 'Materi 2 · SVA & Quantifier Traps',
    materiSub: 'Prepositional Phrase Head Noun',
    topic: 'Complex Noun Phrase SVA',
    text: 'Each batch of serum samples collected from flooded rice fields ___ immediate refrigeration to preserve leptospiral antibodies.',
    options: [
      'require strict',
      'requires strict',
      'are requiring',
      'were requiring',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nInti subjek adalah "Each batch" (tunggal karena diawali "Each"), bukan "samples" atau "fields". Fakta prosedur lab memakai Simple Present tunggal → requires strict.',
  },
  {
    id: 10,
    materiTag: 'Materi 2 · SVA & Quantifier Traps',
    materiSub: 'Uncountable Clinical Nouns',
    topic: 'Equipment & Information Agreement',
    text: 'Crucial clinical equipment donated for rural heatstroke triage ___ calibrated weekly before every peak harvest month.',
    options: [
      'is routinely',
      'are routinely',
      'were routinely',
      'have routinely',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\n"Equipment" adalah uncountable noun (selalu tunggal) dan kalimat bersifat kebiasaan rutin ("weekly before every...") dalam bentuk pasif (+ V3 "calibrated") → is routinely.',
  },

  // ── Materi 3: Clinical Tenses, Aspect & Sequence (Soal 11–15) ──
  {
    id: 11,
    materiTag: 'Materi 3 · Tenses & Sequence',
    materiSub: 'Past Continuous Interrupted by Past Simple',
    topic: 'Simultaneous Clinical Events',
    text: 'While the nurse ___ the grower’s blood glucose at the field tent, another worker suddenly collapsed from severe heat exhaustion.',
    options: [
      'has been checking',
      'is carefully checking',
      'had carefully checked',
      'was carefully checking',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nAksi yang sedang berlangsung di masa lalu ("While...") lalu disela aksi singkat mendadak ("suddenly collapsed" = V2) memakai Past Continuous → was carefully checking.',
  },
  {
    id: 12,
    materiTag: 'Materi 3 · Tenses & Sequence',
    materiSub: 'Present Perfect Continuous Duration',
    topic: 'Ongoing Symptoms Since Morning',
    text: 'The elderly coffee picker ___ persistent calf cramps and blurred vision ever since he sprayed insecticide at dawn.',
    options: [
      'was experiencing very',
      'had been experiencing',
      'has been experiencing',
      'is experiencing since',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPenanda "ever since + Past Simple (sprayed)" untuk gejala yang dimulai tadi fajar dan masih berlanjut hingga sekarang menggunakan Present Perfect Continuous → has been experiencing.',
  },
  {
    id: 13,
    materiTag: 'Materi 3 · Tenses & Sequence',
    materiSub: 'Future Perfect Clinical Milestone',
    topic: 'By Next Month + Future Perfect',
    text: 'By the end of this harvest season, the agronursing team ___ over three hundred plantation families on safe chemical disposal.',
    options: [
      'will be training',
      'will have trained',
      'has been training',
      'had already trained',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\n"By the end of + waktu mendatang (this harvest season)" menandai aksi yang akan telah tuntas pada batas waktu tersebut → Future Perfect (will have + V3: will have trained).',
  },
  {
    id: 14,
    materiTag: 'Materi 3 · Tenses & Sequence',
    materiSub: 'Simple Past vs Present Perfect Trap',
    topic: 'Specific Past Time Marker',
    text: 'Three years ago, the district health office ___ mandatory cholinesterase screening for all seasonal greenhouse sprayers.',
    options: [
      'instituted a very',
      'has instituted a',
      'had instituted a',
      'was instituting a',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPenanda waktu lampau spesifik ("Three years ago") tanpa dua kejadian berurutan mewajibkan Simple Past (V2) murni, bukan Present Perfect → instituted a very.',
  },
  {
    id: 15,
    materiTag: 'Materi 3 · Tenses & Sequence',
    materiSub: 'Passive Reporting Infinitive',
    topic: 'Be Reported To Have + V3',
    text: 'Untreated paddy-field abrasions are widely documented ___ severe leptospirosis outbreaks following seasonal monsoon floods.',
    options: [
      'triggered sudden',
      'triggering sudden',
      'that trigger very',
      'to trigger sudden',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nStruktur passive reporting "Subject + be + V3 (documented/known/reported) + to + V1" menuntut to-infinitive → to trigger sudden.',
  },

  // ── Materi 4: Conditional, Inversion & Medical Subjunctive (Soal 16–21) ──
  {
    id: 16,
    materiTag: 'Materi 4 · Conditional & Subjunctive',
    materiSub: 'Medical Subjunctive Passive',
    topic: 'Vital That + S + Be + V3',
    text: 'In suspected organophosphate poisoning, toxicology guidelines stipulate that atropine ___ intravenously until bronchial secretions clear.',
    options: [
      'is administered promptly',
      'was administered swiftly',
      'be administered promptly',
      'will administer promptly',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKata kerja mandat "stipulate that..." memicu Subjunctive. Karena pasif (atropin diberikan), bentuk wajibnya adalah bare "be + V3" tanpa is/was/will → be administered promptly.',
  },
  {
    id: 17,
    materiTag: 'Materi 4 · Conditional & Subjunctive',
    materiSub: 'Mixed Conditional (Past Cause → Present Result)',
    topic: 'Third–Second Mixed Conditional',
    text: 'Had the farmer worn chemical-resistant boots yesterday, he ___ from painful necrotic blisters on both ankles today.',
    options: [
      'would not have suffered',
      'would not now suffer',
      'will not be suffering',
      'did not ever suffer',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nIni adalah Mixed Conditional: syarat lampau ("Had the farmer worn... yesterday" = Type 3 inversion) berdampak pada kondisi SEKARANG ("today") → would not + V1 (would not suffer).',
  },
  {
    id: 18,
    materiTag: 'Materi 4 · Conditional & Subjunctive',
    materiSub: 'Negative Inversion ("Not Only")',
    topic: 'Inversion After Not Only',
    text: 'Not only ___ the farmer’s airway promptly, but she also documented the exact pesticide brand for the emergency physician.',
    options: [
      'did the rural nurse secure',
      'the rural nurse secured',
      'was the rural nurse secure',
      'secured the rural nurse',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nKata negatif/restriktif di awal kalimat ("Not only...") mewajibkan inversi: Auxiliary + Subject + V1. Karena lampau ("documented") dan verb aktif ("secure") → did the rural nurse secure.',
  },
  {
    id: 19,
    materiTag: 'Materi 4 · Conditional & Subjunctive',
    materiSub: 'Conditional Type 1 Inversion ("Should")',
    topic: 'Formal Warning Inversion',
    text: '___ any dizziness or profuse sweating during midday harvesting, move immediately into the shade and drink oral electrolytes.',
    options: [
      'Had a worker felt',
      'If a worker will feel',
      'Were a worker feels',
      'Should a worker feel',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nInversi Conditional Type 1 ("If a worker should feel..." / saran klinis nyata disertai kalimat perintah "move immediately") memakai "Should + Subject + V1" → Should a worker feel.',
  },
  {
    id: 20,
    materiTag: 'Materi 4 · Conditional & Subjunctive',
    materiSub: 'Negative Subjunctive Active',
    topic: 'Recommend That + S + Not + V1',
    text: 'The occupational nurse strongly recommended that the convalescing grower ___ heavy fertilizer sacks until lumbar spasms resolve.',
    options: [
      'does not lift any',
      'did not lift some',
      'not lift any more',
      'will not lift any',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nBentuk negatif Subjunctive setelah "recommended that + Subject" cukup menggunakan "not + V1 murni" tanpa do/does/did/will → not lift any more.',
  },
  {
    id: 21,
    materiTag: 'Materi 4 · Conditional & Subjunctive',
    materiSub: 'Hardly ... When Inversion',
    topic: 'Correlative Time Inversion',
    text: 'Hardly had the mobile clinic opened its vaccination booth ___ dozens of plantation mothers queued with their toddlers.',
    options: [
      'than dozens of rural',
      'when dozens of rural',
      'before than all the',
      'while several eager',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPasangan korelatif baku adalah "Hardly / Scarcely ... WHEN" (sedangkan "No sooner ... THAN"). Maka pilihan yang tepat adalah when dozens of rural.',
  },

  // ── Materi 5: Clause vs Phrase, Connectors & Parallelism (Soal 22–26) ──
  {
    id: 22,
    materiTag: 'Materi 5 · Clause vs Phrase',
    materiSub: 'Despite + Noun Phrase vs Although + Clause',
    topic: 'Concessive Connector Choice',
    text: '___ clear multilingual warning pictograms on the bottle, several farmers still decanted toxic paraquat into drinking containers.',
    options: [
      'Despite the very',
      'In spite of having',
      'Although there were',
      'Even though with',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nBagian setelah rumpang adalah Noun Phrase ("clear multilingual warning pictograms on the bottle") tanpa verb utama. Hanya preposisi "Despite" (tanpa "of" dan tanpa S+V) yang cocok membentuk frasa utuh "Despite the very clear...".',
  },
  {
    id: 23,
    materiTag: 'Materi 5 · Clause vs Phrase',
    materiSub: 'Parallel Structure in Nursing Protocol',
    topic: 'Three-Item Parallel Verbs',
    text: 'Effective agronursing triage requires assessing airway patency, irrigating exposed skin, and ___ vital signs every fifteen minutes.',
    options: [
      'to monitor closely',
      'should monitor all',
      'closely monitored',
      'monitoring closely',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nHukum paralelisme menyamakan ketiga elemen objek "requires": assessing (V-ing), irrigating (V-ing), dan monitoring (V-ing) → monitoring closely.',
  },
  {
    id: 24,
    materiTag: 'Materi 5 · Clause vs Phrase',
    materiSub: 'Possessive Relative Pronoun ("Whose")',
    topic: 'Non-Defining Relative Clause',
    text: 'The rural midwife assisted a pregnant harvester ___ blood pressure had surged dangerously after six hours in direct sunlight.',
    options: [
      'whom elevated',
      'which systolic',
      'whose systolic',
      'who had high',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nDibutuhkan kata ganti milik untuk menghubungkan "a pregnant harvester" dengan "blood pressure" (tekanan darah miliknya) → whose systolic.',
  },
  {
    id: 25,
    materiTag: 'Materi 5 · Clause vs Phrase',
    materiSub: 'Preposition + Which vs Where Trap',
    topic: 'Formal Relative Clause with Preposition',
    text: 'The poorly ventilated warehouse ___ farmers stored open fungicide drums became the primary source of chronic respiratory irritation.',
    options: [
      'in where local',
      'in which local',
      'that inside all',
      'at that local',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKita boleh memakai "where" ATAU "in which", tetapi dilarang keras menggabungkan "in where" atau memakai "at that". Bentuk formal tepat adalah in which local.',
  },
  {
    id: 26,
    materiTag: 'Materi 5 · Clause vs Phrase',
    materiSub: 'So ... That vs Such ... That',
    topic: 'Cause-Effect Modifier Distinction',
    text: 'The afternoon humidity inside the plastic greenhouse was ___ that two novice workers fainted before completing their watering duties.',
    options: [
      'so oppressive',
      'such oppressive',
      'too oppressive',
      'very oppressive',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nStruktur sebelum "that" hanya berupa Adjective tunggal ("oppressive") tanpa kata benda di belakangnya → wajib "so + Adjective + that" (so oppressive), bukan "such" (butuh noun) atau "too" (berpasangan dengan "to").',
  },

  // ── Materi 6: Agronursing Vocabulary & Clinical Collocations (Soal 27–30) ──
  {
    id: 27,
    materiTag: 'Materi 6 · Agronursing Vocabulary',
    materiSub: 'Clinical Distinction: Affect vs Effect',
    topic: 'Confusable Medical Words',
    text: 'Chronic low-dose pesticide inhalation can adversely ___ peripheral nerve conduction even when no immediate dermal burns appear.',
    options: [
      'effect subtle',
      'defect subtle',
      'infect subtle',
      'affect subtle',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nSetelah modal "can" + adverb "adversely" dibutuhkan Verb (memengaruhi) → affect. "Effect" pada konteks ini umumnya noun (dampak), sedangkan "infect" berarti menginfeksi patogen.',
  },
  {
    id: 28,
    materiTag: 'Materi 6 · Agronursing Vocabulary',
    materiSub: 'Prevent + Object + From + V-ing',
    topic: 'Clinical Prevention Collocation',
    text: 'Wearing impermeable nitrile gloves during mixing prevents agricultural workers ___ concentrated liquid herbicides through cracked palms.',
    options: [
      'to absorb hazardous',
      'against absorb toxic',
      'from absorbing toxic',
      'of absorbing hazard',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKolokasi baku dalam Bahasa Inggris klinis adalah "prevent + someone + from + V-ing" → from absorbing toxic.',
  },
  {
    id: 29,
    materiTag: 'Materi 6 · Agronursing Vocabulary',
    materiSub: 'Preposition Precision: Susceptible To',
    topic: 'Vulnerability Terminology',
    text: 'Elderly rice farmers with poorly controlled diabetes are exceptionally susceptible ___ secondary bacterial cellulitis after minor mud scratches.',
    options: [
      'for developing',
      'to developing',
      'with developing',
      'from developing',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKata sifat "susceptible" (rentan) selalu berpasangan dengan preposisi "to" (+ Noun/V-ing) → to developing.',
  },
  {
    id: 30,
    materiTag: 'Materi 6 · Agronursing Vocabulary',
    materiSub: 'Precise Clinical Verb Collocation',
    topic: 'Alleviate vs Aggravate in Context',
    text: 'Wrapping a tight herbal poultice around an infected machete wound will likely ___ tissue necrosis rather than accelerate healing.',
    options: [
      'aggravate acute',
      'alleviate acute',
      'mitigate acute',
      'ameliorate rare',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nKonteks "rather than accelerate healing" menuntut verb bermakna "memperparah" → aggravate. Ketiga pilihan lain (alleviate, mitigate, ameliorate) bermakna meringankan/memperbaiki.',
  },

  // ── Materi 7: Word Order, Concise Inference & Netiquette (Soal 31–35) ──
  {
    id: 31,
    materiTag: 'Materi 7 · Word Order & Inference',
    materiSub: 'Embedded / Indirect Question Syntax',
    topic: 'Polite Clinical Inquiry Word Order',
    text: 'To obtain an accurate exposure timeline without alarming the family, which polite indirect question is grammatically correct?',
    options: [
      'Could you tell me when did your father spray the orchard?',
      'Could you tell me did your father spray the orchard when?',
      'Could you tell me when sprayed your father the orchard?',
      'Could you tell me when your father sprayed the orchard?',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPada pertanyaan tidak langsung ("Could you tell me..."), klausa tanya kembali ke urutan kalimat pernyataan normal (Wh-word + Subject + Verb) tanpa auxiliary "did" → when your father sprayed the orchard?',
  },
  {
    id: 32,
    materiTag: 'Materi 7 · Word Order & Inference',
    materiSub: 'Concise Clinical True / False / Not Given',
    topic: 'Distinguishing False vs Not Given',
    text: 'Brief note: "All 40 farmers attended the PPE workshop, yet only half adopted goggles due to lens fogging in humid fields." Statement: "The workshop failed to distribute free goggles to farmers." This statement is…',
    options: [
      'TRUE, because half of the farmers refused eye gear',
      'FALSE, because fogging proved goggles were absent',
      'NOT GIVEN, because free distribution is never stated',
      'TRUE, because humid fields prevented free handouts',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nCatatan hanya menyebut alasan tidak memakai kacamata adalah lensa berembun (fogging), dan tidak pernah menyebut apakah kacamata dibagikan gratis atau dibeli sendiri → NOT GIVEN.',
  },
  {
    id: 33,
    materiTag: 'Materi 7 · Word Order & Inference',
    materiSub: 'Concise Clinical Inference (HOTS)',
    topic: 'Drawing Valid Logical Conclusion',
    text: 'Brief note: "Unlike organophosphate poisoning, heat exhaustion rarely causes pinpoint pupils or excessive salivation, though both induce weakness and nausea." What can be strictly inferred?',
    options: [
      'Nausea alone confirms organophosphate exposure over heat stress',
      'Pinpoint pupils help differentiate toxin exposure from heat illness',
      'Heat exhaustion never produces weakness during midday farm work',
      'Excessive salivation is the earliest sign of mild dehydration',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKarena keduanya sama-sama memicu lemas dan mual, sedangkan pupil miosis (pinpoint pupils) dan hipersalivasi jarang pada heat exhaustion namun khas pada organofosfat, maka tanda pupil membantu membedakan keduanya.',
  },
  {
    id: 34,
    materiTag: 'Materi 7 · Word Order & Inference',
    materiSub: 'SVOMPT & Adverb Placement Precision',
    topic: 'Correct Clinical Sentence Order',
    text: 'Which sentence follows the most natural and grammatically accurate English word order (Manner–Place–Time)?',
    options: [
      'The nurse gently cleaned the wound at the clinic yesterday.',
      'The nurse cleaned yesterday at the clinic the wound gently.',
      'The nurse at the clinic cleaned gently yesterday the wound.',
      'The nurse cleaned the wound yesterday gently at the clinic.',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nUrutan baku keterangan dalam Bahasa Inggris adalah Manner (gently) → Place (at the clinic) → Time (yesterday), dengan objek langsung menempel pada verb ("cleaned the wound").',
  },
  {
    id: 35,
    materiTag: 'Materi 7 · Word Order & Inference',
    materiSub: 'Academic & Clinical Email Netiquette',
    topic: 'Professional Nursing Email Subject & Tone',
    text: 'A nursing student must email a clinical preceptor to reschedule a rural agronursing home visit due to a sudden fever. Which opening subject and salutation reflects proper professional netiquette?',
    options: [
      'Subject: URGENT RESCHEDULE!! | Hey Prof, I am sick today.',
      'Subject: (No Subject) | To whom it may concern, sorry.',
      'Subject: Need Help ASAP Please | Hi there, cannot come.',
      'Subject: Home Visit Reschedule Request | Dear Dr. Sari,',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nNetiquette profesional menghindari huruf kapital penuh (ALL CAPS), tanda seru berlebihan, subjek kosong, dan sapaan terlalu kasual. Subjek spesifik dan sapaan formal ("Dear Dr. Sari,") adalah standar akademik dan klinis.',
  },
];

// ══════════════════════════════════════════════════════════════════════════════
// 2. LATIHAN 1 (15 SOAL) — LATIHAN VERB AGRONURSING
//    Fokus murni pada kata kerja (V1–V5, tenses, passive, modal, SVA, gerund/infinitive)
//    dalam konteks keperawatan agronursing. Panjang opsi sama rata, kunci seimbang [4,4,4,3].
// ══════════════════════════════════════════════════════════════════════════════
export const engDrillVerb15 = [
  {
    id: 1,
    materiTag: 'Latihan Verb Agronursing · 1/15',
    materiSub: 'Simple Present (V5) — Kebiasaan Klinis',
    topic: '3rd Person Singular Verb (V5)',
    text: 'Every morning before harvest, the village nurse ___ the farmers’ blood pressure at the cooperative post.',
    options: ['check carefully', 'checks carefully', 'checking quickly', 'checked quickly'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nPenanda kebiasaan "Every morning" dengan subjek tunggal ("the village nurse") mewajibkan Simple Present V5 (+s) → checks carefully.',
  },
  {
    id: 2,
    materiTag: 'Latihan Verb Agronursing · 2/15',
    materiSub: 'Modal + V1 Murni',
    topic: 'Modal Auxiliary Obligation',
    text: 'Agricultural sprayers must ___ full waterproof gloves whenever they dilute liquid pesticides.',
    options: ['wear sturdy', 'wearing sturdy', 'wears sturdy', 'wore sturdy'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nSetelah modal auxiliary "must", kata kerja harus selalu dalam bentuk dasar V1 tanpa -s/-ing/-ed → wear sturdy.',
  },
  {
    id: 3,
    materiTag: 'Latihan Verb Agronursing · 3/15',
    materiSub: 'Present Continuous — Aksi Sedang Berlangsung',
    topic: 'To Be + V-ing Active',
    text: 'Look at the field station; the nursing students ___ oral rehydration solution to dehydrated tea pickers right now.',
    options: ['have distributed', 'is distributing', 'were distributed', 'are distributing'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPenanda "Look..." dan "right now" dengan subjek jamak aktif ("the nursing students") memakai Present Continuous → are distributing.',
  },
  {
    id: 4,
    materiTag: 'Latihan Verb Agronursing · 4/15',
    materiSub: 'Passive Voice (Simple Past)',
    topic: 'Was / Were + V3 Passive',
    text: 'Yesterday afternoon, two tobacco workers ___ to the district emergency room after inhaling toxic fumes.',
    options: ['rushed quickly', 'was rushed fast', 'were rushed fast', 'are rushing fast'],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPenanda lampau "Yesterday afternoon", subjek jamak ("two tobacco workers"), dan makna pasif (dilarikan) → were rushed fast.',
  },
  {
    id: 5,
    materiTag: 'Latihan Verb Agronursing · 5/15',
    materiSub: 'Present Perfect (Have / Has + V3)',
    topic: 'Action Completed With Present Relevance',
    text: 'The community nurse ___ already ___ three separate home visits to monitor the farmer’s tetanus recovery.',
    options: ['have / completed', 'has / completed', 'had / completing', 'is / completed'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nSubjek tunggal ("The community nurse") + "already" dalam konteks hasil sampai kini memakai Present Perfect → has / completed.',
  },
  {
    id: 6,
    materiTag: 'Latihan Verb Agronursing · 6/15',
    materiSub: 'Modal Passive (Should + Be + V3)',
    topic: 'Passive Safety Instruction',
    text: 'Empty insecticide bottles should never ___ to store drinking water for field workers.',
    options: ['be reused again', 'reusing again', 'been reused now', 'are reused now'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPola pasif dengan modal "should (never)" wajib berbentuk "be + V3" (tidak boleh digunakan ulang) → be reused again.',
  },
  {
    id: 7,
    materiTag: 'Latihan Verb Agronursing · 7/15',
    materiSub: 'Past Perfect (Had + V3) Urutan Waktu',
    topic: 'Earlier Past Clinical Action',
    text: 'The grower realized he ___ his respirator at home only after he started coughing in the orchard.',
    options: ['forgets easily', 'has forgotten', 'was forgetting', 'had forgotten'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nAksi melupakan masker terjadi lebih dulu sebelum ia menyadari ("realized" = V2) dan mulai batuk ("started" = V2) → Past Perfect (had forgotten).',
  },
  {
    id: 8,
    materiTag: 'Latihan Verb Agronursing · 8/15',
    materiSub: 'Gerund After Verb "Avoid"',
    topic: 'Verb + V-ing Pattern',
    text: 'Nurses advise farmers to avoid ___ pesticides against the wind during breezy mornings.',
    options: ['to spray toxic', 'sprayed toxic', 'spraying toxic', 'spray toxic'],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKata kerja "avoid" selalu diikuti langsung oleh Gerund (V-ing), bukan to-infinitive → spraying toxic.',
  },
  {
    id: 9,
    materiTag: 'Latihan Verb Agronursing · 9/15',
    materiSub: 'To-Infinitive After "Encourage + Object"',
    topic: 'Verb + Object + To V1',
    text: 'During rural health counseling, the nurse encouraged the elderly farmer ___ shaded rest breaks every hour.',
    options: ['taking regular', 'to take regular', 'took regular', 'takes regular'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nStruktur baku kata kerja "encourage / advise / remind + someone + to + V1" → to take regular.',
  },
  {
    id: 10,
    materiTag: 'Latihan Verb Agronursing · 10/15',
    materiSub: 'Subject–Verb Agreement ("The Number Of")',
    topic: 'Singular Verb With The Number Of',
    text: 'The number of leptospirosis cases in flooded farming villages ___ dropped sharply since boot distribution began.',
    options: ['has noticeably', 'have noticeably', 'are noticeably', 'were noticeably'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\n"The number of..." selalu bersubjek tunggal, dan penanda "since..." menuntut Present Perfect (+ V3 "dropped") → has noticeably.',
  },
  {
    id: 11,
    materiTag: 'Latihan Verb Agronursing · 11/15',
    materiSub: 'Subject–Verb Agreement ("A Number Of")',
    topic: 'Plural Verb With A Number Of',
    text: 'A number of seasonal sugarcane cutters ___ currently experiencing lower back pain from improper lifting.',
    options: ['is currently', 'has currently', 'was currently', 'are currently'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\n"A number of + plural noun" bermakna "sejumlah/beberapa" (jamak) sehingga memakai verb jamak Present Continuous → are currently.',
  },
  {
    id: 12,
    materiTag: 'Latihan Verb Agronursing · 12/15',
    materiSub: 'Present Perfect Passive (Have/Has Been + V3)',
    topic: 'Passive With Already/Recently',
    text: 'All contaminated farm tools ___ thoroughly ___ with soap and clean water since the chemical spill.',
    options: ['were / being wash', 'has / been washed', 'have / been washed', 'are / been washed'],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nSubjek jamak ("All contaminated farm tools") + "since..." + makna pasif (telah dicuci) memakai Present Perfect Passive → have / been washed.',
  },
  {
    id: 13,
    materiTag: 'Latihan Verb Agronursing · 13/15',
    materiSub: 'Subjunctive Verb After "Suggest That"',
    topic: 'Bare Infinitive Subjunctive',
    text: 'The agronursing supervisor suggested that every new intern ___ the local dialect before home visits.',
    options: ['practices basic', 'practice basic', 'practiced basic', 'practicing basic'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nSetelah "suggested that + Subject", kata kerja memakai bentuk dasar Subjunctive (V1 murni tanpa -s) meskipun subjeknya tunggal → practice basic.',
  },
  {
    id: 14,
    materiTag: 'Latihan Verb Agronursing · 14/15',
    materiSub: 'Conditional Type 2 Hypothetical Verb',
    topic: 'If + V2 / Were, Would + V1',
    text: 'If the plantation clinic ___ more portable cooling vests, workers would recover from heat stress much faster.',
    options: ['had enough', 'has enough', 'have enough', 'will have'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nKlausa utama memakai "would recover" (Conditional Type 2), sehingga klausa "If" wajib memakai Past Simple (V2) → had enough.',
  },
  {
    id: 15,
    materiTag: 'Latihan Verb Agronursing · 15/15',
    materiSub: 'Causative Active ("Make + Object + V1")',
    topic: 'Bare Infinitive After Make',
    text: 'Excessive midday sunlight and poor hydration can make a healthy harvester ___ dizzy within minutes.',
    options: ['feeling very', 'to feel very', 'felt sudden', 'feel sudden'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nKata kerja kausatif "make + Object (a healthy harvester)" selalu diikuti V1 murni (bare infinitive) tanpa "to" → feel sudden.',
  },
];

// ══════════════════════════════════════════════════════════════════════════════
// 3. LATIHAN 2 (15 SOAL) — LATIHAN MENYUSUN KATA (WORD ORDER) AGRONURSING
//    Menyusun potongan kata acak menjadi kalimat klinis Agronursing yang benar.
//    Semua 4 opsi menggunakan himpunan kata yang sama → panjang hampir identik (1.00–1.05)!
// ══════════════════════════════════════════════════════════════════════════════
export const engDrillArrange15 = [
  {
    id: 1,
    materiTag: 'Latihan Menyusun Kata · 1/15',
    materiSub: 'Urutan Dasar S–V–O–Manner–Place–Time',
    topic: 'SVOMPT Clinical Sentence',
    text: 'Arrange these words into a grammatically correct agronursing sentence:\n[ the nurse / the wound / carefully / at the clinic / dressed / yesterday ]',
    options: [
      'The nurse carefully at the clinic dressed yesterday the wound.',
      'The nurse dressed the wound carefully at the clinic yesterday.',
      'The nurse dressed yesterday carefully the wound at the clinic.',
      'The nurse at the clinic yesterday carefully dressed the wound.',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nUrutan standar bahasa Inggris adalah Subject (The nurse) + Verb (dressed) + Object (the wound) + Manner (carefully) + Place (at the clinic) + Time (yesterday).',
  },
  {
    id: 2,
    materiTag: 'Latihan Menyusun Kata · 2/15',
    materiSub: 'Adverb of Frequency Sebelum Verb Utama',
    topic: 'Frequency Adverb Placement',
    text: 'Arrange these chunks correctly:\n[ farmers / protective masks / rarely / in humid weather / wear ]',
    options: [
      'Farmers rarely wear protective masks in humid weather.',
      'Farmers wear protective masks in humid weather rarely.',
      'Rarely farmers wear protective masks in humid weather.',
      'Farmers wear rarely protective masks in humid weather.',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nAdverb of frequency ("rarely") diletakkan SEBELUM verb utama ("wear"). Bila diletakkan di awal kalimat, ia wajib memicu inversi ("Rarely do farmers wear..."), bukan langsung subjek.',
  },
  {
    id: 3,
    materiTag: 'Latihan Menyusun Kata · 3/15',
    materiSub: 'Indirect Question (Pertanyaan Sopan Klinis)',
    topic: 'Embedded Question Word Order',
    text: 'Arrange these chunks into a polite indirect question:\n[ could you tell me / the nearest / is / health post / where ]',
    options: [
      'Could you tell me where is the nearest health post?',
      'Could you tell me the nearest health post where is?',
      'Could you tell me is where the nearest health post?',
      'Could you tell me where the nearest health post is?',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nPada indirect question ("Could you tell me..."), urutan klausa tanya kembali normal: Wh-word (where) + Subject (the nearest health post) + Verb (is).',
  },
  {
    id: 4,
    materiTag: 'Latihan Menyusun Kata · 4/15',
    materiSub: 'Kalimat Pasif dengan Modal (Modal + Be + V3)',
    topic: 'Passive Safety Order',
    text: 'Arrange these chunks into a correct passive safety rule:\n[ must / contaminated / immediately / be washed / skin ]',
    options: [
      'Skin contaminated be must washed immediately.',
      'Contaminated skin must immediately washed be.',
      'Contaminated skin must be washed immediately.',
      'Must contaminated skin be immediately washed.',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nFrasa subjek "Contaminated skin" + modal pasif "must be washed" + keterangan waktu "immediately".',
  },
  {
    id: 5,
    materiTag: 'Latihan Menyusun Kata · 5/15',
    materiSub: 'Urutan Kata Sifat (Adjective Order)',
    topic: 'Opinion–Size–Material–Noun Order',
    text: 'Arrange these words into a natural noun phrase sentence:\n[ wears / thick / black / rubber / the farmer / boots ]',
    options: [
      'The farmer wears rubber black thick boots.',
      'The farmer wears thick black rubber boots.',
      'The farmer wears black thick rubber boots.',
      'The farmer wears thick rubber black boots.',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nUrutan adjective baku (OSASCOMP): Size/Thickness (thick) → Color (black) → Material (rubber) → Noun (boots).',
  },
  {
    id: 6,
    materiTag: 'Latihan Menyusun Kata · 6/15',
    materiSub: 'Adverb of Frequency Setelah "To Be"',
    topic: 'To Be + Frequency Adverb',
    text: 'Arrange these chunks accurately:\n[ ready / the rural ambulance / is / for emergencies / always ]',
    options: [
      'The rural ambulance is always ready for emergencies.',
      'The rural ambulance is ready always for emergencies.',
      'The rural ambulance always is ready for emergencies.',
      'Always the rural ambulance is ready for emergencies.',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nBerbeda dari verb biasa, adverb of frequency ("always") diletakkan SETELAH "to be" ("is") dan sebelum adjective ("ready").',
  },
  {
    id: 7,
    materiTag: 'Latihan Menyusun Kata · 7/15',
    materiSub: 'Infinitive of Purpose (Tujuan Tindakan)',
    topic: 'Action + To-Infinitive Purpose',
    text: 'Arrange these chunks into a clear nursing instruction:\n[ drink / water / to prevent / workers / heatstroke / should / clean ]',
    options: [
      'Clean water workers should drink to prevent heatstroke.',
      'Workers should to prevent heatstroke drink clean water.',
      'Workers drink should clean water to prevent heatstroke.',
      'Workers should drink clean water to prevent heatstroke.',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nStruktur logis: Subject (Workers) + Modal+V1 (should drink) + Object (clean water) + Purpose (to prevent heatstroke).',
  },
  {
    id: 8,
    materiTag: 'Latihan Menyusun Kata · 8/15',
    materiSub: 'Kalimat Negatif Present Perfect',
    topic: 'Has Not + V3 + Yet Order',
    text: 'Arrange these chunks accurately:\n[ received / the grower / yet / his / has not / vaccine ]',
    options: [
      'The grower yet has not received his vaccine.',
      'The grower has received not his vaccine yet.',
      'The grower has not received his vaccine yet.',
      'The grower has not yet his vaccine received.',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nBentuk negatif Present Perfect adalah Subject + has not + V3 (received) + Object (his vaccine) + yet di akhir kalimat.',
  },
  {
    id: 9,
    materiTag: 'Latihan Menyusun Kata · 9/15',
    materiSub: 'Klausa Relatif ("Who") Orang',
    topic: 'Defining Relative Clause Order',
    text: 'Arrange these chunks into one cohesive sentence:\n[ the nurse / the farmer / who / examined / fainted / in the field ]',
    options: [
      'The nurse who examined the farmer fainted in the field.',
      'The nurse examined the farmer who fainted in the field.',
      'The nurse examined who the farmer fainted in the field.',
      'The farmer examined the nurse fainted who in the field.',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\n"who fainted in the field" menerangkan "the farmer" sehingga harus menempel tepat di belakang "the farmer": The nurse examined the farmer who fainted in the field.',
  },
  {
    id: 10,
    materiTag: 'Latihan Menyusun Kata · 10/15',
    materiSub: 'Negative Inversion ("Never")',
    topic: 'Never + Have + S + V3',
    text: 'Arrange these chunks into a formal inverted sentence:\n[ never / such / seen / severe / have / pesticide burns / we ]',
    options: [
      'Never have we seen such severe pesticide burns.',
      'Never we have seen such severe pesticide burns.',
      'Never seen have we such severe pesticide burns.',
      'Have never we seen such severe pesticide burns.',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nSaat "Never" diletakkan di awal kalimat untuk penekanan, wajib terjadi inversi: Never + Auxiliary (have) + Subject (we) + V3 (seen) + Object.',
  },
  {
    id: 11,
    materiTag: 'Latihan Menyusun Kata · 11/15',
    materiSub: 'Imperative Negative (Larangan Klinis)',
    topic: 'Do Not + V1 Clinical Warning',
    text: 'Arrange these chunks into a safe first-aid warning:\n[ mud / apply / do not / an open / to / wound / herbal ]',
    options: [
      'Apply do not herbal mud to an open wound.',
      'Not do apply herbal mud to an open wound.',
      'Do apply not to an open wound herbal mud.',
      'Do not apply herbal mud to an open wound.',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nKalimat larangan baku selalu diawali "Do not + V1 (apply)" diikuti objek (herbal mud) dan tujuan preposisi (to an open wound).',
  },
  {
    id: 12,
    materiTag: 'Latihan Menyusun Kata · 12/15',
    materiSub: 'Kalimat Pertanyaan Past Simple',
    topic: 'Wh-Question Auxiliary Order',
    text: 'Arrange these chunks into a direct triage question:\n[ start / when / the calf / did / severe / pain ]',
    options: [
      'When the severe calf pain did start?',
      'When did start the severe calf pain?',
      'When did the severe calf pain start?',
      'Did when the severe calf pain start?',
    ],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nPertanyaan langsung lampau mengikuti rumus Wh-word (When) + did + Subject (the severe calf pain) + V1 (start).',
  },
  {
    id: 13,
    materiTag: 'Latihan Menyusun Kata · 13/15',
    materiSub: 'Klausa Waktu ("Before + V-ing")',
    topic: 'Participial Time Clause Order',
    text: 'Arrange these chunks accurately:\n[ wash / before / thoroughly / eating / farmers / must / their hands ]',
    options: [
      'Farmers before eating thoroughly must wash their hands.',
      'Before eating, farmers must wash their hands thoroughly.',
      'Before eating must farmers thoroughly wash their hands.',
      'Farmers must thoroughly their hands wash before eating.',
    ],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKlausa waktu ringkas "Before eating," di awal diikuti kalimat utama baku S (farmers) + Modal+V1 (must wash) + O (their hands) + Manner (thoroughly).',
  },
  {
    id: 14,
    materiTag: 'Latihan Menyusun Kata · 14/15',
    materiSub: 'Struktur "It Is Essential To + V1"',
    topic: 'Dummy Subject "It" Clinical Advice',
    text: 'Arrange these chunks accurately:\n[ to monitor / is / after / vital signs / pesticide exposure / it / essential ]',
    options: [
      'It is essential to monitor vital signs after pesticide exposure.',
      'It essential is after pesticide exposure to monitor vital signs.',
      'Essential it is to monitor after pesticide exposure vital signs.',
      'It is to monitor essential vital signs after pesticide exposure.',
    ],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nPola formal rekomendasi klinis adalah "It is + Adjective (essential) + to + V1 (to monitor) + Object + Time phrase".',
  },
  {
    id: 15,
    materiTag: 'Latihan Menyusun Kata · 15/15',
    materiSub: 'Conditional Inversion Type 3 ("Had")',
    topic: 'Had + S + V3 Clause Order',
    text: 'Arrange these chunks into a correct inverted conditional:\n[ worn / boots / the farmer / had / prevented / infection / been / would have ]',
    options: [
      'Would have infection been prevented, had the farmer worn boots.',
      'The farmer had worn boots, infection would have been prevented.',
      'Had worn the farmer boots, infection would have prevented been.',
      'Had the farmer worn boots, infection would have been prevented.',
    ],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nInversi Conditional Type 3 menempatkan "Had + Subject (the farmer) + V3 (worn) + Object (boots)," diikuti klausa hasil pasif "infection would have been prevented."',
  },
];

// ══════════════════════════════════════════════════════════════════════════════
// 4. LATIHAN 3 (15 SOAL) — LATIHAN MEMILIH KATA (WORD & GRAMMAR CHOICE) AGRONURSING
//    Fokus pada pemilihan istilah klinis agronursing, preposisi wajib, word family,
//    dan penghubung kalimat. Panjang opsi A–D SAMA RATA, distribusi kunci [4,4,4,3].
// ══════════════════════════════════════════════════════════════════════════════
export const engDrillChoice15 = [
  {
    id: 1,
    materiTag: 'Latihan Memilih Kata · 1/15',
    materiSub: 'Preposisi Klinis ("Exposed To")',
    topic: 'Preposition After Exposed',
    text: 'Greenhouse workers who are repeatedly exposed ___ mist require periodic pulmonary checkups.',
    options: ['with fungicide', 'to fungicide', 'into fungicide', 'from fungicide'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nKata sifat "exposed" (terpapar) selalu berpasangan dengan preposisi "to" → exposed to fungicide mist.',
  },
  {
    id: 2,
    materiTag: 'Latihan Memilih Kata · 2/15',
    materiSub: 'Preposisi Pemulihan ("Recover From")',
    topic: 'Preposition After Recover',
    text: 'With prompt intravenous fluids, the rice farmer recovered rapidly ___ severe midday heat exhaustion.',
    options: ['from', 'over', 'with', 'into'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nVerb "recover" (pulih dari suatu penyakit/kondisi) selalu berpasangan dengan preposisi "from".',
  },
  {
    id: 3,
    materiTag: 'Latihan Memilih Kata · 3/15',
    materiSub: 'Kosakata Klinis Agronursing',
    topic: 'Choosing Exact Preventive Term',
    text: 'Immediate skin ___ with running water and soap is the first nursing priority after liquid pesticide spills.',
    options: ['hospitalization', 'rehabilitation', 'immunization', 'decontamination'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\n"Decontamination" (dekontaminasi) adalah pembersihan zat kimia/racun dari kulit secara segera untuk menghentikan penyerapan toksin.',
  },
  {
    id: 4,
    materiTag: 'Latihan Memilih Kata · 4/15',
    materiSub: 'Word Family (Noun vs Verb vs Adjective)',
    topic: 'Choosing Noun After Preposition',
    text: 'Proper lumbar posture during sugarcane harvesting reduces the likelihood of chronic spinal ___.',
    options: ['injuring', 'injured', 'injury', 'injure'],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nSetelah kata sifat "chronic spinal", dibutuhkan kata benda (Noun) sebagai inti frasa → injury.',
  },
  {
    id: 5,
    materiTag: 'Latihan Memilih Kata · 5/15',
    materiSub: 'Preposisi Alergi ("Allergic To")',
    topic: 'Allergy Preposition',
    text: 'Before applying any topical ointment, always ask whether the plantation worker is allergic ___ specific plant resins.',
    options: ['by', 'to', 'at', 'of'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nAdjective "allergic" selalu berpasangan dengan preposisi "to" → allergic to specific plant resins.',
  },
  {
    id: 6,
    materiTag: 'Latihan Memilih Kata · 6/15',
    materiSub: 'Penghubung Sebab (Because Of vs Because)',
    topic: 'Preposition vs Conjunction of Cause',
    text: 'The rural vaccination outreach was postponed until Thursday ___ heavy monsoon flooding along the village road.',
    options: ['because of', 'because as', 'although a', 'even if of'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nSetelah rumpang berupa Noun Phrase ("heavy monsoon flooding...") tanpa verb, sehingga wajib memakai preposisi sebab → because of.',
  },
  {
    id: 7,
    materiTag: 'Latihan Memilih Kata · 7/15',
    materiSub: 'Pembeda Kata Mirip (Advise vs Advice)',
    topic: 'Noun vs Verb Choice',
    text: 'The community nurse gave practical ___ on how to store herbicides safely away from children’s reach.',
    options: ['advise', 'adviser', 'advised', 'advice'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nSetelah "gave practical..." dibutuhkan kata benda tak terhitung (nasihat) → advice (dengan c). "Advise" (dengan s) adalah kata kerja.',
  },
  {
    id: 8,
    materiTag: 'Latihan Memilih Kata · 8/15',
    materiSub: 'Kolokasi Tindakan Perawat ("Administer")',
    topic: 'Clinical Medication Verb',
    text: 'Following the physician’s standing order, the emergency nurse prepared to ___ intravenous atropine promptly.',
    options: ['negotiate', 'manufacture', 'administer', 'cultivate'],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nKolokasi keperawatan baku untuk memberikan obat/terapi kepada pasien adalah "administer medication/atropine".',
  },
  {
    id: 9,
    materiTag: 'Latihan Memilih Kata · 9/15',
    materiSub: 'Preposisi Kepatuhan ("Comply With")',
    topic: 'Adherence Preposition',
    text: 'Visual pictograms help elderly farmers comply ___ complex antibiotic schedules after farm-related infections.',
    options: ['onto', 'with', 'from', 'over'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nVerb "comply" (mematuhi aturan/jadwal pengobatan) selalu berpasangan dengan preposisi "with" (sedangkan "adhere" memakai "to").',
  },
  {
    id: 10,
    materiTag: 'Latihan Memilih Kata · 10/15',
    materiSub: 'Pembeda Kata Mirip (Breathe vs Breath)',
    topic: 'Verb vs Noun After Modal',
    text: 'Because the sprayer felt chest tightness, he stepped outside the greenhouse to ___ air slowly.',
    options: ['breathe fresh', 'breath fresh', 'breathed fresh', 'breathing fresh'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nSetelah "to" (to-infinitive) dibutuhkan Verb V1 (bernapas) → breathe (dengan e). "Breath" tanpa e adalah kata benda (napas).',
  },
  {
    id: 11,
    materiTag: 'Latihan Memilih Kata · 11/15',
    materiSub: 'Penghubung Kontras (Although vs Despite)',
    topic: 'Contrast Conjunction + Clause',
    text: '___ the midday temperature exceeded thirty-eight degrees, several harvesters refused to pause for water breaks.',
    options: ['Without', 'Despite', 'Because', 'Although'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nKlausa setelah rumpang lengkap (Subject "the midday temperature" + Verb "exceeded") dan bermakna kontras → Although.',
  },
  {
    id: 12,
    materiTag: 'Latihan Memilih Kata · 12/15',
    materiSub: 'Word Family (Adverb Modifier)',
    topic: 'Adverb Modifying Verb',
    text: 'The triage nurse assessed the poisoned worker’s pupil size ___ before initiating airway suctioning.',
    options: ['careful', 'careless', 'carefully', 'caringly'],
    correct: 2,
    explanation:
      'PEMBAHASAN:\nUntuk menerangkan cara melakukan verb "assessed" dibutuhkan Adverb bermakna positif/teliti → carefully.',
  },
  {
    id: 13,
    materiTag: 'Latihan Memilih Kata · 13/15',
    materiSub: 'Istilah Klinis Agronursing (Dehydration)',
    topic: 'Choosing Accurate Clinical Condition',
    text: 'Dark urine, dry mucous membranes, and rapid pulse among field workers are classic signs of acute ___.',
    options: ['vaccination', 'dehydration', 'fermentation', 'ventilation'],
    correct: 1,
    explanation:
      'PEMBAHASAN:\nUrin pekat, mukosa kering, dan nadi cepat pada pekerja ladang merupakan tanda klasik "dehydration" (dehidrasi).',
  },
  {
    id: 14,
    materiTag: 'Latihan Memilih Kata · 14/15',
    materiSub: 'Kolokasi Pencegahan ("Refrain From")',
    topic: 'Preposition After Refrain',
    text: 'Posters at the village cooperative remind sprayers to refrain ___ smoking or eating before washing their hands.',
    options: ['from', 'with', 'into', 'onto'],
    correct: 0,
    explanation:
      'PEMBAHASAN:\nVerb "refrain" (menahan diri dari melakukan sesuatu) selalu berpasangan dengan preposisi "from" (+ V-ing).',
  },
  {
    id: 15,
    materiTag: 'Latihan Memilih Kata · 15/15',
    materiSub: 'Kosakata Kolokasi Tanda Klinis',
    topic: 'Exact Verb With "An Injury"',
    text: 'A rubber tapper who slips on wet mud may ___ a deep ankle sprain requiring immobilization and elevation.',
    options: ['harvest', 'persuade', 'compose', 'sustain'],
    correct: 3,
    explanation:
      'PEMBAHASAN:\nKolokasi klinis baku dalam bahasa Inggris untuk mengalami cedera/luka adalah "sustain an injury / a sprain / a fracture".',
  },
];
