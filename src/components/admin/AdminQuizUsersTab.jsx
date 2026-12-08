import { useEffect, useMemo, useState, useCallback } from 'react';
import { db, supabase, isSupabaseConfigured } from '@/supabaseClient';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  setDoc,
} from '@/lib/firestoreCompat';
import { computeQuizParticipationSummary } from '@/lib/userActivityTracker';

const SUBJECT_LABEL_MAP = {
  anfis: 'Ilmu Biomedik Dasar (ANFIS)',
  komdas: 'Komunikasi Dasar Keperawatan (KOMDAS)',
  kd: 'Konsep Dasar Keperawatan (KDK)',
  ftk: 'Falsafah & Teori Keperawatan (FTK)',
  psikologi: 'Psikologi Keperawatan',
  pancasila: 'Pendidikan Pancasila',
  agama: 'Pendidikan Agama Islam',
  bi: 'Bahasa Inggris Keperawatan',
  kwn: 'Kewarganegaraan',
  farmasi: 'Anatomi & Fisiologi (Akses 200408)',
  osce: 'OSCE Keperawatan',
};

function formatDateTime(ts) {
  if (!ts) return '—';
  const d = typeof ts?.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDuration(sec) {
  const n = Number(sec) || 0;
  if (n <= 0) return '—';
  const m = Math.floor(n / 60);
  const s = n % 60;
  return m > 0 ? `${m}m ${s}d` : `${s}d`;
}

function formatQuizTitle(subjectKey, pkg) {
  const sKey = String(subjectKey || '').replace(/^qz_/, '').toLowerCase();
  const sLabel = SUBJECT_LABEL_MAP[sKey] || sKey.toUpperCase() || 'QUIZ';
  const pLabel = pkg === '__all' ? 'Semua Paket (Gabungan)' : (pkg || 'Utama');
  return `${sLabel} · ${pLabel}`;
}

export default function AdminQuizUsersTab({ users = [], orders = [] }) {
  const [subView, setSubView] = useState('users'); // 'users' | 'quizRecap' | 'liveActivity'
  const [leaderboardRows, setLeaderboardRows] = useState([]);
  const [communityDocs, setCommunityDocs] = useState([]);
  const [activityDocs, setActivityDocs] = useState([]);
  const [loadingExtra, setLoadingExtra] = useState(true);

  // Filters & search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'quizActive' | 'banned' | 'kicked'
  const [selectedQuizKey, setSelectedQuizKey] = useState(null);

  // Per-user expandable drawer: { userId, mode: 'activity' | 'edit' | 'kick' | 'resetPw' | 'delete' }
  const [activeAction, setActiveAction] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    kelas: '',
    nim: '',
    prodi: '',
    role: 'client',
    adminNotes: '',
  });
  const [kickReasonInput, setKickReasonInput] = useState('Sesi Anda diakhiri oleh Admin.');
  const [banReasonInput, setBanReasonInput] = useState('Akses akun Anda dibatasi oleh Admin.');
  const [busyUserId, setBusyUserId] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState(null); // { type: 'ok' | 'err', text: string }

  const showFeedback = useCallback((type, text) => {
    setFeedbackMsg({ type, text });
  }, []);

  const fetchQuizData = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoadingExtra(false);
      return;
    }
    setLoadingExtra(true);
    try {
      const { data: lbData } = await supabase
        .from('quiz_leaderboards')
        .select('*')
        .limit(1000);
      if (Array.isArray(lbData)) {
        const normalized = lbData.map((row) => {
          const d = row?.data && typeof row.data === 'object' ? row.data : {};
          const rawSubjectKey = String(row.subject_key || d.subject || '');
          const cleanSubject = rawSubjectKey.replace(/^lb_/, '').split('_')[0] || d.subject || 'quiz';
          const pkgPart =
            d.quizType ||
            (rawSubjectKey.includes('_') ? rawSubjectKey.split('_').slice(2).join('_') : '') ||
            row.pkg ||
            'Utama';
          return {
            ...d,
            row_id: row.id,
            raw_data: d,
            subject_key: rawSubjectKey,
            clean_subject: cleanSubject,
            pkg: pkgPart,
            user_id: row.entry_id || row.user_id || d.uid || d.id || '',
            display_name: d.name || d.display_name || row.display_name || 'Peserta Quiziz',
            kelas: d.kelas || row.kelas || '',
            score: Number(d.score ?? row.score ?? 0),
            correct: d.correct ?? row.correct ?? null,
            total: d.total ?? row.total ?? null,
            duration_sec: Number(d.durationSec ?? row.duration_sec ?? 0),
            updated_at: d.updatedAt || row.updated_at || row.created_at || null,
          };
        });
        normalized.sort((a, b) => String(b.updated_at || '').localeCompare(String(a.updated_at || '')));
        setLeaderboardRows(normalized);
      }
    } catch {
      // ignore if table not ready
    }
    try {
      const snap = await getDocs(collection(db, 'qzCommunityWrong'));
      setCommunityDocs(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch {
      // ignore
    }
    setLoadingExtra(false);
  }, []);

  useEffect(() => {
    fetchQuizData();
    const unsubAct = onSnapshot(collection(db, 'activities'), (snap) => {
      const docs = snap.docs.map((d) => {
        const data = d.data() || {};
        return {
          id: d.id,
          ...data,
          userId: data.userId || data.user_id || '',
          type: data.action || data.type || 'activity',
          timestamp: data.createdAt || data.created_at || data.timestamp || '',
        };
      });
      docs.sort((a, b) => String(b.timestamp || '').localeCompare(String(a.timestamp || '')));
      setActivityDocs(docs);
    });
    return () => unsubAct();
  }, [fetchQuizData]);

  // Merge users from `users` collection + `quiz_leaderboards` + `activities`
  const mergedUsers = useMemo(() => {
    const map = new Map();

    users.forEach((u) => {
      if (!u?.id) return;
      map.set(u.id, {
        ...u,
        id: u.id,
        name: u.name || u.display_name || (u.email ? u.email.split('@')[0] : 'User'),
        email: u.email || '',
        lastPath: u.lastPage || u.lastPath || '',
        lastSeenAt: u.lastActiveAt || u.lastSeenAt || u.updatedAt || u.createdAt || null,
        quizzes: [],
        activities: [],
      });
    });

    leaderboardRows.forEach((row) => {
      const uid = row.user_id;
      if (!uid) return;
      if (!map.has(uid)) {
        map.set(uid, {
          id: uid,
          name: row.display_name || 'Peserta Quiziz',
          display_name: row.display_name || 'Peserta Quiziz',
          email: '',
          kelas: row.kelas || '',
          authMethod: 'quiziz',
          lastSeenAt: row.updated_at || null,
          quizzes: [],
          activities: [],
        });
      }
      const entry = map.get(uid);
      if (!entry.kelas && row.kelas) entry.kelas = row.kelas;
      if ((!entry.name || entry.name === 'User') && row.display_name) {
        entry.name = row.display_name;
      }
      entry.quizzes.push(row);
    });

    activityDocs.forEach((act) => {
      const uid = act.userId;
      if (!uid) return;
      if (!map.has(uid)) {
        map.set(uid, {
          id: uid,
          name: act.userName || (act.userEmail ? act.userEmail.split('@')[0] : 'User'),
          email: act.userEmail || '',
          authMethod: 'quiziz',
          lastSeenAt: act.timestamp || null,
          quizzes: [],
          activities: [],
        });
      }
      const entry = map.get(uid);
      if (!entry.email && act.userEmail) entry.email = act.userEmail;
      if ((!entry.name || entry.name === 'User') && act.userName) entry.name = act.userName;
      if (!entry.lastSeenAt || String(act.timestamp || '') > String(entry.lastSeenAt || '')) {
        entry.lastSeenAt = act.timestamp;
      }
      entry.activities.push(act);
    });

    const list = Array.from(map.values()).map((u) => {
      const userOrders = orders.filter((o) => o.userId === u.id);
      const uniqueQuizRows = u.quizzes.filter((q) => q.pkg !== '__all');
      const effectiveQuizzes = uniqueQuizRows.length > 0 ? uniqueQuizRows : u.quizzes;
      const quizCount = Math.max(effectiveQuizzes.length, Number(u.totalQuizCompleted) || 0);
      const avgScore =
        effectiveQuizzes.length > 0
          ? Math.round(
              effectiveQuizzes.reduce((acc, q) => acc + (Number(q.score) || 0), 0) /
                effectiveQuizzes.length
            )
          : u.lastQuizScore ?? null;
      return {
        ...u,
        userOrders,
        effectiveQuizzes,
        quizCount,
        avgScore,
      };
    });

    list.sort((a, b) => {
      const tA = String(a.lastSeenAt || a.updatedAt || a.createdAt || '');
      const tB = String(b.lastSeenAt || b.updatedAt || b.createdAt || '');
      return tB.localeCompare(tA);
    });

    return list;
  }, [users, leaderboardRows, activityDocs, orders]);

  // Compute Per-Quiz Participation Recap ("di akhir ulangan berapa orang yang mengerjakan quiz nya")
  const quizParticipationList = useMemo(() => {
    const groups = new Map();

    leaderboardRows.forEach((row) => {
      if (!row?.subject_key || row.pkg === '__all') return;
      const key = `${row.subject_key}__${row.pkg || 'Utama'}`;
      if (!groups.has(key)) {
        groups.set(key, {
          key,
          subjectKey: row.subject_key,
          pkg: row.pkg || 'Utama',
          rows: [],
          communityDoc: null,
        });
      }
      groups.get(key).rows.push(row);
    });

    communityDocs.forEach((cDoc) => {
      const id = String(cDoc.id || '');
      if (!id || id.endsWith('____all')) return;
      const keyParts = id.startsWith('lb_') ? id.slice(3).split('_') : id.split('__');
      const subjectKey = cDoc.subjectKey || keyParts[0] || 'quiz';
      const pkg = cDoc.typeLabel || cDoc.typeKey || keyParts.slice(1).join('_') || 'Utama';
      const key = id.startsWith('lb_') ? `${id}__${pkg}` : `${subjectKey}__${pkg}`;
      const matchGroup = Array.from(groups.values()).find(
        (g) => g.subjectKey === id || (g.clean_subject === subjectKey && g.pkg === pkg)
      );
      if (matchGroup) {
        matchGroup.communityDoc = cDoc;
      } else if (!groups.has(key)) {
        groups.set(key, {
          key,
          subjectKey: id,
          pkg,
          rows: [],
          communityDoc: cDoc,
        });
      } else {
        groups.get(key).communityDoc = cDoc;
      }
    });

    const items = Array.from(groups.values()).map((g) => {
      const summary = computeQuizParticipationSummary(g.rows, g.communityDoc);
      const sortedRows = [...g.rows].sort((a, b) => {
        if ((b.score || 0) !== (a.score || 0)) return (b.score || 0) - (a.score || 0);
        return (a.duration_sec || 9999) - (b.duration_sec || 9999);
      });
      const lastUpdated = sortedRows.reduce(
        (latest, r) => (String(r.updated_at || '') > latest ? String(r.updated_at || '') : latest),
        ''
      );
      return {
        ...g,
        title: formatQuizTitle(g.subjectKey, g.pkg),
        ...summary,
        participants: sortedRows,
        topScorer: sortedRows[0] || null,
        lastUpdated,
      };
    });

    items.sort((a, b) => {
      if (b.uniqueParticipants !== a.uniqueParticipants) {
        return b.uniqueParticipants - a.uniqueParticipants;
      }
      return b.totalSessions - a.totalSessions;
    });

    return items;
  }, [leaderboardRows, communityDocs]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mergedUsers.filter((u) => {
      if (statusFilter === 'quizActive' && u.quizCount === 0 && !u.lastPath?.includes('/quiziz')) {
        return false;
      }
      if (statusFilter === 'banned' && !u.isBanned) return false;
      if (statusFilter === 'kicked' && !u.forceLogoutAt) return false;

      if (!q) return true;
      return (
        String(u.name || '').toLowerCase().includes(q) ||
        String(u.email || '').toLowerCase().includes(q) ||
        String(u.kelas || '').toLowerCase().includes(q) ||
        String(u.nim || '').toLowerCase().includes(q) ||
        String(u.prodi || '').toLowerCase().includes(q) ||
        String(u.id || '').toLowerCase().includes(q)
      );
    });
  }, [mergedUsers, search, statusFilter]);

  const totalUniqueQuizTakers = useMemo(() => {
    const uids = new Set();
    leaderboardRows.forEach((r) => {
      if (r?.user_id) uids.add(r.user_id);
    });
    mergedUsers.forEach((u) => {
      if (u.quizCount > 0) uids.add(u.id);
    });
    return uids.size;
  }, [leaderboardRows, mergedUsers]);

  const totalQuizSessionsAll = useMemo(() => {
    return quizParticipationList.reduce((acc, item) => acc + (item.totalSessions || 0), 0);
  }, [quizParticipationList]);

  // Open Edit Form for a user
  const openEditDrawer = (user) => {
    setEditForm({
      name: user.name || user.display_name || '',
      kelas: user.kelas || '',
      nim: user.nim || '',
      prodi: user.prodi || '',
      role: user.role || 'client',
      adminNotes: user.adminNotes || '',
    });
    setActiveAction({ userId: user.id, mode: 'edit' });
  };

  // 1. Save User Profile Edits (Otak-atik nama, kelas, NIM, prodi, role)
  const handleSaveUserEdit = async (user) => {
    if (!user?.id) return;
    setBusyUserId(user.id);
    try {
      const cleanName = editForm.name.trim() || 'User';
      const cleanKelas = editForm.kelas.trim();
      await setDoc(
        doc(db, 'users', user.id),
        {
          name: cleanName,
          display_name: cleanName,
          kelas: cleanKelas,
          nim: editForm.nim.trim(),
          prodi: editForm.prodi.trim(),
          role: editForm.role || 'client',
          adminNotes: editForm.adminNotes.trim(),
          adminUpdatedAt: new Date().toISOString(),
        },
        { merge: true }
      );

      // Also sync name & kelas inside quiz_leaderboards data JSONB by entry_id
      try {
        const { data: rowsToUpdate } = await supabase
          .from('quiz_leaderboards')
          .select('id, data')
          .eq('entry_id', user.id);
        if (Array.isArray(rowsToUpdate) && rowsToUpdate.length > 0) {
          await Promise.all(
            rowsToUpdate.map((r) =>
              supabase
                .from('quiz_leaderboards')
                .update({
                  data: {
                    ...(r.data || {}),
                    name: cleanName,
                    ...(cleanKelas ? { kelas: cleanKelas } : {}),
                  },
                })
                .eq('id', r.id)
            )
          );
        }
      } catch {
        // ignore if no rows
      }

      showFeedback('ok', `Profil "${cleanName}" berhasil diperbarui (sinkron ke Quiziz & Leaderboard).`);
      setActiveAction(null);
      fetchQuizData();
    } catch (err) {
      showFeedback('err', `Gagal menyimpan profil: ${err?.message || 'Error'}`);
    } finally {
      setBusyUserId(null);
    }
  };

  // 2. Reset Password (Kirim link reset sandi ke email user + tandai di dokumen user)
  const handleResetPassword = async (user) => {
    if (!user?.id) return;
    setBusyUserId(user.id);
    try {
      const nowIso = new Date().toISOString();
      if (user.email) {
        const { error } = await supabase.auth.resetPasswordForEmail(user.email, {
          redirectTo: `${window.location.origin}/login`,
        });
        if (error) throw error;
      }
      await setDoc(
        doc(db, 'users', user.id),
        {
          passwordResetRequestedAt: nowIso,
          passwordResetRequestedBy: 'aldokraksaan@gmail.com',
        },
        { merge: true }
      );
      showFeedback(
        'ok',
        user.email
          ? `Email reset kata sandi berhasil dikirim ke ${user.email}.`
          : `Permintaan reset sandi telah dicatat untuk akun ${user.name}.`
      );
      setActiveAction(null);
    } catch (err) {
      showFeedback('err', `Gagal mengirim reset sandi: ${err?.message || 'Pastikan email valid'}`);
    } finally {
      setBusyUserId(null);
    }
  };

  // 3. Kick / Force Logout User from Website
  const handleForceLogoutUser = async (user) => {
    if (!user?.id) return;
    setBusyUserId(user.id);
    try {
      const nowIso = new Date().toISOString();
      await setDoc(
        doc(db, 'users', user.id),
        {
          forceLogoutAt: nowIso,
          kickReason: kickReasonInput.trim() || 'Sesi Anda diakhiri oleh Admin.',
          kickedBy: 'aldokraksaan@gmail.com',
        },
        { merge: true }
      );
      showFeedback('ok', `User "${user.name}" berhasil dikeluarkan (force logout) dari website.`);
      setActiveAction(null);
    } catch (err) {
      showFeedback('err', `Gagal mengeluarkan user: ${err?.message || 'Error'}`);
    } finally {
      setBusyUserId(null);
    }
  };

  // 4. Ban / Unban User from Website
  const handleToggleBanUser = async (user, nextBanState) => {
    if (!user?.id) return;
    setBusyUserId(user.id);
    try {
      const nowIso = new Date().toISOString();
      await setDoc(
        doc(db, 'users', user.id),
        {
          isBanned: Boolean(nextBanState),
          banReason: nextBanState
            ? banReasonInput.trim() || 'Akses akun Anda dibatasi oleh Admin.'
            : '',
          ...(nextBanState ? { forceLogoutAt: nowIso } : {}),
          banUpdatedAt: nowIso,
        },
        { merge: true }
      );
      showFeedback(
        'ok',
        nextBanState
          ? `Akun "${user.name}" telah diblokir & dikeluarkan dari website.`
          : `Blokir akun "${user.name}" telah dibuka kembali.`
      );
      setActiveAction(null);
    } catch (err) {
      showFeedback('err', `Gagal mengubah status blokir: ${err?.message || 'Error'}`);
    } finally {
      setBusyUserId(null);
    }
  };

  // 5. Reset User Quiz Scores or Delete User Document
  const handleResetUserScores = async (user) => {
    if (!user?.id) return;
    setBusyUserId(user.id);
    try {
      await supabase.from('quiz_leaderboards').delete().eq('entry_id', user.id);
      await setDoc(
        doc(db, 'users', user.id),
        {
          totalQuizzesCompleted: 0,
          totalQuizCompleted: 0,
          lastQuizScore: null,
          lastQuizSubject: null,
          lastQuizPkg: null,
          quizHistory: [],
          recentHistory: [],
        },
        { merge: true }
      );
      showFeedback('ok', `Semua riwayat skor quiz "${user.name}" berhasil di-reset.`);
      setActiveAction(null);
      fetchQuizData();
    } catch (err) {
      showFeedback('err', `Gagal mereset skor quiz: ${err?.message || 'Error'}`);
    } finally {
      setBusyUserId(null);
    }
  };

  const handleDeleteUserDoc = async (user) => {
    if (!user?.id) return;
    setBusyUserId(user.id);
    try {
      await supabase.from('quiz_leaderboards').delete().eq('entry_id', user.id);
      await deleteDoc(doc(db, 'users', user.id));
      showFeedback('ok', `Data user "${user.name}" berhasil dihapus dari database.`);
      setActiveAction(null);
      fetchQuizData();
    } catch (err) {
      showFeedback('err', `Gagal menghapus data user: ${err?.message || 'Error'}`);
    } finally {
      setBusyUserId(null);
    }
  };

  return (
    <div data-testid="admin-quiz-users-tab">
      <div className="da-page-header">
        <div>
          <h1 className="da-page-title">
            User &amp; <em>Quiziz Control</em>
          </h1>
          <p className="da-page-sub">
            Kontrol penuh user website &amp; Quiziz: otak-atik nama/profil, reset sandi, keluarkan (kick/ban) dari website, pantau aktivitas user, dan rekap jumlah peserta di akhir setiap ulangan.
          </p>
        </div>
        <div className="da-btn-actions">
          <button
            type="button"
            className="da-btn"
            onClick={fetchQuizData}
            disabled={loadingExtra}
          >
            <i className={`fa-solid ${loadingExtra ? 'fa-spinner fa-spin' : 'fa-rotate'}`} /> Refresh Data
          </button>
        </div>
      </div>

      {feedbackMsg && (
        <div
          role="status"
          style={{
            padding: '12px 16px',
            marginBottom: '20px',
            borderRadius: '2px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            background:
              feedbackMsg.type === 'ok'
                ? 'color-mix(in srgb, var(--d-ok) 12%, transparent)'
                : 'color-mix(in srgb, var(--d-bad) 12%, transparent)',
            border:
              feedbackMsg.type === 'ok'
                ? '1px solid color-mix(in srgb, var(--d-ok) 35%, transparent)'
                : '1px solid color-mix(in srgb, var(--d-bad) 35%, transparent)',
            color: feedbackMsg.type === 'ok' ? 'var(--d-ok)' : 'var(--d-bad)',
            fontSize: '0.86rem',
            fontWeight: 600,
          }}
        >
          <span>
            <i
              className={`fa-solid ${
                feedbackMsg.type === 'ok' ? 'fa-circle-check' : 'fa-triangle-exclamation'
              }`}
              style={{ marginRight: 8 }}
            />
            {feedbackMsg.text}
          </span>
          <button
            type="button"
            onClick={() => setFeedbackMsg(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'inherit',
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            ✕
          </button>
        </div>
      )}

      {/* Top KPI Summary Cards */}
      <div className="da-stats-grid">
        <div className="da-stat-card">
          <span className="da-stat-label">Total User Terdaftar &amp; Quiziz</span>
          <div className="da-stat-val">
            <span className="da-stat-accent">{mergedUsers.length}</span>
          </div>
        </div>
        <div className="da-stat-card">
          <span className="da-stat-label">Peserta Unik Mengerjakan Quiz</span>
          <div className="da-stat-val">
            <span className="da-stat-accent">{totalUniqueQuizTakers}</span>{' '}
            <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-dim)' }}>orang</span>
          </div>
        </div>
        <div className="da-stat-card">
          <span className="da-stat-label">Total Sesi Ulangan Selesai</span>
          <div className="da-stat-val">{totalQuizSessionsAll}</div>
        </div>
        <div className="da-stat-card">
          <span className="da-stat-label">Paket Quiz / Ulangan Aktif</span>
          <div className="da-stat-val">{quizParticipationList.length}</div>
        </div>
      </div>

      {/* Sub-navigation switcher */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '22px',
          borderBottom: '1px solid var(--d-border)',
          paddingBottom: '14px',
        }}
      >
        <button
          type="button"
          className={`da-btn ${subView === 'users' ? 'da-btn-green' : ''}`}
          onClick={() => setSubView('users')}
        >
          <i className="fa-solid fa-user-gear" /> Manajemen User ({mergedUsers.length})
        </button>
        <button
          type="button"
          className={`da-btn ${subView === 'quizRecap' ? 'da-btn-green' : ''}`}
          onClick={() => setSubView('quizRecap')}
        >
          <i className="fa-solid fa-users-viewfinder" /> Rekap Peserta per Ulangan / Quiz ({quizParticipationList.length})
        </button>
        <button
          type="button"
          className={`da-btn ${subView === 'liveActivity' ? 'da-btn-green' : ''}`}
          onClick={() => setSubView('liveActivity')}
        >
          <i className="fa-solid fa-bolt" /> Log Aktivitas Real-Time ({activityDocs.length})
        </button>
      </div>

      {/* ─── SUBVIEW 1: REKAP PESERTA PER QUIZ / ULANGAN ─── */}
      {subView === 'quizRecap' && (
        <div className="da-panel">
          <h3 className="da-panel-title">
            <i className="fa-solid fa-chart-simple" /> Rekap Jumlah Orang yang Mengerjakan Setiap Ulangan / Quiz
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginTop: 0, marginBottom: 18 }}>
            Angka ini juga otomatis ditampilkan kepada peserta di layar hasil akhir setiap ulangan (&ldquo;Total Peserta yang Sudah Mengerjakan Quiz Ini&rdquo;). Klik tombol <strong>Lihat Peserta</strong> untuk melihat siapa saja yang sudah menyelesaikan ulangan tersebut.
          </p>

          <div className="da-table-wrap">
            <table className="da-table">
              <thead>
                <tr>
                  <th>Mata Kuliah &amp; Paket Ulangan</th>
                  <th>Jumlah Orang Mengerjakan</th>
                  <th>Total Sesi Selesai</th>
                  <th>Rata-Rata Skor</th>
                  <th>Nilai Tertinggi (Top 1)</th>
                  <th>Terakhir Dikerjakan</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {quizParticipationList.length === 0 && (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '28px', color: 'var(--text-dim)' }}>
                      Belum ada data pengerjaan ulangan yang tercatat.
                    </td>
                  </tr>
                )}
                {quizParticipationList.map((item) => {
                  const isExpanded = selectedQuizKey === item.key;
                  return (
                    <>
                      <tr key={item.key}>
                        <td>
                          <strong>{item.title}</strong>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                            Kode: {item.subjectKey} · Paket: {item.pkg}
                          </div>
                        </td>
                        <td>
                          <span
                            className="da-stat-accent"
                            style={{ fontSize: '1.05rem', fontWeight: 800 }}
                          >
                            {item.uniqueParticipants} orang
                          </span>
                        </td>
                        <td style={{ fontWeight: 600 }}>{item.totalSessions}x pengerjaan</td>
                        <td>
                          <span style={{ fontWeight: 700 }}>{item.averageScore}%</span>
                        </td>
                        <td style={{ fontSize: '0.82rem' }}>
                          {item.topScorer ? (
                            <>
                              <strong>{item.topScorer.display_name || 'Anonim'}</strong> ({item.topScorer.score}%)
                            </>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                          {formatDateTime(item.lastUpdated)}
                        </td>
                        <td>
                          <button
                            type="button"
                            className="da-btn da-btn-sm"
                            onClick={() => setSelectedQuizKey(isExpanded ? null : item.key)}
                          >
                            <i className={`fa-solid fa-chevron-${isExpanded ? 'up' : 'down'}`} />{' '}
                            {isExpanded ? 'Tutup' : `Lihat Peserta (${item.participants.length})`}
                          </button>
                        </td>
                      </tr>
                      {isExpanded && (
                        <tr key={`${item.key}-detail`} className="da-expanded-row">
                          <td colSpan={7}>
                            <div
                              style={{
                                padding: '16px 20px',
                                background: 'color-mix(in srgb, var(--accent) 4%, transparent)',
                              }}
                            >
                              <div
                                style={{
                                  fontSize: '0.82rem',
                                  fontWeight: 700,
                                  marginBottom: '10px',
                                  color: 'var(--d-text)',
                                }}
                              >
                                Daftar Peserta Ulangan: {item.title} ({item.uniqueParticipants} orang)
                              </div>
                              {item.participants.length === 0 ? (
                                <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', margin: 0 }}>
                                  Tercatat {item.totalSessions} sesi dari statistik komunitas tanpa entri leaderboard individual.
                                </p>
                              ) : (
                                <table className="da-table" style={{ minWidth: 0 }}>
                                  <thead>
                                    <tr>
                                      <th>Peringkat</th>
                                      <th>Nama Peserta</th>
                                      <th>Kelas</th>
                                      <th>Skor Terbaik</th>
                                      <th>Benar / Soal</th>
                                      <th>Durasi</th>
                                      <th>Waktu Selesai</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {item.participants.map((p, idx) => (
                                      <tr key={`${p.user_id}-${idx}`}>
                                        <td style={{ fontWeight: 700 }}>#{idx + 1}</td>
                                        <td>
                                          <strong>{p.display_name || 'Peserta'}</strong>
                                        </td>
                                        <td>{p.kelas || '—'}</td>
                                        <td>
                                          <span className="da-stat-accent" style={{ fontWeight: 700 }}>
                                            {p.score}%
                                          </span>
                                        </td>
                                        <td>
                                          {p.correct ?? '—'} / {p.total ?? '—'}
                                        </td>
                                        <td>{formatDuration(p.duration_sec)}</td>
                                        <td style={{ fontSize: '0.78rem' }}>
                                          {formatDateTime(p.updated_at)}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ─── SUBVIEW 2: MANAJEMEN USER LENGKAP ─── */}
      {subView === 'users' && (
        <>
          <div
            className="da-panel"
            style={{
              padding: '18px 22px',
              display: 'flex',
              gap: '12px',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ flex: '1 1 280px', position: 'relative' }}>
              <input
                className="da-input"
                placeholder="Cari nama user, email, NIM, kelas, prodi, atau UID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: `Semua (${mergedUsers.length})` },
                {
                  id: 'quizActive',
                  label: `Aktif Quiziz (${mergedUsers.filter((u) => u.quizCount > 0 || u.lastPath?.includes('/quiziz')).length})`,
                },
                {
                  id: 'banned',
                  label: `Diblokir (${mergedUsers.filter((u) => u.isBanned).length})`,
                },
                {
                  id: 'kicked',
                  label: `Pernah Di-Kick (${mergedUsers.filter((u) => u.forceLogoutAt).length})`,
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`da-btn da-btn-sm ${statusFilter === tab.id ? 'da-btn-green' : ''}`}
                  onClick={() => setStatusFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="da-panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="da-table-wrap">
              <table className="da-table">
                <thead>
                  <tr>
                    <th>User &amp; Identitas</th>
                    <th>Kelas / NIM / Prodi</th>
                    <th>Status Akses</th>
                    <th>Aktivitas Quiz &amp; Skor</th>
                    <th>Terakhir Aktif &amp; Halaman</th>
                    <th>Kontrol Admin (Otak-Atik)</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: 'var(--text-dim)' }}>
                        Tidak ada user yang cocok dengan filter pencarian.
                      </td>
                    </tr>
                  )}
                  {filteredUsers.map((user) => {
                    const isSelectedUser = activeAction?.userId === user.id;
                    const activeMode = isSelectedUser ? activeAction.mode : null;
                    const isBusy = busyUserId === user.id;

                    return (
                      <>
                        <tr key={user.id}>
                          <td>
                            <div style={{ fontWeight: 700, color: 'var(--d-text)' }}>
                              {user.name || 'Tanpa Nama'}
                              {user.role === 'admin' && (
                                <span
                                  style={{
                                    marginLeft: 6,
                                    fontSize: '0.65rem',
                                    padding: '2px 6px',
                                    background: 'color-mix(in srgb, var(--accent) 20%, transparent)',
                                    color: 'var(--accent-text)',
                                    borderRadius: 2,
                                  }}
                                >
                                  ADMIN
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.77rem', color: 'var(--text-dim)' }}>
                              {user.email || 'Tanpa Email (Anonim / Guest)'}
                            </div>
                            <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                              Auth: {user.authMethod || 'email'} · ID: {String(user.id).slice(0, 10)}…
                            </div>
                          </td>

                          <td style={{ fontSize: '0.8rem' }}>
                            <div>
                              <strong>Kelas:</strong> {user.kelas || '—'}
                            </div>
                            <div>
                              <strong>NIM:</strong> {user.nim || '—'}
                            </div>
                            <div>
                              <strong>Prodi:</strong> {user.prodi || '—'}
                            </div>
                          </td>

                          <td>
                            {user.isBanned ? (
                              <span
                                style={{
                                  display: 'inline-block',
                                  padding: '3px 9px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  background: 'color-mix(in srgb, var(--d-bad) 18%, transparent)',
                                  color: 'var(--d-bad)',
                                  borderRadius: 2,
                                }}
                              >
                                DIBLOKIR (BANNED)
                              </span>
                            ) : user.forceLogoutAt ? (
                              <span
                                style={{
                                  display: 'inline-block',
                                  padding: '3px 9px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  background: 'color-mix(in srgb, var(--d-warn) 18%, transparent)',
                                  color: 'var(--d-warn)',
                                  borderRadius: 2,
                                }}
                              >
                                DIKELUARKAN (KICKED)
                              </span>
                            ) : (
                              <span
                                style={{
                                  display: 'inline-block',
                                  padding: '3px 9px',
                                  fontSize: '0.72rem',
                                  fontWeight: 700,
                                  background: 'color-mix(in srgb, var(--d-ok) 15%, transparent)',
                                  color: 'var(--d-ok)',
                                  borderRadius: 2,
                                }}
                              >
                                AKTIF
                              </span>
                            )}
                            {user.passwordResetRequestedAt && (
                              <div style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: 4 }}>
                                Reset Sandi: {formatDateTime(user.passwordResetRequestedAt)}
                              </div>
                            )}
                          </td>

                          <td style={{ fontSize: '0.8rem' }}>
                            <div>
                              <span className="da-stat-accent" style={{ fontWeight: 700 }}>
                                {user.quizCount}
                              </span>{' '}
                              paket quiz selesai
                            </div>
                            <div>
                              Rata-rata skor:{' '}
                              <strong>{user.avgScore !== null ? `${user.avgScore}%` : '—'}</strong>
                            </div>
                            {user.streakCount > 0 && (
                              <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                                Streak belajar: 🔥 {user.streakCount} hari
                              </div>
                            )}
                          </td>

                          <td style={{ fontSize: '0.77rem' }}>
                            <div>{formatDateTime(user.lastSeenAt || user.updatedAt || user.createdAt)}</div>
                            {user.lastPath && (
                              <div
                                style={{
                                  fontSize: '0.7rem',
                                  color: 'var(--text-dim)',
                                  maxWidth: 210,
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                }}
                                title={user.lastPath}
                              >
                                Hal: {user.lastPath}
                              </div>
                            )}
                          </td>

                          <td>
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              <button
                                type="button"
                                className={`da-btn da-btn-sm ${activeMode === 'activity' ? 'da-btn-green' : ''}`}
                                onClick={() =>
                                  setActiveAction(
                                    activeMode === 'activity' ? null : { userId: user.id, mode: 'activity' }
                                  )
                                }
                                title="Lihat semua yang sudah dilakukan user ini"
                              >
                                <i className="fa-solid fa-clock-rotate-left" /> Aktivitas
                              </button>

                              <button
                                type="button"
                                className={`da-btn da-btn-sm ${activeMode === 'edit' ? 'da-btn-green' : ''}`}
                                onClick={() =>
                                  activeMode === 'edit' ? setActiveAction(null) : openEditDrawer(user)
                                }
                                title="Ubah nama, kelas, NIM, prodi, atau role"
                              >
                                <i className="fa-solid fa-pen-to-square" /> Edit Profil
                              </button>

                              <button
                                type="button"
                                className={`da-btn da-btn-sm da-btn-yellow`}
                                onClick={() =>
                                  setActiveAction(
                                    activeMode === 'resetPw' ? null : { userId: user.id, mode: 'resetPw' }
                                  )
                                }
                                title="Kirim link reset kata sandi"
                              >
                                <i className="fa-solid fa-key" /> Reset Sandi
                              </button>

                              <button
                                type="button"
                                className="da-btn da-btn-sm da-btn-red"
                                onClick={() =>
                                  setActiveAction(
                                    activeMode === 'kick' ? null : { userId: user.id, mode: 'kick' }
                                  )
                                }
                                title="Keluarkan dari website (Kick) atau Blokir (Ban)"
                              >
                                <i className="fa-solid fa-right-from-bracket" /> Keluarkan / Ban
                              </button>
                            </div>
                          </td>
                        </tr>

                        {/* ─── EXPANDABLE DRAWER FOR SELECTED USER ─── */}
                        {isSelectedUser && (
                          <tr key={`${user.id}-drawer`} className="da-expanded-row">
                            <td colSpan={6}>
                              <div
                                style={{
                                  padding: '20px 24px',
                                  background: 'color-mix(in srgb, var(--accent) 4%, transparent)',
                                  borderTop: '1px solid var(--d-border)',
                                }}
                              >
                                {/* MODE A: AKTIVITAS & RIWAYAT LENGKAP ("Dia sudah ngelakuin apa aja") */}
                                {activeMode === 'activity' && (
                                  <div>
                                    <div
                                      style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '14px',
                                        flexWrap: 'wrap',
                                        gap: '8px',
                                      }}
                                    >
                                      <h4 style={{ margin: 0, fontSize: '0.95rem', color: 'var(--d-text)' }}>
                                        <i className="fa-solid fa-list-check" style={{ marginRight: 8 }} />
                                        Rekam Jejak Lengkap: {user.name} ({user.email || user.id})
                                      </h4>
                                      <button
                                        type="button"
                                        className="da-btn da-btn-sm"
                                        onClick={() => setActiveAction(null)}
                                      >
                                        Tutup
                                      </button>
                                    </div>

                                    <div
                                      style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                                        gap: '16px',
                                      }}
                                    >
                                      {/* Column 1: Riwayat Quiz / Ulangan yang Dikerjakan */}
                                      <div
                                        style={{
                                          background: 'var(--d-surface)',
                                          border: '1px solid var(--d-border)',
                                          padding: '14px 16px',
                                          borderRadius: 2,
                                        }}
                                      >
                                        <div
                                          style={{
                                            fontSize: '0.78rem',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.08em',
                                            color: 'var(--accent-text)',
                                            marginBottom: '10px',
                                          }}
                                        >
                                          1. Riwayat Ulangan / Quiz Dikerjakan ({user.effectiveQuizzes.length})
                                        </div>
                                        {user.effectiveQuizzes.length === 0 ? (
                                          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', margin: 0 }}>
                                            User ini belum menyelesaikan paket ulangan di leaderboard.
                                          </p>
                                        ) : (
                                          <div style={{ display: 'grid', gap: '8px', maxHeight: 260, overflowY: 'auto' }}>
                                            {user.effectiveQuizzes.map((q, idx) => (
                                              <div
                                                key={`${q.subject_key}-${q.pkg}-${idx}`}
                                                style={{
                                                  padding: '9px 12px',
                                                  border: '1px solid var(--d-border)',
                                                  borderRadius: 2,
                                                  fontSize: '0.8rem',
                                                  display: 'flex',
                                                  justifyContent: 'space-between',
                                                  alignItems: 'center',
                                                  gap: '8px',
                                                }}
                                              >
                                                <div>
                                                  <strong>{formatQuizTitle(q.subject_key, q.pkg)}</strong>
                                                  <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                                                    Benar {q.correct ?? '—'}/{q.total ?? '—'} · Durasi {formatDuration(q.duration_sec)} · {formatDateTime(q.updated_at)}
                                                  </div>
                                                </div>
                                                <span
                                                  className="da-stat-accent"
                                                  style={{ fontWeight: 800, fontSize: '0.95rem' }}
                                                >
                                                  {q.score}%
                                                </span>
                                              </div>
                                            ))}
                                          </div>
                                        )}
                                      </div>

                                      {/* Column 2: Log Aktivitas Real-Time ("Dia sudah ngelakuin apa aja") */}
                                      <div
                                        style={{
                                          background: 'var(--d-surface)',
                                          border: '1px solid var(--d-border)',
                                          padding: '14px 16px',
                                          borderRadius: 2,
                                        }}
                                      >
                                        <div
                                          style={{
                                            fontSize: '0.78rem',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.08em',
                                            color: 'var(--accent-text)',
                                            marginBottom: '10px',
                                          }}
                                        >
                                          2. Log Aktivitas &amp; Halaman Dibuka ({user.activities.length + (Array.isArray(user.recentHistory) ? user.recentHistory.length : 0)})
                                        </div>
                                        {user.activities.length === 0 &&
                                        (!Array.isArray(user.recentHistory) || user.recentHistory.length === 0) ? (
                                          <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', margin: 0 }}>
                                            Terakhir terdeteksi di: <strong>{user.lastPath || 'Beranda'}</strong> pada {formatDateTime(user.lastSeenAt || user.createdAt)}.
                                          </p>
                                        ) : (
                                          <div style={{ display: 'grid', gap: '8px', maxHeight: 260, overflowY: 'auto' }}>
                                            {user.activities.map((act) => (
                                              <div
                                                key={act.id}
                                                style={{
                                                  padding: '8px 10px',
                                                  border: '1px solid var(--d-border)',
                                                  borderRadius: 2,
                                                  fontSize: '0.78rem',
                                                }}
                                              >
                                                <div style={{ fontWeight: 600 }}>{act.detail || act.type}</div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                                                  {formatDateTime(act.timestamp)}
                                                </div>
                                              </div>
                                            ))}
                                            {Array.isArray(user.recentHistory) &&
                                              user.recentHistory.map((h, i) => (
                                                <div
                                                  key={`rh-${i}`}
                                                  style={{
                                                    padding: '8px 10px',
                                                    border: '1px solid var(--d-border)',
                                                    borderRadius: 2,
                                                    fontSize: '0.78rem',
                                                  }}
                                                >
                                                  <div style={{ fontWeight: 600 }}>
                                                    Mengerjakan {h.subject?.toUpperCase()} ({h.pkg}) — Skor {h.pct}%
                                                  </div>
                                                  <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>
                                                    Benar {h.correct}/{h.total} · {formatDateTime(h.ts)}
                                                  </div>
                                                </div>
                                              ))}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                )}

                                {/* MODE B: EDIT PROFIL USER (OTAK-ATIK NAMA, KELAS, NIM, PRODI, ROLE) */}
                                {activeMode === 'edit' && (
                                  <div>
                                    <h4 style={{ margin: '0 0 14px', fontSize: '0.95rem', color: 'var(--d-text)' }}>
                                      <i className="fa-solid fa-user-pen" style={{ marginRight: 8 }} />
                                      Otak-Atik Profil User: {user.name}
                                    </h4>
                                    <div className="da-form-row" style={{ marginBottom: 12 }}>
                                      <div className="da-field" style={{ marginBottom: 0 }}>
                                        <label>Nama Tampilan (Sinkron ke Leaderboard &amp; Akun)</label>
                                        <input
                                          className="da-input"
                                          value={editForm.name}
                                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                          placeholder="Nama lengkap / tampilan..."
                                        />
                                      </div>
                                      <div className="da-field" style={{ marginBottom: 0 }}>
                                        <label>Kelas (Sinkron ke Quiziz)</label>
                                        <input
                                          className="da-input"
                                          value={editForm.kelas}
                                          onChange={(e) => setEditForm({ ...editForm, kelas: e.target.value })}
                                          placeholder="Contoh: A / B / C / 25A..."
                                        />
                                      </div>
                                    </div>
                                    <div className="da-form-row" style={{ marginBottom: 12 }}>
                                      <div className="da-field" style={{ marginBottom: 0 }}>
                                        <label>NIM</label>
                                        <input
                                          className="da-input"
                                          value={editForm.nim}
                                          onChange={(e) => setEditForm({ ...editForm, nim: e.target.value })}
                                          placeholder="NIM mahasiswa..."
                                        />
                                      </div>
                                      <div className="da-field" style={{ marginBottom: 0 }}>
                                        <label>Program Studi / Fakultas</label>
                                        <input
                                          className="da-input"
                                          value={editForm.prodi}
                                          onChange={(e) => setEditForm({ ...editForm, prodi: e.target.value })}
                                          placeholder="Contoh: S1 Ilmu Keperawatan / Farmasi..."
                                        />
                                      </div>
                                    </div>
                                    <div className="da-form-row" style={{ marginBottom: 14 }}>
                                      <div className="da-field" style={{ marginBottom: 0 }}>
                                        <label>Role Akses</label>
                                          <select
                                            className="da-select"
                                            value={editForm.role}
                                            onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}
                                          >
                                            <option value="client">Mahasiswa / Peserta (Default)</option>
                                            <option value="vip">Teman / Akses Khusus (VIP)</option>
                                            <option value="admin">Moderator / Admin</option>
                                          </select>
                                      </div>
                                      <div className="da-field" style={{ marginBottom: 0 }}>
                                        <label>Catatan Admin tentang User Ini</label>
                                        <input
                                          className="da-input"
                                          value={editForm.adminNotes}
                                          onChange={(e) => setEditForm({ ...editForm, adminNotes: e.target.value })}
                                          placeholder="Catatan internal admin..."
                                        />
                                      </div>
                                    </div>
                                    <div className="da-btn-actions">
                                      <button
                                        type="button"
                                        className="da-btn da-btn-green"
                                        onClick={() => handleSaveUserEdit(user)}
                                        disabled={isBusy}
                                      >
                                        <i className="fa-solid fa-floppy-disk" />{' '}
                                        {isBusy ? 'Menyimpan...' : 'Simpan Perubahan Profil'}
                                      </button>
                                      <button
                                        type="button"
                                        className="da-btn"
                                        onClick={() => setActiveAction(null)}
                                      >
                                        Batal
                                      </button>
                                    </div>
                                  </div>
                                )}

                                {/* MODE C: RESET SANDI */}
                                {activeMode === 'resetPw' && (
                                  <div>
                                    <h4 style={{ margin: '0 0 8px', fontSize: '0.95rem', color: 'var(--d-text)' }}>
                                      <i className="fa-solid fa-key" style={{ marginRight: 8 }} />
                                      Reset Kata Sandi untuk {user.name}
                                    </h4>
                                    <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', margin: '0 0 14px' }}>
                                      {user.email
                                        ? `Sistem akan mengirimkan tautan resmi pengaturan ulang kata sandi (Password Reset) ke email ${user.email}.`
                                        : 'User ini masuk sebagai akun tanpa email (Anonim/Guest). Sistem akan mencatat flag reset sandi pada profilnya.'}
                                    </p>
                                    <div className="da-btn-actions">
                                      <button
                                        type="button"
                                        className="da-btn da-btn-yellow"
                                        onClick={() => handleResetPassword(user)}
                                        disabled={isBusy}
                                      >
                                        <i className="fa-solid fa-paper-plane" />{' '}
                                        {isBusy ? 'Mengirim...' : 'Kirim Reset Sandi Sekarang'}
                                      </button>
                                      <button
                                        type="button"
                                        className="da-btn"
                                        onClick={() => setActiveAction(null)}
                                      >
                                        Batal
                                      </button>
                                    </div>
                                  </div>
                                )}

                                {/* MODE D: KELUARKAN DARI WEBSITE (KICK) / BLOKIR (BAN) / RESET SKOR */}
                                {activeMode === 'kick' && (
                                  <div style={{ display: 'grid', gap: '16px' }}>
                                    <div>
                                      <h4 style={{ margin: '0 0 8px', fontSize: '0.95rem', color: 'var(--d-text)' }}>
                                        <i className="fa-solid fa-shield-halved" style={{ marginRight: 8 }} />
                                        Kontrol Akses &amp; Sesi Website: {user.name}
                                      </h4>
                                      <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)', margin: 0 }}>
                                        Pilih tindakan di bawah ini. Saat Anda menekan <strong>Keluarkan dari Website</strong> atau <strong>Blokir User</strong>, perangkat user yang sedang membuka website/Quiziz akan otomatis logout secara real-time.
                                      </p>
                                    </div>

                                    <div
                                      style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                                        gap: '14px',
                                      }}
                                    >
                                      {/* Box 1: Force Logout / Kick */}
                                      <div
                                        style={{
                                          background: 'var(--d-surface)',
                                          border: '1px solid var(--d-border)',
                                          padding: '14px',
                                          borderRadius: 2,
                                        }}
                                      >
                                        <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 6 }}>
                                          1. Keluarkan dari Website (Force Logout)
                                        </div>
                                        <input
                                          className="da-input"
                                          style={{ marginBottom: 10, fontSize: '0.8rem', padding: '8px 10px' }}
                                          value={kickReasonInput}
                                          onChange={(e) => setKickReasonInput(e.target.value)}
                                          placeholder="Pesan alasan dikeluarkan..."
                                        />
                                        <button
                                          type="button"
                                          className="da-btn da-btn-yellow da-btn-sm"
                                          onClick={() => handleForceLogoutUser(user)}
                                          disabled={isBusy}
                                        >
                                          <i className="fa-solid fa-right-from-bracket" /> Keluarkan User Sekarang
                                        </button>
                                      </div>

                                      {/* Box 2: Ban / Unban */}
                                      <div
                                        style={{
                                          background: 'var(--d-surface)',
                                          border: '1px solid var(--d-border)',
                                          padding: '14px',
                                          borderRadius: 2,
                                        }}
                                      >
                                        <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 6 }}>
                                          2. {user.isBanned ? 'Buka Blokir Website (Unban)' : 'Blokir dari Website (Ban Permanen)'}
                                        </div>
                                        {!user.isBanned && (
                                          <input
                                            className="da-input"
                                            style={{ marginBottom: 10, fontSize: '0.8rem', padding: '8px 10px' }}
                                            value={banReasonInput}
                                            onChange={(e) => setBanReasonInput(e.target.value)}
                                            placeholder="Alasan pemblokiran..."
                                          />
                                        )}
                                        <button
                                          type="button"
                                          className={`da-btn da-btn-sm ${user.isBanned ? 'da-btn-green' : 'da-btn-red'}`}
                                          onClick={() => handleToggleBanUser(user, !user.isBanned)}
                                          disabled={isBusy}
                                        >
                                          <i className={`fa-solid ${user.isBanned ? 'fa-unlock' : 'fa-ban'}`} />{' '}
                                          {user.isBanned ? 'Buka Blokir Akun Ini' : 'Blokir & Keluarkan User'}
                                        </button>
                                      </div>

                                      {/* Box 3: Reset Skor Quiz / Hapus User */}
                                      <div
                                        style={{
                                          background: 'var(--d-surface)',
                                          border: '1px solid var(--d-border)',
                                          padding: '14px',
                                          borderRadius: 2,
                                        }}
                                      >
                                        <div style={{ fontWeight: 700, fontSize: '0.85rem', marginBottom: 6 }}>
                                          3. Reset Nilai Quiz / Hapus Data User
                                        </div>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', margin: '0 0 10px' }}>
                                          Reset semua skor leaderboard user ini atau hapus dokumen profilnya.
                                        </p>
                                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                          <button
                                            type="button"
                                            className="da-btn da-btn-sm"
                                            onClick={() => handleResetUserScores(user)}
                                            disabled={isBusy}
                                          >
                                            <i className="fa-solid fa-eraser" /> Reset Skor Quiz
                                          </button>
                                          <button
                                            type="button"
                                            className="da-btn da-btn-sm da-btn-red"
                                            onClick={() => handleDeleteUserDoc(user)}
                                            disabled={isBusy}
                                          >
                                            <i className="fa-solid fa-trash" /> Hapus User
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            </td>
                          </tr>
                        )}
                      </>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {/* ─── SUBVIEW 3: LIVE FEED AKTIVITAS USER ─── */}
      {subView === 'liveActivity' && (
        <div className="da-panel">
          <h3 className="da-panel-title">
            <i className="fa-solid fa-bolt" /> Live Feed Aktivitas User (&ldquo;Dia Sudah Ngelakuin Apa Aja&rdquo;)
          </h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-dim)', marginTop: 0, marginBottom: 16 }}>
            Memantau setiap pengerjaan ulangan, nilai yang diperoleh, dan aktivitas terbaru seluruh user secara real-time.
          </p>
          <div className="da-table-wrap">
            <table className="da-table">
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Nama User</th>
                  <th>Tipe Aktivitas</th>
                  <th>Rincian Aktivitas</th>
                  <th>Skor</th>
                </tr>
              </thead>
              <tbody>
                {activityDocs.length === 0 && (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '28px', color: 'var(--text-dim)' }}>
                      Belum ada log aktivitas baru yang terekam.
                    </td>
                  </tr>
                )}
                {activityDocs.slice(0, 120).map((act) => (
                  <tr key={act.id}>
                    <td style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
                      {formatDateTime(act.timestamp)}
                    </td>
                    <td>
                      <strong>{act.userName || 'User'}</strong>
                      {act.userEmail && (
                        <div style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>{act.userEmail}</div>
                      )}
                    </td>
                    <td>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '2px 8px',
                          borderRadius: 2,
                          background: 'color-mix(in srgb, var(--accent) 14%, transparent)',
                          color: 'var(--accent-text)',
                        }}
                      >
                        {act.type || 'activity'}
                      </span>
                    </td>
                    <td style={{ fontSize: '0.82rem' }}>{act.detail || '—'}</td>
                    <td>
                      {act.score !== undefined && act.score !== null ? (
                        <span className="da-stat-accent" style={{ fontWeight: 700 }}>
                          {act.score}%
                        </span>
                      ) : (
                        '—'
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
