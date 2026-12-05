// src/data/quiziz/komdas/materi/buildKomdasBab.js
// Mengubah entri materiKomdas (materiPerTm.js) menjadi format blok MateriKit untuk halaman /quiziz/komdas/materi/:babId.
import { materiKomdas } from '../materiPerTm';

function formatPoint(text) {
  const idx = text.indexOf(':');
  if (idx > 2 && idx < 68) {
    return `**${text.slice(0, idx + 1)}**${text.slice(idx + 1)}`;
  }
  return text;
}

export function buildKomdasBab(tmId, babId) {
  const item = materiKomdas.find((m) => m.id === tmId);
  if (!item) {
    return {
      id: babId || tmId,
      title: 'Materi Komdas',
      sumber: 'Komunikasi Dasar Keperawatan — FKEP UNEJ',
      blocks: [{ t: 'p', x: 'Materi belum ditemukan.' }],
    };
  }

  const blocks = [
    {
      t: 'p',
      x: `*${item.tm} · Cakupan ${item.periode} — Komunikasi Dasar Keperawatan (FKEP UNEJ)*`,
    },
    {
      t: 'box',
      v: 'ex',
      x: `**Ringkasan Inti:** ${item.ringkasan}`,
    },
    {
      t: 'h',
      x: 'Poin Kunci Materi',
    },
    {
      t: 'ul',
      items: (item.poinKunci || []).map(formatPoint),
    },
  ];

  if (Array.isArray(item.istilahPenting) && item.istilahPenting.length > 0) {
    blocks.push(
      { t: 'h', x: 'Istilah Penting yang Wajib Dihafal' },
      {
        t: 'table',
        head: ['Istilah', 'Arti & Penjelasan Ringkas'],
        rows: item.istilahPenting.map((row) => [`**${row.istilah}**`, row.arti]),
      }
    );
  }

  if (item.tipsUjian) {
    blocks.push({
      t: 'box',
      v: 'tip',
      x: `**Tips Ujian (${item.tm}):** ${item.tipsUjian}`,
    });
  }

  return {
    id: babId || item.id,
    title: item.judul,
    sumber: `${item.tm} (${item.periode}) — Ringkasan Update Materi Komdas FKEP UNEJ`,
    blocks,
  };
}
