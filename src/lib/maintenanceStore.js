// src/lib/maintenanceStore.js
// Penyimpanan & sinkronisasi pengaturan Maintenance secara real-time antara Admin Dashboard dan seluruh halaman.
// Disimpan di Supabase `settings/maintenance` (via firestoreCompat) + cache localStorage agar responsif.
import { db } from '@/supabaseClient';
import { doc, onSnapshot, setDoc, serverTimestamp } from '@/lib/firestoreCompat';
import { MAINTENANCE_CONFIG, normalizeMaintenanceConfig } from '@/config/maintenance';

const STORAGE_KEY = 'synw_maintenance_settings_v1';
export const MAINTENANCE_EVENT = 'synw:maintenance-updated';

export function readCachedMaintenanceConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...MAINTENANCE_CONFIG };
    return normalizeMaintenanceConfig(JSON.parse(raw));
  } catch {
    return { ...MAINTENANCE_CONFIG };
  }
}

function writeCachedMaintenanceConfig(cfg) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
  } catch {
    /* abaikan */
  }
}

/**
 * Langganan perubahan konfigurasi maintenance dari Supabase `settings/maintenance` + event lokal.
 * Selalu fail-open ke `enabled: false` bila dokumen belum ada atau offline.
 */
export function subscribeMaintenanceConfig(onChange) {
  const emit = (cfg) => {
    const normalized = normalizeMaintenanceConfig(cfg);
    writeCachedMaintenanceConfig(normalized);
    onChange(normalized);
  };

  let unsubDb = null;
  try {
    unsubDb = onSnapshot(
      doc(db, 'settings', 'maintenance'),
      (snap) => {
        if (snap.exists()) {
          emit(snap.data());
        } else {
          // Dokumen belum dibuat di Supabase -> pastikan maintenance MATI TOTAL
          emit(MAINTENANCE_CONFIG);
        }
      },
      () => {
        /* biarkan pakai default / cache aman */
      }
    );
  } catch {
    /* preview/offline */
  }

  const onLocalEvent = (ev) => {
    if (ev?.detail) emit(ev.detail);
  };
  const onStorage = (ev) => {
    if (ev.key === STORAGE_KEY) {
      onChange(readCachedMaintenanceConfig());
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener(MAINTENANCE_EVENT, onLocalEvent);
    window.addEventListener('storage', onStorage);
  }

  return () => {
    if (typeof unsubDb === 'function') unsubDb();
    if (typeof window !== 'undefined') {
      window.removeEventListener(MAINTENANCE_EVENT, onLocalEvent);
      window.removeEventListener('storage', onStorage);
    }
  };
}

/** Simpan pengaturan maintenance dari Admin Dashboard ke Supabase + broadcast live. */
export async function saveMaintenanceConfig(draft) {
  const clean = normalizeMaintenanceConfig(draft);
  writeCachedMaintenanceConfig(clean);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(MAINTENANCE_EVENT, { detail: clean }));
  }
  await setDoc(
    doc(db, 'settings', 'maintenance'),
    {
      ...clean,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return clean;
}
