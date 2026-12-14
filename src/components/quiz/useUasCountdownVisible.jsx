// src/components/quiz/useUasCountdownVisible.jsx
// Hook & tombol ringkas untuk menampilkan/menyembunyikan blok Countdown & Sesi UAS secara sinkron lintas halaman.
import { useCallback, useEffect, useState } from 'react';
import {
  UAS_CD_VISIBILITY_EVENT,
  UAS_CD_VISIBLE_LS_KEY,
  getUasCountdownVisible,
  saveUasCountdownVisible,
} from '../../data/quiziz/uasSchedule';

export function useUasCountdownVisible() {
  const [visible, setVisibleState] = useState(getUasCountdownVisible);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const onCustom = (ev) => {
      if (typeof ev?.detail?.visible === 'boolean') {
        setVisibleState(ev.detail.visible);
      } else {
        setVisibleState(getUasCountdownVisible());
      }
    };
    const onStorage = (ev) => {
      if (ev.key === UAS_CD_VISIBLE_LS_KEY) {
        setVisibleState(getUasCountdownVisible());
      }
    };
    window.addEventListener(UAS_CD_VISIBILITY_EVENT, onCustom);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(UAS_CD_VISIBILITY_EVENT, onCustom);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setVisible = useCallback((next) => {
    const resolved = saveUasCountdownVisible(next);
    setVisibleState(resolved);
    return resolved;
  }, []);

  const toggle = useCallback(() => {
    const resolved = saveUasCountdownVisible(!getUasCountdownVisible());
    setVisibleState(resolved);
    return resolved;
  }, []);

  return [visible, toggle, setVisible];
}

export function UasCountdownToggleBtn({ show, onToggle, className = 'qz-row-link', compact = false }) {
  return (
    <button
      type="button"
      className={`${className} uas-cd-toggle-btn${show ? ' is-open' : ''}`}
      aria-expanded={show}
      onClick={onToggle}
      title={show ? 'Sembunyikan countdown dan pilihan sesi ujian' : 'Tampilkan countdown dan pilihan sesi ujian'}
    >
      <i className={`fa-solid ${show ? 'fa-eye-slash' : 'fa-clock'}`} aria-hidden="true" />
      <span>
        {compact
          ? (show ? 'Sembunyikan Waktu' : 'Tampilkan Waktu & Sesi')
          : (show ? 'Sembunyikan Waktu & Sesi' : 'Tampilkan Waktu & Sesi')}
      </span>
    </button>
  );
}
