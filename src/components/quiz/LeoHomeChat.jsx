// src/components/quiz/LeoHomeChat.jsx
// Kartu chat cepat Pico AI 2D di beranda Quiziz — terhubung langsung ke PicoAIContext global
// (riwayat chat per akun, judul otomatis, pencarian materi lintas matkul, dan persisten saat pindah halaman).
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { TemperMascot2D } from '../CloudeeBubble';
import { usePicoAI } from './picoContextDef';
import { buildLoginUrl } from '@/lib/authRedirect';
import '../../styles/leoHome.css';

const GREETING = 'Hmph, mau belajar apa hari ini? Tanya materi, cari fitur halaman/bagian mana, atau soal keperawatan apa aja — aku cariin dulu & obrolannya ikut kamu jalan-jalan!';
const STARTERS = ['Di mana latihan verb Inggris?', 'Teori Dorothea Orem FTK apa?', 'Ringkasan FTK di bagian mana?', 'Jadwal UAS apa aja?'];

// Renderer markdown terbatas: paragraf, daftar, **tebal**, *miring*, `kode`.
const TOKEN = /(\*\*[^*]+?\*\*|\*[^*\s][^*]*?\*|`[^`]+`)/g;
function inline(text) {
  return String(text).split(TOKEN).filter(Boolean).map((p, i) => {
    if (p.length > 4 && p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (p.length > 2 && p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
    if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return <em key={i}>{p.slice(1, -1)}</em>;
    return p;
  });
}

function PicoHomeText({ text }) {
  const blocks = [];
  let list = null;
  String(text).split('\n').forEach((raw) => {
    const line = raw.trim();
    const li = line.match(/^([-*•]|\d+[.)])\s+(.*)$/);
    if (li) {
      const ordered = /\d/.test(li[1]);
      if (!list || list.ordered !== ordered) { list = { ordered, items: [] }; blocks.push(list); }
      list.items.push(li[2]);
    } else {
      list = null;
      if (line) blocks.push({ p: line });
    }
  });
  return blocks.map((b, i) => {
    if (!b.items) return <p key={i}>{inline(b.p)}</p>;
    const items = b.items.map((t, j) => <li key={j}>{inline(t)}</li>);
    return b.ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>;
  });
}

export default function LeoHomeChat() {
  const ai = usePicoAI();
  const [text, setText] = useState('');
  const listRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const asked = useRef(null);
  const latestRef = useRef({ busy: false, cool: 0, send: null });

  const messages = ai?.activeThread?.messages || [];
  const busy = Boolean(ai?.busy);
  const cool = ai?.cool || 0;
  const mood = ai?.mood || 'idle';
  const threads = ai?.threads || [];
  const activeThread = ai?.activeThread;
  const showError = ai?.transientError && (!activeThread || ai.transientError.threadId === activeThread.id)
    ? ai.transientError
    : null;

  useEffect(() => {
    const el = listRef.current;
    if (el && messages.length) el.scrollTop = el.scrollHeight;
  }, [messages.length, busy, showError]);

  const send = async (override) => {
    const q = (override ?? text).trim();
    if (!q || !ai || busy || cool > 0) return;
    if (!override) setText('');
    await ai.sendMessage(q);
  };

  useEffect(() => {
    latestRef.current = { busy, cool, send };
  });

  // Pertanyaan dari command palette ("Tanya Pico: ...")
  useEffect(() => {
    const ask = location.state?.ask;
    if (!ask || asked.current === location.key) return;
    asked.current = location.key;
    setTimeout(() => {
      const q = String(ask).slice(0, 2000);
      const cur = latestRef.current;
      if (cur.busy || cur.cool > 0) setText((t) => t || q);
      else cur.send?.(q);
      navigate(`${location.pathname}${location.search}`, { replace: true, state: null });
    }, 0);
  }, [location, navigate]);

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const loginUrl = buildLoginUrl({ next: location.pathname + location.search, from: 'quiziz' });

  return (
    <section className="qz-leo" aria-labelledby="qz-leo-title">
      <div className="qz-leo-head" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
          <TemperMascot2D mood={busy ? 'annoyed' : mood} size={56} className="qz-leo-pico" />
          <div style={{ minWidth: 0 }}>
            <h1 id="qz-leo-title" className="qz-leo-title">
              {activeThread?.title || 'Tanya Pico AI · Mode Sewot'}
            </h1>
            <p className="qz-leo-lead">
              Bisa buka semua materi otomatis &amp; chat tetap ikut saat kamu pindah halaman.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
          {threads.length > 0 && (
            <button
              type="button"
              className="qz-leo-chip"
              onClick={() => {
                ai?.setMinimized(false);
                ai?.setChatOpen(true);
                ai?.setHistoryOpen(true);
              }}
            >
              <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> Riwayat ({threads.length})
            </button>
          )}
          {messages.length > 0 && (
            <button
              type="button"
              className="qz-leo-chip"
              onClick={() => ai?.startNewChat()}
            >
              + Chat Baru
            </button>
          )}
        </div>
      </div>

      <div className="qz-leo-list" ref={listRef} role="log" aria-label="Percakapan dengan Pico AI" tabIndex={0}>
        {messages.length === 0 && (
          <div className="qz-leo-turn model">
            <div className="qz-leo-msg model"><PicoHomeText text={GREETING} /></div>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`qz-leo-turn ${m.role === 'user' ? 'user' : 'model'}`}>
            <div className={`qz-leo-msg ${m.role === 'user' ? 'user' : 'model'}`}>
              {m.role === 'user' ? m.text : <PicoHomeText text={m.text} />}
            </div>
            {m.role === 'model' && ((Array.isArray(m.sources) && m.sources.length > 0) || (Array.isArray(m.webSources) && m.webSources.length > 0)) && (
              <div className="qz-leo-links">
                {(m.sources || []).map((s) => {
                  const isPage = s.kind === 'page';
                  return (
                    <Link key={`${m.id}_${s.to}`} to={s.to} className="qz-leo-chip">
                      {isPage
                        ? `🧭 ${s.label}${s.section ? ` (${s.section})` : ''}`
                        : `📖 ${s.matkul}${s.badge ? ` · ${s.badge}` : ''}: ${s.label}`}
                    </Link>
                  );
                })}
                {(m.webSources || []).map((w) => (
                  <a
                    key={`${m.id}_${w.url}`}
                    href={w.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qz-leo-chip"
                  >
                    🌐 {w.title}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}

        {showError && (
          <div className="qz-leo-turn model">
            <div className="qz-leo-msg model err">
              <PicoHomeText text={showError.text} />
              {showError.needLogin && (
                <div style={{ marginTop: 8 }}>
                  <Link to={loginUrl} className="qz-leo-chip">Masuk Akun →</Link>
                </div>
              )}
            </div>
          </div>
        )}

        {busy && <div className="qz-leo-status" role="status">Pico lagi nyari materi &amp; nyiapin jawaban singkat…</div>}
      </div>

      {messages.length === 0 && (
        <div className="qz-leo-starters">
          {STARTERS.map((s) => (
            <button key={s} type="button" className="qz-leo-chip" onClick={() => send(s)} disabled={busy || cool > 0}>
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="qz-leo-foot">
        <div className="qz-leo-row">
          <textarea
            className="qz-leo-input"
            rows={1}
            value={text}
            maxLength={1200}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKey}
            placeholder="Tanya materi apa aja ke Pico AI…"
            aria-label="Pertanyaan untuk Pico AI"
          />
          <button
            type="button"
            className="qz-leo-send"
            onClick={() => send()}
            disabled={busy || cool > 0 || !text.trim()}
          >
            {busy ? 'Mikir…' : cool > 0 ? `${cool}s` : 'Kirim'}
          </button>
        </div>
        <p className="qz-leo-note">
          {ai?.isLoggedIn
            ? 'Riwayat chat otomatis diberi judul & tersimpan di akunmu. Balasan dibuat singkat biar cepat dibaca.'
            : 'Login akun utama biar riwayat chat tersimpan & bisa tanya Pico AI di seluruh halaman Quiziz.'}
        </p>
      </div>
    </section>
  );
}
