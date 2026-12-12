// src/components/quiz/PicoAIContext.jsx
// Provider global persisten untuk Pico AI 2D di seluruh area Quiziz, Materi, Latsol, dan UAS.
// Dipasang DI LUAR <AnimatePresence> agar pindah halaman tidak pernah memutus obrolan aktif.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchAiQuota, sendChat } from './leoClient';
import {
  clearLocalThreads,
  loadRemoteThreads,
  mergeThreads,
  readLocalThreads,
  saveRemoteThreads,
  writeLocalThreads,
} from './picoHistoryStore';
import { PicoAIContext, isPicoAreaPath } from './picoContextDef';
import { AI_QUOTA_LIMIT, AI_WINDOW_HOURS } from '@/lib/quizAiQuota';

const DEFAULT_QUOTA = {
  remaining: AI_QUOTA_LIMIT,
  limit: AI_QUOTA_LIMIT,
  used: 0,
  windowHours: AI_WINDOW_HOURS,
  resetAt: null,
};

const COOLDOWN_SEC = 4;

function makeInstantTitle(message, fallbackMatkul = '') {
  const cleaned = String(message || '')
    .replace(/^(tolong|bantu|coba|jelasin|jelaskan|kasih|apa\s+itu|apa\s+sih|gimana|bagaimana|kenapa|mengapa|dong|ya|plis|please|pico|ai)\b[\s,:-]*/gi, '')
    .replace(/[?!.]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const base = cleaned || (fallbackMatkul ? `Tanya ${fallbackMatkul}` : 'Obrolan Baru');
  const words = base.split(' ').slice(0, 5).join(' ');
  const titled = words.charAt(0).toUpperCase() + words.slice(1);
  return titled.length > 38 ? `${titled.slice(0, 37).trim()}…` : titled;
}

function makeThreadId() {
  return `t_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function makeMsgId() {
  return `m_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

/** Tebak slug matkul dari URL aktif agar auto-materi makin akurat */
function inferSlugFromPath(pathname = '') {
  if (pathname.startsWith('/anatomy-lab') || pathname.startsWith('/app/anatomy')) return 'ibd';
  const m = pathname.match(/^\/quiziz(?:uas)?\/([a-z0-9-]+)/i);
  if (!m) return '';
  const seg = m[1].toLowerCase();
  const known = ['komdas', 'ftk', 'ibd', 'kesglob', 'kdk', 'bahasainggris', 'pai', 'pancasila'];
  return known.includes(seg) ? seg : '';
}

function inferPageLabel(pathname = '') {
  if (pathname.startsWith('/anatomy-lab') || pathname.startsWith('/app/anatomy')) {
    return 'Anatomy Structured (Beta) 3D';
  }
  if (pathname === '/quiziz') return 'Beranda Quiziz';
  if (pathname === '/quizizuas') return 'Menu UAS & Jadwal';
  if (pathname === '/quizizuas/uts') return 'Bank Soal UTS';
  if (pathname.startsWith('/quizizuas/osce')) return 'Simulasi OSCE';
  if (pathname.includes('/materi')) return 'Halaman Materi';
  if (pathname.includes('/praktikum')) return 'Halaman Praktikum';
  if (pathname === '/quiziz/ai') return 'Tanya Pico AI · Keperawatan & Gizi Klinik';
  if (pathname.startsWith('/quiziz/gizi-klinik')) return 'Prodi Gizi Klinik';
  if (pathname === '/quiziz/anfis') return 'ANFIS · Prodi Gizi Klinik';
  if (pathname.startsWith('/quiziz/profil')) return 'Profil Quiziz';
  if (pathname.startsWith('/quiziz/riwayat')) return 'Riwayat & Refleksi Latsol';
  return 'Latihan Soal Quiziz';
}

/** Susun blok teks konteks latsol aktif (termasuk aturan clue-dulu jika belum diperiksa) */
function buildLatsolText(qc) {
  if (!qc?.questionText) return '';
  const lines = [
    `Mata kuliah: ${qc.subjectName || 'Keperawatan'}`,
    qc.packLabel ? `Paket: ${qc.packLabel}` : '',
    qc.questionNumber ? `Nomor soal: ${qc.questionNumber}` : '',
    `Soal: ${qc.questionText}`,
  ].filter(Boolean);

  if (Array.isArray(qc.options) && qc.options.length) {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    lines.push('Pilihan jawaban:', ...qc.options.map((opt, i) => `${letters[i] || i + 1}. ${opt}`));
  }

  if (qc.isChecked) {
    lines.push('Status: Pengguna SUDAH memeriksa jawaban soal ini.');
    if (qc.correctOption) lines.push(`Kunci jawaban benar: ${qc.correctOption}`);
    if (qc.explanation) lines.push(`Pembahasan resmi: ${qc.explanation}`);
  } else {
    lines.push(
      'Status: Pengguna BELUM memeriksa jawaban soal ini.',
      'Instruksi: Default beri CLUE singkat konsepnya dulu tanpa sebut huruf kunci. Jika pengguna terang-terangan minta bocoran jawaban, baru sebutkan jawaban + alasan singkat.'
    );
    if (qc.correctOption) {
      lines.push(`(Referensi rahasia kunci benar — JANGAN dibocorkan kecuali pengguna terang-terangan minta jawabannya: ${qc.correctOption})`);
    }
    if (qc.explanation) {
      lines.push(`(Referensi konsep pembahasan — pakai untuk membuat clue singkat: ${qc.explanation})`);
    }
  }
  return lines.join('\n');
}

export function PicoAIProvider({ user, children }) {
  const { pathname } = useLocation();
  const uid = user && !user.isAnonymous ? user.uid : null;

  // Daftar thread riwayat per akun + thread aktif
  const [threads, setThreads] = useState(() => readLocalThreads(uid));
  const [activeThreadId, setActiveThreadId] = useState(() => readLocalThreads(uid)[0]?.id || null);
  const [syncing, setSyncing] = useState(false);

  // UI state panel floating yang bertahan lintas halaman
  const [chatOpen, setChatOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [mood, setMood] = useState('idle');
  const [busy, setBusy] = useState(false);
  const [cool, setCool] = useState(0);
  const [transientError, setTransientError] = useState(null);
  const [quota, setQuota] = useState(DEFAULT_QUOTA);

  // Konteks halaman aktif yang didaftarkan oleh MateriMatkul / MateriBahasaInggris / QuizEngine
  const [activeMateri, setActiveMateriState] = useState(null);
  const [latsolBridge, setLatsolBridgeState] = useState(null);

  const threadsRef = useRef(threads);
  const activeIdRef = useRef(activeThreadId);
  const uidRef = useRef(uid);
  const saveTimerRef = useRef(null);

  useEffect(() => { threadsRef.current = threads; }, [threads]);
  useEffect(() => { activeIdRef.current = activeThreadId; }, [activeThreadId]);
  useEffect(() => { uidRef.current = uid; }, [uid]);

  // Muat & gabungkan riwayat dari localStorage + Supabase saat akun berubah (dijadwalkan async agar bersih dari cascading render)
  useEffect(() => {
    let alive = true;
    const syncAccount = async () => {
      const local = readLocalThreads(uid);
      if (!alive) return;
      setThreads(local);
      setActiveThreadId((prev) => (prev && local.some((t) => t.id === prev) ? prev : local[0]?.id || null));
      setTransientError(null);

      if (!uid) {
        setSyncing(false);
        setQuota(DEFAULT_QUOTA);
        return;
      }

      fetchAiQuota()
        .then((res) => {
          if (alive && res?.quota) setQuota(res.quota);
        })
        .catch(() => { /* abaikan saat offline */ });

      setSyncing(true);
      try {
        const guestThreads = readLocalThreads(null);
        const remote = await loadRemoteThreads(uid);
        if (!alive) return;
        const localCombined = mergeThreads(readLocalThreads(uid), guestThreads);
        const merged = mergeThreads(localCombined, remote);
        setThreads(merged);
        writeLocalThreads(uid, merged);
        if (guestThreads.length > 0) {
          saveRemoteThreads(uid, merged);
          clearLocalThreads(null);
        }
        setActiveThreadId((prev) => (prev && merged.some((t) => t.id === prev) ? prev : merged[0]?.id || null));
      } finally {
        if (alive) setSyncing(false);
      }
    };

    const timer = setTimeout(syncAccount, 0);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [uid]);

  const refreshQuota = useCallback(async () => {
    if (!uidRef.current) return null;
    try {
      const res = await fetchAiQuota();
      if (res?.quota) {
        setQuota(res.quota);
        return res.quota;
      }
    } catch { /* abaikan */ }
    return null;
  }, []);

  // Cooldown timer antar kirim pesan
  useEffect(() => {
    if (cool <= 0) return undefined;
    const t = setTimeout(() => setCool((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cool]);

  useEffect(() => () => clearTimeout(saveTimerRef.current), []);

  // Simpan perubahan thread ke localStorage (instan) & Supabase (debounce ringan)
  const persistThreads = useCallback((nextThreads) => {
    const currentUid = uidRef.current;
    writeLocalThreads(currentUid, nextThreads);
    if (!currentUid) return;
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveRemoteThreads(currentUid, nextThreads);
    }, 350);
  }, []);

  const activeThread = useMemo(
    () => threads.find((t) => t.id === activeThreadId) || null,
    [threads, activeThreadId]
  );

  const startNewChat = useCallback(() => {
    setActiveThreadId(null);
    setHistoryOpen(false);
    setTransientError(null);
    setMood('idle');
  }, []);

  const selectThread = useCallback((id) => {
    setActiveThreadId(id);
    setHistoryOpen(false);
    setTransientError(null);
  }, []);

  const deleteThread = useCallback(
    (id) => {
      setThreads((prev) => {
        const next = prev.filter((t) => t.id !== id);
        persistThreads(next);
        if (activeIdRef.current === id) {
          setActiveThreadId(next[0]?.id || null);
        }
        return next;
      });
    },
    [persistThreads]
  );

  const renameThread = useCallback(
    (id, nextTitle) => {
      const clean = String(nextTitle || '').trim().slice(0, 56);
      if (!clean) return;
      setThreads((prev) => {
        const next = prev.map((t) => (t.id === id ? { ...t, title: clean, autoNamed: true, updatedAt: Date.now() } : t));
        persistThreads(next);
        return next;
      });
    },
    [persistThreads]
  );

  const setPageMateri = useCallback((val) => {
    setActiveMateriState(val || null);
  }, []);

  const setLatsolBridge = useCallback((val) => {
    setLatsolBridgeState(val || null);
  }, []);

  const openChatWithPrompt = useCallback((promptText) => {
    setMinimized(false);
    setChatOpen(true);
    setHistoryOpen(false);
    return promptText;
  }, []);

  /** Kirim pesan ke Pico AI dengan auto-retrieval materi lintas matkul + konteks latsol + judul otomatis */
  const sendMessage = useCallback(
    async (rawText, opts = {}) => {
      const message = String(rawText || '').trim();
      if (!message || busy || cool > 0) return { ok: false };

      if (opts.openDock) {
        setMinimized(false);
        setChatOpen(true);
        setHistoryOpen(false);
      }

      setTransientError(null);

      // Tentukan thread tujuan (buat thread baru otomatis kalau sedang di chat kosong)
      let targetId = opts.forceNew ? null : activeIdRef.current;
      let existingThread = targetId ? threadsRef.current.find((t) => t.id === targetId) : null;
      const isFirstMessage = !existingThread || existingThread.messages.length === 0;

      const userMsg = { id: makeMsgId(), role: 'user', text: message, ts: Date.now() };
      const currentSlug = activeMateri?.slug || inferSlugFromPath(pathname);
      const currentMatkul =
        latsolBridge?.quizContext?.subjectName || activeMateri?.matkul || '';

      if (!existingThread) {
        targetId = makeThreadId();
        const instantTitle = makeInstantTitle(message, currentMatkul);
        existingThread = {
          id: targetId,
          title: instantTitle,
          autoNamed: false,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          messages: [userMsg],
        };
        const next = [existingThread, ...threadsRef.current];
        threadsRef.current = next;
        activeIdRef.current = targetId;
        setThreads(next);
        setActiveThreadId(targetId);
        persistThreads(next);
      } else {
        const next = threadsRef.current
          .map((t) =>
            t.id === targetId
              ? { ...t, updatedAt: Date.now(), messages: [...t.messages, userMsg] }
              : t
          )
          .sort((a, b) => b.updatedAt - a.updatedAt);
        threadsRef.current = next;
        setThreads(next);
        persistThreads(next);
      }

      const history = (existingThread.messages || [])
        .slice(0, -1) // pesan user terbaru dikirim terpisah sebagai `message`
        .filter((m) => !m.error)
        .slice(-6)
        .map((m) => ({ role: m.role, text: m.text }));

      setBusy(true);
      setMood('annoyed');

      try {
        // 1. Pencarian halaman/bagian website + materi otomatis lintas matkul (bahkan saat di luar halaman materi)
        const topicScope = ['keperawatan', 'gizi-klinik', 'all'].includes(opts.topicScope) ? opts.topicScope : 'all';
        const { resolveAutoMateri } = await import('../../data/quiziz/picoMateriSearch');
        const { materiText, pagesText, sources } = await resolveAutoMateri({
          query: message,
          activeMateri,
          activeSlug: currentSlug,
          topicScope,
        });

        // 2. Konteks soal latsol aktif (jika pengguna sedang berada di latsol)
        const latsolText = buildLatsolText(latsolBridge?.quizContext);

        // 3. Kirim ke /api/leo-chat
        const r = await sendChat({
          message,
          history,
          pageContext: {
            halaman: inferPageLabel(pathname),
            matkul: currentMatkul,
            bab: latsolBridge?.quizContext?.packLabel || activeMateri?.bab || '',
            babId: activeMateri?.babId || '',
            topicScope,
            persona: 'temperamental',
          },
          materiText,
          latsolText,
          pagesText,
          needTitle: isFirstMessage,
        });

        if (r?.quota) setQuota(r.quota);

        const modelMsg = {
          id: makeMsgId(),
          role: 'model',
          text: r.reply || 'Hmph, jawabannya kosong. Coba tanya pakai kalimat lain!',
          ts: Date.now(),
          ...(sources.length ? { sources } : {}),
          ...(Array.isArray(r.webSources) && r.webSources.length ? { webSources: r.webSources } : {}),
        };

        const finalNext = threadsRef.current
          .map((t) =>
            t.id === targetId
              ? {
                  ...t,
                  title: isFirstMessage && r.title ? r.title : t.title,
                  autoNamed: isFirstMessage && r.title ? true : t.autoNamed,
                  updatedAt: Date.now(),
                  messages: [...t.messages, modelMsg],
                }
              : t
          )
          .sort((a, b) => b.updatedAt - a.updatedAt);

        threadsRef.current = finalNext;
        setThreads(finalNext);
        persistThreads(finalNext);
        setMood('smug');
        return { ok: true, threadId: targetId };
      } catch (e) {
        if (e?.quota) setQuota(e.quota);
        const needLogin = e.status === 401;
        const serverMsg = typeof e?.message === 'string' && !/^HTTP \d+$/.test(e.message) ? e.message : '';
        const errText = needLogin
          ? 'Heh! Kamu belum login pake akun utama (atau sesi habis). Login dulu sana biar aku bisa jawab & nyimpen riwayat chatmu!'
          : serverMsg ||
            (e.status === 429
              ? `Token AI kamu lagi habis. Tunggu ${e.retryAfter || 60} detik atau cek waktu reset kuota ya!`
              : 'Duh, otak AI-ku lagi gagal nyambung. Coba kirim ulang lagi ya.');
        setTransientError({ threadId: targetId, text: errText, needLogin });
        setMood('angry');
        return { ok: false, error: errText, needLogin };
      } finally {
        setBusy(false);
        setCool(COOLDOWN_SEC);
      }
    },
    [activeMateri, busy, cool, latsolBridge, pathname, persistThreads]
  );

  const value = useMemo(
    () => ({
      user,
      uid,
      isLoggedIn: Boolean(uid),
      inPicoArea: isPicoAreaPath(pathname),
      pathname,
      threads,
      activeThread,
      activeThreadId,
      syncing,
      chatOpen,
      setChatOpen,
      historyOpen,
      setHistoryOpen,
      minimized,
      setMinimized,
      mood,
      setMood,
      busy,
      cool,
      quota,
      refreshQuota,
      transientError,
      activeMateri,
      latsolBridge,
      setPageMateri,
      setLatsolBridge,
      startNewChat,
      selectThread,
      deleteThread,
      renameThread,
      sendMessage,
      openChatWithPrompt,
    }),
    [
      user,
      uid,
      pathname,
      threads,
      activeThread,
      activeThreadId,
      syncing,
      chatOpen,
      historyOpen,
      minimized,
      mood,
      busy,
      cool,
      quota,
      refreshQuota,
      transientError,
      activeMateri,
      latsolBridge,
      setPageMateri,
      setLatsolBridge,
      startNewChat,
      selectThread,
      deleteThread,
      renameThread,
      sendMessage,
      openChatWithPrompt,
    ]
  );

  return <PicoAIContext.Provider value={value}>{children}</PicoAIContext.Provider>;
}
