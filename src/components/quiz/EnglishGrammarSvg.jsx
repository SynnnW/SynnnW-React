// src/components/quiz/EnglishGrammarSvg.jsx
// Komponen SVG interaktif khusus Bahasa Inggris (Grammar Combos, SVA Traps,
// Non-FKEP Reading T/F/NG & Matching Headings, Netiquette AACN, serta Blueprint RTM 1–3).
import { useState } from 'react';

const COMBO_PRESETS = [
  {
    id: 'sp-track',
    tab: 'V1 vs V1+s/es',
    title: 'Combo Simple Present & Do/Does',
    slot1Label: 'SUBJEK',
    slot1Val: 'He / She / It / 1 Orang',
    slot2Label: 'AUXILIARY',
    slot2Val: 'does / doesn\'t',
    slot3Label: 'VERB TARGET',
    slot3Val: 'V1 + s/es (pos) · V1 polos (neg/tanya)',
    ruleShort: 'Positif tunggal pakai V1+s/es; begitu muncul does/doesn\'t, ekor -s WAJIB copot!',
    rightEx: 'She checks vitals daily. / Does she check vitals? / He doesn\'t work here.',
    wrongEx: 'She check vitals. / Does she checks vitals? / He don\'t work here.',
    whyWrong: 'Begitu ada "does / doesn\'t", akhiran -s sudah pindah ke "does", jadi verb utamanya kembali polos (V1). Dan "I/You/We/They" pakai "do/don\'t + V1 polos".',
  },
  {
    id: 'modal-passive',
    tab: 'Modal & Passive',
    title: 'Combo Modal (must/can/will) + V1 / be V3',
    slot1Label: 'SUBJEK',
    slot1Val: 'Patient data / Nurses',
    slot2Label: 'MODAL',
    slot2Val: 'must / can / should / will',
    slot3Label: 'VERB TARGET',
    slot3Val: 'V1 polos (Aktif) · be + V3 (Pasif)',
    ruleShort: 'Setelah modal, verb DILARANG pakai -s, -ed, atau to. Kalau kalimatnya pasif ("di-..."), wajib selipkan "be" lalu V3!',
    rightEx: 'Data must be protected. / AI can sometimes produce errors.',
    wrongEx: 'Data must protected. / AI can sometimes produces errors.',
    whyWrong: '"Data" tidak melindungi dirinya sendiri (pasif = harus dilindungi), jadi wajib "must be protected". Sementara "can produces" salah karena setelah modal wajib V1 polos ("produce").',
  },
  {
    id: 'sva-traps',
    tab: 'Jebakan SVA',
    title: 'Jebakan Subject-Verb Agreement (A vs The number / Each of / Of)',
    slot1Label: 'KATA DEPAN',
    slot1Val: 'The use of ... / Each of ... / The number of ...',
    slot2Label: 'PENGECUH',
    slot2Val: '... devices / ... nurses (JAMAK)',
    slot3Label: 'VERB TARGET',
    slot3Val: 'TUNGGAL (is / has / V1+s)',
    ruleShort: 'Jangan tertipu kata benda jamak setelah "of"! Lihat kepala subjek di sebelah KIRI kata "of".',
    rightEx: 'The use of smartwatches has improved. / Each of the clinics is open.',
    wrongEx: 'The use of smartwatches have improved. / Each of the clinics are open.',
    whyWrong: 'Inti subjek bukan "smartwatches" atau "clinics", melainkan "The use" dan "Each" (tunggal). Pengecualian terkenal: "A number of nurses ARE" (banyak = jamak), tapi "The number of nurses IS" (jumlahnya = tunggal).',
  },
  {
    id: 'prep-gerund',
    tab: 'Prep + V-ing / to + V1',
    title: 'Combo Preposisi vs To-Infinitive',
    slot1Label: 'PEMICU',
    slot1Val: 'on / of / in / for / without / despite',
    slot2Label: 'JEMBATAN',
    slot2Val: 'Preposisi / How to',
    slot3Label: 'BENTUK KATA',
    slot3Val: 'V-ing (setelah prep) · V1 (setelah to)',
    ruleShort: 'Preposisi (on, of, by, without, despite) selalu menggandeng V-ing. Sebaliknya, "how to / want to / ask staff to" wajib ketemu V1 polos!',
    rightEx: 'Success depends on collecting data. / Students learn how to use apps.',
    wrongEx: 'Success depends on collect data. / Students learn how to using apps.',
    whyWrong: '"On" adalah preposisi, sehingga verb di belakangnya jadi gerund ("collecting"). Sedangkan "how to" adalah infinitive marker yang wajib diikuti V1 dasar ("use"), bukan "using".',
  },
  {
    id: 'clause-connector',
    tab: 'Although vs Despite',
    title: 'Combo Kata Penghubung: Klausa vs Frasa Benda',
    slot1Label: 'PENGHUBUNG',
    slot1Val: 'Although / Because vs Despite / Because of',
    slot2Label: 'CEK KANAN',
    slot2Val: 'Ada S+V atau cuma Noun/V-ing?',
    slot3Label: 'PASANGAN',
    slot3Val: 'Although + [S + V] · Despite + [Noun/V-ing]',
    ruleShort: 'Hitung apakah di belakang penghubung ada Subjek + Kata Kerja lengkap atau hanya Frasa Benda!',
    rightEx: 'Despite the heavy workload, she smiles. / Although the workload is heavy, she smiles.',
    wrongEx: 'Despite she has a heavy workload, she smiles. / Because of it rained, we stayed.',
    whyWrong: '"Despite" dan "Because of" hanya boleh ketemu frasa benda (the workload) atau V-ing (having), tidak boleh langsung ketemu kalimat lengkap (she has / it rained).',
  },
  {
    id: 'subjunctive',
    tab: 'Subjunctive',
    title: 'Combo Perintah Halus: require / insist that + S + V1 Polos',
    slot1Label: 'KATA PEMICU',
    slot1Val: 'insist / require / recommend / essential',
    slot2Label: 'PENGIKAT',
    slot2Val: 'that + every nurse / the patient',
    slot3Label: 'VERB TARGET',
    slot3Val: 'V1 POLOS (complete / be)',
    ruleShort: 'Setelah "require/insist that + S", kata kerja TIDAK pakai -s/-es walaupun subjeknya "every nurse" atau "he/she"!',
    rightEx: 'The hospital insisted that every nurse complete the training.',
    wrongEx: 'The hospital insisted that every nurse completes the training.',
    whyWrong: 'Ini rumus Mandative Subjunctive (sering muncul di soal dosen & TOEFL!). Subjek tunggal tetap pakai "complete" atau "be" (pasif: "that data be verified").',
  },
  {
    id: 'time-if',
    tab: 'Time & If Clause',
    title: 'Combo Time Clause & First Conditional (Anti Dobel "Will")',
    slot1Label: 'KLAUSA WAKTU',
    slot1Val: 'If / By the time / When / Before',
    slot2Label: 'ISI KLAUSA 1',
    slot2Val: 'Present Simple (V1 / V1+s)',
    slot3Label: 'KLAUSA UTAMA',
    slot3Val: 'will + V1 / will have + V3',
    ruleShort: 'Jangan pernah taruh "will" di dalam anak kalimat "If / By the time / When"! Simpan "will"-nya di klausa utama saja.',
    rightEx: 'If a nurse notices symptoms, she will report them. / By the time patients are discharged, staff will have updated the chart.',
    wrongEx: 'If a nurse will notice symptoms, she will report them. / By the time patients will be discharged...',
    whyWrong: 'Di bahasa Inggris, anak kalimat syarat ("if") dan waktu ("by the time") memakai Present Simple ("notices / are") meski maknanya masa depan.',
  },
  {
    id: 'parallel-inv',
    tab: 'Parallel & Had S+V3',
    title: 'Combo Parallel (Not only... but also) & Inversi Type 3',
    slot1Label: 'STRUKTUR',
    slot1Val: 'Not only does ... / Had the clinic ...',
    slot2Label: 'SISI KIRI',
    slot2Val: 'does S + V1 / Had S + V3',
    slot3Label: 'SISI KANAN',
    slot3Val: 'but also V1+s / would have + V3',
    ruleShort: 'Kiri dan kanan wajib seimbang! "Not only" berpasangan paralel; "Had + S + V3" (= If S had + V3) berpasangan dengan "would have + V3".',
    rightEx: 'Not only does it save time, but it also improves care. / Had they arrived earlier, vaccines would have been saved.',
    wrongEx: 'Not only does it save time, but it also improving care.',
    whyWrong: 'Bagian kiri memakai kata kerja tense ("does save"), jadi bagian kanan juga wajib kata kerja sejajar ("improves"), bukan V-ing ("improving").',
  },
];

export function GrammarComboMachineSvg({ initialComboId = 'sp-track' }) {
  const [activeId, setActiveId] = useState(initialComboId);
  const preset = COMBO_PRESETS.find((c) => c.id === activeId) || COMBO_PRESETS[0];

  return (
    <section
      aria-label="Mesin Rumus Combo Grammar Bahasa Inggris"
      style={{
        margin: '1rem 0 1.4rem',
        padding: '1.1rem',
        borderRadius: 6,
        border: '1px solid color-mix(in srgb, var(--accent) 32%, var(--border))',
        background: 'color-mix(in srgb, var(--nm-bg) 92%, #000 8%)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: '0.75rem' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--accent-text)' }}>
            Mesin Rumus Combo Grammar · Trik Anti-Salah Dosen
          </div>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--text)', marginTop: 2 }}>
            {preset.title}
          </div>
        </div>
        <span style={{ fontSize: 11.5, color: 'var(--text-dim)', fontWeight: 600 }}>
          Klik tombol rumus untuk lihat pasangannya
        </span>
      </div>

      {/* Selector tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: '0.85rem' }} role="tablist" aria-label="Pilih rumus combo grammar">
        {COMBO_PRESETS.map((c) => {
          const active = c.id === preset.id;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(c.id)}
              style={{
                padding: '6px 11px',
                borderRadius: 4,
                border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                background: active ? 'var(--accent)' : 'var(--nm-bg)',
                color: active ? 'var(--on-accent, #0a0d08)' : 'var(--text-dim)',
                fontSize: 12,
                fontWeight: 700,
                fontFamily: 'inherit',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              {c.tab}
            </button>
          );
        })}
      </div>

      {/* SVG Combo Pipeline */}
      <div style={{ overflowX: 'auto', background: 'rgba(15, 23, 42, 0.85)', borderRadius: 6, border: '1px solid var(--border)', padding: '0.65rem', marginBottom: '0.85rem' }}>
        <svg viewBox="0 0 680 120" fill="none" style={{ width: '100%', minWidth: 540, height: 'auto', display: 'block' }} role="img" aria-label={`Diagram combo ${preset.title}`}>
          {/* Slot 1 */}
          <rect x="12" y="18" width="190" height="84" rx="8" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="26" y="38" fill="#38bdf8" fontSize="9.5" fontWeight="800">1. {preset.slot1Label}</text>
          <text x="26" y="62" fill="#f8fafc" fontSize="11" fontWeight="700">{preset.slot1Val.slice(0, 26)}</text>
          {preset.slot1Val.length > 26 && <text x="26" y="79" fill="#94a3b8" fontSize="10">{preset.slot1Val.slice(26, 52)}</text>}

          {/* Connector 1 -> 2 */}
          <line x1="204" y1="60" x2="244" y2="60" stroke="#a3e635" strokeWidth="2.4" className="msvg-dash-line" />
          <polygon points="246,60 237,55 237,65" fill="#a3e635" />

          {/* Slot 2 */}
          <rect x="248" y="18" width="180" height="84" rx="8" fill="#0f172a" stroke="#facc15" strokeWidth="2" />
          <text x="262" y="38" fill="#facc15" fontSize="9.5" fontWeight="800">2. {preset.slot2Label}</text>
          <text x="262" y="62" fill="#f8fafc" fontSize="11" fontWeight="700">{preset.slot2Val.slice(0, 24)}</text>
          {preset.slot2Val.length > 24 && <text x="262" y="79" fill="#94a3b8" fontSize="10">{preset.slot2Val.slice(24, 50)}</text>}

          {/* Connector 2 -> 3 */}
          <line x1="430" y1="60" x2="470" y2="60" stroke="#a3e635" strokeWidth="2.4" className="msvg-dash-line" />
          <polygon points="472,60 463,55 463,65" fill="#a3e635" />

          {/* Slot 3 */}
          <rect x="474" y="18" width="194" height="84" rx="8" fill="rgba(163, 230, 53, 0.14)" stroke="#a3e635" strokeWidth="2.4" />
          <text x="488" y="38" fill="#a3e635" fontSize="9.5" fontWeight="800">3. {preset.slot3Label}</text>
          <text x="488" y="62" fill="#ffffff" fontSize="11" fontWeight="800">{preset.slot3Val.slice(0, 26)}</text>
          {preset.slot3Val.length > 26 && <text x="488" y="79" fill="#cbd5e1" fontSize="10">{preset.slot3Val.slice(26, 54)}</text>}
        </svg>
      </div>

      {/* Explanatory Callouts (Right vs Trap) */}
      <div style={{ fontSize: 13.5, lineHeight: 1.6, marginBottom: '0.65rem', color: 'var(--text)' }}>
        <strong>Inti Rumus:</strong> {preset.ruleShort}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0.65rem' }}>
        <div style={{ padding: '0.7rem 0.85rem', borderRadius: 4, border: '1px solid color-mix(in srgb, var(--ok) 40%, transparent)', background: 'color-mix(in srgb, var(--ok) 8%, transparent)', fontSize: 13 }}>
          <div style={{ fontWeight: 800, color: 'var(--ok)', fontSize: 11.5, marginBottom: 4 }}>
            <i className="fa-solid fa-circle-check" aria-hidden="true" /> COMBO BENAR
          </div>
          <em>{preset.rightEx}</em>
        </div>
        <div style={{ padding: '0.7rem 0.85rem', borderRadius: 4, border: '1px solid color-mix(in srgb, var(--bad) 40%, transparent)', background: 'color-mix(in srgb, var(--bad) 8%, transparent)', fontSize: 13 }}>
          <div style={{ fontWeight: 800, color: 'var(--bad)', fontSize: 11.5, marginBottom: 4 }}>
            <i className="fa-solid fa-circle-xmark" aria-hidden="true" /> JEBAKAN UMUM (SALAH)
          </div>
          <em>{preset.wrongEx}</em>
        </div>
      </div>
      <div style={{ marginTop: '0.6rem', fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.55 }}>
        <strong>Kenapa yang bawah salah?</strong> {preset.whyWrong}
      </div>
    </section>
  );
}

export function SvaSplitTrackSvg() {
  const [mode, setMode] = useState('prep-head');
  const modes = {
    'prep-head': {
      label: 'Trik "OF" (Head Noun)',
      left: 'The use',
      mid: 'of wearable devices',
      verbRight: 'has become',
      verbWrong: 'have become',
      note: 'Tutup bagian "of wearable devices" pakai tangan! Tinggal "The use" (tunggal) -> wajib "has become".',
    },
    'rel-clause': {
      label: 'Relative Clause (who/that)',
      left: 'Wearable devices',
      mid: 'that / which (merujuk plural)',
      verbRight: 'monitor',
      verbWrong: 'monitors',
      note: 'Kata kerja di dalam relative clause ("that ...") mengikuti kata benda tepat di depannya ("devices" = jamak) -> "monitor" tanpa -s.',
    },
    'each-number': {
      label: 'Each of vs The number of',
      left: 'Each of the nurses / The number of apps',
      mid: '(Fokus 1 unit / jumlah angka)',
      verbRight: 'is / has',
      verbWrong: 'are / have',
      note: '"Each of ..." selalu tunggal (setiap individu). "The number of ..." juga tunggal (jumlahnya). Hanya "A number of ..." (= beberapa) yang jamak!',
    },
  };
  const m = modes[mode];

  return (
    <div style={{ margin: '1rem 0 1.25rem', padding: '1rem', borderRadius: 6, border: '1px solid var(--border)', background: 'color-mix(in srgb, var(--nm-bg) 90%, #000 10%)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 10 }}>
        <strong style={{ fontSize: 13.5, color: 'var(--accent-text)' }}>Diagram Detektor Subjek Asli (Anti-Kecoh SVA)</strong>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {Object.entries(modes).map(([k, v]) => (
            <button
              key={k}
              type="button"
              onClick={() => setMode(k)}
              style={{
                padding: '4px 9px',
                borderRadius: 4,
                border: `1px solid ${mode === k ? 'var(--accent)' : 'var(--border)'}`,
                background: mode === k ? 'var(--accent)' : 'var(--nm-bg)',
                color: mode === k ? 'var(--on-accent, #0a0d08)' : 'var(--text-dim)',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ overflowX: 'auto', background: 'rgba(15,23,42,0.85)', borderRadius: 5, padding: '0.6rem', marginBottom: 8 }}>
        <svg viewBox="0 0 640 104" fill="none" style={{ width: '100%', minWidth: 500, height: 'auto', display: 'block' }} role="img" aria-label="Peta subjek inti dan kata kerja SVA">
          <rect x="10" y="16" width="195" height="66" rx="7" fill="#0f172a" stroke="#a3e635" strokeWidth="2.2" />
          <text x="22" y="34" fill="#a3e635" fontSize="9" fontWeight="800">SUBJEK PENENTU</text>
          <text x="22" y="57" fill="#ffffff" fontSize="11" fontWeight="700">{m.left.slice(0, 26)}</text>
          {m.left.length > 26 && <text x="22" y="72" fill="#cbd5e1" fontSize="9.5">{m.left.slice(26)}</text>}

          <rect x="222" y="24" width="185" height="50" rx="6" fill="rgba(148,163,184,0.12)" stroke="#64748b" strokeDasharray="4 4" />
          <text x="314" y="43" textAnchor="middle" fill="#94a3b8" fontSize="8.5" fontWeight="700">PENGECOH (ABAIKAN DULU)</text>
          <text x="314" y="60" textAnchor="middle" fill="#cbd5e1" fontSize="10">{m.mid.slice(0, 27)}</text>

          {/* Lompatan jembatan langsung dari Subjek Penentu ke Verb */}
          <path d="M110 16 C210 2, 420 2, 520 16" stroke="#a3e635" strokeWidth="2.2" className="msvg-dash-line" />
          <polygon points="522,17 513,12 515,20" fill="#a3e635" />

          <rect x="424" y="16" width="206" height="66" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="438" y="34" fill="#34d399" fontSize="9.5" fontWeight="800">✓ BENAR: {m.verbRight}</text>
          <text x="438" y="58" fill="#f87171" fontSize="9.5" fontWeight="700">✕ SALAH: {m.verbWrong}</text>
        </svg>
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-dim)', lineHeight: 1.55 }}>{m.note}</div>
    </div>
  );
}

export function ReadingLogicTreeSvg() {
  const [picked, setPicked] = useState('TRUE');
  const cases = {
    TRUE: {
      title: 'TRUE = Sama Makna (Sering Diparafrase!)',
      test: 'Statement: "Exchange students can improve foreign language skills and cultural confidence."',
      evidence: 'Teks: "Students gain fluency in another language and adapt comfortably across cultures."',
      rule: 'Kata-katanya bisa diganti sinonim/parafrase, tapi makna faktualnya 100% cocok dengan isi bacaan.',
      color: '#34d399',
    },
    FALSE: {
      title: 'FALSE = Bertentangan Langsung dengan Teks',
      test: 'Statement: "Protecting patient privacy is only a matter of politeness, not a legal rule."',
      evidence: 'Teks (AACN): "Protecting patient information is a legal requirement, not just an ethical one."',
      rule: 'Ada informasi di teks yang secara langsung membantah / berkebalikan arti dengan pernyataan soal.',
      color: '#f87171',
    },
    'NOT GIVEN': {
      title: 'NOT GIVEN = Tidak Dibahas Sama Sekali di Teks',
      test: 'Statement: "Exchange programs in Europe are much cheaper than those in Australia."',
      evidence: 'Teks (Grace Brennan): Membahas manfaat akademik & karir program pertukaran, TIDAK membandingkan biaya antar benua.',
      rule: 'Hati-hati jangan menebak pakai pengetahuan umum pribadi! Jika teks tidak menyebutnya, pilih NOT GIVEN.',
      color: '#fbbf24',
    },
  };
  const cur = cases[picked];

  return (
    <div style={{ margin: '1rem 0 1.25rem', padding: '1rem', borderRadius: 6, border: '1px solid var(--border)', background: 'color-mix(in srgb, var(--nm-bg) 92%, #000 8%)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        <strong style={{ fontSize: 13.5, color: 'var(--accent-text)' }}>Pohon Keputusan Reading: TRUE vs FALSE vs NOT GIVEN</strong>
        <div style={{ display: 'flex', gap: 6 }}>
          {Object.keys(cases).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setPicked(k)}
              style={{
                padding: '4px 10px',
                borderRadius: 4,
                border: `1px solid ${picked === k ? cases[k].color : 'var(--border)'}`,
                background: picked === k ? cases[k].color : 'var(--nm-bg)',
                color: picked === k ? '#090d0a' : 'var(--text-dim)',
                fontSize: 11.5,
                fontWeight: 800,
                cursor: 'pointer',
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div style={{ overflowX: 'auto', background: 'rgba(15,23,42,0.85)', borderRadius: 5, padding: '0.6rem', marginBottom: 10 }}>
        <svg viewBox="0 0 640 124" fill="none" style={{ width: '100%', minWidth: 500, height: 'auto', display: 'block' }} role="img" aria-label="Pohon keputusan soal True False Not Given">
          <rect x="14" y="36" width="160" height="52" rx="7" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
          <text x="94" y="58" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontWeight="800">BACA PERNYATAAN</text>
          <text x="94" y="74" textAnchor="middle" fill="#cbd5e1" fontSize="9">Cari kata kunci di teks</text>

          <line x1="176" y1="62" x2="220" y2="62" stroke="#94a3b8" strokeWidth="2" className="msvg-dash-line" />
          <rect x="222" y="34" width="170" height="56" rx="7" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.6" />
          <text x="307" y="56" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="800">COCOKKAN FAKTA TEKS</text>
          <text x="307" y="73" textAnchor="middle" fill="#94a3b8" fontSize="8.5">Jangan pakai asumsi luar!</text>

          {[
            { k: 'TRUE', y: 8, c: '#34d399', sub: 'Sesuai / Parafrase' },
            { k: 'FALSE', y: 46, c: '#f87171', sub: 'Berkebalikan Arti' },
            { k: 'NOT GIVEN', y: 84, c: '#fbbf24', sub: 'Info Tidak Ada' },
          ].map((b) => {
            const active = picked === b.k;
            return (
              <g key={b.k} style={{ cursor: 'pointer' }} onClick={() => setPicked(b.k)}>
                <line x1="392" y1="62" x2="438" y2={b.y + 16} stroke={b.c} strokeWidth={active ? '2.4' : '1.2'} strokeOpacity={active ? 1 : 0.4} />
                <rect x="440" y={b.y} width="188" height="32" rx="6" fill={active ? 'rgba(255,255,255,0.08)' : '#0f172a'} stroke={b.c} strokeWidth={active ? '2.2' : '1.2'} />
                <text x="454" y={b.y + 19} fill={b.c} fontSize="10" fontWeight="800">{b.k}</text>
                <text x="524" y={b.y + 19} fill="#cbd5e1" fontSize="9">{b.sub}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ fontSize: 13.5, lineHeight: 1.6 }}>
        <div style={{ fontWeight: 800, color: cur.color, marginBottom: 4 }}>{cur.title}</div>
        <div><strong>Contoh Soal:</strong> <em>{cur.test}</em></div>
        <div><strong>Bukti Teks:</strong> <em>{cur.evidence}</em></div>
        <div style={{ color: 'var(--text-dim)', marginTop: 4 }}>{cur.rule}</div>
      </div>
    </div>
  );
}

export function NetiquetteFlowSvg() {
  return (
    <div style={{ margin: '1rem 0 1.25rem', padding: '1rem', borderRadius: 6, border: '1px solid var(--border)', background: 'rgba(15,23,42,0.82)' }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
        Checkpoint AACN: 3 Pertanyaan Wajib Sebelum Posting di Media Sosial
      </div>
      <svg viewBox="0 0 640 126" fill="none" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label="Alur Netiquette Perawat AACN dan Verifikasi Konten AI">
        {[
          { x: 12, title: '1. SUPERVISOR', sub: 'Nyaman jika dosen/atasan melihat?', c: '#38bdf8' },
          { x: 174, title: '2. PASIEN', sub: 'Privasi foto, nama & kondisi aman?', c: '#a3e635' },
          { x: 336, title: '3. HUKUM', sub: 'Lolos di pengadilan (legal & etik)?', c: '#facc15' },
          { x: 498, title: '4. CEK FAKTA AI', sub: 'AI bisa salah — verifikasi dulu!', c: '#f472b6' },
        ].map((box, idx) => (
          <g key={box.title}>
            <rect x={box.x} y="20" width="132" height="84" rx="8" fill="#0f172a" stroke={box.c} strokeWidth="2" />
            <text x={box.x + 66} y="44" textAnchor="middle" fill={box.c} fontSize="9.5" fontWeight="800">{box.title}</text>
            <text x={box.x + 66} y="66" textAnchor="middle" fill="#e2e8f0" fontSize="8.5">{box.sub.slice(0, 21)}</text>
            <text x={box.x + 66} y="80" textAnchor="middle" fill="#94a3b8" fontSize="8.5">{box.sub.slice(21)}</text>
            {idx < 3 && (
              <line x1={box.x + 132} y1="62" x2={box.x + 162} y2="62" stroke="#94a3b8" strokeWidth="2" className="msvg-dash-line" />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export function RtmRubricBlueprintSvg() {
  const [rtm, setRtm] = useState('rtm1');
  const data = {
    rtm1: {
      title: 'RTM 1 · Video Monologue Project (60–90 Detik)',
      summary: 'Topik: A Day in My Life / Product Intro / News Reading. Struktur wajib: Title -> Opening -> Main -> Closing.',
      weights: [
        { label: 'Grammar & Akurasi', pct: 25, c: '#8b5cf6' },
        { label: 'Pronunciation', pct: 20, c: '#38bdf8' },
        { label: 'Fluency', pct: 20, c: '#10b981' },
        { label: 'Vocabulary', pct: 20, c: '#f59e0b' },
        { label: 'Organization', pct: 15, c: '#ec4899' },
      ],
    },
    rtm2: {
      title: 'RTM 2 · English Informative Poster A3 + Presentasi',
      summary: '9 Topik Pilihan (Healthy Lifestyle, Mental Health, Local Traditions, Cross-cultural Communication, dll). Fokus tulisan poster ringkas & komunikatif.',
      weights: [
        { label: 'Writing Accuracy', pct: 25, c: '#8b5cf6' },
        { label: 'Content Relevance', pct: 25, c: '#10b981' },
        { label: 'Oral Presentation', pct: 25, c: '#38bdf8' },
        { label: 'Vocabulary Choice', pct: 15, c: '#f59e0b' },
        { label: 'Poster Design', pct: 10, c: '#ec4899' },
      ],
    },
    rtm3: {
      title: 'RTM 3 · Group Video: Agronursing & Rural Life (3–5 Menit)',
      summary: 'Kelompok 4–5 orang, script 500–800 kata + wajib EN subtitles. Membahas masalah kesehatan desa tani & peran agronursing.',
      weights: [
        { label: 'Grammar Accuracy', pct: 25, c: '#8b5cf6' },
        { label: 'Pronunciation & Fluency', pct: 25, c: '#38bdf8' },
        { label: 'Content & Role Fit', pct: 20, c: '#10b981' },
        { label: 'Vocabulary / Terms', pct: 15, c: '#f59e0b' },
        { label: 'Creativity & Team', pct: 15, c: '#ec4899' },
      ],
    },
  };
  const cur = data[rtm];

  return (
    <div style={{ margin: '1rem 0 1.25rem', padding: '1rem', borderRadius: 6, border: '1px solid var(--border)', background: 'color-mix(in srgb, var(--nm-bg) 92%, #000 8%)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
        <strong style={{ fontSize: 13.5, color: 'var(--accent-text)' }}>Blueprint Bobot Penilaian RTM 1–3 (KKA1105)</strong>
        <div style={{ display: 'flex', gap: 6 }}>
          {[['rtm1', 'RTM 1 · Monologue'], ['rtm2', 'RTM 2 · Poster A3'], ['rtm3', 'RTM 3 · Video Agro']].map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              onClick={() => setRtm(k)}
              style={{
                padding: '4px 10px',
                borderRadius: 4,
                border: `1px solid ${rtm === k ? 'var(--accent)' : 'var(--border)'}`,
                background: rtm === k ? 'var(--accent)' : 'var(--nm-bg)',
                color: rtm === k ? 'var(--on-accent, #0a0d08)' : 'var(--text-dim)',
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 4 }}>{cur.title}</div>
      <div style={{ fontSize: 12.5, color: 'var(--text-dim)', marginBottom: 10 }}>{cur.summary}</div>

      <div style={{ background: 'rgba(15,23,42,0.85)', borderRadius: 5, padding: '0.7rem' }}>
        <svg viewBox="0 0 600 155" fill="none" style={{ width: '100%', height: 'auto', display: 'block' }} role="img" aria-label={`Grafik bobot penilaian ${cur.title}`}>
          {cur.weights.map((w, i) => {
            const y = 10 + i * 28;
            const barW = Math.round((w.pct / 30) * 340);
            return (
              <g key={w.label}>
                <text x="8" y={y + 16} fill="#e2e8f0" fontSize="11" fontWeight="700">{w.label}</text>
                <rect x="180" y={y + 4} width="350" height="16" rx="4" fill="rgba(148,163,184,0.16)" />
                <rect x="180" y={y + 4} width={barW} height="16" rx="4" fill={w.c} />
                <text x="542" y={y + 16} fill={w.c} fontSize="11" fontWeight="800">{w.pct}%</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
