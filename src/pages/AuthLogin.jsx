import Mascot from '../components/mascot/Mascot';
import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { auth, provider, db } from '@/supabaseClient';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInAnonymously,
  onAuthStateChanged,
} from '@/lib/authCompat';
import { doc, setDoc, getDoc } from '@/lib/firestoreCompat';
import { safeInternalPath, detectLoginArea } from '@/lib/authRedirect';
import { recordLoginIntent } from '@/lib/lastVisitedPage';
import { isGoogleQuizUser, shouldAutoRedirectAfterLogin } from '@/lib/quizAuth';
import {
  fetchOnboardingStatus,
  markFreshQuizLogin,
  clearFreshQuizLogin,
  isFreshQuizLogin,
} from '@/components/quiz/quizOnboarding';

const CSS = `
/* ── Token: mengikuti tema global (dark/light). Hanya alias lokal yang dibutuhkan. ── */
.auth-page {
  --text-muted: var(--text-faint);
  --border-focus: color-mix(in srgb, var(--accent) 45%, transparent);
  --input-bg: var(--glass);
  --input-focus: var(--glass2);
  --accent-glow: color-mix(in srgb, var(--accent) 15%, transparent);
  --accent-shadow: color-mix(in srgb, var(--accent) 35%, transparent);
}

/* ── Page ── */
.auth-page {
  min-height: 100dvh;
  background: var(--bg);
  display: flex;
  position: relative;
  overflow: hidden;
  font-family: var(--font-body);
  padding-top: 64px;
}

.auth-page::before {
  content: '';
  position: absolute;
  width: 500px;
  height: 500px;
  background: transparent;
  border-radius: 50%;
  top: -150px;
  left: -150px;
  filter: blur(80px);
  opacity: 0.08;
  pointer-events: none;
}

.auth-page::after {
  content: '';
  position: absolute;
  width: 400px;
  height: 400px;
  background: transparent;
  border-radius: 50%;
  bottom: -100px;
  right: -100px;
  filter: blur(80px);
  opacity: 0.05;
  pointer-events: none;
}

/* ── Left Sidebar ── */
.auth-sidebar {
  width: 45%;
  background: var(--bg2);
  border-right: 1px solid var(--border);
  padding: 40px 28px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.auth-logo {
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 300;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: 10px;
  letter-spacing: -0.01em;
}

.auth-logo i {
  font-size: 2rem;
  color: var(--accent3);
}

.auth-sidebar-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent3);
  margin-bottom: 4px;
}

.auth-feed {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}

/* ── Feed Item: HORIZONTAL / ARTICLE STYLE ── */
.auth-feed-item {
  padding: 10px 0;
  background: transparent;
  border: none;
  cursor: pointer;
  text-decoration: none;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 14px;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  border-radius: 2px;
  overflow: hidden;
  width: 100%;
  text-align: left;
}

.auth-feed-item:hover {
  transform: translateX(4px);
}

/* Left image: fixed 120x90 */
.auth-feed-item-img {
  width: 120px;
  height: 90px;
  flex-shrink: 0;
  border-radius: 2px;
  overflow: hidden;
  border: 1px solid var(--gborder);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
}

/* PNG images: transparent bg + contain */
.auth-feed-item-img.is-png img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  transition: transform 0.3s;
}

/* Livestream / non-PNG: cover */
.auth-feed-item-img.is-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.3s;
}

.auth-feed-item:hover .auth-feed-item-img img {
  transform: scale(1.05);
}

/* Right text block */
.auth-feed-item-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.auth-feed-item-label {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent3);
}

.auth-feed-item-title {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--text);
  display: flex;
  align-items: center;
  gap: 6px;
  line-height: 1.4;
}

.auth-feed-item-title i {
  font-size: 0.85rem;
  color: var(--accent3);
  flex-shrink: 0;
}

.auth-feed-item-desc {
  font-size: 0.76rem;
  color: var(--text-dim);
  line-height: 1.5;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ── Right Container ── */
.auth-right {
  width: 55%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  position: relative;
  z-index: 10;
  overflow-y: auto;
}

/* ── Card ── */
.auth-card {
  background: var(--glass);
  border: 1px solid var(--gborder);
  border-radius: 2px;
  padding: 52px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);


}

/* ── Typography ── */
.auth-title {
  font-family: var(--font-display);
  font-size: 2.8rem;
  color: var(--text);
  text-align: center;
  margin: 0 0 12px;
  font-weight: 300;
  letter-spacing: -0.02em;
}

.auth-sub {
  font-size: 0.9rem;
  color: var(--text-dim);
  text-align: center;
  margin-bottom: 36px;
  line-height: 1.6;
}

/* ── Tabs ── */
.auth-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 32px;
  border-bottom: 1px solid var(--gborder);
}

.auth-tab {
  flex: 1;
  padding: 14px;
  border: none;
  background: none;
  color: var(--text-dim);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s;
  border-bottom: 3px solid transparent;
  text-align: center;
}

.auth-tab.active {
  color: var(--accent3);
  border-bottom-color: var(--accent3);
}

/* ── Form ── */
.auth-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.auth-input {
  background: var(--input-bg);
  border: 1px solid var(--border-focus);
  border-radius: 2px;
  padding: 14px 16px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.95rem;
  outline: none;
  transition: all 0.25s;
  width: 100%;
  box-sizing: border-box;
}

.auth-input:focus {
  border-color: var(--accent3);
  background: var(--input-focus);
  box-shadow: 0 0 0 3px var(--accent-glow);
}

.auth-input::placeholder {
  color: var(--text-muted);
}

.auth-input-label {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-dim);
  margin-bottom: 8px;
  display: block;
}

.auth-input-helper {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: 6px;
  margin-left: 2px;
}

/* ── Phone Row ── */
.auth-phone-row {
  display: flex;
  gap: 8px;
  align-items: stretch;
}

.auth-phone-select {
  background: var(--input-bg);
  border: 1px solid var(--border-focus);
  border-radius: 2px;
  padding: 14px 10px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.88rem;
  outline: none;
  transition: all 0.25s;
  width: 130px;
  flex-shrink: 0;
  cursor: pointer;
  box-sizing: border-box;
}

.auth-phone-select:focus {
  border-color: var(--accent3);
  background: var(--input-focus);
  box-shadow: 0 0 0 3px var(--accent-glow);
}

.auth-phone-select option {
  background: var(--bg);
  color: var(--text);
}

.auth-phone-number {
  flex: 1;
}

/* ── Google Banner ── */
.auth-google-banner {
  background: color-mix(in srgb, var(--accent) 8%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
  border-radius: 2px;
  padding: 12px 16px;
  font-size: 0.84rem;
  color: var(--accent3);
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.5;
}

.auth-google-banner i {
  flex-shrink: 0;
  font-size: 1rem;
}

/* ── Password Warning ── */
.auth-password-warning {
  background: rgba(217, 119, 6, 0.1);
  border: 1px solid rgba(217, 119, 6, 0.3);
  border-radius: 2px;
  padding: 14px 16px;
  margin: 0;
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.auth-password-warning i {
  font-size: 0.95rem;
  color: var(--warn);
  margin-top: 2px;
  flex-shrink: 0;
}

.auth-password-warning-text {
  font-size: 0.82rem;
  color: var(--warn);
  line-height: 1.5;
}

.auth-password-warning-text strong {
  color: var(--warn);
  font-weight: 600;
}

/* ── Checkbox ── */
.auth-checkbox {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 0;
}

.auth-checkbox input {
  margin-top: 4px;
  cursor: pointer;
  accent-color: var(--accent3);
  width: 18px;
  height: 18px;
}

.auth-checkbox label {
  font-size: 0.85rem;
  color: var(--text-dim);
  line-height: 1.5;
  cursor: pointer;
}

.auth-checkbox a {
  color: var(--accent3);
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}

.auth-checkbox a:hover {
  color: var(--accent2);
  text-decoration: underline;
}

/* ── Button ── */
.auth-btn {
  background: var(--accent);
  color: var(--on-accent);
  border: none;
  border-radius: 2px;
  padding: 14px 18px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;
  text-transform: capitalize;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.auth-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: none;
}

.auth-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.auth-btn-google {
  background: var(--glass);
  border: 1px solid var(--gborder);
  color: var(--accent3);
}

.auth-btn-google:hover:not(:disabled) {
  background: var(--glass2);
  border-color: var(--gborder2);
}

/* ── Alerts ── */
.auth-err {
  background: rgba(220, 38, 38, 0.12);
  border: 1px solid rgba(220, 38, 38, 0.3);
  color: var(--bad);
  padding: 14px 16px;
  border-radius: 2px;
  font-size: 0.88rem;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.auth-err::before {
  content: '';
  flex-shrink: 0;
}

.auth-success {
  background: color-mix(in srgb, var(--ok) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--ok) 30%, transparent);
  color: var(--ok);
  padding: 14px 16px;
  border-radius: 2px;
  font-size: 0.88rem;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.auth-success::before {
  content: '✓';
  flex-shrink: 0;
}

/* ── Switch Mode Text ── */
.auth-switch-text {
  text-align: center;
  font-size: 0.85rem;
  color: var(--text-dim);
  margin-top: 16px;
}

.auth-switch-btn {
  color: var(--accent3);
  background: none;
  border: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
  padding: 0;
  transition: color 0.2s;
}

.auth-switch-btn:hover {
  color: var(--accent2);
  text-decoration: underline;
}

/* ── Divider ── */
.auth-divider {
  text-align: center;
  color: var(--text-muted);
  font-size: 0.85rem;
  margin: 8px 0;
  position: relative;
}

.auth-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: var(--gborder);
  z-index: 0;
}

.auth-divider span {
  position: relative;
  z-index: 1;
  background: var(--bg);
  padding: 0 10px;
}

/* ── Links ── */
.auth-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.auth-links a {
  color: var(--accent3);
  text-decoration: none;
  transition: all 0.2s;
}

.auth-links a:hover {
  text-decoration: underline;
  color: var(--accent2);
}

.auth-links-sep {
  width: 1px;
  height: 12px;
  background: var(--gborder);
}

/* ── Responsive ── */
@media (max-width: 1024px) {
  .auth-sidebar {
    width: 40%;
    padding: 32px 20px;
  }
  .auth-right {
    width: 60%;
    padding: 24px;
  }
  .auth-card {
    padding: 40px;
  }
  .auth-title {
    font-size: 2.4rem;
  }
}

@media (max-width: 768px) {
  .auth-page {
    flex-direction: column;
    padding-top: 60px;
  }
  .auth-sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--border);
    max-height: 240px;
    padding: 20px 16px;
    overflow-x: auto;
    overflow-y: hidden;
  }
  .auth-feed {
    flex-direction: row;
    gap: 14px;
    overflow-x: auto;
    scroll-behavior: smooth;
    padding-bottom: 8px;
  }
  .auth-feed-item {
    min-width: 200px;
    flex-shrink: 0;
    flex-direction: column;
    padding: 0;
  }
  .auth-feed-item-img {
    width: 100%;
    height: 110px;
  }
  .auth-feed-item-img.is-png img,
  .auth-feed-item-img.is-cover img {
    object-fit: cover;
  }
  .auth-right {
    width: 100%;
    padding: 16px;
  }
  .auth-card {
    padding: 32px 24px;
  }
  .auth-title {
    font-size: 2rem;
  }
}

@media (max-width: 480px) {
  .auth-card {
    padding: 24px 16px;
  }
  .auth-title {
    font-size: 1.6rem;
  }
  .auth-tab {
    font-size: 0.85rem;
    padding: 12px;
  }
  .auth-input {
    padding: 12px 12px;
    font-size: 0.9rem;
  }
  .auth-phone-select {
    width: 110px;
    font-size: 0.8rem;
    padding: 12px 8px;
  }
}

/* ── Scrollbar ── */
.auth-sidebar::-webkit-scrollbar {
  width: 6px;
  height: 4px;
}
.auth-sidebar::-webkit-scrollbar-track {
  background: var(--bg);
}
.auth-sidebar::-webkit-scrollbar-thumb {
  background: var(--gborder);
  border-radius: 2px;
}
.auth-sidebar::-webkit-scrollbar-thumb:hover {
  background: var(--gborder2);
}

.auth-feed::-webkit-scrollbar {
  height: 4px;
}
.auth-feed::-webkit-scrollbar-track {
  background: transparent;
}
.auth-feed::-webkit-scrollbar-thumb {
  background: var(--gborder);
  border-radius: 2px;
}

/* ══════ EDITORIAL OVERRIDE ══════ */
.auth-page {
  background: repeating-linear-gradient(118deg, transparent 0 54px, var(--glass2) 54px 55px), var(--bg);
}
.auth-page::before, .auth-page::after { display: none; }
.auth-topbar { position: absolute; top: 14px; right: 16px; z-index: var(--z-sticky); }
.auth-mascot { margin: -8px 0 4px -6px; }
.auth-sidebar { background: transparent; border-right: 0; padding: 44px clamp(20px, 3vw, 44px) 44px clamp(20px, 4vw, 64px); gap: 22px; overflow-x: hidden; }
.auth-logo { font-family: var(--font-display); font-style: italic; font-weight: 500; font-size: 1.5rem; letter-spacing: -0.02em; }
.auth-logo-img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; border: 1px solid var(--gborder2); }
.auth-sidebar-label { color: var(--text-dim); letter-spacing: 0.2em; }
.auth-feed { gap: 28px; padding: 6px 4px 4px; }
.auth-feed-item { position: relative; display: block; padding: 0; aspect-ratio: 16 / 10; border-radius: 2px; overflow: visible; isolation: isolate; transition: none; }
.auth-feed-item:hover { transform: none; }
.auth-feed-glow { display: none; position: absolute; inset: -18px; z-index: -1; border-radius: 2px; background-size: cover; background-position: center; filter: blur(26px) saturate(1.5); opacity: 0.4; transition: opacity 0.5s; }
.auth-feed-item:hover .auth-feed-glow, .auth-feed-item:focus-visible .auth-feed-glow { opacity: 0.8; }
.auth-feed-item-img { position: absolute; inset: 0; width: auto; height: auto; border-radius: 2px; border: 1px solid var(--border2); background: var(--bg); }
.auth-feed-item-img::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(5,6,12,0.05) 30%, rgba(5,6,12,0.92) 100%); }
.auth-feed-item-img.is-png img, .auth-feed-item-img.is-cover img { object-fit: cover; transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1); }
.auth-feed-item:hover .auth-feed-item-img img { transform: scale(1.06); }
.auth-feed-item-text { position: absolute; left: 22px; right: 22px; bottom: 18px; z-index: 2; gap: 5px; }
.auth-feed-item-label { color: var(--text-dim); font-size: 0.6rem; }
.auth-feed-item-title { font-size: 1.1rem; font-weight: 500; letter-spacing: -0.015em; }
.auth-feed-item-desc { white-space: normal; color: var(--text-dim); }
.auth-card { border-radius: var(--r-notch); background: var(--bg2); border: 1px solid var(--border2); box-shadow: none; }
.auth-title { font-family: var(--font-display); font-weight: 500; letter-spacing: -0.03em; font-size: clamp(2.2rem, 4vw, 3rem); line-height: 1.02; }
.auth-tabs { padding: 4px; gap: 4px; border: 1px solid var(--border2); border-radius: 2px; background: var(--glass2); }
.auth-tab { border-bottom: 0; border-radius: 2px; padding: 11px; }
.auth-tab.active { border-bottom: 0; background: var(--accent); color: var(--on-accent); }
.auth-input, .auth-phone-select { border-radius: 2px; border-color: var(--border2); }
.auth-btn { border-radius: var(--r-notch); min-height: 48px; }
@media (min-width: 769px) {
  .auth-feed { gap: 22px; }
  .auth-feed-item { max-width: 380px; aspect-ratio: 16 / 9; border-radius: 2px; }
  .auth-feed-item-img { border-radius: 2px; }
  .auth-feed-item-text { left: 18px; right: 18px; bottom: 14px; gap: 3px; }
  .auth-feed-item-title { font-size: 0.98rem; }
  .auth-feed-item-label { font-size: 0.56rem; }
  .auth-feed-item-desc { font-size: 0.72rem; }
}
@media (min-width: 769px) {
  .auth-right { align-items: flex-start; }
  .auth-card { position: sticky; top: 96px; }
}
.auth-topbar {
  position: absolute;
  top: 14px;
  left: 16px;
  right: 16px;
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.auth-back-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 36px;
  padding: 0 12px;
  border-radius: 2px;
  border: 1px solid var(--border2);
  background: var(--bg2);
  color: var(--text-dim);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  transition: color 0.16s ease, border-color 0.16s ease;
}
.auth-back-link:hover {
  color: var(--text);
  border-color: var(--accent);
}
.auth-context-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 12px;
  padding: 5px 10px;
  border-radius: 2px;
  border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--border2));
  background: color-mix(in srgb, var(--accent) 12%, transparent);
  color: var(--accent-text, var(--accent));
  font-family: var(--font-mono);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.auth-info-banner {
  margin-bottom: 14px;
  padding: 11px 13px;
  border-radius: 2px;
  border: 1px solid var(--border2);
  background: var(--glass2);
  color: var(--text-dim);
  font-size: 0.8rem;
  line-height: 1.5;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.auth-info-banner strong { color: var(--text); }
.auth-btn-anon {
  margin-top: 10px;
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border2);
}
.auth-btn-anon:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--glass2);
}
@media (max-width: 768px) {
  .auth-sidebar { max-height: none; padding: 20px 16px 8px; border-bottom: 0; overflow-x: hidden; }
  .auth-feed { flex-direction: row; overflow-x: auto; gap: 18px; padding: 8px 4px 14px; scrollbar-width: none; }
  .auth-feed::-webkit-scrollbar { display: none; }
  .auth-feed-item { flex: 0 0 260px; width: 260px; }
  .auth-title { font-size: 1.9rem; }
}
`;

// ═════════════════════════════════════════════════════════════
// FEED ITEMS - 3 KARYA TERBARU (Prompt 15 — updated)
// ═════════════════════════════════════════════════════════════
const FEED_ITEMS = [
  {
    id: 1,
    type: 'short-film',
    label: 'Short Film · Juara 1 Nasional',
    title: 'Ruang Kepala',
    description: 'Film Festival Cendana 2025 — SMAN 1 Kraksaan',
    icon: 'fa-film',
    image: '/assets/thumbs/kepala.webp',
    isPng: false,
    link: '/works/ruang-kepala-2024',
  },
  {
    id: 2,
    type: 'short-film',
    label: 'Short Film · Juara 2 Nasional',
    title: 'Suara Sumbang Angin Utara',
    description: 'Film Festival Cendana 2025 — Probolinggo',
    icon: 'fa-award',
    image: '/assets/thumbs/sumbang.webp',
    isPng: false,
    link: '/works/suara-sumbang-angin-utara-2025',
  },
  {
    id: 3,
    type: 'web-dev',
    label: 'Web Development · 2026',
    title: 'Interactive Birthday Gift',
    description: 'HTML/CSS/JS · AI Integration · Mini Games',
    icon: 'fa-code',
    image: '/assets/thumbs/image.webp',
    isPng: false,
    link: '/works/birthday-gift',
  },
];

// ═════════════════════════════════════════════════════════════
// COUNTRY CODES
// ═════════════════════════════════════════════════════════════
const COUNTRY_CODES = [
  { code: '+62', label: '+62 🇮🇩 Indonesia' },
  { code: '+1',  label: '+1 🇺🇸 USA' },
  { code: '+44', label: '+44 🇬🇧 UK' },
  { code: '+81', label: '+81 🇯🇵 Japan' },
  { code: '+86', label: '+86 🇨🇳 China' },
  { code: '+91', label: '+91 🇮🇳 India' },
  { code: '+65', label: '+65 🇸🇬 Singapore' },
  { code: '+60', label: '+60 🇲🇾 Malaysia' },
  { code: '+63', label: '+63 🇵🇭 Philippines' },
  { code: '+84', label: '+84 🇻🇳 Vietnam' },
  { code: '+66', label: '+66 🇹🇭 Thailand' },
  { code: '+82', label: '+82 🇰🇷 Korea' },
  { code: '+61', label: '+61 🇦🇺 Australia' },
  { code: '+49', label: '+49 🇩🇪 Germany' },
  { code: '+33', label: '+33 🇫🇷 France' },
  { code: '+39', label: '+39 🇮🇹 Italy' },
  { code: '+34', label: '+34 🇪🇸 Spain' },
  { code: '+55', label: '+55 🇧🇷 Brazil' },
  { code: '+52', label: '+52 🇲🇽 Mexico' },
  { code: '+27', label: '+27 🇿🇦 South Africa' },
];

// Auth helpers — Cloudflare Turnstile tidak lagi memblokir login agar preview/iframe tidak hang.

// ═════════════════════════════════════════════════════════════
// MEMOIZED FEED CARD — HORIZONTAL ARTICLE STYLE
// ═════════════════════════════════════════════════════════════
const FeedCard = memo(({ item, navigate }) => {
  const handleClick = (e) => {
    e.preventDefault();
    navigate(item.link);
  };

  return (
    <button
      className="auth-feed-item"
      onClick={handleClick}
      title={item.title}
      type="button"
    >
      <span className="auth-feed-glow" style={{ backgroundImage: `url(${item.image})` }} />
      {/* Image */}
      <div className={`auth-feed-item-img ${item.isPng ? 'is-png' : 'is-cover'}`}>
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>

      {/* Text: right side */}
      <div className="auth-feed-item-text">
        <div className="auth-feed-item-label">{item.label}</div>
        <div className="auth-feed-item-title">
          <i className={`fa-solid ${item.icon}`} /> {item.title}
        </div>
        <div className="auth-feed-item-desc">{item.description}</div>
      </div>
    </button>
  );
});

FeedCard.displayName = 'FeedCard';

const AREA_META = {
  main: {
    badge: 'Satu Akun SynnnW',
    icon: 'fa-shield-halved',
    subLogin: 'Satu akun untuk Dashboard, Quiziz UAS, & 26Menfess',
    subRegister: 'Buat satu akun untuk mengakses seluruh fitur SynnnW',
    backTo: '/',
    backLabel: 'Beranda',
  },
  menfess: {
    badge: '26Menfess · Login Utama',
    icon: 'fa-envelope-open-text',
    subLogin: 'Masuk dengan akun SynnnW (Google/Email) atau anonim untuk kirim menfess',
    subRegister: 'Daftar sekali, langsung bisa dipakai di 26Menfess & seluruh SynnnW',
    backTo: '/26menfess',
    backLabel: '26Menfess',
  },
  quiziz: {
    badge: 'Quiziz & UAS · Wajib Google',
    icon: 'fa-graduation-cap',
    subLogin: 'Khusus area Quiziz wajib masuk dengan akun Google (akun anonim & login email biasa tidak didukung)',
    subRegister: 'Lengkapi profil akun Google kamu untuk mengakses seluruh fitur Quiziz & SynnnW',
    backTo: '/quiziz',
    backLabel: 'Quiziz',
  },
  admin: {
    badge: 'Akses Admin · Login Utama',
    icon: 'fa-user-shield',
    subLogin: 'Masuk menggunakan akun admin terdaftar (Google atau Email)',
    subRegister: 'Daftar akun SynnnW baru',
    backTo: '/',
    backLabel: 'Beranda',
  },
};

function detectInAppBrowser() {
  if (typeof navigator === 'undefined') return false;
  return /(Instagram|FBAN|FBAV|Line\/|TikTok|BytedanceWebview)/i.test(navigator.userAgent || '');
}

// ═════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═════════════════════════════════════════════════════════════
export default function AuthLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const nextPath = safeInternalPath(searchParams.get('next') || '', '');
  const area = detectLoginArea(searchParams.get('from') || '', nextPath);
  const areaMeta = AREA_META[area] || AREA_META.main;
  const inAppBrowser = detectInAppBrowser();
  const allowMenfessAnon = area === 'menfess' && !nextPath.toLowerCase().startsWith('/26menfess/admin');

  useEffect(() => {
    recordLoginIntent(nextPath, area);
  }, [nextPath, area]);

  /* Redirect pasca login:
     1. Khusus area Quiziz (akun Google): jika baru selesai login & belum isi kuis singkat onboarding,
        arahkan langsung ke /quiziz/kuesioner?next=... supaya kuis singkat muncul tepat setelah login.
     2. Jika ada ?next= internal yang valid (dari 26Menfess, Quiziz, Admin, dll) → langsung kembali ke sana.
     3. Jika tidak ada ?next= → /Dashboard. */
  const goAfterLogin = useCallback(async (loggedInUser = null) => {
    const activeUser = loggedInUser || auth.currentUser;
    const dest = nextPath || (area === 'quiziz' ? '/quiziz' : '/Dashboard');
    if (area === 'quiziz' && isGoogleQuizUser(activeUser) && activeUser?.uid) {
      try {
        const status = await fetchOnboardingStatus(activeUser.uid);
        if (status === 'todo' || (status === 'legacy' && isFreshQuizLogin())) {
          clearFreshQuizLogin();
          navigate(`/quiziz/kuesioner?next=${encodeURIComponent(dest)}`, { replace: true });
          return;
        }
      } catch {
        /* fail-open ke tujuan */
      }
      clearFreshQuizLogin();
    }
    navigate(dest, { replace: true });
  }, [navigate, nextPath, area]);

  // Mode & loading
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [anonLoading, setAnonLoading] = useState(false);
  const [anonSession, setAnonSession] = useState(false);
  const [nonGoogleUser, setNonGoogleUser] = useState(null);

  // Login fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Register fields
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const passwordMismatch = mode === 'register' && Boolean(confirmPassword) && password !== confirmPassword;
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Phone: split into country code + number
  const [phoneCountryCode, setPhoneCountryCode] = useState('+62');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Google register state
  const [googleUser, setGoogleUser] = useState(null);

  // Feedback
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const styleRef = useRef(null);

  // Inject CSS
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);
    styleRef.current = style;
    return () => {
      if (styleRef.current && styleRef.current.parentNode) {
        styleRef.current.parentNode.removeChild(styleRef.current);
      }
    };
  }, []);

  // Redirect otomatis hanya jika akun memenuhi syarat area tujuan.
  // Khusus area 'quiziz', hanya akun Google penuh yang boleh masuk (sesi anonim & email-only ditahan di /login).
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (shouldAutoRedirectAfterLogin(area, user, Boolean(googleUser))) {
        setAnonSession(false);
        setNonGoogleUser(null);
        goAfterLogin(user);
      } else if (user && user.isAnonymous) {
        setAnonSession(true);
        setNonGoogleUser(null);
      } else if (user && area === 'quiziz' && !isGoogleQuizUser(user)) {
        setAnonSession(false);
        setNonGoogleUser(user);
      } else {
        setAnonSession(false);
        setNonGoogleUser(null);
      }
    });
    return () => unsubscribe();
  }, [area, googleUser, goAfterLogin]);

  // ── Switch mode helper ──
  const switchMode = (m) => {
    setMode(m);
    setError('');
    setSuccess('');
  };

  // ── LOGIN ──
  const handleEmailLogin = async (e) => {
    e.preventDefault();
    if (area === 'quiziz') {
      setError('Khusus area Quiziz hanya bisa login menggunakan akun Google.');
      return;
    }
    if (!email || !password) {
      setError('Email dan password harus diisi.');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password.trim());
      setSuccess('Login berhasil! Mengalihkan...');
      setTimeout(() => goAfterLogin(), 500);
    } catch (err) {
      console.error('[AuthLogin] Login error:', err);
      const code = String(err?.code || '').toLowerCase();
      const msg = String(err?.message || '').toLowerCase();
      if (code === 'auth/user-not-found' || code === 'user_not_found') {
        setError('Email tidak terdaftar.');
      } else if (code === 'auth/wrong-password') {
        setError('Password salah.');
      } else if (
        code === 'auth/invalid-credential' ||
        code === 'invalid_credentials' ||
        msg.includes('invalid login credentials')
      ) {
        setError('Email atau password salah.');
      } else if (code === 'email_not_confirmed' || msg.includes('email not confirmed')) {
        setError('Email belum dikonfirmasi. Cek kotak masuk email Anda.');
      } else if (code === 'over_request_rate_limit' || err?.status === 429) {
        setError('Terlalu banyak percobaan login. Coba lagi beberapa saat.');
      } else {
        setError(err?.message || 'Gagal login. Coba lagi nanti.');
      }
    } finally {
      setLoading(false);
    }
  };

  // ── REGISTER (Email atau Google) ──
  const handleEmailRegister = async (e) => {
    e.preventDefault();

    // Validasi field
    if (!name) { setError('Nama harus diisi.'); return; }
    if (!googleUser && !email) { setError('Email harus diisi.'); return; }
    if (!phoneNumber) { setError('Nomor telepon harus diisi.'); return; }
    if (!googleUser && (!password || !confirmPassword)) {
      setError('Password harus diisi.');
      return;
    }
    if (!googleUser && password !== confirmPassword) {
      setError('Password dan konfirmasi password tidak cocok.');
      return;
    }
    if (!googleUser && password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }
    if (!agreeTerms) {
      setError('Anda harus setuju dengan Kebijakan Privasi.');
      return;
    }

    setLoading(true);
    setError('');

    const fullPhone = `${phoneCountryCode}${phoneNumber.trim()}`;

    try {
      if (googleUser) {
        // ── Register via Google (uid sudah ada) ──
        await setDoc(doc(db, 'users', googleUser.uid), {
          name: name.trim(),
          email: googleUser.email,
          phone: fullPhone,
          photoURL: googleUser.photoURL || null,
          authMethod: 'google',
          createdAt: new Date(),
        });
        setSuccess('Akun berhasil dibuat!');
        setTimeout(() => goAfterLogin(), 1000);
      } else {
        // ── Register via Email ──
        const result = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password.trim(),
          { full_name: name.trim(), phone: fullPhone }
        );
        const user = result.user;

        if (result.session && user) {
          try {
            await setDoc(doc(db, 'users', user.uid), {
              name: name.trim(),
              email: email.trim(),
              phone: fullPhone,
              authMethod: 'email',
              createdAt: new Date(),
            });
          } catch (docErr) {
            console.warn('[AuthLogin] gagal tulis profil users:', docErr);
          }
          setSuccess('Akun berhasil dibuat! Mengalihkan...');
          setTimeout(() => goAfterLogin(), 700);
        } else {
          setSuccess('Akun berhasil dibuat! Cek kotak masuk email kamu untuk konfirmasi, lalu masuk kembali.');
          setMode('login');
        }
      }
    } catch (err) {
      console.error('[AuthLogin] Register error:', err);
      const code = String(err?.code || '').toLowerCase();
      const msg = String(err?.message || '').toLowerCase();
      if (
        code === 'auth/email-already-in-use' ||
        code === 'user_already_exists' ||
        msg.includes('already registered')
      ) {
        setError('Email sudah terdaftar. Silahkan login atau gunakan email lain.');
      } else if (code === 'auth/weak-password' || code === 'weak_password' || msg.includes('password')) {
        setError('Password terlalu lemah. Gunakan minimal 6 karakter dengan kombinasi huruf dan angka.');
      } else {
        setError(err?.message || 'Gagal membuat akun. Coba lagi nanti.');
      }
    } finally {
      setLoading(false);
    }
  };

  // ── GOOGLE LOGIN / REGISTER ──
  const handleGoogleRegister = async () => {
    setLoading(true);
    setError('');
    try {
      if (area === 'quiziz') {
        markFreshQuizLogin();
      }
      const result = await signInWithPopup(auth, provider, { redirectTo: window.location.href });
      // Supabase OAuth menggunakan redirect flow (result.url), bukan mengembalikan user langsung
      if (!result?.user) return;
      const user = result.user;

      // Cek apakah user sudah ada di database
      const userDoc = await getDoc(doc(db, 'users', user.uid));

      if (userDoc.exists()) {
        setSuccess('Akun sudah terdaftar! Redirecting...');
        setTimeout(() => goAfterLogin(user), 800);
      } else {
        setGoogleUser(user);
        setName(user.displayName || '');
        setEmail(user.email || '');
        setMode('register');
        setSuccess('');
        setError('');
      }
    } catch (err) {
      console.error('[AuthLogin] Google register error:', err);
      if (err?.code === 'auth/popup-closed-by-user') {
        setError('Jendela login Google ditutup sebelum selesai. Silakan coba lagi.');
      } else if (err?.code === 'auth/popup-blocked') {
        setError('Popup login Google diblokir browser. Izinkan pop-up untuk situs ini lalu coba lagi.');
      } else {
        setError(err?.message || 'Gagal masuk dengan Google. Coba lagi nanti.');
      }
    } finally {
      setLoading(false);
    }
  };

  // ── MASUK ANONIM (khusus 26Menfess — dilarang di Quiziz) ──
  const handleAnonLogin = async () => {
    if (!allowMenfessAnon) {
      setError('Login anonim tidak diizinkan untuk area ini. Silakan masuk dengan Google.');
      return;
    }
    setAnonLoading(true);
    setError('');
    try {
      if (!anonSession) {
        await signInAnonymously();
      }
      navigate(nextPath || '/26menfess/app?tab=kirim', { replace: true });
    } catch (err) {
      const m = String(err?.message || '').toLowerCase();
      if (m.includes('anonymous')) {
        setError('Login anonim sedang dinonaktifkan. Silakan masuk dengan Google atau Email.');
      } else {
        setError('Gagal masuk anonim. Coba lagi sebentar.');
      }
      setAnonLoading(false);
    }
  };

  // ═════════════════════════════════════════════════════════════
  // RENDER
  // ═════════════════════════════════════════════════════════════
  return (
    <div className="auth-page">

      {/* ── LEFT SIDEBAR: Portfolio Feed (Horizontal) ── */}
      <div className="auth-sidebar">
        <div className="auth-logo">
          <img className="auth-logo-img" src="/assets/img/favicon.png" alt="" />
          SynnnW
        </div>

        <div className="auth-sidebar-label">Our Latest Works</div>
        <div className="auth-feed">
          {FEED_ITEMS.map((item) => (
            <FeedCard key={item.id} item={item} navigate={navigate} />
          ))}
        </div>
      </div>

      {/* ── RIGHT CONTAINER: Form ── */}
      <div className="auth-right">
        <div className="auth-topbar">
          <Link to={areaMeta.backTo} className="auth-back-link">
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            <span>{areaMeta.backLabel}</span>
          </Link>
        </div>
        <div className="auth-card">

          <div className="auth-context-pill">
            <i className={`fa-solid ${areaMeta.icon}`} aria-hidden="true" />
            <span>{areaMeta.badge}</span>
          </div>

          {/* Tabs — disembunyikan untuk area Quiziz sebelum Google login karena khusus Google saja */}
          {!(area === 'quiziz' && !googleUser) && (
            <div className="auth-tabs">
              <button
                className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
                onClick={() => switchMode('login')}
              >
                Masuk
              </button>
              <button
                className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
                onClick={() => { setGoogleUser(null); switchMode('register'); }}
              >
                Daftar
              </button>
            </div>
          )}

          <div className="auth-mascot">
            <Mascot
              size={92}
              mood={error ? 'sad' : success ? 'happy' : loading || anonLoading ? 'thinking' : 'wave'}
              label={error ? 'Pico tampak khawatir: ada kesalahan' : success ? 'Pico senang: berhasil' : 'Pico menyapa'}
            />
          </div>
          <h1 className="auth-title">
            {area === 'quiziz' && !googleUser
              ? 'Masuk dengan Google'
              : mode === 'login' ? 'Masuk' : 'Buat Akun'}
          </h1>
          <p className="auth-sub">
            {mode === 'login' ? areaMeta.subLogin : areaMeta.subRegister}
          </p>

          {anonSession && (
            <div className="auth-info-banner" role="status">
              <span>
                {area === 'quiziz'
                  ? <>Sesi <strong>anonim tidak dapat digunakan</strong> untuk login maupun mengerjakan soal di Quiziz. Silakan masuk dengan <strong>Google</strong> di bawah.</>
                  : <>Kamu sedang memakai <strong>sesi anonim</strong>. Masuk dengan Google atau Email di bawah untuk mengakses akun penuh / admin.</>}
              </span>
              {allowMenfessAnon && (
                <button
                  type="button"
                  className="auth-switch-btn"
                  style={{ textAlign: 'left' }}
                  onClick={() => navigate(nextPath || '/26menfess/app?tab=kirim', { replace: true })}
                >
                  Lanjutkan sesi anonim ke 26Menfess →
                </button>
              )}
            </div>
          )}

          {area === 'quiziz' && nonGoogleUser && !anonSession && (
            <div className="auth-info-banner" role="status">
              <span>
                Kamu sedang login dengan akun email biasa (<strong>{nonGoogleUser.email || 'non-Google'}</strong>). Khusus area <strong>Quiziz</strong> wajib login menggunakan <strong>Google</strong> untuk bisa masuk dan mengerjakan soal.
              </span>
            </div>
          )}

          {area === 'menfess' && inAppBrowser && (
            <div className="auth-info-banner" role="note">
              <span>
                <strong>Browser bawaan aplikasi terdeteksi.</strong> Login Google sering diblokir di browser Instagram/TikTok — buka di Chrome/Safari atau pilih <strong>Masuk Anonim</strong> di bawah.
              </span>
            </div>
          )}

          {error && <div className="auth-err" role="alert">{error}</div>}
          {success && <div className="auth-success" role="status">{success}</div>}

          {/* ══════════════════════════════════════
              QUIZIZ GOOGLE-ONLY LOGIN GATE
          ══════════════════════════════════════ */}
          {area === 'quiziz' && !googleUser && (
            <>
              <div className="auth-info-banner" role="note" style={{ marginBottom: 14 }}>
                <span>
                  <i className="fa-brands fa-google" aria-hidden="true" />{' '}
                  <strong>Khusus Quiziz:</strong> Hanya akun <strong>Google</strong> yang dapat login dan mengerjakan semua latihan soal, UTS, UAS, maupun OSCE. Akun anonim dan login email/password biasa dinonaktifkan.
                </span>
              </div>

              <button
                type="button"
                className="auth-btn auth-btn-google"
                onClick={handleGoogleRegister}
                disabled={loading || anonLoading}
              >
                <i className={loading ? 'fa-solid fa-spinner fa-spin' : 'fa-brands fa-google'} />
                {loading ? 'Menghubungkan ke Google...' : 'Masuk dengan Google'}
              </button>
            </>
          )}

          {/* ══════════════════════════════════════
              LOGIN MODE (Non-Quiziz areas)
          ══════════════════════════════════════ */}
          {area !== 'quiziz' && mode === 'login' && (
            <>
              <form className="auth-form" onSubmit={handleEmailLogin}>
                <div>
                  <label className="auth-input-label">Email</label>
                  <input
                    type="email"
                    className="auth-input"
                    placeholder="user@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    required
                  />
                </div>
                <div>
                  <label className="auth-input-label">Password</label>
                  <input
                    type="password"
                    className="auth-input"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    required
                  />
                </div>
                <button type="submit" className="auth-btn" disabled={loading}>
                  {loading && <i className="fa-solid fa-spinner fa-spin" />}
                  {loading ? 'Memproses...' : 'Masuk'}
                </button>
              </form>

              {/* Switch to register */}
              <p className="auth-switch-text">
                Belum punya akun?{' '}
                <button
                  className="auth-switch-btn"
                  onClick={() => { setGoogleUser(null); switchMode('register'); }}
                >
                  Daftar di sini →
                </button>
              </p>

              <div className="auth-divider"><span>atau</span></div>

              <button
                type="button"
                className="auth-btn auth-btn-google"
                onClick={handleGoogleRegister}
                disabled={loading || anonLoading || (area === 'menfess' && inAppBrowser)}
              >
                <i className="fa-brands fa-google" />
                Masuk dengan Google
              </button>

              {allowMenfessAnon && (
                <button
                  type="button"
                  className="auth-btn auth-btn-anon"
                  onClick={handleAnonLogin}
                  disabled={loading || anonLoading}
                >
                  <i className={anonLoading ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-user-secret'} />
                  {anonLoading ? 'Menyiapkan sesi anonim...' : 'Masuk Anonim (tanpa email)'}
                </button>
              )}
            </>
          )}

          {/* ══════════════════════════════════════
              REGISTER MODE (hanya non-Quiziz, atau Google profile completion)
          ══════════════════════════════════════ */}
          {mode === 'register' && (area !== 'quiziz' || Boolean(googleUser)) && (
            <>
              {/* Google banner jika register via Google */}
              {googleUser && (
                <div className="auth-google-banner">
                  <i className="fa-brands fa-google" />
                  <span>
                    Mendaftar dengan Google — email:{' '}
                    <strong>{googleUser.email}</strong>
                    <br />
                    <small style={{ opacity: 0.8 }}>
                      Akun Google kamu ditemukan! Lengkapi data berikut untuk mendaftar.
                    </small>
                  </span>
                </div>
              )}

              <form className="auth-form" onSubmit={handleEmailRegister}>
                {/* Nama */}
                <div>
                  <label className="auth-input-label">Nama Lengkap</label>
                  <input
                    type="text"
                    className="auth-input"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={loading}
                    required
                  />
                </div>

                {/* Email — sembunyikan jika via Google */}
                {!googleUser && (
                  <div>
                    <label className="auth-input-label">Email</label>
                    <input
                      type="email"
                      className="auth-input"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                      required
                    />
                  </div>
                )}

                {/* Nomor Telepon Internasional */}
                <div>
                  <label className="auth-input-label">No. Telepon</label>
                  <div className="auth-phone-row">
                    <select
                      className="auth-phone-select"
                      value={phoneCountryCode}
                      onChange={(e) => setPhoneCountryCode(e.target.value)}
                      disabled={loading}
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      className="auth-input auth-phone-number"
                      placeholder="812 3456 7890"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      disabled={loading}
                      required
                    />
                  </div>
                  <div className="auth-input-helper">
                    Pilih kode negara, lalu isi nomor tanpa angka 0 di depan
                  </div>
                </div>

                {/* Password & Konfirmasi — sembunyikan jika via Google */}
                {!googleUser && (
                  <>
                    <div>
                      <label className="auth-input-label">Password</label>
                      <input
                        type="password"
                        className="auth-input"
                        placeholder="Minimal 6 karakter"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                        required
                      />
                      <div className="auth-input-helper">
                        Min. 6 karakter, gunakan huruf, angka, dan simbol
                      </div>
                    </div>

                    <div className="auth-password-warning">
                      <i className="fa-solid fa-triangle-exclamation" />
                      <div className="auth-password-warning-text">
                        <strong>Penting:</strong> Jangan gunakan password sama dengan akun Google Anda
                      </div>
                    </div>

                    <div>
                      <label className="auth-input-label">Konfirmasi Password</label>
                      <input
                        type="password"
                        className={`auth-input ${passwordMismatch ? 'error' : ''}`}
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        disabled={loading}
                        required
                      />
                      {passwordMismatch && (
                        <div className="auth-input-helper" style={{ color: 'var(--bad)' }}>
                          <i className="fa-solid fa-circle-xmark" aria-hidden="true" /> Password tidak cocok
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* Terms */}
                <div className="auth-checkbox">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    disabled={loading}
                    required
                  />
                  <label htmlFor="terms">
                    Saya menyetujui{' '}
                    <a href="/terms" target="_blank" rel="noopener noreferrer">
                      Kebijakan Privasi
                    </a>
                  </label>
                </div>

                <button
                  type="submit"
                  className="auth-btn"
                  disabled={loading || (!googleUser && (passwordMismatch || !agreeTerms)) || (googleUser && !agreeTerms)}
                >
                  {loading && <i className="fa-solid fa-spinner fa-spin" />}
                  {loading ? 'Membuat Akun...' : 'Daftar'}
                </button>
              </form>

              {/* Switch to login */}
              <p className="auth-switch-text">
                Sudah punya akun?{' '}
                <button
                  className="auth-switch-btn"
                  onClick={() => { setGoogleUser(null); switchMode('login'); }}
                >
                  Masuk di sini →
                </button>
              </p>

              {/* Google register — hanya tampil jika bukan via Google */}
              {!googleUser && (
                <>
                  <div className="auth-divider"><span>atau</span></div>
                  <button
                    type="button"
                    className="auth-btn auth-btn-google"
                    onClick={handleGoogleRegister}
                    disabled={loading}
                  >
                    <i className="fa-brands fa-google" />
                    Daftar dengan Google
                  </button>
                </>
              )}
            </>
          )}

          {/* Footer links */}
          <div className="auth-links">
            <Link to="/terms">Syarat &amp; Ketentuan</Link>
            <div className="auth-links-sep" />
            {area === 'menfess' ? (
              <Link to="/26menfess/aturan">Aturan 26Menfess</Link>
            ) : (
              <Link to="/terms">Privasi</Link>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}