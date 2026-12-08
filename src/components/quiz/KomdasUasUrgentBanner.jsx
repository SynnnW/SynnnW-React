// src/components/quiz/KomdasUasUrgentBanner.jsx
// Pengumuman ringkas UAS Komdas yang rapi dan bisa ditutup permanen (disimpan di localStorage).
// Menampilkan countdown live, 7 rincian Kisi-Kisi Resmi (collapsible), serta pintasan ke 60 Soal HOTS.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { KOMDAS_UAS_KISI_META } from '../../data/quiziz/komdas/uas60Meta';
import {
  UAS_SCHEDULE_LS_KEY,
  UAS_SUBJECTS,
  getCountdownParts,
  getSavedUasSession,
  getSubjectExamIso,
  getSubjectSessionTime,
} from '../../data/quiziz/uasSchedule';
import { PATHS } from '../../data/quiziz/routes';
import { isBannerDismissed, persistBannerDismissed } from '@/lib/quizAuth';

const pad2 = (n) => String(Math.max(0, n)).padStart(2, '0');
const KOMDAS_SUBJ = UAS_SUBJECTS.find((s) => s.slug === 'komdas');

export default function KomdasUasUrgentBanner({
  defaultExpanded = false,
  onStartUas60 = null,
  onPrintUas60 = null,
  compact = false,
}) {
  const [dismissed, setDismissed] = useState(() => (
    typeof window !== 'undefined' ? isBannerDismissed(window.localStorage) : false
  ));
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const session = getSavedUasSession();

  const overrides = useMemo(() => {
    try { return JSON.parse(localStorage.getItem(UAS_SCHEDULE_LS_KEY) || '{}'); }
    catch { return {}; }
  }, []);

  const examIso = useMemo(
    () => getSubjectExamIso(KOMDAS_SUBJ, session, overrides),
    [session, overrides]
  );
  const sessionTime = getSubjectSessionTime(KOMDAS_SUBJ, session);
  const cd = useMemo(() => getCountdownParts(examIso, nowMs), [examIso, nowMs]);
  const isCounting = cd.state === 'upcoming' || cd.state === 'ongoing';

  useEffect(() => {
    if (dismissed || !isCounting) return undefined;
    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [dismissed, isCounting]);

  if (dismissed) return null;

  const totalHoursLeft = cd.state === 'upcoming' ? cd.days * 24 + cd.hours : 0;
  const countdownText = cd.state === 'upcoming'
    ? (totalHoursLeft > 0
        ? `Sisa ${totalHoursLeft}j ${pad2(cd.minutes)}m ${pad2(cd.seconds)}d`
        : `Sisa ${cd.minutes}m ${pad2(cd.seconds)}d`)
    : cd.state === 'ongoing'
      ? 'Sedang Berlangsung'
      : 'Selasa, 8 Des 2026 · 08.00 WIB';

  const handleClose = () => {
    if (typeof window !== 'undefined') {
      persistBannerDismissed(window.localStorage, true);
    }
    setDismissed(true);
  };

  return (
    <section
      className={`uas-urgent-banner${compact ? ' uas-urgent-banner--compact' : ''}`}
      aria-label="Pengumuman Kisi-Kisi Resmi dan 60 Soal HOTS UAS Komdas"
    >
      <div className="uas-urgent-head">
        <div className="uas-urgent-meta">
          <span className="uas-urgent-tag">
            <i className="fa-solid fa-bell" aria-hidden="true" /> UAS Komdas
          </span>
          <span className="uas-urgent-timer" aria-live="polite">
            <i className="fa-solid fa-stopwatch" aria-hidden="true" /> {countdownText}
          </span>
          <span className="uas-urgent-sched">
            {KOMDAS_SUBJ?.dayLabel} · {sessionTime || '08.00 – 09.00 WIB'}
          </span>
        </div>

        <button
          type="button"
          className="uas-urgent-close"
          onClick={handleClose}
          aria-label="Tutup pengumuman"
          title="Tutup pengumuman"
        >
          <i className="fa-solid fa-xmark" aria-hidden="true" />
        </button>
      </div>

      <div className="uas-urgent-body">
        <h2 className="uas-urgent-title">
          Kisi-Kisi Resmi UAS Komdas (50 Soal Kasus · CPMK 15%) + {KOMDAS_UAS_KISI_META.totalPracticeQuestions} Soal HOTS Tambahan
        </h2>
        <p className="uas-urgent-desc">
          Update resmi <strong>7 pokok bahasan (TM 9–14)</strong> plus paket baru{' '}
          <strong>{KOMDAS_UAS_KISI_META.totalPracticeQuestions} Soal HOTS</strong>. Paket 150 Belajar &amp; 50 Tryout tetap tersedia.
        </p>
      </div>

      <div className="uas-urgent-actions">
        {onStartUas60 ? (
          <button
            type="button"
            className="qz-btn qz-btn-primary uas-urgent-cta"
            onClick={onStartUas60}
          >
            <i className="fa-solid fa-bolt" aria-hidden="true" /> Kerjakan 60 Soal Resmi →
          </button>
        ) : (
          <Link
            to={`${PATHS.uasKomdas}?auto=uas60`}
            className="qz-btn qz-btn-primary uas-urgent-cta"
          >
            <i className="fa-solid fa-bolt" aria-hidden="true" /> Kerjakan 60 Soal Resmi →
          </Link>
        )}

        {onPrintUas60 && (
          <button
            type="button"
            className="qz-row-link"
            onClick={onPrintUas60}
            title="Cetak atau simpan PDF 60 Soal HOTS Kisi-Kisi Resmi"
          >
            <i className="fa-solid fa-print" aria-hidden="true" /> Print 60 Soal
          </button>
        )}

        <button
          type="button"
          className="qz-row-link"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
        >
          <i className={`fa-solid ${expanded ? 'fa-chevron-up' : 'fa-clipboard-list'}`} aria-hidden="true" />
          {expanded ? 'Sembunyikan Kisi-Kisi' : 'Lihat 7 Kisi-Kisi (50 Soal)'}
        </button>
      </div>

      {expanded && (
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
