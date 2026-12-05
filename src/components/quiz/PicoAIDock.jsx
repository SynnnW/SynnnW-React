// src/components/quiz/PicoAIDock.jsx
// Maskot 2D tempramental (Pico) + Panel Chat AI & Riwayat Akun yang bebas dibawa jalan-jalan
// di seluruh area Quiziz, Materi, Latsol, dan UAS.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TemperMascot2D } from '../CloudeeBubble';
import { usePicoAI } from './picoContextDef';
import { formatThreadTime } from './picoHistoryStore';
import { buildLoginUrl } from '@/lib/authRedirect';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const LINES = {
  correct: [
    'Ya udah sih, benar. Jangan sombong dulu.',
    'Tumben mikir. Lanjut, jangan kendor.',
    'Hoki atau emang bisa? Oke lah, benar.',
    'Nah gitu dong, masa salah mulu.',
  ],
  wrong: [
    'Aduh... beneran milih itu? Baca pembahasannya woi!',
    'SALAH! Untung entar diulang 2× biar gak lupa.',
    'Hadeeeh, udah kuduga bakal kejebak di sini.',
    'Ck, salah lagi. Buka Pico AI sini kalau buntu!',
  ],
  streak3: [
    '3× benar berturut-turut. Oke, boleh juga otakmu.',
    'Eh? Lagi on fire ya? Jangan kepeleset entar.',
  ],
  streak5: [
    '5× streak?! Kesambet apaan hari ini, gokil juga.',
    'Oke aku akui kamu lumayan jago. Dikit doang tapi.',
  ],
  streak10: [
    '10× STREAK! Udah siap UAS beneran nih kayaknya.',
    'Gila sih 10× bener terus. Aku sampai gak bisa nge-roast.',
  ],
  wrong2: [
    '2× salah beruntun... tarik napas dulu, baca pelan-pelan!',
    'Dua kali meleset. Jangan asal pencet woi!',
  ],
  wrong3: [
    '3× salah beruntun! Pencet AI tuh, minta clue ke aku!',
    'Astagaa 3× salah... tanya aku dulu sini biar kebuka!',
  ],
  timeWarn: [
    'Sisa 5 menit woi! Jangan santai-santai!',
    '5 menit lagi! Tanganmu gerakin lebih cepet!',
  ],
  timeCrit: [
    '1 MENIT LAGI! Buruan kelarin, jangan bengong!',
    'PANIK MODE! 60 detik tersisa!',
  ],
  refleksi: [
    'Inget yang tadi salah gak? Awas salah lagi di sini!',
    'Kesempatan kedua nih. Buktikan kamu belajar dari salahmu.',
  ],
  resultHigh: [
    'Skor tinggi! Ya... lumayan lah, aku agak bangga dikit.',
    'GG banget! Jangan lupa traktir aku istirahat ya.',
  ],
  resultMid: [
    'Lumayan, tapi masih perlu dipoles. Ulang lagi!',
    'Tanggung banget skornya, gas sekali lagi biar naik.',
  ],
  resultLow: [
    'Duh... jangan nyerah dulu. Tanya aku + baca materi, gas ulang!',
    'Skor segini anggap pemanasan. Balas dendam ronde berikut!',
  ],
  click1: [
    'Apaan sih colek-colek? Klik "AI" kalau mau nanya materi!',
    'Heh, jangan nyolek doang! Ada yang bingung? Buka AI sini.',
  ],
  click3: [
    'WOI! 3 kali nyolek, kamu mau belajar atau cari ribut?!',
    'Udah dibilang jangan diklik terus! Kesel nih aku!',
  ],
  click5: [
    'ARGH!! Udah 5 kali!! Ya udah sini buka Chat AI aja daripada gabut!',
    'Cukup!! Tensi aku naik nih! Mau nanya materi atau soal gak sih?!',
  ],
};

// Renderer markdown ringkas (paragraf, bullet/nomor, **tebal**, *miring*, `kode`) — aman tanpa HTML mentah
const TOKEN = /(\*\*[^*]+?\*\*|\*[^*\s][^*]*?\*|`[^`]+`)/g;
function renderInline(text) {
  return String(text || '')
    .split(TOKEN)
    .filter(Boolean)
    .map((p, i) => {
      if (p.length > 4 && p.startsWith('**') && p.endsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
      if (p.length > 2 && p.startsWith('`') && p.endsWith('`')) return <code key={i}>{p.slice(1, -1)}</code>;
      if (p.length > 2 && p.startsWith('*') && p.endsWith('*')) return <em key={i}>{p.slice(1, -1)}</em>;
      return p;
    });
}

function PicoRichText({ text }) {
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
    <div className="pk-rich">
      {blocks.map((b, i) => {
        if (!b.items) return <p key={i}>{renderInline(b.p)}</p>;
        const items = b.items.map((t, j) => <li key={j}>{renderInline(t)}</li>);
        return b.ordered ? <ol key={i}>{items}</ol> : <ul key={i}>{items}</ul>;
      })}
    </div>
  );
}

const CSS = `
/* ── Pico AI 2D Bebas Jalan-Jalan (Pojok Kanan Bawah Area Quiziz/Materi/Latsol/UAS) ── */
.pk-root {
  position: fixed;
  right: 12px;
  bottom: calc(12px + env(safe-area-inset-bottom, 0px));
  z-index: 60;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 7px;
  pointer-events: none;
  font-family: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif);
}
.pk-root * { box-sizing: border-box; }

/* Speech bubble komentar sewot */
.pk-bubble {
  pointer-events: auto;
  max-width: 230px;
  padding: 9px 11px;
  border-radius: 13px 13px 4px 13px;
  background: var(--nm-bg, #18181b);
  color: var(--text, #f4f4f5);
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 45%, var(--border, #27272a));
  box-shadow: 0 10px 26px rgba(0, 0, 0, .3);
  font-size: .76rem;
  line-height: 1.45;
  animation: pk-pop .18s ease;
}
.pk-bubble-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 4px;
}
.pk-bubble-name {
  font-family: var(--font-mono, monospace);
  font-size: .63rem;
  font-weight: 700;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--accent-text, #a3e635);
}
.pk-bubble-x {
  background: none;
  border: 0;
  color: var(--text-dim, #a1a1aa);
  font-size: .78rem;
  cursor: pointer;
  padding: 0 3px;
  line-height: 1;
}
.pk-bubble-x:hover { color: var(--text, #fff); }
.pk-bubble-cta {
  margin-top: 7px;
  display: flex;
  gap: 6px;
}
.pk-mini-chat-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 55%, transparent);
  background: color-mix(in srgb, var(--accent, #84cc16) 16%, transparent);
  color: var(--accent-text, #a3e635);
  font: 700 .68rem var(--font-body, system-ui, sans-serif);
  cursor: pointer;
}
.pk-mini-chat-btn:hover {
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
}

/* Dock mungil pojok kanan bawah */
.pk-dock {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 6px;
}
.pk-ai-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 55%, var(--border, #333));
  background: var(--nm-bg, #18181b);
  color: var(--text, #fff);
  font: 700 .74rem var(--font-body, system-ui, sans-serif);
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, .25);
  transition: transform .15s ease, background .15s ease, color .15s ease;
}
.pk-ai-pill:hover,
.pk-ai-pill.is-open {
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
  transform: translateY(-1px);
}
.pk-avatar-wrap { position: relative; }
.pk-avatar-btn {
  width: 46px;
  height: 46px;
  padding: 0;
  border-radius: 50%;
  border: 2px solid color-mix(in srgb, var(--accent, #84cc16) 55%, var(--border, #333));
  background: var(--nm-bg, #18181b);
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(0, 0, 0, .26);
  transition: transform .15s ease;
}
.pk-avatar-btn:hover { transform: scale(1.06); }
.pk-avatar-btn:active { transform: scale(0.95); }
.pk-avatar-btn.is-shake { animation: pk-shake .35s ease; }

.pk-min-btn {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  border: 1px solid var(--border, #333);
  background: var(--nm-bg, #18181b);
  color: var(--text-dim, #a1a1aa);
  font-size: .64rem;
  display: grid;
  place-items: center;
  cursor: pointer;
  padding: 0;
}
.pk-min-btn:hover { color: var(--text, #fff); }

.pk-minimized-pill {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 36px;
  padding: 0 10px 0 4px;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 45%, var(--border, #333));
  background: var(--nm-bg, #18181b);
  color: var(--text, #fff);
  font: 700 .72rem var(--font-body, system-ui, sans-serif);
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(0, 0, 0, .24);
}

/* ── Panel Chat Terpadu + Riwayat Akun ── */
.pk-panel {
  pointer-events: auto;
  width: min(380px, calc(100vw - 20px));
  height: min(540px, 74dvh);
  display: flex;
  flex-direction: column;
  background: var(--nm-bg, #18181b);
  color: var(--text, #f4f4f5);
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 45%, var(--border, #333));
  border-radius: 16px;
  box-shadow: 0 18px 48px rgba(0, 0, 0, .42);
  overflow: hidden;
  animation: pk-pop .18s ease;
}

.pk-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 9px 10px;
  border-bottom: 1px solid var(--border, #27272a);
  background: color-mix(in srgb, var(--accent, #84cc16) 8%, var(--nm-bg, #18181b));
  flex-shrink: 0;
}
.pk-head-id {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: 1;
}
.pk-head-text { min-width: 0; flex: 1; }
.pk-head-title {
  display: block;
  font-size: .82rem;
  font-weight: 700;
  line-height: 1.25;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pk-head-sub {
  display: block;
  font-size: .67rem;
  color: var(--text-dim, #a1a1aa);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pk-head-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.pk-icon-btn {
  position: relative;
  height: 30px;
  min-width: 30px;
  padding: 0 7px;
  border-radius: 8px;
  border: 1px solid var(--border, #333);
  background: transparent;
  color: var(--text-dim, #a1a1aa);
  font: 600 .7rem var(--font-body, system-ui, sans-serif);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.pk-icon-btn:hover {
  color: var(--text, #fff);
  border-color: color-mix(in srgb, var(--accent, #84cc16) 55%, var(--border, #444));
}
.pk-icon-btn.is-active {
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
  border-color: var(--accent, #84cc16);
}
.pk-count {
  font-family: var(--font-mono, monospace);
  font-size: .64rem;
  opacity: .9;
}

/* Strip konteks aktif (Latsol / Materi) */
.pk-ctx-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 10px;
  border-bottom: 1px solid var(--border, #27272a);
  background: color-mix(in srgb, var(--text, #fff) 3%, transparent);
  font-size: .69rem;
  color: var(--text-dim, #a1a1aa);
  flex-shrink: 0;
}
.pk-ctx-label {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pk-ctx-tag {
  flex-shrink: 0;
  padding: 1px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--accent, #84cc16) 16%, transparent);
  color: var(--accent-text, #a3e635);
  font-family: var(--font-mono, monospace);
  font-size: .62rem;
  font-weight: 700;
}

/* Tampilan Riwayat Akun */
.pk-hist-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow: hidden;
}
.pk-hist-top {
  padding: 10px;
  border-bottom: 1px solid var(--border, #27272a);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-shrink: 0;
}
.pk-hist-meta {
  font-size: .7rem;
  color: var(--text-dim, #a1a1aa);
}
.pk-new-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border-radius: 9px;
  border: none;
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
  font: 700 .74rem var(--font-body, system-ui, sans-serif);
  cursor: pointer;
}
.pk-hist-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overscroll-behavior: contain;
}
.pk-hist-empty {
  padding: 28px 16px;
  text-align: center;
  color: var(--text-dim, #a1a1aa);
  font-size: .78rem;
  line-height: 1.5;
}
.pk-hist-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 9px;
  border-radius: 10px;
  border: 1px solid var(--border, #27272a);
  background: color-mix(in srgb, var(--text, #fff) 3%, transparent);
  transition: border-color .15s ease, background .15s ease;
}
.pk-hist-item.is-active {
  border-color: color-mix(in srgb, var(--accent, #84cc16) 65%, transparent);
  background: color-mix(in srgb, var(--accent, #84cc16) 10%, transparent);
}
.pk-hist-main {
  flex: 1;
  min-width: 0;
  background: none;
  border: 0;
  padding: 0;
  text-align: left;
  color: inherit;
  cursor: pointer;
}
.pk-hist-title {
  display: block;
  font-size: .79rem;
  font-weight: 700;
  color: var(--text, #fff);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pk-hist-prev {
  display: block;
  margin-top: 2px;
  font-size: .69rem;
  color: var(--text-dim, #a1a1aa);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pk-hist-del {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--text-dim, #a1a1aa);
  cursor: pointer;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.pk-hist-del:hover {
  color: var(--bad, #ef4444);
  border-color: color-mix(in srgb, var(--bad, #ef4444) 40%, transparent);
}

/* Daftar pesan */
.pk-list {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overscroll-behavior: contain;
}
.pk-turn {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.pk-turn.user { align-items: flex-end; }
.pk-turn.model { align-items: flex-start; }

.pk-msg {
  max-width: 89%;
  padding: 8px 11px;
  border-radius: 12px;
  font-size: .81rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.pk-msg.user {
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
  border-bottom-right-radius: 4px;
  font-weight: 500;
  white-space: pre-wrap;
}
.pk-msg.model {
  background: color-mix(in srgb, var(--text, #fff) 7%, transparent);
  color: var(--text, #fff);
  border-bottom-left-radius: 4px;
}
.pk-msg.err { color: var(--warn, #f59e0b); }

.pk-rich p { margin: 0 0 6px; }
.pk-rich p:last-child { margin-bottom: 0; }
.pk-rich ul, .pk-rich ol { margin: 4px 0 6px; padding-left: 1.15rem; }
.pk-rich ul:last-child, .pk-rich ol:last-child { margin-bottom: 0; }
.pk-rich li { margin-bottom: 3px; }
.pk-rich code {
  font-family: var(--font-mono, monospace);
  font-size: .76rem;
  padding: 1px 4px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--text, #fff) 10%, transparent);
}

/* Badge sumber materi lintas matkul */
.pk-sources {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  max-width: 92%;
}
.pk-src-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 40%, var(--border, #333));
  background: color-mix(in srgb, var(--accent, #84cc16) 10%, transparent);
  color: var(--accent-text, #a3e635);
  font-size: .67rem;
  font-weight: 600;
  text-decoration: none;
  max-width: 100%;
}
.pk-src-link:hover {
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
}
.pk-src-link span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 210px;
}

.pk-login-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  padding: 5px 11px;
  border-radius: 999px;
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
  font-weight: 700;
  font-size: .73rem;
  text-decoration: none;
}

/* Quick prompt chips */
.pk-quick-row {
  display: flex;
  gap: 5px;
  padding: 6px 10px;
  overflow-x: auto;
  scrollbar-width: none;
  border-top: 1px solid var(--border, #27272a);
  flex-shrink: 0;
}
.pk-quick-row::-webkit-scrollbar { display: none; }
.pk-qchip {
  flex: 0 0 auto;
  padding: 4px 9px;
  border-radius: 999px;
  border: 1px solid var(--border, #333);
  background: transparent;
  color: var(--text-dim, #a1a1aa);
  font: 600 .69rem var(--font-body, system-ui, sans-serif);
  cursor: pointer;
  white-space: nowrap;
}
.pk-qchip:hover:not(:disabled) {
  border-color: var(--accent, #84cc16);
  color: var(--text, #fff);
}
.pk-qchip:disabled { opacity: .45; cursor: not-allowed; }

/* Input composer */
.pk-foot {
  padding: 8px 10px;
  border-top: 1px solid var(--border, #27272a);
  display: flex;
  gap: 6px;
  align-items: flex-end;
  flex-shrink: 0;
}
.pk-input {
  flex: 1;
  min-height: 36px;
  max-height: 88px;
  resize: none;
  padding: 7px 10px;
  border-radius: 10px;
  border: 1px solid var(--border, #333);
  background: color-mix(in srgb, var(--text, #fff) 4%, var(--nm-bg, #18181b));
  color: var(--text, #fff);
  font: inherit;
  font-size: .83rem;
  outline: none;
}
.pk-input:focus {
  border-color: color-mix(in srgb, var(--accent, #84cc16) 65%, transparent);
}
.pk-send {
  min-height: 36px;
  padding: 0 12px;
  border-radius: 10px;
  border: none;
  background: var(--accent, #84cc16);
  color: var(--on-accent, #111);
  font: 700 .78rem var(--font-body, system-ui, sans-serif);
  cursor: pointer;
  white-space: nowrap;
}
.pk-send:disabled { opacity: .45; cursor: not-allowed; }

@keyframes pk-pop {
  from { opacity: 0; transform: translateY(8px) scale(0.96); }
  to { opacity: 1; transform: none; }
}
@keyframes pk-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px) rotate(-4deg); }
  75% { transform: translateX(4px) rotate(4deg); }
}

/* Mobile (HP): nyaman dijempol, tidak auto-zoom iOS, tidak menutupi TopBar */
@media (max-width: 540px) {
  .pk-root {
    right: 8px;
    bottom: calc(8px + env(safe-area-inset-bottom, 0px));
  }
  .pk-avatar-btn { width: 42px; height: 42px; }
  .pk-ai-pill { height: 34px; padding: 0 9px; font-size: .7rem; }
  .pk-bubble { max-width: 196px; font-size: .72rem; padding: 8px 10px; }
  .pk-panel {
    width: calc(100vw - 16px);
    height: min(500px, 72dvh);
    border-radius: 15px;
  }
  .pk-input { font-size: 16px; padding: 6px 10px; }
}
`;

export default function PicoAIDock() {
  const ai = usePicoAI();
  const [draft, setDraft] = useState('');
  const [bubbleText, setBubbleText] = useState('');
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const hideTimer = useRef(null);
  const shakeTimer = useRef(null);
  const warned5 = useRef(false);
  const warned1 = useRef(false);
  const prevQuizRef = useRef({});
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const inPicoArea = Boolean(ai?.inPicoArea);
  const quizState = ai?.latsolBridge?.quizState;
  const timeLeft = ai?.latsolBridge?.timeLeft;
  const quizContext = ai?.latsolBridge?.quizContext;
  const activeMateri = ai?.activeMateri;
  const setMood = ai?.setMood;

  const say = (line, nextMood = 'idle', duration = 4200, doShake = false) => {
    setBubbleText(line);
    setMood?.(nextMood);
    setBubbleOpen(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setBubbleOpen(false), duration);
    if (doShake) {
      setShaking(true);
      clearTimeout(shakeTimer.current);
      shakeTimer.current = setTimeout(() => setShaking(false), 380);
    }
  };

  // Auto-scroll daftar pesan saat pesan baru masuk atau panel dibuka
  useEffect(() => {
    if (ai?.chatOpen && !ai?.historyOpen) {
      listRef.current?.scrollTo?.({ top: listRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [ai?.activeThread?.messages?.length, ai?.busy, ai?.chatOpen, ai?.historyOpen, ai?.transientError]);

  // Fokus textarea & shortcut Escape untuk tutup panel
  useEffect(() => {
    if (!ai?.chatOpen) return undefined;
    const t = setTimeout(() => {
      if (!ai.historyOpen) inputRef.current?.focus?.();
    }, 60);
    const onKey = (e) => {
      if (e.key === 'Escape') ai.setChatOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [ai?.chatOpen, ai?.historyOpen]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reaksi tempramental terhadap state latsol (benar/salah/streak/refleksi/hasil)
  useEffect(() => {
    if (!quizState || typeof quizState !== 'object') {
      prevQuizRef.current = {};
      return undefined;
    }
    const prev = prevQuizRef.current;
    let payload = null;

    if (quizState.result && !prev.result) {
      const pct = quizState.result.pct ?? 0;
      if (pct >= 80) payload = [pick(LINES.resultHigh), 'celebrate', 5200, false];
      else if (pct >= 55) payload = [pick(LINES.resultMid), 'annoyed', 5200, false];
      else payload = [pick(LINES.resultLow), 'angry', 5800, true];
    } else if (quizState.inRefleksi && !prev.inRefleksi) {
      payload = [pick(LINES.refleksi), 'angry', 4800, true];
    } else if (quizState.answerTick && quizState.answerTick !== prev.answerTick) {
      if (quizState.lastCorrect) {
        const st = quizState.correctStreak || 0;
        if (st >= 10 && st % 5 === 0) payload = [pick(LINES.streak10), 'celebrate', 4400, false];
        else if (st === 5) payload = [pick(LINES.streak5), 'celebrate', 4000, false];
        else if (st === 3) payload = [pick(LINES.streak3), 'smug', 3800, false];
        else payload = [pick(LINES.correct), 'smug', 3000, false];
      } else {
        const ws = quizState.wrongStreak || 0;
        if (ws >= 3) payload = [pick(LINES.wrong3), 'angry', 5000, true];
        else if (ws === 2) payload = [pick(LINES.wrong2), 'angry', 4400, true];
        else payload = [pick(LINES.wrong), 'angry', 4000, true];
      }
    }

    prevQuizRef.current = { ...quizState };
    if (!payload) return undefined;
    const [line, nextMood, duration, doShake] = payload;
    const t = setTimeout(() => say(line, nextMood, duration, doShake), 0);
    return () => clearTimeout(t);
  }, [quizState]); // eslint-disable-line react-hooks/exhaustive-deps

  // Reaksi peringatan waktu latsol
  useEffect(() => {
    if (timeLeft == null || timeLeft <= 0) {
      warned5.current = false;
      warned1.current = false;
      return undefined;
    }
    let payload = null;
    if (timeLeft <= 60 && !warned1.current) {
      warned1.current = true;
      payload = [pick(LINES.timeCrit), 'panic', 5000, true];
    } else if (timeLeft <= 300 && !warned5.current) {
      warned5.current = true;
      payload = [pick(LINES.timeWarn), 'angry', 4600, true];
    }
    if (!payload) return undefined;
    const [line, nextMood, duration, doShake] = payload;
    const t = setTimeout(() => say(line, nextMood, duration, doShake), 0);
    return () => clearTimeout(t);
  }, [timeLeft]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => {
    clearTimeout(hideTimer.current);
    clearTimeout(shakeTimer.current);
  }, []);

  const quickPrompts = quizContext?.questionText
    ? quizContext.isChecked
      ? ['Kenapa jawaban ini benar?', 'Beda sama opsi lain?', 'Trik cepat hafal']
      : ['Kasih clue soal ini dong', 'Bocorin jawaban + alasan', 'Trik cepat hafal']
    : activeMateri?.bab
      ? ['Ringkas bab ini 3 poin', 'Istilah penting bab ini', 'Kasih 1 contoh soal singkat']
      : ['Rangkum SBAR Komdas', 'Teori Orem FTK apa?', 'Beda PHC & UHC KesGlob', 'Jadwal UAS'];

  if (!ai || !inPicoArea) return null;

  const {
    isLoggedIn,
    pathname,
    threads,
    activeThread,
    syncing,
    chatOpen,
    setChatOpen,
    historyOpen,
    setHistoryOpen,
    minimized,
    setMinimized,
    mood,
    busy,
    cool,
    transientError,
    startNewChat,
    selectThread,
    deleteThread,
    sendMessage,
  } = ai;

  const messages = activeThread?.messages || [];
  const showError = transientError && (!activeThread || transientError.threadId === activeThread.id) ? transientError : null;
  const loginUrl = buildLoginUrl({ next: pathname, from: 'quiziz' });

  const handleMascotClick = () => {
    const next = clickCount + 1;
    setClickCount(next);
    if (next >= 5) {
      say(pick(LINES.click5), 'angry', 4600, true);
      setClickCount(0);
    } else if (next >= 3) {
      say(pick(LINES.click3), 'angry', 4000, true);
    } else {
      say(pick(LINES.click1), 'annoyed', 3500, true);
    }
  };

  const handleSend = async (customText) => {
    const text = (customText ?? draft).trim();
    if (!text || busy || cool > 0) return;
    if (!customText) setDraft('');
    await sendMessage(text);
  };

  // Label konteks ringkas di header & strip konteks
  const contextSubtitle = quizContext?.questionNumber
    ? `Soal #${quizContext.questionNumber} · ${quizContext.subjectName || 'Latsol'}`
    : activeMateri?.bab
      ? `${activeMateri.matkul} · ${activeMateri.bab}`
      : 'Bisa buka materi semua matkul';

  return (
    <div className="pk-root" aria-live="polite">
      <style>{CSS}</style>

      {/* Panel Chat Terpadu + Riwayat Per Akun */}
      {chatOpen && (
        <div className="pk-panel" role="dialog" aria-label="Pico AI 2D">
          <div className="pk-head">
            <div className="pk-head-id">
              <TemperMascot2D mood={busy ? 'annoyed' : mood} size={32} />
              <div className="pk-head-text">
                <span className="pk-head-title">
                  {historyOpen ? 'Riwayat Chat Akun' : activeThread?.title || 'Pico AI · Mode Sewot'}
                </span>
                <span className="pk-head-sub">
                  {historyOpen
                    ? isLoggedIn
                      ? `${threads.length} obrolan tersimpan di akunmu`
                      : 'Login akun untuk simpan riwayat'
                    : contextSubtitle}
                </span>
              </div>
            </div>

            <div className="pk-head-actions">
              <button
                type="button"
                className={`pk-icon-btn${historyOpen ? ' is-active' : ''}`}
                onClick={() => setHistoryOpen((o) => !o)}
                aria-label="Riwayat chat"
                title="Riwayat chat"
              >
                <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" />
                {threads.length > 0 && <span className="pk-count">{threads.length}</span>}
              </button>

              <button
                type="button"
                className="pk-icon-btn"
                onClick={startNewChat}
                aria-label="Chat baru"
                title="Mulai chat baru"
              >
                <i className="fa-solid fa-plus" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="pk-icon-btn"
                onClick={() => setChatOpen(false)}
                aria-label="Tutup Pico AI"
                title="Tutup panel"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Strip konteks latsol/materi aktif */}
          {!historyOpen && (quizContext?.questionText || activeMateri?.bab) && (
            <div className="pk-ctx-bar">
              <span className="pk-ctx-label">
                <i
                  className={quizContext?.questionText ? 'fa-solid fa-crosshairs' : 'fa-solid fa-book-open'}
                  aria-hidden="true"
                />
                {quizContext?.questionText
                  ? `Membaca Soal #${quizContext.questionNumber || ''} (${quizContext.subjectName || 'Latsol'})`
                  : `Membaca ${activeMateri.bab}`}
              </span>
              <span className="pk-ctx-tag">
                {quizContext?.questionText
                  ? quizContext.isChecked
                    ? 'Sudah dicek'
                    : 'Clue dulu'
                  : 'Auto-Materi'}
              </span>
            </div>
          )}

          {historyOpen ? (
            /* ── TAMPILAN RIWAYAT CHAT PER AKUN ── */
            <div className="pk-hist-wrap">
              <div className="pk-hist-top">
                <span className="pk-hist-meta">
                  {syncing
                    ? 'Menyinkronkan akun…'
                    : isLoggedIn
                      ? 'Judul otomatis · sinkron akun'
                      : 'Mode tamu (tidak tersimpan di cloud)'}
                </span>
                <button type="button" className="pk-new-btn" onClick={startNewChat}>
                  <i className="fa-solid fa-plus" aria-hidden="true" /> Chat Baru
                </button>
              </div>

              <div className="pk-hist-list" data-lenis-prevent>
                {threads.length === 0 ? (
                  <div className="pk-hist-empty">
                    Belum ada riwayat chat. Mulai tanya apa aja, nanti aku kasih nama otomatis sesuai topikmu!
                    {!isLoggedIn && (
                      <div>
                        <Link to={loginUrl} className="pk-login-btn" onClick={() => setChatOpen(false)}>
                          Masuk Akun →
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  threads.map((t) => {
                    const last = t.messages?.[t.messages.length - 1];
                    const isCurrent = activeThread?.id === t.id;
                    return (
                      <div key={t.id} className={`pk-hist-item${isCurrent ? ' is-active' : ''}`}>
                        <button
                          type="button"
                          className="pk-hist-main"
                          onClick={() => selectThread(t.id)}
                        >
                          <span className="pk-hist-title">{t.title}</span>
                          <span className="pk-hist-prev">
                            {formatThreadTime(t.updatedAt)} · {t.messages.length} pesan
                            {last?.text ? ` · ${last.text.replace(/\s+/g, ' ').slice(0, 42)}` : ''}
                          </span>
                        </button>
                        <button
                          type="button"
                          className="pk-hist-del"
                          onClick={() => deleteThread(t.id)}
                          aria-label={`Hapus obrolan ${t.title}`}
                          title="Hapus riwayat"
                        >
                          <i className="fa-solid fa-trash-can" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          ) : (
            /* ── TAMPILAN PERCAKAPAN AKTIF ── */
            <>
              <div className="pk-list" ref={listRef} data-lenis-prevent>
                {messages.length === 0 && (
                  <div className="pk-turn model">
                    <div className="pk-msg model">
                      {quizContext?.questionText
                        ? 'Hmph, mentok di soal ini ya? Minta clue dulu sini—jangan langsung nyerah! (Atau bilang kalau maksa mau bocoran).'
                        : 'Ck, ada apa? Tanya materi matkul apa aja (Komdas, FTK, IBD, KesGlob, KDK, Inggris) — aku cariin singkat & langsung ke inti!'}
                    </div>
                  </div>
                )}

                {messages.map((m) => (
                  <div key={m.id} className={`pk-turn ${m.role === 'user' ? 'user' : 'model'}`}>
                    <div className={`pk-msg ${m.role === 'user' ? 'user' : 'model'}`}>
                      {m.role === 'user' ? m.text : <PicoRichText text={m.text} />}
                    </div>

                    {m.role === 'model' && Array.isArray(m.sources) && m.sources.length > 0 && (
                      <div className="pk-sources">
                        {m.sources.map((s) => (
                          <Link
                            key={`${m.id}_${s.to}`}
                            to={s.to}
                            className="pk-src-link"
                            title={`Buka materi: ${s.matkul} — ${s.label}`}
                          >
                            <i className="fa-solid fa-book-open" aria-hidden="true" />
                            <span>
                              {s.matkul}
                              {s.badge ? ` · ${s.badge}` : ''}: {s.label}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {showError && (
                  <div className="pk-turn model">
                    <div className="pk-msg model err">
                      {showError.text}
                      {showError.needLogin && (
                        <div>
                          <Link to={loginUrl} className="pk-login-btn" onClick={() => setChatOpen(false)}>
                            Masuk Akun →
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {busy && (
                  <div className="pk-turn model">
                    <div className="pk-msg model">Bentaaar, lagi nyari & mikir nih…</div>
                  </div>
                )}
              </div>

              <div className="pk-quick-row">
                {quickPrompts.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className="pk-qchip"
                    disabled={busy || cool > 0}
                    onClick={() => handleSend(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div className="pk-foot">
                <textarea
                  ref={inputRef}
                  className="pk-input"
                  rows={1}
                  value={draft}
                  maxLength={1200}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={
                    quizContext?.questionText
                      ? 'Minta clue / tanya soal ini…'
                      : 'Tanya materi apa aja ke Pico…'
                  }
                  aria-label="Tulis pertanyaan untuk Pico AI"
                />
                <button
                  type="button"
                  className="pk-send"
                  disabled={busy || cool > 0 || !draft.trim()}
                  onClick={() => handleSend()}
                >
                  {cool > 0 ? `${cool}s` : 'Kirim'}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Speech bubble singkat (tidak muncul saat panel chat terbuka) */}
      {!minimized && !chatOpen && bubbleOpen && bubbleText && (
        <div className="pk-bubble" role="status">
          <div className="pk-bubble-head">
            <span className="pk-bubble-name">Pico 2D</span>
            <button
              type="button"
              className="pk-bubble-x"
              onClick={() => setBubbleOpen(false)}
              aria-label="Tutup komentar"
            >
              ✕
            </button>
          </div>
          <div>{bubbleText}</div>
          <div className="pk-bubble-cta">
            <button
              type="button"
              className="pk-mini-chat-btn"
              onClick={() => {
                setBubbleOpen(false);
                setChatOpen(true);
              }}
            >
              <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" /> Buka Pico AI
            </button>
          </div>
        </div>
      )}

      {/* Dock kompak di pojok kanan bawah */}
      {minimized ? (
        <button
          type="button"
          className="pk-minimized-pill"
          onClick={() => setMinimized(false)}
          aria-label="Tampilkan Pico AI 2D"
          title="Tampilkan Pico AI 2D"
        >
          <TemperMascot2D mood={mood} size={26} />
          <span>AI</span>
        </button>
      ) : (
        <div className="pk-dock">
          <button
            type="button"
            className={`pk-ai-pill${chatOpen ? ' is-open' : ''}`}
            onClick={() => {
              setBubbleOpen(false);
              setChatOpen((o) => !o);
            }}
            aria-expanded={chatOpen}
            aria-label={chatOpen ? 'Tutup Pico AI' : 'Buka Pico AI'}
            title="Buka Pico AI (riwayat & cari materi otomatis)"
          >
            <i className="fa-solid fa-comment-dots" aria-hidden="true" />
            <span>AI</span>
          </button>

          <div className="pk-avatar-wrap">
            <button
              type="button"
              className={`pk-avatar-btn${shaking ? ' is-shake' : ''}`}
              onClick={handleMascotClick}
              aria-label="Pico 2D, klik untuk reaksi"
              title="Pico 2D (Tempramental) — ikut jalan-jalan di seluruh Quiziz"
            >
              <TemperMascot2D mood={mood} size={34} />
            </button>
            <button
              type="button"
              className="pk-min-btn"
              onClick={(e) => {
                e.stopPropagation();
                setChatOpen(false);
                setBubbleOpen(false);
                setMinimized(true);
              }}
              aria-label="Kecilkan Pico 2D"
              title="Kecilkan maskot"
            >
              –
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
