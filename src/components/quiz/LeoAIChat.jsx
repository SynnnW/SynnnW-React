// src/components/quiz/LeoAIChat.jsx
// Bridge konteks halaman Materi (MateriMatkul & MateriBahasaInggris) menuju PicoAIContext global.
// Tampilan tombol & panel chat disatukan pada <PicoAIDock /> agar percakapan tidak terputus
// saat pengguna pindah antar bab, pindah matkul, atau lanjut ke Latsol.
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { usePicoAI } from './picoContextDef';

function inferSlug(pathname = '', matkul = '') {
  const m = pathname.match(/^\/quiziz\/([a-z0-9-]+)/i);
  if (m) return m[1].toLowerCase();
  const low = String(matkul || '').toLowerCase();
  if (low.includes('inggris')) return 'bahasainggris';
  if (low.includes('komunikasi')) return 'komdas';
  if (low.includes('biomedik')) return 'ibd';
  if (low.includes('global')) return 'kesglob';
  if (low.includes('konsep dasar')) return 'kdk';
  if (low.includes('falsafah') || low.includes('teori')) return 'ftk';
  return '';
}

export default function LeoAIChat({ pageContext, materiText }) {
  const ai = usePicoAI();
  const { pathname } = useLocation();
  const setPageMateri = ai?.setPageMateri;

  const matkul = pageContext?.matkul || '';
  const bab = pageContext?.bab || '';
  const babId = pageContext?.babId || '';

  useEffect(() => {
    if (!setPageMateri) return undefined;
    if (!bab && !materiText) {
      setPageMateri(null);
      return undefined;
    }
    setPageMateri({
      slug: inferSlug(pathname, matkul),
      matkul,
      bab,
      babId,
      to: pathname,
      text: materiText || '',
    });
    return undefined;
  }, [setPageMateri, pathname, matkul, bab, babId, materiText]);

  useEffect(() => () => {
    setPageMateri?.(null);
  }, [setPageMateri]);

  return null;
}
