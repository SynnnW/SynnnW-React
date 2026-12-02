// src/components/quiz/osce/OpenRoomsList.jsx
import { useCallback, useEffect, useState } from 'react';
import * as osceApi from '../../../lib/osceApi';
import { loadAllCases } from '../../../data/quiziz/osce';

export default function OpenRoomsList({ onJoin }) {
  const [rooms, setRooms] = useState(null); // null = memuat pertama kali
  const [caseTitles, setCaseTitles] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [err, setErr] = useState('');

  const load = useCallback(async () => {
    setRefreshing(true);
    setErr('');
    try {
      const [list, cases] = await Promise.all([osceApi.listOpenRooms(), loadAllCases()]);
      setRooms(list);
      const map = {};
      for (const c of cases) map[c.id] = c.title;
      setCaseTitles(map);
    } catch {
      setErr('Gagal memuat daftar room.');
    } finally {
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- muat daftar room awal dari Supabase (sistem eksternal) saat mount
    load();
  }, [load]);

  return (
    <div className="nm-inset osce-open-rooms">
      <div className="osce-open-rooms-head">
        <b><i className="fa-solid fa-door-open" aria-hidden="true" /> Room terbuka</b>
        <button type="button" className="qz-btn qz-btn-sm" onClick={load} disabled={refreshing} aria-label="Refresh daftar room terbuka">
          <i className={`fa-solid fa-rotate${refreshing ? ' fa-spin' : ''}`} aria-hidden="true" /> Refresh
        </button>
      </div>

      {err && <p className="osce-mode-desc">{err}</p>}

      {rooms === null ? (
        <p className="osce-mode-desc">Memuat daftar room…</p>
      ) : rooms.length === 0 ? (
        <p className="osce-mode-desc">Belum ada room terbuka saat ini. Buat room sendiri, atau refresh lagi nanti.</p>
      ) : (
        <ul className="osce-open-rooms-list" role="list">
          {rooms.map((r) => (
            <li key={r.code} className="nm-inset osce-open-room-row">
              <span className="osce-open-room-info">
                <b>{caseTitles[r.case_id] || r.case_id}</b>
                <span className="osce-mode-desc">
                  Host: {r.host_name || 'Tanpa nama'} · peran host: {r.host_role === 'perawat' ? 'Perawat' : 'Klien/lawan'}
                </span>
              </span>
              <button type="button" className="qz-btn qz-btn-primary qz-btn-sm" onClick={() => onJoin(r.code)}>
                Gabung
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
