// src/components/Ico.jsx
// Ikon konsisten (Font Awesome untuk data lama yang menyimpan emoji) +
// komponen ikon SVG inline khusus bottom tab bar Android/mobile (Beranda, MALA, UTS, UAS, AI).
const MAP = {
  '📖': 'fa-book-open', '📚': 'fa-book', '🩺': 'fa-stethoscope', '🕌': 'fa-mosque', '🇬🇧': 'fa-language', '🇮🇩': 'fa-landmark',
  '🌍': 'fa-earth-asia', '🧬': 'fa-dna', '💬': 'fa-comments', '📋': 'fa-clipboard-list', '⏱': 'fa-stopwatch', '✍': 'fa-pen-nib',
  '🔒': 'fa-lock', '🏛': 'fa-landmark', '🔢': 'fa-hashtag', '✨': 'fa-wand-magic-sparkles', '🤝': 'fa-handshake', '5': 'fa-5',
  '📝': 'fa-pen-to-square', '🎮': 'fa-gamepad', '🏆': 'fa-trophy', '🔁': 'fa-repeat', '💡': 'fa-lightbulb', '🚀': 'fa-rocket',
};
const norm = (e) => String(e || '').replace(/\ufe0f|\u200d|\u20e3/g, '');

export default function Ico({ e, className = '' }) {
  const cls = MAP[norm(e)];
  return cls ? <i className={`fa-solid ${cls} ${className}`.trim()} aria-hidden="true" /> : null;
}

/** Ikon Rumah — Tab Beranda */
export function TabIconBeranda({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 10.5L12 3l9 7.5" />
      <path d="M5.5 9.5V20a1 1 0 0 0 1 1h4v-6h3v6h4a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}

/** Ikon Buku Terbuka — Tab MALA (Materi dan Latsol) */
export function TabIconMala({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 5.5A2.5 2.5 0 0 1 5 3h5a2 2 0 0 1 2 2v15a1.5 1.5 0 0 0-1.5-1.5H5a2.5 2.5 0 0 1-2.5-2.5V5.5z" />
      <path d="M21.5 5.5A2.5 2.5 0 0 0 19 3h-5a2 2 0 0 0-2 2v15a1.5 1.5 0 0 1 1.5-1.5H19a2.5 2.5 0 0 0 2.5-2.5V5.5z" />
    </svg>
  );
}

/** Ikon Lencana Tingkatan 1 (Perisai 1 Chevron) — Tab UTS */
export function TabIconUts({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3z" />
      <path d="M9 12l3-2.5L15 12" />
    </svg>
  );
}

/** Ikon Lencana Tingkatan 2 (Medali Bintang & Pita) — Tab UAS (dibedakan jelas dari UTS) */
export function TabIconUas({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="9.5" r="6" />
      <path d="M12 6.8l.85 1.72 1.9.28-1.37 1.34.32 1.88L12 11.12l-1.7.9.32-1.88-1.37-1.34 1.9-.28L12 6.8z" fill="currentColor" stroke="none" />
      <path d="M8.5 14.5L7 21l5-2.2L17 21l-1.5-6.5" />
    </svg>
  );
}

/** Badge / Logo bertuliskan "AI" (bukan ikon robot generik) — Tab AI */
export function TabIconAi({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 22"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.25"
        y="1.25"
        width="25.5"
        height="19.5"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <text
        x="14"
        y="15.2"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        fontSize="11.5"
        letterSpacing="0.04em"
      >
        AI
      </text>
    </svg>
  );
}

/** Helper pemilih ikon SVG bottom tab berdasarkan id ('beranda' | 'mala' | 'uts' | 'uas' | 'ai'). */
export function QuizTabIcon({ id, size = 20, className = '' }) {
  if (id === 'beranda') return <TabIconBeranda size={size} className={className} />;
  if (id === 'mala') return <TabIconMala size={size} className={className} />;
  if (id === 'uts') return <TabIconUts size={size} className={className} />;
  if (id === 'uas') return <TabIconUas size={size} className={className} />;
  if (id === 'ai') return <TabIconAi size={size + 2} className={className} />;
  return <TabIconBeranda size={size} className={className} />;
}
