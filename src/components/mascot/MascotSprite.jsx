// Sprite 2D kartun maskot "Pico" — cel-shaded comic outline + ekspresi & emote hidup ala Duolingo.
// Dipakai di <Mascot />, Daily Streak Widget, dan fallback 2D yang ekspresif.
import { normalizeMood } from './moods';

const INK = '#17160F';

function Mouth({ mood }) {
  switch (mood) {
    case 'happy':
    case 'celebrate':
    case 'fire':
      return (
        <g className="mc-mouth">
          <path d="M81 132 Q100 168 119 132 Q100 137 81 132 Z" fill={INK} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <path d="M90 151 Q100 161 110 151 Q100 146 90 151 Z" fill="#FF7E6B" />
          <path d="M87 136 Q100 140 113 136" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case 'proud':
      return (
        <path d="M86 142 Q104 152 118 134" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      );
    case 'angry':
      return (
        <g className="mc-mouth">
          <rect x="83" y="138" width="34" height="14" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="4" />
          <line x1="94" y1="138" x2="94" y2="152" stroke={INK} strokeWidth="3" />
          <line x1="106" y1="138" x2="106" y2="152" stroke={INK} strokeWidth="3" />
        </g>
      );
    case 'sad':
      return (
        <path d="M86 152 Q100 135 114 152" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      );
    case 'sleepy':
      return (
        <ellipse cx="100" cy="146" rx="7.5" ry="9" fill={INK} />
      );
    case 'thinking':
      return (
        <path d="M94 146 Q102 141 110 146" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
      );
    default:
      return (
        <path d="M86 138 Q100 154 114 138" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      );
  }
}

function Brows({ mood }) {
  if (mood === 'angry') {
    return (
      <g stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none">
        <path d="M60 88 L91 98" />
        <path d="M140 88 L109 98" />
      </g>
    );
  }
  if (mood === 'sad') {
    return (
      <g stroke={INK} strokeWidth="4.5" strokeLinecap="round" fill="none">
        <path d="M62 96 L88 89" />
        <path d="M138 96 L112 89" />
      </g>
    );
  }
  if (mood === 'thinking') {
    return (
      <g stroke={INK} strokeWidth="4.5" strokeLinecap="round" fill="none">
        <path d="M62 92 L88 90" />
        <path d="M112 81 L138 87" />
      </g>
    );
  }
  if (mood === 'proud') {
    return (
      <g stroke={INK} strokeWidth="4.5" strokeLinecap="round" fill="none">
        <path d="M62 90 Q76 82 88 89" />
        <path d="M112 86 Q125 78 138 86" />
      </g>
    );
  }
  return null;
}

export default function MascotSprite({ mood = 'idle', paused = false, className = '' }) {
  const m = normalizeMood(mood);
  const squint = m === 'happy' || m === 'celebrate' || m === 'fire';
  const sleepy = m === 'sleepy';
  const isFire = m === 'fire';
  const isAngry = m === 'angry';
  const eyeY = m === 'sad' ? 114 : 108;
  const look = m === 'thinking' ? { x: 5, y: -5 } : m === 'proud' ? { x: 2, y: -2 } : { x: 0, y: 0 };

  return (
    <svg
      className={`mc mc--${m}${paused ? ' mc--paused' : ''} ${className}`.trim()}
      viewBox="0 -24 200 248"
      aria-hidden="true"
      focusable="false"
    >
      {/* Aura api kartun saat mood fire */}
      {isFire && (
        <g className="mc-fire-aura">
          <path
            d="M100 -18 C134 10 184 54 186 120 C188 178 148 208 100 208 C52 208 12 178 14 120 C16 54 66 10 100 -18 Z"
            fill="#FF6B00"
            opacity=".24"
          />
          <path
            d="M100 0 C128 24 170 62 172 122 C174 172 140 198 100 198 C60 198 26 172 28 122 C30 62 72 24 100 0 Z"
            fill="#FFB800"
            opacity=".26"
          />
        </g>
      )}

      {/* Bayangan tanah yang membesar/mengecil bersama lompatan */}
      <ellipse className="mc-shadow" cx="100" cy="210" rx="54" ry="9" fill={INK} opacity=".18" />

      <g className="mc-all">
        {/* kaki kartun */}
        <ellipse className="mc-foot-l" cx="73" cy="198" rx="18" ry="11" fill="#A8CB1A" stroke={INK} strokeWidth="5" />
        <ellipse className="mc-foot-r" cx="127" cy="198" rx="18" ry="11" fill="#A8CB1A" stroke={INK} strokeWidth="5" />

        {/* lengan kiri */}
        <g className="mc-arm mc-arm-l">
          <ellipse cx="24" cy="132" rx="13" ry="19" fill="#C4EC24" stroke={INK} strokeWidth="5" transform="rotate(18 24 132)" />
        </g>

        {/* badan cel-shaded kartun */}
        <g className="mc-body">
          {/* Base silhouette */}
          <path
            d="M100 24 C154 24 176 70 176 122 C176 174 147 201 100 201 C53 201 24 174 24 122 C24 70 46 24 100 24Z"
            fill={isAngry ? '#D4F529' : '#D7FF3A'}
            stroke={INK}
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Cel-shading bawah (efek kartun 2-tone) */}
          <path
            d="M34 150 C48 184 74 196 100 196 C138 196 164 176 171 134 C162 164 134 182 96 182 C66 182 46 168 34 150 Z"
            fill="#B7E41E"
          />
          {/* Highlight glossy atas ala kartun */}
          <path
            d="M54 58 C65 40 82 34 98 35 C82 42 68 54 60 70 C54 74 49 66 54 58 Z"
            fill="#F4FFAE"
            opacity=".9"
          />
          {/* Perut cerah */}
          <ellipse cx="100" cy="150" rx="43" ry="37" fill="#EEFF9B" opacity=".82" />

          {/* tunas di kepala */}
          <g className="mc-sprout">
            <path d="M100 26 Q96 4 105 -8" fill="none" stroke="#3E5200" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M105 -4 Q132 -18 140 6 Q116 18 105 -4Z" fill="#6E9A00" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
            <path d="M111 -1 Q124 -8 131 3" fill="none" stroke="#A6DB2A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M101 8 Q78 -4 67 16 Q89 28 101 8Z" fill="#8DBA10" stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </g>

          {/* stetoskop kecil */}
          <path d="M60 66 Q100 100 140 66" fill="none" stroke={INK} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M140 66 Q168 112 143 160" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="143" cy="164" r="9" fill="#DCE2E8" stroke={INK} strokeWidth="4" />
          <circle cx="140.5" cy="161.5" r="2.5" fill="#FFFFFF" />

          {/* wajah */}
          <g className="mc-face" style={{ transform: `translate(${look.x}px, ${look.y}px)` }}>
            <Brows mood={m} />
            <g className="mc-eyes">
              {squint ? (
                <g stroke={INK} strokeWidth="5.5" strokeLinecap="round" fill="none">
                  <path d="M64 113 Q78 95 92 113" />
                  <path d="M108 113 Q122 95 136 113" />
                </g>
              ) : sleepy ? (
                <g stroke={INK} strokeWidth="5" strokeLinecap="round" fill="none">
                  <path d="M65 112 Q78 120 91 112" />
                  <path d="M109 112 Q122 120 135 112" />
                </g>
              ) : (
                <>
                  <ellipse cx="78" cy={eyeY} rx="10.5" ry="13.5" fill={INK} />
                  <ellipse cx="122" cy={eyeY} rx="10.5" ry="13.5" fill={INK} />
                  {/* Catchlights kartun ganda biar mata berkilau */}
                  <circle cx="82" cy={eyeY - 5} r="4.2" fill="#FFFFFF" />
                  <circle cx="74" cy={eyeY + 4} r="2" fill="#FFFFFF" opacity=".85" />
                  <circle cx="126" cy={eyeY - 5} r="4.2" fill="#FFFFFF" />
                  <circle cx="118" cy={eyeY + 4} r="2" fill="#FFFFFF" opacity=".85" />
                </>
              )}
            </g>

            {/* Pipi merona kartun + garis blush */}
            <ellipse cx="58" cy="134" rx="11.5" ry="7" fill={isAngry ? '#FF5E4D' : '#FF8F7A'} opacity=".82" />
            <ellipse cx="142" cy="134" rx="11.5" ry="7" fill={isAngry ? '#FF5E4D' : '#FF8F7A'} opacity=".82" />
            <g stroke="#FF5E4D" strokeWidth="2.2" strokeLinecap="round" opacity=".55">
              <line x1="53" y1="136" x2="56" y2="132" />
              <line x1="59" y1="136" x2="62" y2="132" />
              <line x1="138" y1="136" x2="141" y2="132" />
              <line x1="144" y1="136" x2="147" y2="132" />
            </g>

            <Mouth mood={m} />
          </g>
        </g>

        {/* lengan kanan */}
        <g className="mc-arm mc-arm-r">
          <ellipse cx="176" cy="132" rx="13" ry="19" fill="#C4EC24" stroke={INK} strokeWidth="5" transform="rotate(-18 176 132)" />
        </g>
      </g>

      {/* Emote aksesori kartun per mood */}
      {(m === 'celebrate' || m === 'happy' || m === 'proud') && (
        <g className="mc-sparks" fill="#FFE45E" stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
          <path className="mc-spark s1" d="M18 38 l4 10 10 4 -10 4 -4 10 -4 -10 -10 -4 10 -4z" />
          <path className="mc-spark s2" d="M182 28 l3.5 8.5 8.5 3.5 -8.5 3.5 -3.5 8.5 -3.5 -8.5 -8.5 -3.5 8.5 -3.5z" />
          <path className="mc-spark s3" d="M14 118 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#FF8F7A" />
          <path className="mc-spark s4" d="M186 108 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#7CC4F2" />
        </g>
      )}

      {isFire && (
        <g className="mc-fire-sparks">
          <path
            className="mc-flame f1"
            d="M24 58 C18 46 28 36 26 24 C36 32 40 44 34 56 C30 62 26 62 24 58 Z"
            fill="#FF6B00"
            stroke={INK}
            strokeWidth="3"
          />
          <path
            className="mc-flame f2"
            d="M174 52 C168 40 178 28 176 16 C186 24 190 36 184 48 C180 54 176 54 174 52 Z"
            fill="#FFB800"
            stroke={INK}
            strokeWidth="3"
          />
          <circle className="mc-spark s1" cx="44" cy="14" r="5" fill="#FFE45E" stroke={INK} strokeWidth="2.5" />
          <circle className="mc-spark s2" cx="156" cy="10" r="4.5" fill="#FF6B00" stroke={INK} strokeWidth="2.5" />
        </g>
      )}

      {isAngry && (
        <g className="mc-angry-vein" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" fill="none">
          <path d="M158 34 Q165 42 158 50" />
          <path d="M176 34 Q169 42 176 50" />
          <path d="M159 32 Q167 39 175 32" />
          <path d="M159 52 Q167 45 175 52" />
        </g>
      )}

      {m === 'sad' && (
        <path
          className="mc-tear"
          d="M64 126 C64 126 57 137 57 142 C57 146 60 149 64 149 C68 149 71 146 71 142 C71 137 64 126 64 126 Z"
          fill="#60A5FA"
          stroke={INK}
          strokeWidth="3"
        />
      )}

      {m === 'sleepy' && (
        <g className="mc-zzz" fill={INK} fontFamily="var(--font-sans, sans-serif)" fontWeight="800">
          <text className="mc-z1" x="150" y="54" fontSize="18">z</text>
          <text className="mc-z2" x="166" y="34" fontSize="24">Z</text>
        </g>
      )}

      {m === 'thinking' && (
        <text
          className="mc-qmark"
          x="156"
          y="42"
          fontSize="32"
          fontWeight="900"
          fill="#FFB800"
          stroke={INK}
          strokeWidth="2.5"
          fontFamily="var(--font-sans, sans-serif)"
        >
          ?
        </text>
      )}
    </svg>
  );
}
