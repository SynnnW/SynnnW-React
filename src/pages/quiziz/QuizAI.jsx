// src/pages/quiziz/QuizAI.jsx — route: /quiziz/ai
// Halaman khusus Tanya Pico AI untuk Keperawatan & Gizi Klinik (pencarian otomatis materi, saran halaman, & Google Search).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import QuizShell from '../../components/quiz/QuizShell';
import { TemperMascot2D } from '../../components/CloudeeBubble';
import { usePicoAI } from '../../components/quiz/picoContextDef';
import { formatThreadTime } from '../../components/quiz/picoHistoryStore';
import { PATHS } from '../../data/quiziz/routes';
import { buildLoginUrl } from '@/lib/authRedirect';
import '../../styles/quizUas.css';

const SCOPES = [
  { id: 'all', label: 'Semua Topik', icon: 'fa-layer-group' },
  { id: 'keperawatan', label: 'Keperawatan', icon: 'fa-user-nurse' },
  { id: 'gizi-klinik', label: 'Gizi Klinik', icon: 'fa-apple-whole' },
];

const STARTERS_BY_SCOPE = {
  all: [
    'Jelasin alur ADIME / NCP Gizi Klinik secara singkat',
    'Di mana latihan verb Bahasa Inggris & menyusun kata?',
    'Beda model adaptasi Roy vs Self-Care Orem?',
    'Cara hitung %BDD & contoh DBMP Gizi Klinik?',
    'Lihat riwayat soal yang salah di halaman mana?',
  ],
  keperawatan: [
    'Ringkas komunikasi terapeutik + SBAR/TBAK',
    'Beda Teori Orem, Roy, Neuman, dan Kolcaba',
    'Alur penentuan SDKI, SLKI, SIKI pada kasus',
    'Beda Asidosis Respiratorik vs Metabolik (AGD)',
    'Di mana ringkasan mengingat FTK & KesGlob?',
  ],
  'gizi-klinik': [
    'Jelasin 4 langkah ADIME pada asuhan gizi klinis',
    'Cara menghitung %BDD, TKPI, dan penukar DBMP',
    'Syarat Diet DM & Hipertensi DASH yang praktis',
    'Beda Marasmus vs Kwashiorkor dan cara deteksinya',
    'Aturan G4-G1-L5, Isi Piringku, & label BPOM',
  ],
};

// Renderer markdown ringkas (paragraf, bullet/nomor, **tebal**, *miring*, `kode`) — aman tanpa HTML mentah
const INLINE_TOKEN = /(\*\*[^*]+?\*\*|\*[^*\s][^*]*?\*|`[^`]+`)/g;
function renderInline(text) {
  return String(text || '')
    .split(INLINE_TOKEN)
    .filter(Boolean)
    .map((p, i) => {
      if (p.length > 4 && p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
      if (p.length > 2 && p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
      if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return <em key={i}>{p.slice(1, -1)}</em>;
      return p;
    });
}

function RichMessage({ text }) {
  const blocks = [];
  let list = null;
  String(text || '')
    .split('\n')
    .forEach((raw) => {
      const line = raw.trim();
      const li = line.match(/^([-*•]|\d+[.)])\s+(.*)$/);
      if (li) {
        const ordered = /\d/.test(li[1]);
        if (!list || list.ordered !== ordered) {
          list = { ordered, items: [] };
          blocks.push(list);
        }
        list.items.push(li[2]);
      } else {
        list = null;
        if (line) blocks.push({ p: line });
      }
    });

  return (
    <div className="qzai-rich">
      {blocks.map((b, i) => {
        if (!b.items) return <p key={i}>{renderInline(b.p)}</p>;
        const items = b.items.map((t, j) => <li key={j}>{renderInline(t)}</li>);
        return b.ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>;
      })}
    </div>
  );
}

export default function QuizAI() {
  const ai = usePicoAI();
  const [scope, setScope] = useState('all');
  const [draft, setDraft] = useState('');
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    document.title = 'Tanya Pico AI · Keperawatan & Gizi Klinik · SynnnW Quiziz';
  }, []);

  const messages = ai?.activeThread?.messages || [];

  useEffect(() => {
    listRef.current?.scrollTo?.({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length, ai?.busy, ai?.transientError]);

  const busy = Boolean(ai?.busy);
  const cool = Number(ai?.cool || 0);
  const threads = ai?.threads || [];
  const activeThread = ai?.activeThread || null;
  const isLoggedIn = Boolean(ai?.isLoggedIn);
  const syncing = Boolean(ai?.syncing);
  const transientError = ai?.transientError;
  const showError =
    transientError && (!activeThread || transientError.threadId === activeThread.id) ? transientError : null;
  const loginUrl = buildLoginUrl({ next: PATHS.ai, from: 'quiziz' });

  const handleSend = async (customText) => {
    const text = (customText ?? draft).trim();
    if (!text || busy || cool > 0 || !ai?.sendMessage) return;
    if (!customText) setDraft('');
    await ai.sendMessage(text, { topicScope: scope });
    inputRef.current?.focus?.();
  };

  const starters = STARTERS_BY_SCOPE[scope] || STARTERS_BY_SCOPE.all;
  const activeScopeObj = SCOPES.find((s) => s.id === scope) || SCOPES[0];

  const greetingText =
    scope === 'gizi-klinik'
      ? 'Hmph, mau tanya Gizi Klinik ya? Meskipun modul bacaan Gizi Klinik di web belum jadi, tanya aja langsung soal ADIME, diet penyakit, TKPI/DBMP, PGS, label pangan, atau ANFIS — nanti aku cariin & jawab singkat!'
      : scope === 'keperawatan'
        ? 'Ck, lagi nyari apa tentang Keperawatan? Tanya materi Komdas, FTK, IBD, KesGlob, KDK, Bahasa Inggris, atau tanya lokasi tab/halaman di web sini!'
        : 'Hmph, di sini kamu bebas tanya apa pun tentang Keperawatan maupun Gizi Klinik (walaupun modul Gizi Klinik belum jadi). Ketik pertanyaanmu, biar aku cariin dulu materi & halamannya!';

  return (
    <QuizShell maxWidth={1180}>
      <div className="qzai-page">
        {/* Header Ruang Tanya AI */}
        <section className="uas-hero-card">
          <div className="uas-sec-head" style={{ alignItems: 'center' }}>
            <div className="qzai-hero-id">
              <TemperMascot2D mood={busy ? 'annoyed' : ai?.mood || 'idle'} size={54} />
              <div>
                <span className="uas-hero-kicker">
                  <i className="fa-solid fa-robot" aria-hidden="true" /> Ruang Khusus AI · Keperawatan &amp; Gizi Klinik
                </span>
                <h1 className="uas-hero-title">Tanya Pico AI Apa Saja</h1>
                <p className="uas-hero-lead" style={{ margin: 0 }}>
                  Tanyakan materi <strong>Keperawatan</strong> atau <strong>Gizi Klinik</strong> (ADIME, dietetik, TKPI/DBMP, PGS, label pangan, ANFIS) — meski modul bacaan Gizi Klinik belum lengkap, AI mencari referensi &amp; mengarahkan ke halaman terkait secara otomatis.
                </p>
              </div>
            </div>

            <div className="uas-hero-actions">
              <Link to={PATHS.giziKlinik} className="qz-row-link">
                <i className="fa-solid fa-apple-whole" aria-hidden="true" /> Prodi Gizi Klinik
              </Link>
              <Link to={PATHS.beranda} className="qz-row-link">
                ← Beranda
              </Link>
            </div>
          </div>
        </section>

        {/* Workspace 2 Kolom: Riwayat Akun + Panel Chat Utama */}
        <div className="qzai-workspace">
          {/* Sidebar Riwayat (Desktop tampil, Mobile via tombol toggle) */}
          <aside
            className={`qzai-sidebar${mobileHistoryOpen ? ' is-open' : ''}`}
            aria-label="Riwayat obrolan Pico AI"
          >
            <div className="qzai-side-head">
              <div>
                <h2 className="qzai-side-title">Riwayat Obrolan</h2>
                <p className="qzai-side-meta">
                  {syncing
                    ? 'Menyinkronkan akun…'
                    : isLoggedIn
                      ? `${threads.length} obrolan tersimpan`
                      : 'Mode tamu · login untuk simpan'}
                </p>
              </div>
              <button
                type="button"
                className="qz-btn qz-btn-primary qz-btn-sm"
                onClick={() => {
                  ai?.startNewChat?.();
                  setMobileHistoryOpen(false);
                }}
              >
                <i className="fa-solid fa-plus" aria-hidden="true" /> Baru
              </button>
            </div>

            <div className="qzai-thread-list" data-lenis-prevent>
              {threads.length === 0 ? (
                <div className="qzai-thread-empty">
                  Belum ada riwayat obrolan. Kirim pertanyaan pertamamu di samping, judul otomatis dibuat sesuai topik!
                  {!isLoggedIn && (
                    <div style={{ marginTop: 10 }}>
                      <Link to={loginUrl} className="qz-btn qz-btn-primary qz-btn-sm" style={{ textDecoration: 'none' }}>
                        Masuk Akun →
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                threads.map((t) => {
                  const isCurrent = activeThread?.id === t.id;
                  return (
                    <div key={t.id} className={`qzai-thread-row${isCurrent ? ' is-active' : ''}`}>
                      <button
                        type="button"
                        className="qzai-thread-btn"
                        onClick={() => {
                          ai?.selectThread?.(t.id);
                          setMobileHistoryOpen(false);
                        }}
                      >
                        <span className="qzai-thread-title">{t.title}</span>
                        <span className="qzai-thread-sub">
                          {formatThreadTime(t.updatedAt)} · {t.messages?.length || 0} pesan
                        </span>
                      </button>
                      <button
                        type="button"
                        className="qzai-thread-del"
                        onClick={() => ai?.deleteThread?.(t.id)}
                        aria-label={`Hapus obrolan ${t.title}`}
                        title="Hapus obrolan"
                      >
                        <i className="fa-solid fa-trash-can" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          {/* Area Chat Utama */}
          <section className="qzai-main" aria-label="Area percakapan Pico AI">
            {/* Bar Kontrol Fokus Topik & Riwayat Mobile */}
            <div className="qzai-toolbar">
              <div className="qzai-scopes" role="group" aria-label="Filter bidang pertanyaan">
                {SCOPES.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="qzai-scope-btn"
                    aria-pressed={scope === s.id}
                    onClick={() => setScope(s.id)}
                  >
                    <i className={`fa-solid ${s.icon}`} aria-hidden="true" />
                    <span>{s.label}</span>
                  </button>
                ))}
              </div>

              <div className="qzai-toolbar-right">
                <button
                  type="button"
                  className="qzai-mobile-hist-btn"
                  aria-expanded={mobileHistoryOpen}
                  onClick={() => setMobileHistoryOpen((v) => !v)}
                >
                  <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" />
                  <span>Riwayat ({threads.length})</span>
                </button>
                <button
                  type="button"
                  className="qzai-new-mobile-btn"
                  onClick={() => ai?.startNewChat?.()}
                >
                  <i className="fa-solid fa-plus" aria-hidden="true" />
                  <span>Chat Baru</span>
                </button>
              </div>
            </div>

            {/* Daftar Pesan */}
            <div className="qzai-messages" ref={listRef} data-lenis-prevent aria-live="polite">
              {messages.length === 0 ? (
                <div className="qzai-turn model">
                  <div className="qzai-bubble model">
                    <p style={{ margin: 0 }}>{greetingText}</p>
                  </div>
                </div>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className={`qzai-turn ${m.role === 'user' ? 'user' : 'model'}`}>
                    <div className={`qzai-bubble ${m.role === 'user' ? 'user' : 'model'}`}>
                      {m.role === 'user' ? m.text : <RichMessage text={m.text} />}
                    </div>

                    {m.role === 'model' &&
                      ((Array.isArray(m.sources) && m.sources.length > 0) ||
                        (Array.isArray(m.webSources) && m.webSources.length > 0)) && (
                        <div className="qzai-sources">
                          {(m.sources || []).map((s) => {
                            const isPage = s.kind === 'page';
                            return (
                              <Link
                                key={`${m.id}_${s.to}`}
                                to={s.to}
                                className="qzai-src-link"
                                title={
                                  isPage
                                    ? `Buka ${s.label} — Bagian: ${s.section}`
                                    : `Buka materi: ${s.matkul} — ${s.label}`
                                }
                              >
                                <i
                                  className={isPage ? 'fa-solid fa-compass' : 'fa-solid fa-book-open'}
                                  aria-hidden="true"
                                />
                                <span>
                                  {isPage
                                    ? `${s.label}${s.section ? ` · ${s.section}` : ''}`
                                    : `${s.matkul}${s.badge ? ` · ${s.badge}` : ''}: ${s.label}`}
                                </span>
                              </Link>
                            );
                          })}
                          {(m.webSources || []).map((w) => (
                            <a
                              key={`${m.id}_${w.url}`}
                              href={w.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="qzai-src-link"
                              title={`Sumber pencarian Google: ${w.title}`}
                            >
                              <i className="fa-solid fa-globe" aria-hidden="true" />
                              <span>{w.title}</span>
                            </a>
                          ))}
                        </div>
                      )}
                  </div>
                ))
              )}

              {showError && (
                <div className="qzai-turn model">
                  <div className="qzai-bubble model is-err">
                    <p style={{ margin: 0 }}>{showError.text}</p>
                    {showError.needLogin && (
                      <div style={{ marginTop: 8 }}>
                        <Link to={loginUrl} className="qz-btn qz-btn-primary qz-btn-sm" style={{ textDecoration: 'none' }}>
                          Masuk Akun →
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {busy && (
                <div className="qzai-turn model">
                  <div className="qzai-bubble model">Bentaaar, lagi nyari referensi &amp; mikir nih…</div>
                </div>
              )}
            </div>

            {/* Contoh Pertanyaan Cepat per Bidang */}
            <div className="qzai-starters" aria-label={`Contoh pertanyaan ${activeScopeObj.label}`}>
              {starters.map((promptText) => (
                <button
                  key={promptText}
                  type="button"
                  className="qzai-starter-btn"
                  disabled={busy || cool > 0}
                  onClick={() => handleSend(promptText)}
                >
                  {promptText}
                </button>
              ))}
            </div>

            {/* Kotak Kirim Pesan */}
            <div className="qzai-composer">
              <textarea
                ref={inputRef}
                className="qzai-input"
                rows={2}
                maxLength={1400}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={
                  scope === 'gizi-klinik'
                    ? 'Tanya apa saja tentang Gizi Klinik (ADIME, diet penyakit, TKPI/DBMP, label BPOM, ANFIS)…'
                    : scope === 'keperawatan'
                      ? 'Tanya apa saja tentang Keperawatan atau cari halaman/bagian materi…'
                      : 'Tanya apa saja tentang Keperawatan atau Gizi Klinik ke Pico AI…'
                }
                aria-label="Tulis pertanyaan untuk Pico AI"
              />
              <button
                type="button"
                className="qz-btn qz-btn-primary qzai-send-btn"
                disabled={busy || cool > 0 || !draft.trim()}
                onClick={() => handleSend()}
              >
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
                <span>{cool > 0 ? `${cool}s` : 'Kirim'}</span>
              </button>
            </div>
            <p className="qzai-footnote">
              Fokus: {activeScopeObj.label} · Pencarian materi lintas halaman &amp; Google Search aktif · Enter untuk kirim, Shift+Enter baris baru
            </p>
          </section>
        </div>
      </div>
    </QuizShell>
  );
}
