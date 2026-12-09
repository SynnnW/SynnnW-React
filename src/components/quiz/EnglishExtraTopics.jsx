// src/components/quiz/EnglishExtraTopics.jsx
// Modul topik Bahasa Inggris tambahan: Kamus Combo Grammar & Error Analysis,
// Materi Non-FKEP (Student Organizations Kate Zydor, Exchange Program Grace Brennan,
// British Council Listening Note-Taking, Word Families & General Writing), Netiquette AACN, dan RTM 1–3.
import { useMemo, useState } from 'react';
import { shuffleQuestionOptions } from '../../lib/shuffleQuizOptions';
import {
  GrammarComboMachineSvg,
  NetiquetteFlowSvg,
  ReadingLogicTreeSvg,
  RtmRubricBlueprintSvg,
  SvaSplitTrackSvg,
} from './EnglishGrammarSvg';

function MiniDrill({ num, question, options, correctIdx, explanation }) {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [seed, setSeed] = useState(0);

  const shuffled = useMemo(() => {
    void seed;
    return shuffleQuestionOptions({ options, correctIndex: correctIdx }).question;
  }, [options, correctIdx, seed]);

  return (
    <div className="bim-q-wrap">
      <div className="bim-q-text">
        <span className="bim-badge" style={{ background: 'color-mix(in srgb, var(--accent) 16%, transparent)', color: 'var(--accent-text)', border: '1px solid color-mix(in srgb, var(--accent) 34%, transparent)' }}>
          Latihan {num}
        </span>{' '}
        {question}
      </div>
      <div className="bim-q-opts">
        {shuffled.options.map((opt, i) => {
          let cls = 'bim-q-opt';
          if (checked) {
            cls += ' locked';
            if (i === shuffled.correct) cls += ' correct';
            else if (i === selected) cls += ' wrong';
          } else if (selected === i) {
            cls += ' selected';
          }
          return (
            <button key={i} type="button" className={cls} onClick={() => !checked && setSelected(i)}>
              <strong>{String.fromCharCode(65 + i)}.</strong> {opt}
            </button>
          );
        })}
      </div>
      <div className="bim-q-actions">
        {!checked ? (
          <button type="button" className="bim-q-check" disabled={selected === null} onClick={() => setChecked(true)}>
            Cek Jawaban
          </button>
        ) : (
          <>
            <button
              type="button"
              className="bim-q-retry"
              onClick={() => {
                setSelected(null);
                setChecked(false);
                setSeed((s) => s + 1);
              }}
            >
              Coba Lagi
            </button>
            <div className="bim-q-explanation">
              <strong>Pembahasan Santai:</strong> {explanation}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function TopicGrammarCombos() {
  const errorChecklist = [
    ['Simple Present & Do/Does', 'He/She/It + V1+s/es (positif); doesn\'t/does + V1 polos! Jangan sampai ada double "-s" seperti "Does she checks".', 'She goes to the library. / She doesn\'t go on Sunday.'],
    ['Head Noun "of ..." (SVA)', 'Kalau ada "X of Y", kata kerja selalu ikut X (sebelah KIRI "of"). Tutup dulu bagian tengahnya biar tidak terkecoh kata jamak!', 'The use of smartphones HAS increased (bukan have).'],
    ['The number of vs A number of', '"The number of + jamak" = jumlah total (TUNGGAL -> has/is). "A number of + jamak" = beberapa/banyak (JAMAK -> have/are).', 'The number of patients IS 40. / A number of patients ARE waiting.'],
    ['Each / Every + Noun', '"Each of the hospitals" tetap dihitung satu per satu (TUNGGAL -> is/has), walaupun setelah "of" ada kata jamak.', 'Each of the rural clinics HAS a nurse.'],
    ['Modal + V1 / Modal + be + V3', 'Modal (must, can, should, will, may) HARAM diikuti "to", "-s", atau "-ed". Kalau maknanya pasif ("harus dilindungi"), wajib selip "be + V3".', 'Data MUST BE protected (salah: must protected).'],
    ['Preposition + V-ing vs to + V1', 'Semua preposisi (on, of, in, for, without, despite) ketemu V-ing. Tapi "how to / ask to / learn to" wajib V1 polos.', 'Depend on COLLECTING data. / Learn HOW TO USE the app.'],
    ['Although + [S+V] vs Despite + [NP]', '"Although / Even though / Because" wajib diikuti kalimat lengkap (ada Subjek + Verb). "Despite / In spite of / Because of" cuma boleh ketemu Noun / V-ing.', 'Despite the heavy rain, ... / Although it rained heavily, ...'],
    ['Time / First Conditional Trap', 'Di dalam anak kalimat "If / By the time / When / Before", jangan pernah pakai "will" meski kejadiannya masa depan — pakai Present Simple saja.', 'If a nurse NOTICES (bukan will notice) symptoms, she will report.'],
    ['Subjunctive (insist/require + that)', 'Setelah "insist / require / recommend / essential that", kata kerja selalu V1 polos tanpa "-s" (atau "be + V3"), biar subjeknya "every nurse" sekalipun.', 'Hospital policy requires that every nurse COMPLETE the module.'],
    ['Parallel Structure (Not only...)', 'Sisi kiri dan kanan "not only ... but also" atau "and" harus sama kelas katanya. Kalau kiri pakai tense aktif (reduces), kanan juga wajib (improves).', 'Not only does it save time, but it also IMPROVES care.'],
  ];

  return (
    <div>
      <p className="bim-body" style={{ marginBottom: '0.75rem' }}>
        Di soal dosen (terutama tipe <strong>Error Analysis [A/B/C/D]</strong> dan <strong>Sentence Completion</strong>),
        kita nggak perlu menghafal seluruh kamus — cukup kenali <strong>"combo pasangan"</strong> kata di dalam kalimat! Begitu satu bagian tidak cocok pasangannya, di situlah letak salahnya.
      </p>

      <GrammarComboMachineSvg initialComboId="sp-track" />
      <SvaSplitTrackSvg />

      <div className="bim-h3" style={{ margin: '1rem 0 0.5rem' }}>
        10 Combo Anti-Kecoh yang Paling Sering Keluar di Soal Dosen
      </div>
      <div className="bim-table-wrap">
        <table className="bim-table">
          <thead>
            <tr>
              {['Combo / Pola', 'Trik Cepat Mendeteksi Salahnya', 'Contoh Benar'].map((h) => (
                <th key={h} className="bim-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {errorChecklist.map(([pola, trik, ex]) => (
              <tr key={pola} className="bim-tr">
                <td className="bim-td" style={{ fontWeight: 700, color: 'var(--accent-text)', whiteSpace: 'nowrap' }}>{pola}</td>
                <td className="bim-td">{trik}</td>
                <td className="bim-td" style={{ fontStyle: 'italic', fontSize: 12.5 }}>{ex}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bim-h3" style={{ marginBottom: '0.5rem' }}>Coba Spot Error Analysis Ala Soal Dosen</div>
      <MiniDrill
        num={1}
        question='Temukan bagian yang SALAH: "Patient data [A] stored on cloud servers [B] must [C] protected [D] against unauthorized access."'
        options={['[A] Patient data', '[B] stored on cloud servers', '[C] must', '[D] protected']}
        correctIdx={3}
        explanation='Ingat combo Modal Passive: "must + be + V3"! Karena "data" itu dilindungi (pasif), setelah "must" tidak boleh langsung "protected", harusnya "must be protected".'
      />
      <MiniDrill
        num={2}
        question='Temukan bagian yang SALAH: "The number of [A] students joining campus clubs [B] have [C] risen sharply [D] this semester."'
        options={['[A] The number of', '[B] joining campus clubs', '[C] have', '[D] risen sharply']}
        correctIdx={2}
        explanation='Combo "The number of ..." artinya "jumlah angkanya", jadi dihitung TUNGGAL! Yang jamak itu "A number of ...". Jadi [C] "have" salah, harusnya "has".'
      />
    </div>
  );
}

export function TopicNonFkepCampus() {
  const zydorVocab = [
    ['narrowing down', 'mempersempit / memilih yang paling pas', 'Narrowing down your club choices helps save time.'],
    ['aligned with', 'selaras / cocok dengan', 'Pick organizations aligned with your career goals.'],
    ['advocacy', 'dukungan publik terhadap suatu isu/kebijakan', 'Joining a campus advocacy group builds confidence.'],
    ['enrich', 'memperkaya / meningkatkan kualitas', 'Student clubs enrich your overall college experience.'],
    ['viewpoints', 'sudut pandang / pendapat', 'Meeting peers from other majors widens your viewpoints.'],
    ['branch out', 'mencoba hal/lingkup baru di luar zona nyaman', 'College is the best time to branch out beyond your major.'],
    ['outweighs', 'lebih berat bobot manfaatnya daripada...', 'The long-term benefit outweighs the initial challenge.'],
    ['impactful', 'berdampak nyata / bermakna', 'Volunteering can be an impactful step in your studies.'],
    ['perseverant', 'gigih / tetap bertahan walau sulit', 'Perseverant members finish what they start.'],
    ['accomplish', 'menyelesaikan / berhasil mencapai', 'Great teamwork helps a club accomplish big goals.'],
    ['invaluable', 'sangat berharga (tak ternilai! BUKAN tidak berharga)', 'The leadership skills you gain are invaluable for your career.'],
  ];

  return (
    <div>
      <p className="bim-body" style={{ marginBottom: '0.85rem' }}>
        Selain topik keperawatan/FKEP, dosen sering memakai bacaan akademik umum (<strong>general English</strong>) untuk melatih pemahaman paragraf, sinonim konteks, dan pola Simple Present seperti pada dua teks utama dari modul kuliah:
      </p>

      <div className="bim-example" style={{ marginBottom: '1rem' }}>
        <div className="bim-example-label">Bacaan Non-FKEP 1 · Joining Student Organizations (Kate Zydor)</div>
        <p style={{ margin: '0.35rem 0', fontSize: 13.5, lineHeight: 1.65 }}>
          Inti pesan penulis: ikut organisasi mahasiswa bukan cuma seru-seruan, tapi bisa menentukan kualitas pengalaman kuliahmu. Meski di awal terasa menantang (bagi waktu kuliah + organisasi + adaptasi dengan orang baru), manfaatnya jauh lebih besar: melatih komunikasi, kerja tim, kepemimpinan, mencoba hal baru di luar jurusan (<em>branch out</em>), dan membangun jaringan profesional yang <strong>invaluable</strong> (sangat berharga).
        </p>
      </div>

      <div className="bim-h3" style={{ marginBottom: '0.5rem' }}>11 Kosakata Wajib dari Text 1 (Sering Keluar di Vocab Match)</div>
      <div className="bim-table-wrap">
        <table className="bim-table">
          <thead>
            <tr>
              {['Kata / Frasa', 'Arti Kontekstual', 'Contoh Kalimat Umum'].map((h) => (
                <th key={h} className="bim-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {zydorVocab.map(([w, m, ex]) => (
              <tr key={w} className="bim-tr">
                <td className="bim-td bim-mono" style={{ fontWeight: 700, color: 'var(--accent-text)' }}>{w}</td>
                <td className="bim-td">{m}</td>
                <td className="bim-td" style={{ fontStyle: 'italic', fontSize: 12.5 }}>{ex}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bim-warning" style={{ marginBottom: '1rem' }}>
        <div className="bim-warning-label">Awas Jebakan Kata "Invaluable"!</div>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6 }}>
          Banyak mahasiswa terkecoh awalan <em>in-</em> lalu mengira <strong>invaluable</strong> artinya "tidak berharga". Padahal artinya justru <strong>priceless / sangat amat berharga</strong> (nilainya terlalu tinggi sampai tidak bisa diukur uang)! Kebalikannya baru <em>worthless / valueless</em>.
        </p>
      </div>

      <div className="bim-example" style={{ marginBottom: '1rem' }}>
        <div className="bim-example-label">Bacaan Non-FKEP 2 · Benefits of an Exchange Program (Grace Brennan · British Council)</div>
        <p style={{ margin: '0.35rem 0', fontSize: 13.5, lineHeight: 1.65 }}>
          Teks ini melatih dua format soal klasik ujian akademik: <strong>Matching Headings</strong> (mencocokkan gagasan utama tiap paragraf ke judul i–x) dan <strong>True / False / Not Given</strong>. Poin manfaat program pertukaran pelajar meliputi: belajar budaya secara langsung, mengasah bahasa asing dalam situasi nyata, keluar dari zona nyaman, meningkatkan kemandirian, dan menambah nilai tambah CV di mata perekrut kerja global.
        </p>
      </div>

      <MiniDrill
        num={1}
        question='Dalam teks Kate Zydor tentang organisasi kampus, kata "invaluable" pada frasa "invaluable life skills" paling dekat maknanya dengan ______.'
        options={['useless and outdated', 'extremely useful and priceless', 'too expensive to learn', 'optional for freshmen']}
        correctIdx={1}
        explanation='Jebakan klasik awalan in-! "Invaluable" BUKAN tidak berguna, melainkan "extremely valuable / priceless" (sangat berharga).'
      />
      <MiniDrill
        num={2}
        question='Simple Present (Non-FKEP): "Neither the club president nor the new members ______ ready to cancel the event."'
        options={['is', 'was', 'are', 'has']}
        correctIdx={2}
        explanation='Ingat combo Neither...nor! Kata kerja ikut subjek yang paling dekat dengan posisi verb. Karena "the new members" (jamak) paling dekat, kita pakai "are".'
      />
    </div>
  );
}

export function TopicNonFkepListening() {
  return (
    <div>
      <p className="bim-body" style={{ marginBottom: '0.85rem' }}>
        Di kelas, dosen memakai audio dari <strong>British Council A1–A2</strong> (*Meeting Other Students*, *First English Class*, dan *Finding the Library*). Walau terlihat santai, soal listening & dialog kampus punya pola pengalihan informasi yang khas!
      </p>

      <div className="bim-table-wrap">
        <table className="bim-table">
          <thead>
            <tr>
              {['Audio / Topik', 'Fokus Informasi yang Sering Ditanyakan', 'Trik Anti-Kelewat'].map((h) => (
                <th key={h} className="bim-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              [
                '1. Meeting Other Students',
                'Asal kota/negara (Glasgow, Scotland, London, Leeds), jurusan (History, German, French, Math), dan status mahasiswa baru.',
                'Perhatikan siapa yang bertanya vs menjawab — soal True/False sering menukar kota asal Cara dan Selim!',
              ],
              [
                '2. First English Class (Note Completion)',
                'Nama kelas, nama guru, ruangan, hari (2 hari!), jam mulai, durasi (menit), sesi konsultasi (hari/jam/tempat), tanggal mulai-selesai kursus, buku wajib.',
                'Waspadai koreksi diri pembicara ("Room B... oh sorry, Room C12") dan angka yang mirip ("15" vs "50" menit).',
              ],
              [
                '3. Finding the Library (Campus Rules)',
                'Lokasi gedung, batas maksimal pinjam buku, durasi pinjam (minggu), denda telat (pence/hari), dan aturan (silent zone, headphones, no food/drink).',
                'Dengarkan kata pembatas seperti "maximum", "at most", "except", atau "unless" saat mencatat syarat & aturan.',
              ],
            ].map(([a, f, t]) => (
              <tr key={a} className="bim-tr">
                <td className="bim-td" style={{ fontWeight: 700, color: 'var(--accent-text)' }}>{a}</td>
                <td className="bim-td">{f}</td>
                <td className="bim-td">{t}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MiniDrill
        num={1}
        question='Dalam pengumuman kelas bahasa Inggris: "Our class starts at 9:15 every Tuesday and Thursday for 90 minutes, and you must buy British Life and Language Level 1 before week 2." Pernyataan mana yang BENAR?'
        options={[
          'The class meets only once a week.',
          'Each session lasts one and a half hours twice a week.',
          'Students do not need any textbook.',
          'The class starts at 9:50 on Tuesdays.',
        ]}
        correctIdx={1}
        explanation='"90 minutes" = 1,5 jam ("one and a half hours"), dan "Tuesday and Thursday" = dua kali seminggu ("twice a week"). Perhatikan parafrase waktu!'
      />
    </div>
  );
}

export function TopicNonFkepGeneralGrammar() {
  const rows = [
    ['Word Family: Noun vs Verb vs Adj', 'Akhiran kata menentukan posisinya! Noun: -tion, -ment, -ness, -ity. Adjective: -ive, -al, -ful, -ous. Adverb: -ly.', 'The EDUCATED staff improved student EDUCATION with EDUCATIONAL posters.'],
    ['Uncountable Nouns (Tidak Pakai -s)', 'information, advice, equipment, research, knowledge, news, furniture. Tidak boleh jadi "informations" atau "advices", verbnya selalu TUNGGAL!', 'The information IS clear. (Salah: informations are)'],
    ['Collocations Umum Non-FKEP', 'Pasangan kata alami: "make a decision" (bukan do), "do research" (bukan make), "pay attention to", "broaden horizons", "achieve a goal".', 'Students DO research on climate policy before MAKING a decision.'],
    ['Active Participle (-ing) vs Passive (-ed)', 'Kalau benda/orang MELAKUKAN aksi -> Adj/Participle -ing (interesting, confusing). Kalau MERASAKAN/DIKENAI -> -ed (interested, confused).', 'The lecture was CONFUSING, so the students felt CONFUSED.'],
    ['Either / Neither / Both', '"Both A and B" -> JAMAK. "Either A or B" & "Neither A nor B" -> ikut subjek yang dekat dengan verb.', 'Both Anna and Budi ARE here. Neither Budi nor Anna IS late.'],
  ];

  return (
    <div>
      <p className="bim-body" style={{ marginBottom: '0.85rem' }}>
        Bagian ini merangkum pola Bahasa Inggris umum (di luar istilah klinis FKEP) yang sangat membantu saat mengerjakan soal tipe akademik, kampus, esai, maupun soal jembatan menuju TOEFL/IELTS tanpa harus terjebak istilah teknis berat.
      </p>

      <div className="bim-table-wrap">
        <table className="bim-table">
          <thead>
            <tr>
              {['Konsep Umum', 'Aturan Praktis', 'Contoh Pemakaian'].map((h) => (
                <th key={h} className="bim-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, r, ex]) => (
              <tr key={k} className="bim-tr">
                <td className="bim-td" style={{ fontWeight: 700, color: 'var(--accent-text)' }}>{k}</td>
                <td className="bim-td">{r}</td>
                <td className="bim-td" style={{ fontStyle: 'italic', fontSize: 12.5 }}>{ex}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MiniDrill
        num={1}
        question='General Grammar: "Before submitting the proposal, the committee needs more ______ from the student union."'
        options={['informations', 'advice', 'advices', 'researches']}
        correctIdx={1}
        explanation='"Information", "advice", dan "research" adalah uncountable noun — tidak pernah ditambah akhiran -s! Jadi satu-satunya yang benar adalah "advice".'
      />
      <MiniDrill
        num={2}
        question='Word Family: "Exchange students often find the first week ______, even though they are excited to explore a new city."'
        options={['exhausted', 'exhausting', 'exhaust', 'exhaustion']}
        correctIdx={1}
        explanation='"The first week" (minggu pertama) yang MEMBUAT lelah/menguras tenaga, jadi pakai bentuk aktif "-ing": "exhausting". Kalau orangnya yang merasa lelah baru "exhausted".'
      />
    </div>
  );
}

export function TopicReadingTfngNetiquette() {
  return (
    <div>
      <p className="bim-body" style={{ marginBottom: '0.85rem' }}>
        Dua keterampilan membaca terpenting dari bahan ajar dosen adalah: (1) membedakan <strong>TRUE / FALSE / NOT GIVEN</strong> plus <strong>Matching Headings</strong> pada artikel akademik, dan (2) memahami etika digital <strong>Netiquette Guidelines for Healthcare Workers (AACN)</strong>.
      </p>

      <ReadingLogicTreeSvg />
      <NetiquetteFlowSvg />

      <div className="bim-example" style={{ marginBottom: '1rem' }}>
        <div className="bim-example-label">Ringkasan Passage 1 · Netiquette Guidelines (AACN · Hal. 34–36)</div>
        <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem', fontSize: 13.5, lineHeight: 1.8 }}>
          <li><strong>Manfaat bagi mahasiswa di desa tani:</strong> ikut grup tanya jawab kesehatan petani, berbagi tips hidup sehat sederhana, dan koordinasi cepat saat gawat darurat.</li>
          <li><strong>Risiko nyata:</strong> sekali diposting, konten nyaris mustahil dihapus total. Foto berkas, keluhan "difficult patient", atau nama pasien di background bisa berujung sanksi hingga pencabutan izin praktik.</li>
          <li><strong>Bukan cuma sopan santun:</strong> menjaga kerahasiaan pasien di banyak negara adalah <strong>kewajiban hukum (legal requirement)</strong> sekaligus etik.</li>
          <li><strong>5 Aturan Praktis:</strong> (1) dilarang sebar foto/nama/data pasien tanpa izin, (2) hindari posting jam kerja tanpa izin resmi, (3) pisahkan akun pribadi & profesional, (4) <strong>laporkan rekan</strong> yang melanggar privasi karena diam = ikut melanggar, (5) <strong>verifikasi konten AI</strong> sebelum disebar karena AI bisa mengarang informasi yang terdengar meyakinkan padahal salah!</li>
        </ul>
      </div>

      <MiniDrill
        num={1}
        question='Berdasarkan teks AACN Netiquette, apa sikap yang tepat jika kamu melihat rekan mahasiswa mengunggah foto yang menampakkan nama pasien di latar belakang?'
        options={[
          'Tetap diam saja agar tidak merusak pertemanan',
          'Ikut menyukai postingan tersebut selama niatnya baik',
          'Melaporkannya, karena berdiam diri juga termasuk pelanggaran kode etik profesional',
          'Meminta AI menghapus foto tersebut dari internet secara permanen',
        ]}
        correctIdx={2}
        explanation='Di halaman 35 teks AACN tertulis jelas: "If you notice a colleague sharing private patient information, report it — staying silent can also be considered a violation of professional conduct."'
      />
    </div>
  );
}

export function TopicRtmProjects() {
  return (
    <div>
      <p className="bim-body" style={{ marginBottom: '0.85rem' }}>
        Pembelajaran Bahasa Inggris KKA1105 tidak berhenti di teori grammar — capaian belajarnya juga diuji lewat <strong>3 Rancangan Tugas Mahasiswa (RTM 1–3)</strong> yang melatih speaking, penulisan poster, literasi agronursing pedesaan, dan keakuratan grammar di situasi nyata!
      </p>

      <RtmRubricBlueprintSvg />

      <div className="bim-table-wrap">
        <table className="bim-table">
          <thead>
            <tr>
              {['Tugas', 'Format & Ketentuan Utama', 'Fokus Penilaian Dosen'].map((h) => (
                <th key={h} className="bim-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              [
                'RTM 1 (Minggu 2–6)',
                'Video Monologue 60–90 detik (A Day in My Life / Product Intro / News Reading). Urutan wajib: Title -> Opening -> Main Content -> Closing.',
                'Grammar Accuracy 25%, Pronunciation 20%, Fluency 20%, Vocabulary 20%, Organization 15%.',
              ],
              [
                'RTM 2 (Minggu 3–12)',
                'English Informative Poster A3 + Presentasi Lisan. 9 Topik pilihan (Healthy Lifestyle, Stress & Exam Pressure, Mental Health, Local Traditions, Cross-cultural Communication, dll).',
                'Writing Accuracy 25%, Content 25%, Oral Presentation 25%, Vocabulary 15%, Poster Design 10%.',
              ],
              [
                'RTM 3 (Minggu 3–14)',
                'Group Video (4–5 orang, 3–5 menit, wajib English subtitles + script 500–800 kata) bertema Agronursing and Rural Life (masalah kesehatan desa + peran perawat agro).',
                'Grammar Accuracy 25%, Pronunciation & Fluency 25%, Content & Role Fit 20%, Vocabulary 15%, Creativity & Teamwork 15%.',
              ],
            ].map(([t, f, p]) => (
              <tr key={t} className="bim-tr">
                <td className="bim-td" style={{ fontWeight: 700, color: 'var(--accent-text)', whiteSpace: 'nowrap' }}>{t}</td>
                <td className="bim-td">{f}</td>
                <td className="bim-td">{p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <MiniDrill
        num={1}
        question='Pada penyusunan English Informative Poster A3 (RTM 2) dengan bobot Writing Accuracy 25%, kalimat judul poster manakah yang paling tepat tata bahasanya?'
        options={[
          'How to Managing Stress During Final Exams',
          'Simple Ways to Manage Stress During Final Exams',
          'Students Must Manages Their Mental Health Daily',
          'Despite You Are Busy, Sleep Enough Every Night',
        ]}
        correctIdx={1}
        explanation='"Simple Ways to Manage Stress..." memakai "to + V1" dengan benar! Opsi lain salah combo: "how to managing" (harusnya manage), "must manages" (harusnya manage), "despite + you are" (harusnya although).'
      />
    </div>
  );
}
