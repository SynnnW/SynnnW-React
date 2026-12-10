// src/components/quiz/CollapsibleDesc.jsx
// Komponen deskripsi kartu yang default tertutup (collapsed) agar tampilan tidak padat dan membingungkan.
// Klik tombol untuk membuka/menutup deskripsi tanpa memicu navigasi parent <Link>.
import { useState } from 'react';

export default function CollapsibleDesc({
  children,
  label = 'Lihat deskripsi',
  closeLabel = 'Tutup deskripsi',
  className = '',
  defaultOpen = false,
}) {
  const [open, setOpen] = useState(defaultOpen);

  if (!children) return null;

  const toggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setOpen((v) => !v);
  };

  return (
    <div className={`qz-cdesc-wrap${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className="qz-cdesc-btn"
        aria-expanded={open}
        onClick={toggle}
      >
        <i className={`fa-solid ${open ? 'fa-chevron-up' : 'fa-chevron-down'}`} aria-hidden="true" />
        <span>{open ? closeLabel : label}</span>
      </button>
      {open && <div className="qz-cdesc-body">{children}</div>}
    </div>
  );
}
