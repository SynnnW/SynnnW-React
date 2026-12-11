// src/components/quiz/AvatarWithBorder.jsx
// Foto profil akun Google dengan bingkai/border yang bisa dibuka lewat streak (7 & 10 hari) atau khusus Admin.
import { useState } from 'react';
import '../../styles/avatarBorders.css';

export default function AvatarWithBorder({
  photoURL = '',
  name = 'Peserta',
  borderId = 'none',
  size = 'lg', // 'xs' | 'sm' | 'md' | 'lg'
  showCornerBadge = false,
  showGoogleLock = false,
  ariaLabel,
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const safeBorder = ['none', 'streak_7', 'streak_10', 'admin_exclusive'].includes(borderId)
    ? borderId
    : 'none';
  const initials = String(name || 'P').trim().slice(0, 2).toUpperCase() || 'P';
  const showImage = Boolean(photoURL) && !imgFailed;

  let badgeEl = null;
  if (showCornerBadge && (size === 'lg' || size === 'md')) {
    if (safeBorder === 'admin_exclusive') {
      badgeEl = (
        <span className="avb-badge avb-badge--admin" title="Border Eksklusif Admin">
          <i className="fa-solid fa-crown" aria-hidden="true" />
        </span>
      );
    } else if (safeBorder === 'streak_10') {
      badgeEl = (
        <span className="avb-badge avb-badge--rainbow" title="Border Finisher 10 Hari">
          <i className="fa-solid fa-star" aria-hidden="true" />
        </span>
      );
    } else if (safeBorder === 'streak_7') {
      badgeEl = (
        <span className="avb-badge avb-badge--purple" title="Border Api Ungu 7 Hari">
          <i className="fa-solid fa-fire" aria-hidden="true" />
        </span>
      );
    } else if (showGoogleLock) {
      badgeEl = (
        <span className="avb-badge avb-badge--lock" title="Foto profil mengikuti akun Google">
          <i className="fa-solid fa-lock" aria-hidden="true" />
        </span>
      );
    }
  } else if (showGoogleLock && (size === 'lg' || size === 'md')) {
    badgeEl = (
      <span className="avb-badge avb-badge--lock" title="Foto profil mengikuti akun Google">
        <i className="fa-solid fa-lock" aria-hidden="true" />
      </span>
    );
  }

  return (
    <div
      className={`avb-frame avb-frame--${size} avb-frame--${safeBorder}`}
      aria-label={ariaLabel}
    >
      <span className="avb-ring" aria-hidden="true" />
      <div className="avb-inner">
        {showImage ? (
          <img
            src={photoURL}
            alt={name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>
      {badgeEl}
    </div>
  );
}
