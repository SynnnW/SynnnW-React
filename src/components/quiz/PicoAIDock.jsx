// src/components/quiz/PicoAIDock.jsx
// Maskot 2D tempramental (Pico) + Panel Chat AI & Riwayat Akun yang bebas dibawa jalan-jalan
// di seluruh area Quiziz, Materi, Latsol, dan UAS.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { TemperMascot2D } from '../CloudeeBubble';
import { EASE_OUT, DUR, SPRING_EDITORIAL } from '../../lib/motion';
import { usePicoAI } from './picoContextDef';
import { formatThreadTime } from './picoHistoryStore';
import PicoMarkdown from './PicoMarkdown';
import { AI_QUOTA_LIMIT, formatResetCountdown } from '@/lib/quizAiQuota';
import { buildLoginUrl } from '@/lib/authRedirect';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const POS_KEY = 'pico_dock_pos_v1';
const EDGE_MARGIN = 10;

const LINES = {
  correct: [
    'Ya udah sih, benar. Jangan sombong dulu.',
    'Tumben mikir. Lanjut, jangan kendor.',
    'Hoki atau emang bisa? Oke lah, benar.',
    'Nah gitu dong, masa salah mulu.',
  ],
  wrong: [
    'Aduh... seriusan milih itu? Baca soalnya pake mata apa pake feeling sih?!',
    'SALAH! Hadeeeh, opsi jebakan paling kelihatan aja masih dimakan!',
    'Ck, meleset lagi. Untung entar diulang 2× biar gak lupa lagi!',
    'Woi, itu jawaban ngawur banget. Baca pembahasannya sekarang!',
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
    '2× salah beruntun... kamu lagi ngerjain soal apa lagi main cap-cip-cup sih?!',
    'Dua kali meleset berturut-turut! Udah mulai ngantuk apa emang asal pencet?!',
    'Hadeeeh 2× salah... jangan-jangan kamu gak baca soalnya sampai habis ya?!',
  ],
  wrong3: [
    '3× SALAH BERUNTUN?! Mending lempar koin aja deh, masih 50:50 peluang benarnya!',
    'Tiga kali salah terus! Serius nih mau UAS dengan performa segini?! Minta clue sini woi!',
    'ASTAGAAA 3× salah! Ini bukan lomba nyari jawaban paling salah loh!',
  ],
  wrong4: [
    '4× SALAH BERTURUT-TURUT?! Otaknya lagi mode hemat daya ya?! Pencet AI sini!',
    'Empat kali nyungsep! Aku sampai capek liatnya, buka Pico AI minta clue buruan!',
    'Woi 4× salah!! Rekor ngawur hari ini kayaknya kamu pegang nih!',
  ],
  wrong5: [
    '5× SALAH BERUNTUN!! Stop asal klik! Buka Pico AI sekarang sebelum aku darah tinggi!',
    'LIMA KALI SALAH TERUS?! Selamat, kamu resmi masuk hall of shame hari ini! Minta clue sini!',
    'Gila sih 5× meleset berturut-turut... kamu sengaja nguji kesabaranku ya?!',
  ],
  wrongMany: [
    'Salah lagi?! Total salahmu udah numpuk banget loh, baca pembahasannya jangan di-skip!',
    'Ck, meleset lagi! Kalau begini terus nanti sesi pengulangannya panjang banget woi!',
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
    'Inget yang tadi salah gak? Awas salah lagi di sini, aku tandain nih!',
    'Kesempatan kedua nih. Buktikan kamu belajar dari salahmu, jangan malu-maluin lagi!',
  ],
  resultHigh: [
    'Skor tinggi! Ya... lumayan lah, aku agak bangga dikit.',
    'GG banget! Jangan lupa traktir aku istirahat ya.',
  ],
  resultMid: [
    'Lumayan, tapi masih banyak yang perlu dipoles. Ulang lagi!',
    'Tanggung banget skornya, gas sekali lagi biar naik.',
  ],
  resultLow: [
    'Aduh skornya ancur banget... udah, tanya aku + baca materi, terus balas dendam!',
    'Skor segini anggap pemanasan. Jangan nyerah, gas ulang sampai gak kena roast lagi!',
  ],
  click1: [
    'Apaan sih colek-colek? Kalau ganggu tinggal geser aku aja!',
    'Heh, jangan nyolek doang! Mau nanya materi? Klik "AI" sini.',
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

// Renderer markdown terpadu (paragraf, list, tabel GFM, fenced code block + salin) — aman tanpa HTML mentah
function PicoRichText({ text }) {
  return (
    <div className="pk-rich">
      <PicoMarkdown text={text} />
    </div>
  );
}

const CSS = `
/* ── Pico AI 2D Bebas Digeser (Area Quiziz/Materi/Latsol/UAS) ── */
.pk-layer {
  position: fixed;
  inset: 0;
  z-index: 60;
  pointer-events: none;
  font-family: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif);
}
.pk-layer * { box-sizing: border-box; }

.pk-dock-anchor {
  position: fixed;
  z-index: 62;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  cursor: grab;
  transition: transform .12s ease;
}
.pk-dock-anchor.is-dragging {
  cursor: grabbing;
  transform: scale(1.04);
}

/* Speech bubble komentar sewot — otomatis menyesuaikan sisi kiri/kanan */
.pk-bubble {
  position: fixed;
  z-index: 61;
  pointer-events: auto;
  width: min(236px, calc(100vw - 24px));
  padding: 9px 11px;
  border-radius: 13px 13px 4px 13px;
  background: var(--nm-bg, #18181b);
  color: var(--text, #f4f4f5);
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 45%, var(--border, #27272a));
  box-shadow: 0 10px 26px rgba(0, 0, 0, .32);
  font-size: .76rem;
  line-height: 1.45;
  animation: pk-pop .18s ease;
}
.pk-bubble.on-right {
  border-radius: 13px 13px 13px 4px;
}
.pk-bubble.is-angry {
  border-color: color-mix(in srgb, #f97316 70%, #ef4444);
  box-shadow: 0 10px 28px rgba(239, 68, 68, .24);
}
.pk-bubble.is-angry .pk-bubble-name {
  color: #fb923c;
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

/* Dock mungil bebas digeser */
.pk-dock {
  display: flex;
  align-items: center;
  gap: 6px;
}
.pk-dock.is-left {
  flex-direction: row-reverse;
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
  cursor: inherit;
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
  cursor: inherit;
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
  cursor: inherit;
  box-shadow: 0 6px 16px rgba(0, 0, 0, .24);
}

/* ── Panel Chat Terpadu + Riwayat Akun ── */
.pk-panel {
  position: fixed;
  z-index: 63;
  pointer-events: auto;
  width: min(380px, calc(100vw - 16px));
  height: min(530px, 72dvh);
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

.pk-rich .pico-p,
.pk-rich p { margin: 0 0 6px; }
.pk-rich .pico-p:last-child,
.pk-rich p:last-child { margin-bottom: 0; }
.pk-rich .pico-ul, .pk-rich .pico-ol,
.pk-rich ul, .pk-rich ol { margin: 4px 0 6px; padding-left: 1.15rem; }
.pk-rich ul:last-child, .pk-rich ol:last-child { margin-bottom: 0; }
.pk-rich li { margin-bottom: 3px; }
.pk-rich .pico-h { margin: 6px 0 4px; font-weight: 700; font-size: .84rem; color: var(--text, #fff); }
.pk-rich .pico-code,
.pk-rich code {
  font-family: var(--font-mono, monospace);
  font-size: .75rem;
  padding: 1px 4px;
  border-radius: 4px;
  background: color-mix(in srgb, var(--text, #fff) 10%, transparent);
}
.pk-rich .pico-table-wrap {
  width: 100%;
  overflow-x: auto;
  margin: 6px 0;
  border-radius: 8px;
  border: 1px solid var(--border, #333);
}
.pk-rich .pico-table {
  width: 100%;
  border-collapse: collapse;
  font-size: .74rem;
  min-width: 240px;
}
.pk-rich .pico-table th,
.pk-rich .pico-table td {
  padding: 6px 8px;
  border-bottom: 1px solid var(--border, #2d2d30);
  vertical-align: top;
}
.pk-rich .pico-table th {
  font-weight: 700;
  background: color-mix(in srgb, var(--accent, #84cc16) 12%, transparent);
  color: var(--text, #fff);
  white-space: nowrap;
}
.pk-rich .pico-table tr:last-child td { border-bottom: 0; }
.pk-rich .pico-codeblock {
  margin: 6px 0;
  border-radius: 9px;
  overflow: hidden;
  border: 1px solid var(--border, #333);
  background: rgba(0, 0, 0, .35);
}
.pk-rich .pico-codeblock-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px;
  background: rgba(255, 255, 255, .05);
  border-bottom: 1px solid var(--border, #2d2d30);
  font-family: var(--font-mono, monospace);
  font-size: .66rem;
}
.pk-rich .pico-codeblock-lang { text-transform: uppercase; opacity: .75; }
.pk-rich .pico-codeblock-copy {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 7px;
  border-radius: 6px;
  border: 1px solid var(--border, #3f3f46);
  background: transparent;
  color: var(--text, #fff);
  font: 600 .66rem var(--font-body, system-ui, sans-serif);
  cursor: pointer;
}
.pk-rich .pico-codeblock-copy:hover {
  border-color: var(--accent, #84cc16);
  color: var(--accent-text, #a3e635);
}
.pk-rich .pico-codeblock-pre {
  margin: 0;
  padding: 8px 10px;
  overflow-x: auto;
  font-family: var(--font-mono, monospace);
  font-size: .74rem;
  line-height: 1.48;
  white-space: pre;
}
.pk-rich .pico-codeblock-pre code {
  padding: 0;
  background: transparent;
  font-size: inherit;
}

/* Indikator Token x/5 + tombol Upgrade Token (Segera Hadir) di pojok kanan atas panel chat */
.pk-quota-bar {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  padding: 5px 10px;
  border-bottom: 1px solid var(--border, #27272a);
  background: color-mix(in srgb, var(--text, #fff) 2%, transparent);
  flex-shrink: 0;
  flex-wrap: wrap;
}
.pk-token-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 999px;
  font-family: var(--font-mono, monospace);
  font-size: .68rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--accent, #84cc16) 14%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent, #84cc16) 40%, transparent);
  color: var(--accent-text, #a3e635);
}
.pk-token-pill.is-empty {
  background: color-mix(in srgb, #f59e0b 16%, transparent);
  border-color: color-mix(in srgb, #f59e0b 45%, transparent);
  color: #fbbf24;
}
.pk-upgrade-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 999px;
  border: 1px dashed var(--border, #444);
  background: transparent;
  color: var(--text-dim, #a1a1aa);
  font: 600 .66rem var(--font-body, system-ui, sans-serif);
  cursor: not-allowed;
  opacity: .88;
}
.pk-upgrade-tag {
  padding: 1px 5px;
  border-radius: 999px;
  font-size: .58rem;
  font-weight: 700;
  background: color-mix(in srgb, var(--text, #fff) 10%, transparent);
  color: var(--text, #fff);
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
  .pk-avatar-btn { width: 42px; height: 42px; }
  .pk-ai-pill { height: 34px; padding: 0 9px; font-size: .7rem; }
  .pk-bubble { width: min(204px, calc(100vw - 20px)); font-size: .72rem; padding: 8px 10px; }
  .pk-panel {
    width: calc(100vw - 16px);
    height: min(500px, 72dvh);
    border-radius: 15px;
  }
  .pk-input { font-size: 16px; padding: 6px 10px; }
}
`;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

function readSavedRatio() {
  try {
    const raw = localStorage.getItem(POS_KEY);
    if (!raw) return { rx: 1, ry: 1 };
    const parsed = JSON.parse(raw);
    if (typeof parsed?.rx === 'number' && typeof parsed?.ry === 'number') {
      return { rx: clamp(parsed.rx, 0, 1), ry: clamp(parsed.ry, 0, 1) };
    }
  } catch {
    /* abaikan */
  }
  return { rx: 1, ry: 1 };
}

export default function PicoAIDock() {
  const ai = usePicoAI();
  const [draft, setDraft] = useState('');
  const [bubbleText, setBubbleText] = useState('');
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  // Posisi overlay bebas digeser (disimpan sebagai rasio 0..1 agar aman saat resize/rotate)
  const [dockRatio, setDockRatio] = useState(readSavedRatio);
  const [dragging, setDragging] = useState(false);
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1024,
    h: typeof window !== 'undefined' ? window.innerHeight : 768,
  }));

  const hideTimer = useRef(null);
  const shakeTimer = useRef(null);
  const warned5 = useRef(false);
  const warned1 = useRef(false);
  const prevQuizRef = useRef({});
  const totalWrongRef = useRef(0);
  const listRef = useRef(null);
  const inputRef = useRef(null);
  const dockRef = useRef(null);
  const dragRef = useRef({ active: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0, maxX: 0, maxY: 0 });
  const suppressClickRef = useRef(false);

  const inPicoArea = Boolean(ai?.inPicoArea);
  const quizState = ai?.latsolBridge?.quizState;
  const timeLeft = ai?.latsolBridge?.timeLeft;
  const quizContext = ai?.latsolBridge?.quizContext;
  const activeMateri = ai?.activeMateri;
  const setMood = ai?.setMood;

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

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

  // Reaksi tempramental terhadap state latsol (benar/salah/roast bertingkat/streak/refleksi/hasil)
  useEffect(() => {
    if (!quizState || typeof quizState !== 'object') {
      prevQuizRef.current = {};
      totalWrongRef.current = 0;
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
      payload = [pick(LINES.refleksi), 'angry', 5000, true];
    } else if (quizState.answerTick && quizState.answerTick !== prev.answerTick) {
      if (quizState.lastCorrect) {
        const st = quizState.correctStreak || 0;
        if (st >= 10 && st % 5 === 0) payload = [pick(LINES.streak10), 'celebrate', 4400, false];
        else if (st === 5) payload = [pick(LINES.streak5), 'celebrate', 4000, false];
        else if (st === 3) payload = [pick(LINES.streak3), 'smug', 3800, false];
        else payload = [pick(LINES.correct), 'smug', 3000, false];
      } else {
        totalWrongRef.current += 1;
        const ws = quizState.wrongStreak || 0;
        if (ws >= 5) payload = [pick(LINES.wrong5), 'panic', 5800, true];
        else if (ws === 4) payload = [pick(LINES.wrong4), 'angry', 5400, true];
        else if (ws === 3) payload = [pick(LINES.wrong3), 'angry', 5200, true];
        else if (ws === 2) payload = [pick(LINES.wrong2), 'angry', 4600, true];
        else if (totalWrongRef.current >= 4 && totalWrongRef.current % 3 === 1) {
          payload = [pick(LINES.wrongMany), 'angry', 4600, true];
        } else {
          payload = [pick(LINES.wrong), 'angry', 4200, true];
        }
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

  const isAnatomyPage = ai?.pathname?.startsWith('/anatomy-lab') || ai?.pathname?.startsWith('/app/anatomy');

  const quickPrompts = quizContext?.questionText
    ? quizContext.isChecked
      ? ['Kenapa jawaban ini benar?', 'Beda sama opsi lain?', 'Trik cepat hafal']
      : ['Kasih clue soal ini dong', 'Bocorin jawaban + alasan', 'Trik cepat hafal']
    : activeMateri?.bab
      ? ['Ringkas bab ini 3 poin', 'Istilah penting bab ini', 'Latihan soalnya di halaman mana?']
      : isAnatomyPage
        ? ['Fungsi katup jantung?', 'Beda sel hewan & neuron', 'Halaman flashcard di mana?', 'Ringkas sistem rangka']
        : ['Di mana latihan verb Inggris?', 'Ringkasan FTK bagian mana?', 'Lihat riwayat salah di mana?', 'Jadwal UAS'];

  const onDedicatedAiPage = ai?.pathname === '/quiziz/ai' || ai?.pathname?.startsWith('/quiziz/ai/');
  if (!ai || !inPicoArea || onDedicatedAiPage) return null;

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
    quota,
    transientError,
    startNewChat,
    selectThread,
    deleteThread,
    sendMessage,
  } = ai;

  const remainingTokens = Number.isFinite(quota?.remaining) ? quota.remaining : AI_QUOTA_LIMIT;
  const maxTokens = Number.isFinite(quota?.limit) ? quota.limit : AI_QUOTA_LIMIT;
  const resetHint = quota?.resetAt ? formatResetCountdown(quota.resetAt) : '';

  const messages = activeThread?.messages || [];
  const showError = transientError && (!activeThread || transientError.threadId === activeThread.id) ? transientError : null;
  const loginUrl = buildLoginUrl({ next: pathname, from: 'quiziz' });

  const handleMascotClick = () => {
    if (suppressClickRef.current) return;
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

  // Hitung koordinat dock, arah kiri/kanan & atas/bawah agar bubble & panel selalu muat rapi
  const isSmall = viewport.w <= 540;
  const dockW = minimized ? 66 : (isSmall ? 96 : 106);
  const dockH = minimized ? 36 : (isSmall ? 44 : 48);
  const maxX = Math.max(EDGE_MARGIN, viewport.w - dockW - EDGE_MARGIN);
  const maxY = Math.max(EDGE_MARGIN, viewport.h - dockH - EDGE_MARGIN);
  const dockX = Math.round(EDGE_MARGIN + dockRatio.rx * (maxX - EDGE_MARGIN));
  const dockY = Math.round(EDGE_MARGIN + dockRatio.ry * (maxY - EDGE_MARGIN));

  const isLeft = dockX + dockW / 2 < viewport.w / 2;
  const isTop = dockY + dockH / 2 < viewport.h / 2;

  // Posisi bubble: kalau dock di kiri -> bubble muncul di kanan; kalau dock di kanan -> bubble muncul di kiri
  const bubbleW = Math.min(isSmall ? 204 : 236, viewport.w - 20);
  const bubbleStyle = (() => {
    const vert = isTop
      ? { top: clamp(dockY, EDGE_MARGIN, Math.max(EDGE_MARGIN, viewport.h - 140)) }
      : { bottom: clamp(viewport.h - (dockY + dockH), EDGE_MARGIN, Math.max(EDGE_MARGIN, viewport.h - 140)) };

    if (isLeft) {
      const rightSpace = viewport.w - (dockX + dockW + 8);
      if (rightSpace >= bubbleW + 8) {
        return { left: dockX + dockW + 8, ...vert };
      }
      return {
        left: clamp(dockX, 8, Math.max(8, viewport.w - bubbleW - 8)),
        ...(isTop ? { top: dockY + dockH + 8 } : { bottom: viewport.h - dockY + 8 }),
      };
    }

    const leftSpace = dockX - 8;
    if (leftSpace >= bubbleW + 8) {
      return { left: dockX - 8 - bubbleW, ...vert };
    }
    return {
      left: clamp(dockX + dockW - bubbleW, 8, Math.max(8, viewport.w - bubbleW - 8)),
      ...(isTop ? { top: dockY + dockH + 8 } : { bottom: viewport.h - dockY + 8 }),
    };
  })();

  // Posisi panel chat: otomatis ikuti sisi kiri/kanan & atas/bawah dock, selalu terklamp di dalam layar
  const panelW = Math.min(380, viewport.w - 16);
  const panelH = Math.min(isSmall ? 500 : 530, Math.round(viewport.h * 0.72));
  const panelStyle = {
    left: isLeft
      ? clamp(dockX, 8, Math.max(8, viewport.w - panelW - 8))
      : clamp(dockX + dockW - panelW, 8, Math.max(8, viewport.w - panelW - 8)),
    top: isTop
      ? clamp(dockY + dockH + 8, 8, Math.max(8, viewport.h - panelH - 8))
      : clamp(dockY - panelH - 8, 8, Math.max(8, viewport.h - panelH - 8)),
  };

  // Drag handlers (Pointer Events: mulus di layar sentuh HP maupun mouse desktop)
  const onDragStart = (e) => {
    if (e.target.closest?.('.pk-min-btn')) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const rect = dockRef.current?.getBoundingClientRect();
    const curW = rect?.width || dockW;
    const curH = rect?.height || dockH;
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      origX: dockX,
      origY: dockY,
      maxX: Math.max(EDGE_MARGIN, viewport.w - curW - EDGE_MARGIN),
      maxY: Math.max(EDGE_MARGIN, viewport.h - curH - EDGE_MARGIN),
    };
    suppressClickRef.current = false;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onDragMove = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    if (!d.moved) {
      d.moved = true;
      suppressClickRef.current = true;
      setDragging(true);
    }
    const nx = clamp(d.origX + dx, EDGE_MARGIN, d.maxX);
    const ny = clamp(d.origY + dy, EDGE_MARGIN, d.maxY);
    const spanX = Math.max(1, d.maxX - EDGE_MARGIN);
    const spanY = Math.max(1, d.maxY - EDGE_MARGIN);
    setDockRatio({
      rx: clamp((nx - EDGE_MARGIN) / spanX, 0, 1),
      ry: clamp((ny - EDGE_MARGIN) / spanY, 0, 1),
    });
  };

  const onDragEnd = (e) => {
    const d = dragRef.current;
    if (!d.active) return;
    d.active = false;
    e.currentTarget.releasePointerCapture?.(e.pointerId);
    if (d.moved) {
      setDragging(false);
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      const nx = clamp(d.origX + dx, EDGE_MARGIN, d.maxX);
      const ny = clamp(d.origY + dy, EDGE_MARGIN, d.maxY);
      const spanX = Math.max(1, d.maxX - EDGE_MARGIN);
      const spanY = Math.max(1, d.maxY - EDGE_MARGIN);
      const nextRatio = {
        rx: clamp((nx - EDGE_MARGIN) / spanX, 0, 1),
        ry: clamp((ny - EDGE_MARGIN) / spanY, 0, 1),
      };
      setDockRatio(nextRatio);
      try { localStorage.setItem(POS_KEY, JSON.stringify(nextRatio)); } catch { /* abaikan */ }
      setTimeout(() => { suppressClickRef.current = false; }, 120);
    }
  };

  // Label konteks ringkas di header & strip konteks
  const contextSubtitle = quizContext?.questionNumber
    ? `Soal #${quizContext.questionNumber} · ${quizContext.subjectName || 'Latsol'}`
    : activeMateri?.bab
      ? `${activeMateri.matkul} · ${activeMateri.bab}`
      : 'Bisa buka materi semua matkul';

  const isAngryMood = mood === 'angry' || mood === 'panic';

  return (
    <div className="pk-layer" aria-live="polite">
      <style>{CSS}</style>

      {/* Panel Chat Terpadu + Riwayat Per Akun */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            key="pk-panel"
            className="pk-panel"
            style={{ ...panelStyle, transformOrigin: isLeft ? 'bottom left' : 'bottom right' }}
            role="dialog"
            aria-label="Pico AI 2D"
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={SPRING_EDITORIAL}
          >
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

          {/* Indikator Token x/5 & tombol Upgrade Token (Segera Hadir) di pojok kanan atas panel chat */}
          <div className="pk-quota-bar" aria-label="Status token AI">
            <span
              className={`pk-token-pill${remainingTokens <= 0 ? ' is-empty' : ''}`}
              title={resetHint ? `Kuota 5x/3 jam berjalan · reset ${resetHint}` : 'Kuota 5x pemakaian per 3 jam berjalan'}
            >
              <i className="fa-solid fa-bolt" aria-hidden="true" />
              Token: {remainingTokens}/{maxTokens}
            </span>
            <button
              type="button"
              className="pk-upgrade-btn"
              disabled
              title="Upgrade Token segera hadir"
            >
              <span>Upgrade Token</span>
              <span className="pk-upgrade-tag">Segera Hadir</span>
            </button>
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

                    {m.role === 'model' && ((Array.isArray(m.sources) && m.sources.length > 0) || (Array.isArray(m.webSources) && m.webSources.length > 0)) && (
                      <div className="pk-sources">
                        {(m.sources || []).map((s) => {
                          const isPage = s.kind === 'page';
                          return (
                            <Link
                              key={`${m.id}_${s.to}`}
                              to={s.to}
                              className="pk-src-link"
                              title={isPage ? `Buka ${s.label} — Bagian: ${s.section}` : `Buka materi: ${s.matkul} — ${s.label}`}
                            >
                              <i className={isPage ? 'fa-solid fa-compass' : 'fa-solid fa-book-open'} aria-hidden="true" />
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
                            className="pk-src-link"
                            title={`Sumber pencarian Google: ${w.title}`}
                          >
                            <i className="fa-solid fa-globe" aria-hidden="true" />
                            <span>{w.title}</span>
                          </a>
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Speech bubble singkat — otomatis muncul di kanan saat dock di kiri, dan di kiri saat dock di kanan */}
      <AnimatePresence>
        {!minimized && !chatOpen && bubbleOpen && bubbleText && (
          <motion.div
            key="pk-bubble"
            className={`pk-bubble${isLeft ? ' on-right' : ''}${isAngryMood ? ' is-angry' : ''}`}
            style={{ ...bubbleStyle, transformOrigin: isLeft ? 'bottom left' : 'bottom right' }}
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: DUR.fast, ease: EASE_OUT }}
          >
            <div className="pk-bubble-head">
              <span className="pk-bubble-name">{isAngryMood ? 'Pico 2D 💢' : 'Pico 2D'}</span>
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
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dock kompak bebas digeser ke mana saja */}
      <div
        ref={dockRef}
        className={`pk-dock-anchor${dragging ? ' is-dragging' : ''}`}
        style={{ left: dockX, top: dockY }}
        onPointerDown={onDragStart}
        onPointerMove={onDragMove}
        onPointerUp={onDragEnd}
        onPointerCancel={onDragEnd}
      >
        {minimized ? (
          <button
            type="button"
            className="pk-minimized-pill"
            onClick={() => {
              if (suppressClickRef.current) return;
              setMinimized(false);
            }}
            aria-label="Tampilkan Pico AI 2D"
            title="Geser ke mana saja atau klik untuk tampilkan Pico 2D"
          >
            <TemperMascot2D mood={mood} size={26} />
            <span>AI</span>
          </button>
        ) : (
          <div className={`pk-dock${isLeft ? ' is-left' : ''}`}>
            <button
              type="button"
              className={`pk-ai-pill${chatOpen ? ' is-open' : ''}`}
              onClick={() => {
                if (suppressClickRef.current) return;
                setBubbleOpen(false);
                setChatOpen((o) => !o);
              }}
              aria-expanded={chatOpen}
              aria-label={chatOpen ? 'Tutup Pico AI' : 'Buka Pico AI'}
              title="Geser posisi atau klik untuk buka Pico AI"
            >
              <i className="fa-solid fa-comment-dots" aria-hidden="true" />
              <span>AI</span>
            </button>

            <div className="pk-avatar-wrap">
              <button
                type="button"
                className={`pk-avatar-btn${shaking ? ' is-shake' : ''}`}
                onClick={handleMascotClick}
                aria-label="Pico 2D, klik untuk reaksi atau geser untuk pindah posisi"
                title="Geser aku ke mana aja kalau ganggu, atau klik kalau berani"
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
    </div>
  );
}
