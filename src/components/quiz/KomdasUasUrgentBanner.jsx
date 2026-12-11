// src/components/quiz/KomdasUasUrgentBanner.jsx
// Peringatan Header UAS Otomatis: selalu menampilkan matkul UAS yang sedang berlangsung atau paling dekat
// (memperhitungkan Sesi 1 Kelas A & B maupun Sesi 2 Kelas C & D). Begitu countdown sebuah matkul/sesi selesai,
// header otomatis berganti ke matkul berikutnya tanpa perlu prompt ulang.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { KOMDAS_UAS_KISI_META } from '../../data/quiziz/komdas/uas60Meta';
import {
  UAS_SCHEDULE_LS_KEY,
  UAS_SESSION_CHANGE_EVENT,
  UAS_SESSION_OPTIONS,
  UAS_SUBJECTS,
  formatExamDate,
  getApproachingUrgentTarget,
  getSavedUasSession,
  saveUasSession,
} from '../../data/quiziz/uasSchedule';
import { PATHS } from '../../data/quiziz/routes';
import { isBannerDismissed, persistBannerDismissed } from '@/lib/quizAuth';
import { useUasCountdownVisible } from './useUasCountdownVisible';

const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');

const SUBJECT_BANNER_COPY = {
  komdas: {
    title: `UAS Komdas · 7 Kisi-Kisi Resmi (50 Soal Kasus) + ${KOMDAS_UAS_KISI_META.totalPracticeQuestions} Soal HOTS`,
    desc: `Pelajari 7 pokok bahasan resmi TM 9–14, ${KOMDAS_UAS_KISI_META.totalPracticeQuestions} Soal HOTS Kisi-Kisi, 200 soal UAS, serta Simulasi OSCE.`,
    ctaLabel: 'Kerjakan 60 Soal Komdas →',
    secondaryTo: '/quiziz/komdas/materi',
    secondaryLabel: 'Baca Materi Komdas',
  },
  kesglob: {
    title: 'UAS Kesehatan Global Mendekat · Paket TM 9–15 + 14 TM Siap',
    desc: 'Fokus TM 9–15 (150 Soal Belajar studi kasus + 50 Soal Simulasi 50 menit) lengkap dengan pembahasan santai & materi SVG.',
    ctaLabel: 'Buka Latihan UAS KesGlob →',
    secondaryTo: '/quiziz/kesglob/materi',
    secondaryLabel: 'Materi SVG KesGlob',
  },
  ftk: {
    title: 'UAS Falsafah & Teori Keperawatan · Kisi-Kisi BAB 8–14 (TM 9–15)',
    desc: 'Gabungan Buku + PPT dosen (Orem, Roy, Neuman, Kolcaba, Pender, Peplau, Konsep Sistem) lengkap dengan potret tokoh keperawatan.',
    ctaLabel: 'Buka UAS FTK (BAB 8–14) →',
    secondaryTo: '/quiziz/ftk/materi',
    secondaryLabel: 'Materi + Tokoh FTK',
  },
  bahasainggris: {
    title: 'Persiapan Bahasa Inggris · Grammar Combos, Reading & Netiquette',
    desc: 'Upgrade materi interaktif + latihan Error Analysis, Reading T/F/NG, Matching Headings, dan kasus RTM 1–3 siap dikerjakan.',
    ctaLabel: 'Buka Latihan Bahasa Inggris →',
    secondaryTo: '/quiziz/bahasainggris/materi',
    secondaryLabel: 'Materi & Rumus Combo',
  },
  kdk: {
    title: 'Persiapan UAS KDK · Materi Gabungan TM 1–15 & 14 Latsol Per-TM',
    desc: 'Lengkap TM 1–15 (Caring, Yankes, Etik-Legal UU 17/2023, LKM 1–4, Bullying, Berduka & IPE-CP) dengan diagram slide & 210 soal per-TM.',
    ctaLabel: 'Buka Latsol Per-TM KDK →',
    secondaryTo: '/quiziz/kdk/materi',
    secondaryLabel: 'Baca Materi + Visual KDK',
  },
  ibd: {
    title: 'Persiapan UAS IBD · 150 + 50 Soal TM 9–15, 14 TM & 14 Praktikum + Visual 3D/2D',
    desc: 'Paket UAS murni PPT TM 9–15 (150 Belajar + 50 Simulasi), 14 TM (420 soal), serta 14 modul Praktikum terpisah dengan opsi Model 3D atau Skema 2D/Gambar Modul.',
    ctaLabel: 'Buka UAS & 14 Prak IBD →',
    secondaryTo: '/quiziz/ibd/materi',
    secondaryLabel: 'Baca Materi IBD',
  },
};

function isSubjectBannerDismissed(slug) {
  if (typeof window === 'undefined') return false;
  if (slug === 'komdas') return isBannerDismissed(window.localStorage);
  try {
    return window.localStorage.getItem(`qz_uas_banner_dismissed_${slug}_v1`) === '1';
  } catch {
    return false;
  }
}

function persistSubjectBannerDismissed(slug) {
  if (typeof window === 'undefined') return;
  if (slug === 'komdas') {
    persistBannerDismissed(window.localStorage, true);
    return;
  }
  try {
    window.localStorage.setItem(`qz_uas_banner_dismissed_${slug}_v1`, '1');
  } catch {
    /* ignore */
  }
}

export default function KomdasUasUrgentBanner({
  defaultExpanded = false,
  onStartUas60 = null,
  onPrintUas60 = null,
  compact = false,
}) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [session, setSession] = useState(getSavedUasSession);
  const [dismissedSlug, setDismissedSlug] = useState(null);
  const [showCountdown, toggleCountdown] = useUasCountdownVisible();

  const overrides = useMemo(() => {
    try { return JSON.parse(localStorage.getItem(UAS_SCHEDULE_LS_KEY) || '{}'); }
    catch { return {}; }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onSessionSync = (ev) => {
      const next = ev?.detail?.session || getSavedUasSession();
      setSession(next === '2' ? '2' : '1');
    };
    window.addEventListener(UAS_SESSION_CHANGE_EVENT, onSessionSync);
    return () => window.removeEventListener(UAS_SESSION_CHANGE_EVENT, onSessionSync);
  }, []);

  const target = useMemo(
    () => getApproachingUrgentTarget(UAS_SUBJECTS, session, overrides, nowMs),
    [session, overrides, nowMs]
  );

  const activeEntry = target.entry;
  const activeSlug = activeEntry?.slug || null;
  const isDismissed = !activeEntry || dismissedSlug === activeSlug || isSubjectBannerDismissed(activeSlug);

  useEffect(() => {
    if (isDismissed || !showCountdown || !target.hasAnyActiveCountdown) return undefined;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [isDismissed, showCountdown, target.hasAnyActiveCountdown]);

  if (target.allDone || !activeEntry || isDismissed) return null;

  const cd = activeEntry.countdown;
  const activeSessionMeta = UAS_SESSION_OPTIONS.find((o) => o.id === activeEntry.session) || UAS_SESSION_OPTIONS[0];
  const copy = SUBJECT_BANNER_COPY[activeEntry.slug] || {
    title: `UAS ${activeEntry.name} Mendekat`,
    desc: activeEntry.scope,
    ctaLabel: activeEntry.ctaLabel || `Buka ${activeEntry.short} →`,
    secondaryTo: activeEntry.materiTo || PATHS.uas,
    secondaryLabel: activeEntry.materiTo ? `Materi ${activeEntry.short}` : 'Lihat Semua Jadwal',
  };

  const countdownText = cd.state === 'ongoing'
    ? 'Sedang Berlangsung'
    : cd.days > 0
      ? `Sisa ${cd.days}h ${pad2(cd.hours)}j ${pad2(cd.minutes)}m ${pad2(cd.seconds)}d`
      : cd.hours > 0
        ? `Sisa ${cd.hours}j ${pad2(cd.minutes)}m ${pad2(cd.seconds)}d`
        : `Sisa ${cd.minutes}m ${pad2(cd.seconds)}d`;

  const handleClose = () => {
    persistSubjectBannerDismissed(activeEntry.slug);
    setDismissedSlug(activeEntry.slug);
  };

  const handleToggleSession = (nextSess) => {
    setSession(saveUasSession(nextSess));
  };

  const showKomdasKisiControls = activeEntry.slug === 'komdas';

  return (
    <section
      className={`uas-urgent-banner${compact ? ' uas-urgent-banner--compact' : ''}`}
      aria-label={`Pengumuman UAS Mendekat: ${activeEntry.name}`}
    >
      <div className="uas-urgent-head">
        <div className="uas-urgent-meta">
          <span className="uas-urgent-tag">
            <i className="fa-solid fa-bell" aria-hidden="true" />
            {cd.state === 'ongoing' ? `UAS Berlangsung · ${activeEntry.short}` : `Next UAS · ${activeEntry.short}`}
          </span>
          {showCountdown && (
            <>
              <span className="uas-urgent-timer" aria-live="polite">
                <i className="fa-solid fa-stopwatch" aria-hidden="true" /> {countdownText}
              </span>
              <span className="uas-urgent-sched">
                {activeEntry.dateIso ? formatExamDate(activeEntry.dateIso) : activeEntry.dayLabel}
                {activeEntry.activeTime ? ` (${activeSessionMeta.label} · ${activeSessionMeta.classes})` : ''}
              </span>
              <span className="uas-urgent-sess-switch" role="group" aria-label="Pilih sesi kelas">
                {UAS_SESSION_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`uas-urgent-sess-btn${session === opt.id ? ' is-active' : ''}`}
                    aria-pressed={session === opt.id}
                    onClick={() => handleToggleSession(opt.id)}
                    title={`${opt.label} (${opt.classes})`}
                  >
                    {opt.label}
                  </button>
                ))}
              </span>
            </>
          )}
          <button
            type="button"
            className="uas-urgent-sess-btn"
            aria-expanded={showCountdown}
            onClick={toggleCountdown}
            title={showCountdown ? 'Sembunyikan waktu & sesi ujian' : 'Tampilkan waktu & sesi ujian'}
          >
            <i className={`fa-solid ${showCountdown ? 'fa-eye-slash' : 'fa-clock'}`} aria-hidden="true" />{' '}
            {showCountdown ? 'Sembunyikan Waktu' : 'Tampilkan Waktu & Sesi'}
          </button>
        </div>

        <button
          type="button"
          className="uas-urgent-close"
          onClick={handleClose}
          aria-label={`Tutup pengumuman ${activeEntry.short}`}
          title={`Tutup pengumuman ${activeEntry.short}`}
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>

      <div className="uas-urgent-body">
        <h2 className="uas-urgent-title">{copy.title}</h2>
        <p className="uas-urgent-desc">
          {copy.desc}
          {target.otherSessionLive && (
            <>
              {' '}
              <strong>
                (Info Sesi {target.otherSessionLive.session}: {target.otherSessionLive.short} sedang berlangsung {target.otherSessionLive.activeTime})
              </strong>
            </>
          )}
        </p>
      </div>

      <div className="uas-urgent-actions">
        {showKomdasKisiControls && onStartUas60 ? (
          <button
            type="button"
            className="qz-btn qz-btn-primary uas-urgent-cta"
            onClick={onStartUas60}
          >
            <i className="fa-solid fa-bolt" aria-hidden="true" /> {copy.ctaLabel}
          </button>
        ) : (
          <Link
            to={showKomdasKisiControls ? `${PATHS.uasKomdas}?auto=uas60` : activeEntry.to}
            className="qz-btn qz-btn-primary uas-urgent-cta"
          >
            <i className="fa-solid fa-bolt" aria-hidden="true" /> {copy.ctaLabel}
          </Link>
        )}

        {copy.secondaryTo && (
          <Link to={copy.secondaryTo} className="qz-row-link">
            <i className="fa-solid fa-book-open" aria-hidden="true" /> {copy.secondaryLabel}
          </Link>
        )}

        <Link to={PATHS.uas} className="qz-row-link">
          <i className="fa-solid fa-calendar-days" aria-hidden="true" /> Jadwal Lengkap UAS
        </Link>

        {showKomdasKisiControls && onPrintUas60 && (
          <button
            type="button"
            className="qz-row-link"
            onClick={onPrintUas60}
            title="Cetak atau simpan PDF 60 Soal HOTS Kisi-Kisi Resmi"
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 60 Soal
          </button>
        )}

        {showKomdasKisiControls && (
          <button
            type="button"
            className="qz-row-link"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            <i className={`fa-solid ${expanded ? 'fa-chevron-up' : 'fa-clipboard-list'}`} aria-hidden="true" />
            {expanded ? 'Sembunyikan Kisi-Kisi' : 'Lihat 7 Kisi-Kisi (50 Soal)'}
          </button>
        )}
      </div>

      {showKomdasKisiControls && expanded && (
        <div className="uas-kisi-box">
          <div className="uas-kisi-head">
            <div>
              <span className="uas-kisi-kicker">
                <i className="fa-solid fa-book-open-reader" aria-hidden="true" /> Deskripsi Kisi-Kisi Resmi UAS Komdas
              </span>
              <h3 className="uas-kisi-heading">{KOMDAS_UAS_KISI_META.formatDesc}</h3>
            </div>
            <div className="uas-kisi-badges">
              <span className="uas-pill uas-pill--accent">Ujian: 50 Soal Kasus</span>
              <span className="uas-pill uas-pill--ok">Latihan: 60 Soal HOTS</span>
              <span className="uas-pill">{KOMDAS_UAS_KISI_META.cpmkNote}</span>
            </div>
          </div>

          <ol className="uas-kisi-list">
            {KOMDAS_UAS_KISI_META.items.map((item) => (
              <li key={item.no} className="uas-kisi-item">
                <span className="uas-kisi-num">{item.no}.</span>
                <div className="uas-kisi-main">
                  <span className="uas-kisi-topic">{item.officialTitle}</span>
                  <span className="uas-kisi-tm">{item.sourceTM}</span>
                </div>
                <div className="uas-kisi-counts">
                  <span className="uas-kisi-exam">{item.examWeight} soal UAS</span>
                  <span className="uas-kisi-prac">{item.practiceQuestions} soal latihan</span>
                </div>
              </li>
            ))}
          </ol>

          <div className="uas-kisi-foot">
            <span>
              <i className="fa-solid fa-chart-simple" aria-hidden="true" /> <strong>{KOMDAS_UAS_KISI_META.cpmkNote}</strong> · Total proporsi kisi-kisi resmi: <strong>50 soal berbasis kasus</strong>.
            </span>
            {!onStartUas60 && (
              <Link to={PATHS.uasKomdas} className="qz-row-link">
                Buka Halaman UAS Komdas Lengkap →
              </Link>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
