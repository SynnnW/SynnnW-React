// src/components/quiz/PrintStudioModal.jsx
// Print & Offline Studio terpadu untuk:
//   1. mode="quiz"       — Pilihan "Kerjakan Online" vs "Mau ngerjain offline? Yuk Print!" + cetak A4 (LJK, Kunci Jawaban, 1/2 kolom)
//   2. mode="materi"     — Cetak materi berbasis blok (Komdas, FTK, IBD, KesGlob) per bab atau banyak bab sekaligus
//   3. mode="materi-dom" — Cetak bersih halaman materi JSX aktif (Bahasa Inggris)
// Semua hasil cetak dirender via React Portal (tanpa window.open / innerHTML).
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { readQuizProfile } from '@/lib/quizProfile';
import { shuffleQuestionsOptions } from '@/lib/shuffleQuizOptions';
import { buildLoginUrl } from '@/lib/authRedirect';
import { isGoogleQuizUser } from '@/lib/quizAuth';
import { useQuizSession } from './quizOnboarding';
import {
  OPTION_LETTERS,
  normalizePrintQuestion,
  seededShuffle,
} from './printHelpers';
import '../../styles/quizPrint.css';

/* ── Safe inline markdown renderer (**bold**, *italic*, `code`) untuk lembar cetak materi ── */
const INLINE_TOKEN = /(\*\*[^*]+?\*\*|\*[^*\s][^*]*?\*|`[^`]+`)/g;

function PrintInline({ text }) {
  const parts = String(text ?? '').split(INLINE_TOKEN).filter((x) => x !== '');
  return parts.map((p, i) => {
    if (p.length > 4 && p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.length > 2 && p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
    if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return <em key={i}>{p.slice(1, -1)}</em>;
    return <span key={i}>{p}</span>;
  });
}

/* ── Renderer blok materi versi cetak A4 (semua accordion terbuka otomatis agar tidak ada isi tersembunyi) ── */
function PrintMateriBlocks({ blocks = [], includeQuizKeys = true, collectedQuizzes }) {
  return blocks.map((b, i) => {
    switch (b.t) {
      case 'h':
        return <h3 key={i} className="qps-mat-h3"><PrintInline text={b.x} /></h3>;
      case 'p':
        return <p key={i} className="qps-mat-p"><PrintInline text={b.x} /></p>;
      case 'ul':
      case 'ol': {
        const Tag = b.t;
        return (
          <Tag key={i} className="qps-mat-list">
            {(b.items || []).map((it, j) => (
              <li key={j}><PrintInline text={it} /></li>
            ))}
          </Tag>
        );
      }
      case 'table':
        return (
          <table key={i} className="qps-mat-table">
            <thead>
              <tr>
                {(b.head || []).map((h, j) => (
                  <th key={j}><PrintInline text={h} /></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(b.rows || []).map((r, j) => (
                <tr key={j}>
                  {r.map((c, k) => (
                    <td key={k}><PrintInline text={c} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        );
      case 'box': {
        const lbl = b.v === 'warn' ? 'Perhatian' : b.v === 'ex' ? 'Catatan / Contoh' : 'Tips Penting';
        return (
          <div key={i} className="qps-mat-box">
            <div className="qps-mat-box-lbl">{lbl}</div>
            <div><PrintInline text={b.x} /></div>
          </div>
        );
      }
      case 'acc':
        return (
          <div key={i} className="qps-mat-acc">
            <div className="qps-mat-acc-title"><PrintInline text={b.title} /></div>
            <PrintMateriBlocks
              blocks={b.blocks}
              includeQuizKeys={includeQuizKeys}
              collectedQuizzes={collectedQuizzes}
            />
          </div>
        );
      case 'quiz': {
        const num = collectedQuizzes ? collectedQuizzes.length + 1 : i + 1;
        if (collectedQuizzes) collectedQuizzes.push({ num, q: b });
        return (
          <div key={i} className="qps-q-item" style={{ marginTop: 8 }}>
            <div className="qps-q-stem">
              <span className="qps-q-num">L{num}.</span>
              <span><PrintInline text={b.q} /></span>
            </div>
            <ul className="qps-opts">
              {(b.opts || []).map((opt, idx) => (
                <li key={idx} className="qps-opt">
                  <span className="qps-opt-lbl">{OPTION_LETTERS[idx] || idx + 1}.</span>
                  <span><PrintInline text={opt} /></span>
                </li>
              ))}
            </ul>
          </div>
        );
      }
      default:
        return null;
    }
  });
}

/* ── Lembar Cetak A4 untuk Latsol (dipakai di #qz-print-portal) ── */
function QuizPrintSheet({
  title,
  subtitle,
  questions,
  answerKeyMode,
  layout,
  includeHeader,
  includeLjk,
  prefillProfile,
}) {
  const today = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const profile = prefillProfile ? readQuizProfile() : null;

  return (
    <div className={`qps-sheet${layout === '2col' ? ' qps-sheet--compact' : ''}`}>
      {/* Kop Lembar Soal */}
      <header className="qps-header">
        <div className="qps-header-top">
          <div>
            <div className="qps-brand">Quiziz Keperawatan · Lembar Latihan Offline</div>
            <h1 className="qps-h1">{title}</h1>
            <p className="qps-meta">
              {subtitle ? `${subtitle} · ` : ''}
              {questions.length} Soal Pilihan Ganda · Dicetak {today}
            </p>
          </div>
        </div>

        {includeHeader && (
          <div className="qps-id-grid">
            <div className="qps-id-row">
              <strong>Nama</strong>
              <span>:</span>
              <span className="qps-id-line">{profile?.displayName || ''}</span>
            </div>
            <div className="qps-id-row">
              <strong>NIM</strong>
              <span>:</span>
              <span className="qps-id-line">{profile?.nim || ''}</span>
            </div>
            <div className="qps-id-row">
              <strong>Kelas</strong>
              <span>:</span>
              <span className="qps-id-line">{profile?.kelas ? `Kelas ${profile.kelas}` : ''}</span>
            </div>
            <div className="qps-id-row">
              <strong>Skor</strong>
              <span>:</span>
              <span className="qps-id-line">______ / {questions.length}</span>
            </div>
          </div>
        )}
      </header>

      {/* Daftar Soal */}
      <div className={`qps-q-list${layout === '2col' ? ' qps-q-list--2col' : ''}`}>
        {questions.map((q, idx) => {
          const num = idx + 1;
          const correctLetter = OPTION_LETTERS[q.correct] || '?';
          const correctText = q.options?.[q.correct] || '';
          return (
            <article key={`${q.id}_${idx}`} className="qps-q-item">
              {q.passage && <div className="qps-passage">{q.passage}</div>}
              <div className="qps-q-stem">
                <span className="qps-q-num">{num}.</span>
                <span>{q.text}</span>
              </div>
              <ul className="qps-opts">
                {q.options.map((opt, oi) => (
                  <li key={oi} className="qps-opt">
                    <span className="qps-opt-lbl">{OPTION_LETTERS[oi] || oi + 1}.</span>
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>

              {answerKeyMode === 'inline' && (
                <div className="qps-inline-ans">
                  <strong>Kunci: {correctLetter}.</strong> {correctText}
                  {q.explanation ? ` — ${q.explanation}` : ''}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Lembar Jawab (LJK) halaman terpisah */}
      {includeLjk && (
        <section className="qps-page-break">
          <h2 className="qps-sec-title">Lembar Jawab (LJK) — {title}</h2>
          <p className="qps-sec-sub">
            Silang atau lingkari huruf jawaban yang kamu pilih untuk masing-masing nomor soal ({questions.length} soal).
          </p>
          <div className="qps-ljk-grid">
            {questions.map((q, idx) => {
              const optCount = Math.max(4, Math.min(5, q.options?.length || 5));
              return (
                <div key={`ljk_${idx}`} className="qps-ljk-row">
                  <span className="qps-ljk-num">{idx + 1}.</span>
                  <span className="qps-ljk-bubbles">
                    {OPTION_LETTERS.slice(0, optCount).map((ltr) => (
                      <span key={ltr} className="qps-ljk-b">{ltr}</span>
                    ))}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Kunci Jawaban di halaman terpisah */}
      {(answerKeyMode === 'end-table' || answerKeyMode === 'end-full') && (
        <section className="qps-page-break">
          <h2 className="qps-sec-title">
            {answerKeyMode === 'end-full' ? 'Kunci Jawaban & Pembahasan' : 'Kunci Jawaban'} — {title}
          </h2>
          <p className="qps-sec-sub">
            Dipisahkan di halaman akhir agar tidak bocor saat mengerjakan soal offline ({questions.length} soal).
          </p>

          <div className="qps-key-grid">
            {questions.map((q, idx) => (
              <div key={`key_${idx}`} className="qps-key-cell">
                <span>No. {idx + 1}</span>
                <strong>{OPTION_LETTERS[q.correct] || '?'}</strong>
              </div>
            ))}
          </div>

          {answerKeyMode === 'end-full' && (
            <div className="qps-exp-list">
              {questions.map((q, idx) => {
                const ltr = OPTION_LETTERS[q.correct] || '?';
                const ansText = q.options?.[q.correct] || '';
                return (
                  <div key={`exp_${idx}`} className="qps-exp-item">
                    <strong>No. {idx + 1} · Kunci {ltr}:</strong> {ansText}
                    {q.explanation && (
                      <div style={{ marginTop: 3, color: '#334155' }}>{q.explanation}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      <footer className="qps-footer">
        <span>Quiziz Keperawatan · Bahan latihan mandiri (cocokkan dengan materi resmi dosen).</span>
        <span>Lembar Latihan Offline</span>
      </footer>
    </div>
  );
}

/* ── Lembar Cetak A4 untuk Materi Berbasis Blok ── */
function MateriPrintSheet({ title, subtitle, loadedBabs, includeQuizKeys, compact }) {
  const today = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className={`qps-sheet${compact ? ' qps-sheet--compact' : ''}`}>
      <header className="qps-header">
        <div className="qps-brand">Quiziz Keperawatan · Modul Materi Cetak</div>
        <h1 className="qps-h1">{title}</h1>
        <p className="qps-meta">
          {subtitle ? `${subtitle} · ` : ''}
          {loadedBabs.length} Bab · Dicetak {today}
        </p>
      </header>

      {loadedBabs.map((item) => {
        const quizzes = [];
        return (
          <section key={item.id} className="qps-bab-section">
            <h2 className="qps-bab-h2">{item.label}</h2>
            {item.data?.sumber && (
              <p className="qps-sec-sub">Sumber: {item.data.sumber}</p>
            )}
            <PrintMateriBlocks
              blocks={item.data?.blocks || []}
              includeQuizKeys={includeQuizKeys}
              collectedQuizzes={quizzes}
            />
            {includeQuizKeys && quizzes.length > 0 && (
              <div className="qps-mat-box" style={{ marginTop: 12 }}>
                <div className="qps-mat-box-lbl">Kunci Jawaban Latihan Bab Ini</div>
                {quizzes.map(({ num, q }) => (
                  <div key={num} style={{ marginBottom: 4 }}>
                    <strong>L{num}: {OPTION_LETTERS[q.ans] || '?'}</strong>
                    {q.opts?.[q.ans] ? ` (${q.opts[q.ans]})` : ''}
                    {q.exp ? ` — ${q.exp}` : ''}
                  </div>
                ))}
              </div>
            )}
          </section>
        );
      })}

      <footer className="qps-footer">
        <span>Quiziz Keperawatan · Ringkasan materi belajar mandiri.</span>
        <span>Modul Materi Cetak</span>
      </footer>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════
   MAIN COMPONENT: PrintStudioModal
════════════════════════════════════════════════════════════════ */
export default function PrintStudioModal({
  open,
  onClose,
  mode = 'quiz', // 'quiz' | 'materi' | 'materi-dom'
  showChoiceFirst = false,
  onStartOnline,
  title = 'Latihan Soal',
  subtitle = '',
  questions = [],
  babs = [],
  currentBabId = null,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { ready: sessionReady, user: sessionUser } = useQuizSession();
  const isGoogleUser = isGoogleQuizUser(sessionUser);
  const quizBlockedByAuth = mode === 'quiz' && sessionReady && !isGoogleUser;
  const [step, setStep] = useState(showChoiceFirst && mode === 'quiz' ? 'choice' : 'config');

  // Quiz print state (acak opsi jawaban A-E deterministik per buka modal, urutan soal tetap)
  const [optionSeed] = useState(() => Math.floor(Math.random() * 0x7ffffffe) + 1);
  const normalizedAll = useMemo(() => {
    const base = Array.isArray(questions) ? questions.map(normalizePrintQuestion).filter(Boolean) : [];
    return shuffleQuestionsOptions(base, null, optionSeed).questions;
  }, [questions, optionSeed]);
  const totalQ = normalizedAll.length;

  const [answerKeyMode, setAnswerKeyMode] = useState('end-table'); // 'end-table' | 'end-full' | 'inline' | 'none'
  const [layout, setLayout] = useState(totalQ >= 50 ? '2col' : '1col');
  const [includeHeader, setIncludeHeader] = useState(true);
  const [prefillProfile, setPrefillProfile] = useState(false);
  const [includeLjk, setIncludeLjk] = useState(true);
  const [shuffleOrder, setShuffleOrder] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [rangeStart, setRangeStart] = useState(1);
  const [rangeEnd, setRangeEnd] = useState(Math.max(1, totalQ));
  const [showPreview, setShowPreview] = useState(false);

  // Materi print state
  const [selectedBabIds, setSelectedBabIds] = useState(() => {
    if (currentBabId) return [currentBabId];
    return babs.map((b) => b.id);
  });
  const [includeQuizKeys, setIncludeQuizKeys] = useState(true);
  const [compactMateri, setCompactMateri] = useState(false);
  const [loadingMateri, setLoadingMateri] = useState(false);
  const [materiErr, setMateriErr] = useState('');
  const [loadedBabs, setLoadedBabs] = useState([]);

  // Print portal state
  const [printingPayload, setPrintingPayload] = useState(null);
  const cleanupRef = useRef(null);

  // Close on Escape
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Cleanup print class on unmount
  useEffect(() => {
    return () => {
      document.body.classList.remove('qz-printing', 'qz-printing-dom');
      if (cleanupRef.current) cleanupRef.current();
    };
  }, []);

  const preparedQuestions = useMemo(() => {
    if (mode !== 'quiz' || totalQ === 0) return [];
    const safeStart = Math.max(1, Math.min(totalQ, Number(rangeStart) || 1));
    const safeEnd = Math.max(safeStart, Math.min(totalQ, Number(rangeEnd) || totalQ));
    const sliced = normalizedAll.slice(safeStart - 1, safeEnd);
    return shuffleOrder ? seededShuffle(sliced, shuffleSeed) : sliced;
  }, [mode, totalQ, normalizedAll, rangeStart, rangeEnd, shuffleOrder, shuffleSeed]);

  if (!open) return null;

  const triggerPortalPrint = (payload) => {
    setPrintingPayload(payload);
    document.body.classList.add('qz-printing');

    const cleanup = () => {
      document.body.classList.remove('qz-printing');
      window.removeEventListener('afterprint', cleanup);
      cleanupRef.current = null;
    };
    cleanupRef.current = cleanup;
    window.addEventListener('afterprint', cleanup);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.print();
        // Fallback cleanup jika browser mobile tidak memicu afterprint
        setTimeout(() => {
          if (cleanupRef.current) cleanupRef.current();
        }, 1200);
      });
    });
  };

  const handlePrintQuiz = () => {
    if (preparedQuestions.length === 0) return;
    triggerPortalPrint({
      kind: 'quiz',
      title,
      subtitle,
      questions: preparedQuestions,
      answerKeyMode,
      layout,
      includeHeader,
      includeLjk,
      prefillProfile,
    });
  };

  const handlePrintMateri = async () => {
    const chosen = babs.filter((b) => selectedBabIds.includes(b.id));
    if (chosen.length === 0) {
      setMateriErr('Pilih minimal 1 bab yang ingin dicetak.');
      return;
    }
    setMateriErr('');
    setLoadingMateri(true);
    try {
      const results = await Promise.all(
        chosen.map(async (b) => {
          const mod = await b.load();
          return { id: b.id, label: b.label, data: mod.default };
        })
      );
      setLoadedBabs(results);
      setLoadingMateri(false);
      triggerPortalPrint({
        kind: 'materi',
        title,
        subtitle,
        loadedBabs: results,
        includeQuizKeys,
        compact: compactMateri,
      });
    } catch {
      setLoadingMateri(false);
      setMateriErr('Gagal memuat sebagian bab materi. Periksa koneksi lalu coba lagi.');
    }
  };

  const handlePrintDomMateri = () => {
    document.body.classList.add('qz-printing-dom');
    const cleanup = () => {
      document.body.classList.remove('qz-printing-dom');
      window.removeEventListener('afterprint', cleanup);
      cleanupRef.current = null;
    };
    cleanupRef.current = cleanup;
    window.addEventListener('afterprint', cleanup);
    requestAnimationFrame(() => {
      window.print();
      setTimeout(() => {
        if (cleanupRef.current) cleanupRef.current();
      }, 1200);
    });
  };

  const toggleBab = (id) => {
    setSelectedBabIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <>
      {createPortal(
        <div
          className="qp-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="qp-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
        >
          <div className="qp-modal" data-lenis-prevent>
            {/* ── Header ── */}
            <div className="qp-head">
              <div>
                <div className="qp-kicker">
                  {step === 'choice'
                    ? 'Pilih Cara Mengerjakan'
                    : mode === 'quiz'
                      ? 'Print & Offline Studio · Latsol'
                      : 'Print & Offline Studio · Materi'}
                </div>
                <h2 id="qp-modal-title" className="qp-title">{title}</h2>
                {subtitle && <p className="qp-sub">{subtitle}</p>}
              </div>
              <button
                type="button"
                className="qp-close"
                onClick={onClose}
                aria-label="Tutup"
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            </div>

            {/* ── GATE WAJIB GOOGLE (Khusus pengerjaan / cetak soal Quiziz) ── */}
            {quizBlockedByAuth ? (
              <>
                <div className="qp-body">
                  <div className="qp-sec" style={{ textAlign: 'center', padding: '18px 8px' }}>
                    <div className="qp-choice-ico" style={{ margin: '0 auto 12px' }}>
                      <i className="fa-brands fa-google" aria-hidden="true" />
                    </div>
                    <h3 style={{ margin: '0 0 8px' }}>Wajib Masuk dengan Google</h3>
                    <p className="qp-sec-hint" style={{ maxWidth: 460, margin: '0 auto 18px' }}>
                      {sessionUser?.isAnonymous
                        ? 'Sesi anonim tidak dapat digunakan di Quiziz. Masuk dengan akun Google untuk mengerjakan atau mencetak latihan soal.'
                        : sessionUser
                          ? `Akun email biasa (${sessionUser.email || 'non-Google'}) tidak didukung di Quiziz. Masuk dengan akun Google untuk melanjutkan.`
                          : 'Khusus Quiziz wajib masuk dengan akun Google sebelum mengerjakan soal secara online maupun mencetak soal.'}
                    </p>
                    <button
                      type="button"
                      className="qp-btn qp-btn-primary"
                      onClick={() => {
                        onClose?.();
                        navigate(buildLoginUrl({ next: location.pathname + location.search, from: 'quiziz' }));
                      }}
                    >
                      <i className="fa-brands fa-google" aria-hidden="true" /> Masuk dengan Google →
                    </button>
                  </div>
                </div>
                <div className="qp-foot">
                  <span className="qp-choice-meta">
                    Login anonim dan login email/password biasa dinonaktifkan untuk area Quiziz.
                  </span>
                  <button type="button" className="qp-btn qp-btn-sm" onClick={onClose}>
                    Tutup
                  </button>
                </div>
              </>
            ) : step === 'choice' && mode === 'quiz' ? (
              <>
                <div className="qp-body">
                  <div className="qp-choice-grid">
                    <button
                      type="button"
                      className="qp-choice-card qp-choice-card--primary"
                      onClick={() => {
                        onClose?.();
                        onStartOnline?.();
                      }}
                    >
                      <div>
                        <div className="qp-choice-ico">
                          <i className="fa-solid fa-laptop" aria-hidden="true" />
                        </div>
                        <h3 style={{ marginTop: 12 }}>Kerjakan Online di Web</h3>
                        <p>
                          Langsung mulai {totalQ} soal interaktif dengan timer opsional, pengulangan 2× soal salah, Pico AI, &amp; masuk leaderboard.
                        </p>
                      </div>
                      <span className="qp-choice-cta">
                        Lanjut Kerjakan Online <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                      </span>
                    </button>

                    <button
                      type="button"
                      className="qp-choice-card qp-choice-card--print"
                      onClick={() => setStep('config')}
                    >
                      <div>
                        <div className="qp-choice-ico">
                          <i className="fa-solid fa-print" aria-hidden="true" />
                        </div>
                        <h3 style={{ marginTop: 12 }}>Mau Ngerjain Offline? Yuk Print!</h3>
                        <p>
                          Cetak kertas A4 atau simpan PDF rapi ({totalQ} soal) lengkap dengan LJK &amp; pilihan letak Kunci Jawaban biar bisa coret-coret offline.
                        </p>
                      </div>
                      <span className="qp-choice-cta">
                        Atur Cetak &amp; Kunci Jawaban <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                </div>

                <div className="qp-foot">
                  <span className="qp-choice-meta">
                    Semua elemen web otomatis dibersihkan saat mencetak — hasil kertas hanya berisi soal, LJK, &amp; kunci jawaban.
                  </span>
                  <button type="button" className="qp-btn qp-btn-sm" onClick={onClose}>
                    Batal
                  </button>
                </div>
              </>
            ) : mode === 'quiz' ? (
              /* ── STEP 2A: PENGATURAN CETAK LATSOL ── */
              <>
                <div className="qp-body">
                  {/* Letak Kunci Jawaban */}
                  <div className="qp-sec">
                    <div className="qp-sec-label">1. Letak Kunci Jawaban</div>
                    <div className="qp-opt-grid" role="group" aria-label="Pilih letak kunci jawaban">
                      {[
                        {
                          id: 'end-table',
                          title: 'Halaman Terpisah di Akhir',
                          desc: 'Soal bersih dulu, lalu tabel kunci A–E di halaman terakhir.',
                        },
                        {
                          id: 'end-full',
                          title: 'Akhir + Pembahasan Lengkap',
                          desc: 'Tabel kunci + penjelasan lengkap tiap nomor di halaman akhir.',
                        },
                        {
                          id: 'inline',
                          title: 'Langsung di Bawah Tiap Soal',
                          desc: 'Cocok untuk belajar baca santai offline tanpa bolak-balik.',
                        },
                        {
                          id: 'none',
                          title: 'Soal Saja (Tanpa Kunci)',
                          desc: 'Lembar ujian murni tanpa kunci jawaban sama sekali.',
                        },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className="qp-opt-btn"
                          aria-pressed={answerKeyMode === opt.id}
                          onClick={() => setAnswerKeyMode(opt.id)}
                        >
                          <strong>{opt.title}</strong>
                          <span>{opt.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tata Letak Kertas */}
                  <div className="qp-sec">
                    <div className="qp-sec-label">2. Tata Letak Kertas A4</div>
                    <div className="qp-opt-grid" role="group" aria-label="Pilih tata letak kertas">
                      <button
                        type="button"
                        className="qp-opt-btn"
                        aria-pressed={layout === '1col'}
                        onClick={() => setLayout('1col')}
                      >
                        <strong>1 Kolom (Standar)</strong>
                        <span>Huruf lega &amp; ruang coret-coret lebih luas.</span>
                      </button>
                      <button
                        type="button"
                        className="qp-opt-btn"
                        aria-pressed={layout === '2col'}
                        onClick={() => setLayout('2col')}
                      >
                        <strong>2 Kolom (Hemat Kertas)</strong>
                        <span>Rekomendasi untuk 50–200 soal, irit hingga 50% halaman.</span>
                      </button>
                    </div>
                  </div>

                  {/* Rentang Soal & Opsi Tambahan */}
                  <div className="qp-sec">
                    <div className="qp-sec-label">3. Kelengkapan Lembar ({preparedQuestions.length} dari {totalQ} soal)</div>
                    {totalQ > 10 && (
                      <div className="qp-range-row">
                        <label className="qp-range-field">
                          Dari No.
                          <input
                            type="number"
                            min={1}
                            max={totalQ}
                            value={rangeStart}
                            onChange={(e) => setRangeStart(e.target.value)}
                          />
                        </label>
                        <label className="qp-range-field">
                          Sampai No.
                          <input
                            type="number"
                            min={1}
                            max={totalQ}
                            value={rangeEnd}
                            onChange={(e) => setRangeEnd(e.target.value)}
                          />
                        </label>
                        {(Number(rangeStart) !== 1 || Number(rangeEnd) !== totalQ) && (
                          <button
                            type="button"
                            className="qp-link-btn"
                            onClick={() => {
                              setRangeStart(1);
                              setRangeEnd(totalQ);
                            }}
                          >
                            Reset semua ({totalQ} soal)
                          </button>
                        )}
                      </div>
                    )}

                    <div className="qp-checks">
                      <label className="qp-check-row">
                        <input
                          type="checkbox"
                          checked={includeHeader}
                          onChange={(e) => setIncludeHeader(e.target.checked)}
                        />
                        <span>Sertakan <strong>Kop Lembar Ujian</strong> (kolom Nama, NIM, Kelas, &amp; Skor)</span>
                      </label>
                      {includeHeader && (
                        <label className="qp-check-row" style={{ marginLeft: 18 }}>
                          <input
                            type="checkbox"
                            checked={prefillProfile}
                            onChange={(e) => setPrefillProfile(e.target.checked)}
                          />
                          <span>Isi otomatis Nama/NIM/Kelas dari profil Quiziz-ku (kosongkan jika mau difotokopi bareng teman)</span>
                        </label>
                      )}
                      <label className="qp-check-row">
                        <input
                          type="checkbox"
                          checked={includeLjk}
                          onChange={(e) => setIncludeLjk(e.target.checked)}
                        />
                        <span>Sertakan <strong>Lembar Jawab (LJK)</strong> bulat A–E di halaman terpisah</span>
                      </label>
                      <label className="qp-check-row">
                        <input
                          type="checkbox"
                          checked={shuffleOrder}
                          onChange={(e) => {
                            const next = e.target.checked;
                            setShuffleOrder(next);
                            if (next) setShuffleSeed((s) => s + 1);
                          }}
                        />
                        <span><strong>Acak urutan soal</strong> (biar tidak hafal posisi nomor)</span>
                      </label>
                    </div>
                  </div>

                  {/* Pratinjau Ringkas */}
                  <div className="qp-sec">
                    <button
                      type="button"
                      className="qp-link-btn"
                      style={{ alignSelf: 'flex-start' }}
                      onClick={() => setShowPreview((p) => !p)}
                    >
                      {showPreview ? 'Sembunyikan Pratinjau Lembar ▲' : 'Lihat Pratinjau Contoh Lembar Cetak ▼'}
                    </button>
                    {showPreview && (
                      <div className="qp-preview-box">
                        <div className="qp-preview-banner">
                          <span>Pratinjau 2 soal pertama ({layout === '2col' ? '2 Kolom' : '1 Kolom'})</span>
                          <span>
                            Kunci:{' '}
                            {answerKeyMode === 'end-table'
                              ? 'Tabel di Akhir'
                              : answerKeyMode === 'end-full'
                                ? 'Akhir + Pembahasan'
                                : answerKeyMode === 'inline'
                                  ? 'Di Bawah Soal'
                                  : 'Tanpa Kunci'}
                          </span>
                        </div>
                        <QuizPrintSheet
                          title={title}
                          subtitle={subtitle}
                          questions={preparedQuestions.slice(0, 2)}
                          answerKeyMode={answerKeyMode}
                          layout="1col"
                          includeHeader={includeHeader}
                          includeLjk={false}
                          prefillProfile={prefillProfile}
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="qp-foot">
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {showChoiceFirst && (
                      <button type="button" className="qp-btn qp-btn-sm" onClick={() => setStep('choice')}>
                        ← Kembali
                      </button>
                    )}
                    <button type="button" className="qp-btn qp-btn-sm" onClick={onClose}>
                      Tutup
                    </button>
                  </div>
                  <button
                    type="button"
                    className="qp-btn qp-btn-primary"
                    disabled={preparedQuestions.length === 0}
                    onClick={handlePrintQuiz}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Cetak / Simpan PDF ({preparedQuestions.length} Soal)
                  </button>
                </div>
              </>
            ) : mode === 'materi' ? (
              /* ── STEP 2B: PENGATURAN CETAK MATERI BERBASIS BLOK ── */
              <>
                <div className="qp-body">
                  <div className="qp-sec">
                    <div className="qp-sec-label">
                      1. Pilih Bab Materi yang Ingin Dicetak ({selectedBabIds.length}/{babs.length} dipilih)
                    </div>
                    <div className="qp-bab-actions">
                      <button
                        type="button"
                        className="qp-link-btn"
                        onClick={() => setSelectedBabIds(babs.map((b) => b.id))}
                      >
                        Pilih Semua ({babs.length})
                      </button>
                      {currentBabId && (
                        <button
                          type="button"
                          className="qp-link-btn"
                          onClick={() => setSelectedBabIds([currentBabId])}
                        >
                          Bab Ini Saja
                        </button>
                      )}
                      <button
                        type="button"
                        className="qp-link-btn"
                        onClick={() => setSelectedBabIds([])}
                      >
                        Kosongkan
                      </button>
                    </div>

                    <div className="qp-bab-list">
                      {babs.map((b) => (
                        <label key={b.id} className="qp-bab-item" title={b.label}>
                          <input
                            type="checkbox"
                            checked={selectedBabIds.includes(b.id)}
                            onChange={() => toggleBab(b.id)}
                          />
                          <span>{b.label}</span>
                        </label>
                      ))}
                    </div>
                    {materiErr && (
                      <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--bad, #dc2626)' }}>
                        {materiErr}
                      </p>
                    )}
                  </div>

                  <div className="qp-sec">
                    <div className="qp-sec-label">2. Pengaturan Cetak Materi</div>
                    <div className="qp-checks">
                      <label className="qp-check-row">
                        <input
                          type="checkbox"
                          checked={includeQuizKeys}
                          onChange={(e) => setIncludeQuizKeys(e.target.checked)}
                        />
                        <span>Sertakan <strong>Kunci Jawaban</strong> latihan soal di bagian akhir tiap bab</span>
                      </label>
                      <label className="qp-check-row">
                        <input
                          type="checkbox"
                          checked={compactMateri}
                          onChange={(e) => setCompactMateri(e.target.checked)}
                        />
                        <span>Mode <strong>Hemat Kertas</strong> (ukuran huruf lebih ringkas, semua accordion terbuka otomatis)</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="qp-foot">
                  <button type="button" className="qp-btn qp-btn-sm" onClick={onClose}>
                    Tutup
                  </button>
                  <button
                    type="button"
                    className="qp-btn qp-btn-primary"
                    disabled={loadingMateri || selectedBabIds.length === 0}
                    onClick={handlePrintMateri}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" />{' '}
                    {loadingMateri
                      ? 'Menyiapkan materi...'
                      : `Cetak / Simpan PDF (${selectedBabIds.length} Bab)`}
                  </button>
                </div>
              </>
            ) : (
              /* ── STEP 2C: CETAK MATERI BAHASA INGGRIS (DOM BERSIH) ── */
              <>
                <div className="qp-body">
                  <div className="qp-sec">
                    <div className="qp-sec-label">Cetak Bersih Materi Aktif</div>
                    <p className="qp-sec-hint" style={{ marginTop: 0 }}>
                      Sidebar, tombol navigasi, dan maskot AI otomatis disembunyikan saat mencetak. Di dialog cetak browser, pilih printer atau <strong>Save as PDF</strong>.
                    </p>
                  </div>
                </div>

                <div className="qp-foot">
                  <button type="button" className="qp-btn qp-btn-sm" onClick={onClose}>
                    Tutup
                  </button>
                  <button
                    type="button"
                    className="qp-btn qp-btn-primary"
                    onClick={handlePrintDomMateri}
                  >
                    <i className="fa-solid fa-print" aria-hidden="true" /> Cetak / Simpan PDF Sekarang
                  </button>
                </div>
              </>
            )}
          </div>
        </div>,
        document.body
      )}

      {/* ── PORTAL LEMBAR A4 BERSIH (hanya tampil saat @media print aktif) ── */}
      {printingPayload && createPortal(
        <div id="qz-print-portal" aria-hidden="true">
          {printingPayload.kind === 'quiz' ? (
            <QuizPrintSheet
              title={printingPayload.title}
              subtitle={printingPayload.subtitle}
              questions={printingPayload.questions}
              answerKeyMode={printingPayload.answerKeyMode}
              layout={printingPayload.layout}
              includeHeader={printingPayload.includeHeader}
              includeLjk={printingPayload.includeLjk}
              prefillProfile={printingPayload.prefillProfile}
            />
          ) : (
            <MateriPrintSheet
              title={printingPayload.title}
              subtitle={printingPayload.subtitle}
              loadedBabs={printingPayload.loadedBabs || loadedBabs}
              includeQuizKeys={printingPayload.includeQuizKeys}
              compact={printingPayload.compact}
            />
          )}
        </div>,
        document.body
      )}
    </>
  );
}
