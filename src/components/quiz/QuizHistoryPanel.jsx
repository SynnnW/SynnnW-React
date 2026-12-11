// src/components/quiz/QuizHistoryPanel.jsx
// Panel Riwayat Pengerjaan & Refleksi Soal Salah.
// Dapat dipakai secara penuh di /quiziz/riwayat, ringkas di halaman Profil (/quiziz/profil),
// maupun langsung di tab "Riwayat" di dalam QuizEngine.
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  QUIZ_HISTORY_EVENT,
  computeHistoryStats,
  deleteQuizAttemptRecord,
  readQuizAttemptHistory,
  syncQuizAttemptHistoryFromCloud,
  toggleWrongItemReviewed,
} from '@/lib/quizAttemptHistory';
import { PATHS } from '../../data/quiziz/routes';
import '../../styles/quizHistory.css';

function formatDateTime(iso) {
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '-';
    return d.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '-';
  }
}

function formatDur(sec) {
  const s = Math.max(0, Number(sec) || 0);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

function accTone(pct) {
  if (pct >= 80) return 'good';
  if (pct >= 60) return 'mid';
  return 'low';
}

export default function QuizHistoryPanel({
  user,
  scopedLbKey = '',
  scopedSubjectKey = '',
  defaultExpandedId = '',
  compactLimit = 0,
  showFullPageLink = false,
  heading = 'Riwayat Pengerjaan & Refleksi Soal Salah',
  subtitle = 'Lihat semua latsol yang sudah kamu kerjakan beserta soal mana saja yang masih salah dan pembahasannya untuk bahan refleksi.',
}) {
  const [attempts, setAttempts] = useState(() => readQuizAttemptHistory(user));
  const [syncing, setSyncing] = useState(false);

  // Jika dibuka dari dalam QuizEngine, izinkan switch cepat antara "Paket Ini" vs "Semua Matkul"
  const hasScope = Boolean(scopedLbKey || scopedSubjectKey);
  const [scopeMode, setScopeMode] = useState(hasScope ? 'pack' : 'all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [onlyWithWrong, setOnlyWithWrong] = useState(false);
  const [onlyUnreviewedInDetail, setOnlyUnreviewedInDetail] = useState(false);
  const [topicFilter, setTopicFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(defaultExpandedId || '');
  const [confirmDeleteId, setConfirmDeleteId] = useState('');

  // Muat & sinkronkan riwayat dari localStorage + cloud saat user berubah atau saat selesai quiz baru
  useEffect(() => {
    let alive = true;
    const refreshLocal = () => {
      if (alive) setAttempts(readQuizAttemptHistory(user));
    };
    refreshLocal();
    window.addEventListener(QUIZ_HISTORY_EVENT, refreshLocal);
    window.addEventListener('storage', refreshLocal);

    if (user && !user.isAnonymous && user.uid) {
      setSyncing(true);
      syncQuizAttemptHistoryFromCloud(user)
        .then((merged) => {
          if (alive && Array.isArray(merged)) setAttempts(merged);
        })
        .finally(() => {
          if (alive) setSyncing(false);
        });
    }

    return () => {
      alive = false;
      window.removeEventListener(QUIZ_HISTORY_EVENT, refreshLocal);
      window.removeEventListener('storage', refreshLocal);
    };
  }, [user]);

  useEffect(() => {
    if (defaultExpandedId) {
      setExpandedId(defaultExpandedId);
    }
  }, [defaultExpandedId]);

  // Terapkan scope (Paket Ini vs Semua)
  const scopedAttempts = useMemo(() => {
    if (!hasScope || scopeMode === 'all') return attempts;
    return attempts.filter((a) => {
      if (scopedLbKey && a.lbKey) return a.lbKey === scopedLbKey;
      if (scopedSubjectKey) return a.subjectKey === scopedSubjectKey;
      return true;
    });
  }, [attempts, hasScope, scopeMode, scopedLbKey, scopedSubjectKey]);

  const stats = useMemo(() => computeHistoryStats(scopedAttempts), [scopedAttempts]);

  const subjectOptions = useMemo(() => {
    const set = new Set();
    scopedAttempts.forEach((a) => {
      if (a.subjectName) set.add(a.subjectName);
    });
    return [...set].sort();
  }, [scopedAttempts]);

  const filteredAttempts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scopedAttempts.filter((a) => {
      if (subjectFilter !== 'all' && a.subjectName !== subjectFilter) return false;
      if (onlyWithWrong && a.wrong === 0) return false;
      if (topicFilter) {
        const hitTopic = (a.wrongItems || []).some(
          (w) => (w.materiTag || a.subjectName || '').trim() === topicFilter
        );
        if (!hitTopic) return false;
      }
      if (q) {
        const inHead =
          a.subjectName.toLowerCase().includes(q) ||
          a.typeLabel.toLowerCase().includes(q);
        const inWrong = (a.wrongItems || []).some(
          (w) =>
            w.text.toLowerCase().includes(q) ||
            w.materiTag.toLowerCase().includes(q) ||
            w.materiSub.toLowerCase().includes(q) ||
            w.correctText.toLowerCase().includes(q)
        );
        if (!inHead && !inWrong) return false;
      }
      return true;
    });
  }, [scopedAttempts, subjectFilter, onlyWithWrong, topicFilter, searchQuery]);

  const displayedAttempts = compactLimit > 0
    ? filteredAttempts.slice(0, compactLimit)
    : filteredAttempts;

  const handleToggleReviewed = (attemptId, wrongKey) => {
    const next = toggleWrongItemReviewed(user, attemptId, wrongKey);
    setAttempts(next);
  };

  const handleDelete = (attemptId) => {
    const next = deleteQuizAttemptRecord(user, attemptId);
    setAttempts(next);
    setConfirmDeleteId('');
    if (expandedId === attemptId) setExpandedId('');
  };

  return (
    <section className="qzh-wrap" aria-label={heading}>
      <div className="qzh-head">
        <div>
          <span className="qzh-kicker">
            <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" />
            Refleksi Belajar {syncing ? '· Menyinkronkan…' : ''}
          </span>
          <h2 className="qzh-title">{heading}</h2>
          <p className="qzh-sub">{subtitle}</p>
        </div>

        {showFullPageLink && (
          <Link to={PATHS.riwayat} className="qz-row-link">
            <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" /> Buka Halaman Riwayat Penuh
          </Link>
        )}
      </div>

      {/* Ringkasan metrik refleksi */}
      <div className="qzh-stats">
        <div className="qzh-stat-card">
          <span className="qzh-stat-val">{stats.totalSessions}</span>
          <span className="qzh-stat-lbl">Sesi Selesai</span>
        </div>
        <div className="qzh-stat-card">
          <span className="qzh-stat-val">{stats.avgAccuracy}%</span>
          <span className="qzh-stat-lbl">Rata-rata Akurasi</span>
        </div>
        <div className="qzh-stat-card">
          <span className={`qzh-stat-val${stats.unreviewedWrongItems > 0 ? ' qzh-stat-val--bad' : ''}`}>
            {stats.totalWrongItems}
          </span>
          <span className="qzh-stat-lbl">Soal Salah Tersimpan</span>
        </div>
        <div className="qzh-stat-card">
          <span className="qzh-stat-val qzh-stat-val--ok">
            {stats.reviewedWrongItems}/{stats.totalWrongItems}
          </span>
          <span className="qzh-stat-lbl">Sudah Dipahami</span>
        </div>
      </div>

      {/* Spotlight materi/topik paling sering salah */}
      {stats.topMissedTopics.length > 0 && (
        <div className="qzh-topics-box">
          <div className="qzh-topics-label">
            <i className="fa-solid fa-triangle-exclamation" aria-hidden="true" />
            <span>Materi yang Paling Sering Salah (klik untuk fokus refleksi):</span>
          </div>
          <div className="qzh-topics-list">
            {stats.topMissedTopics.map(({ topic, count }) => {
              const active = topicFilter === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  className="qzh-topic-btn"
                  aria-pressed={active}
                  onClick={() => setTopicFilter(active ? '' : topic)}
                >
                  <span>{topic}</span>
                  <span className="qzh-topic-count">({count} salah)</span>
                </button>
              );
            })}
            {topicFilter && (
              <button
                type="button"
                className="qzh-topic-btn"
                onClick={() => setTopicFilter('')}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" /> Reset Filter
              </button>
            )}
          </div>
        </div>
      )}

      {/* Filter & pencarian */}
      {attempts.length > 0 && (
        <div className="qzh-controls">
          {hasScope && (
            <div className="qzh-scope-group" role="group" aria-label="Cakupan riwayat">
              <button
                type="button"
                className="qzh-scope-btn"
                aria-pressed={scopeMode === 'pack'}
                onClick={() => setScopeMode('pack')}
              >
                Paket Ini
              </button>
              <button
                type="button"
                className="qzh-scope-btn"
                aria-pressed={scopeMode === 'all'}
                onClick={() => setScopeMode('all')}
              >
                Semua Matkul ({attempts.length})
              </button>
            </div>
          )}

          {subjectOptions.length > 1 && (
            <select
              className="qzh-select"
              aria-label="Filter mata kuliah"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="all">Semua Matkul ({scopedAttempts.length})</option>
              {subjectOptions.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          )}

          <button
            type="button"
            className="qzh-chip-toggle"
            aria-pressed={onlyWithWrong}
            onClick={() => setOnlyWithWrong((v) => !v)}
          >
            <i className="fa-solid fa-circle-xmark" aria-hidden="true" />
            Hanya yang Ada Salah
          </button>

          <input
            type="search"
            className="qzh-search"
            placeholder="Cari soal salah, materi, atau tokoh…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Cari riwayat atau soal salah"
          />
        </div>
      )}

      {/* Daftar sesi pengerjaan */}
      {displayedAttempts.length === 0 ? (
        <div className="qzh-empty">
          <i className="fa-solid fa-book-open-reader" aria-hidden="true" />
          <h3>
            {attempts.length === 0
              ? 'Belum Ada Riwayat Latsol'
              : hasScope && scopeMode === 'pack' && scopedAttempts.length === 0
                ? 'Belum Ada Riwayat untuk Paket Ini'
                : 'Tidak Ada Riwayat yang Cocok dengan Filter'}
          </h3>
          <p>
            {attempts.length === 0
              ? 'Selesaikan minimal 1 paket latihan soal atau simulasi UAS. Daftar soal yang masih salah dan pembahasannya akan otomatis tercatat di sini untuk refleksimu.'
              : hasScope && scopeMode === 'pack' && scopedAttempts.length === 0
                ? 'Selesaikan paket ini dulu, atau klik "Semua Matkul" di atas untuk melihat riwayat dari mata kuliah lain.'
                : 'Coba hapus kata pencarian atau reset filter materi di atas.'}
          </p>
          {attempts.length === 0 && !hasScope && (
            <Link to={PATHS.uas} className="qz-btn qz-btn-primary" style={{ marginTop: 6, width: 'auto' }}>
              Mulai Latihan UAS →
            </Link>
          )}
        </div>
      ) : (
        <div className="qzh-list">
          {displayedAttempts.map((att) => {
            const isOpen = expandedId === att.id;
            const tone = accTone(att.accuracy);
            const reviewedCount = (att.wrongItems || []).filter((w) => w.reviewed).length;
            const totalWrong = att.hasDetailedReflection ? (att.wrongItems || []).length : att.wrong;

            // Filter daftar soal salah di dalam kartu jika ada pencarian / filter topik / hanya belum dipahami
            const q = searchQuery.trim().toLowerCase();
            const visibleWrongs = (att.wrongItems || []).filter((w) => {
              if (onlyUnreviewedInDetail && w.reviewed) return false;
              if (topicFilter && (w.materiTag || att.subjectName || '').trim() !== topicFilter) return false;
              if (q) {
                const match =
                  w.text.toLowerCase().includes(q) ||
                  w.materiTag.toLowerCase().includes(q) ||
                  w.materiSub.toLowerCase().includes(q) ||
                  w.correctText.toLowerCase().includes(q) ||
                  att.subjectName.toLowerCase().includes(q) ||
                  att.typeLabel.toLowerCase().includes(q);
                if (!match) return false;
              }
              return true;
            });

            return (
              <article key={att.id} className={`qzh-card qzh-card--${tone}`}>
                <button
                  type="button"
                  className="qzh-card-head"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? '' : att.id)}
                >
                  <div className="qzh-card-main">
                    <div className="qzh-card-subject">{att.subjectName}</div>
                    <div className="qzh-card-pack">{att.typeLabel}</div>
                    <div className="qzh-card-meta">
                      <span>
                        <i className="fa-regular fa-calendar" aria-hidden="true" />
                        {formatDateTime(att.completedAt)}
                      </span>
                      <span>
                        <i className="fa-regular fa-clock" aria-hidden="true" />
                        {formatDur(att.durationSec)}
                      </span>
                      <span>
                        <i className={`fa-solid ${att.mode === 'hard' ? 'fa-stopwatch' : 'fa-mug-hot'}`} aria-hidden="true" />
                        {att.mode === 'hard' ? 'Mode Ujian' : 'Mode Santai'}
                      </span>
                    </div>
                  </div>

                  <div className="qzh-card-right">
                    <div className="qzh-score-box">
                      <div className={`qzh-score-pct qzh-score-pct--${tone}`}>{att.accuracy}%</div>
                      <div className="qzh-score-raw">
                        {att.correct}/{att.total} benar · {att.score} poin
                      </div>
                    </div>

                    <span className={`qzh-wrong-badge ${totalWrong > 0 ? 'qzh-wrong-badge--has' : 'qzh-wrong-badge--perfect'}`}>
                      <i className={`fa-solid ${totalWrong > 0 ? 'fa-circle-xmark' : 'fa-circle-check'}`} aria-hidden="true" />
                      {totalWrong > 0
                        ? (att.hasDetailedReflection
                            ? `${totalWrong} Salah${reviewedCount > 0 ? ` · ${reviewedCount} paham` : ''}`
                            : `${totalWrong} Salah`)
                        : 'Sempurna'}
                    </span>

                    <i className={`fa-solid fa-chevron-down qzh-chevron${isOpen ? ' is-open' : ''}`} aria-hidden="true" />
                  </div>
                </button>

                {isOpen && (
                  <div className="qzh-detail">
                    <div className="qzh-detail-bar">
                      <div className="qzh-detail-summary">
                        {att.hasDetailedReflection
                          ? totalWrong > 0
                            ? `Refleksi ${totalWrong} Soal Salah${att.unanswered > 0 ? ` (${att.unanswered} kosong)` : ''} · ${reviewedCount}/${totalWrong} ditandai sudah dipahami`
                            : 'Mantap! Tidak ada soal salah pada sesi ini.'
                          : `Ringkasan sesi sebelumnya (${att.correct}/${att.total} benar)`}
                      </div>

                      <div className="qzh-detail-actions">
                        {att.hasDetailedReflection && totalWrong > 0 && (
                          <button
                            type="button"
                            className="qzh-review-btn"
                            onClick={() => setOnlyUnreviewedInDetail((v) => !v)}
                          >
                            <i className="fa-solid fa-filter" aria-hidden="true" />
                            {onlyUnreviewedInDetail ? 'Tampilkan Semua Salah' : 'Belum Dipahami Saja'}
                          </button>
                        )}
                        {!hasScope && att.path && (
                          <Link to={att.path} className="qz-row-link" style={{ fontSize: '0.76rem', padding: '5px 10px' }}>
                            Buka Matkul →
                          </Link>
                        )}
                        {confirmDeleteId === att.id ? (
                          <span className="qzh-del-confirm">
                            Hapus?
                            <button
                              type="button"
                              className="qzh-del-btn"
                              style={{ borderColor: 'var(--bad, #ef4444)', color: 'var(--bad, #ef4444)' }}
                              onClick={() => handleDelete(att.id)}
                            >
                              Ya
                            </button>
                            <button
                              type="button"
                              className="qzh-del-btn"
                              onClick={() => setConfirmDeleteId('')}
                            >
                              Batal
                            </button>
                          </span>
                        ) : (
                          <button
                            type="button"
                            className="qzh-del-btn"
                            onClick={() => setConfirmDeleteId(att.id)}
                            title="Hapus catatan sesi ini"
                          >
                            <i className="fa-regular fa-trash-can" aria-hidden="true" /> Hapus
                          </button>
                        )}
                      </div>
                    </div>

                    {!att.hasDetailedReflection ? (
                      <div className="qzh-note">
                        Sesi ini tercatat sebelum fitur refleksi detail per-soal aktif, sehingga rincian butir soal salahnya belum tersimpan. Mulai sesi baru untuk menyimpan seluruh soal salah beserta pembahasan lengkapnya.
                      </div>
                    ) : totalWrong === 0 ? (
                      <div className="qzh-note">
                        Semua {att.total} soal pada sesi ini dijawab dengan benar. Pertahankan pemahamanmu!
                      </div>
                    ) : visibleWrongs.length === 0 ? (
                      <div className="qzh-note">
                        Semua soal salah pada sesi ini sudah ditandai dipahami (atau tidak cocok dengan filter saat ini).
                      </div>
                    ) : (
                      <div className="qzh-wrong-list">
                        {visibleWrongs.map((w) => (
                          <div
                            key={w.key}
                            className={`qzh-wrong-item${w.reviewed ? ' is-reviewed' : ''}`}
                          >
                            <div className="qzh-wrong-top">
                              <div className="qzh-wrong-tags">
                                <span className="qzh-qnum">Soal #{w.qNum}</span>
                                {w.materiTag && <span className="qzh-materi-tag">{w.materiTag}</span>}
                                {w.materiSub && (
                                  <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', fontWeight: 600 }}>
                                    · {w.materiSub}
                                  </span>
                                )}
                              </div>

                              <button
                                type="button"
                                className={`qzh-review-btn${w.reviewed ? ' is-checked' : ''}`}
                                onClick={() => handleToggleReviewed(att.id, w.key)}
                              >
                                <i className={`fa-solid ${w.reviewed ? 'fa-circle-check' : 'fa-check'}`} aria-hidden="true" />
                                {w.reviewed ? 'Sudah Dipahami' : 'Tandai Dipahami'}
                              </button>
                            </div>

                            <p className="qzh-qtext">{w.text}</p>

                            <div className="qzh-answers">
                              <div className="qzh-ans-box qzh-ans-box--user">
                                <span className="qzh-ans-lbl">
                                  <i className="fa-solid fa-xmark" aria-hidden="true" /> Jawabanmu ({w.userAnswerLabel})
                                </span>
                                <span className="qzh-ans-val">{w.userAnswerText}</span>
                              </div>
                              <div className="qzh-ans-box qzh-ans-box--correct">
                                <span className="qzh-ans-lbl">
                                  <i className="fa-solid fa-check" aria-hidden="true" /> Jawaban Benar ({w.correctLabel})
                                </span>
                                <span className="qzh-ans-val">{w.correctText}</span>
                              </div>
                            </div>

                            {w.explanation && (
                              <div className="qzh-exp">
                                <strong>Pembahasan Refleksi: </strong>
                                {w.explanation}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {compactLimit > 0 && filteredAttempts.length > compactLimit && showFullPageLink && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Link to={PATHS.riwayat} className="qz-row-link">
            Lihat Semua {filteredAttempts.length} Riwayat Pengerjaan →
          </Link>
        </div>
      )}
    </section>
  );
}
