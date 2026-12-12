// src/config/maintenance.js
// Konfigurasi default mode maintenance global untuk seluruh website synnnw.com.
// Default MATI TOTAL (enabled: false). Admin (aldokraksaan@gmail.com) dapat menyalakan,
// mematikan, dan mengedit judul, pesan, catatan, jadwal, serta countdown langsung dari Admin Dashboard.

export const ADMIN_MAINTENANCE_EMAIL = 'aldokraksaan@gmail.com';

export const MAINTENANCE_CONFIG = {
  /** Default MATI TOTAL. Hanya aktif jika Admin menyalakannya dari Admin Dashboard (settings/maintenance). */
  enabled: false,

  /** Teks jadwal perbaikan yang tampil di layar */
  scheduleWindow: '14.00 WIB – 01.00 WIB',
  startTimeText: '14.00 WIB',
  endTimeText: '01.00 WIB',

  /**
   * Opsional: ISO timestamp spesifik (mis. '2026-05-10T01:00:00+07:00').
   * Jika dikosongkan (''), countdown otomatis menghitung sisa waktu menuju jam `endTimeText` terdekat.
   */
  endIso: '',

  /** Judul & pesan santai dari Ns. Leo */
  title: 'Website Sedang Dirombak Dulu Ya',
  message:
    'Maaf, website ini sedang dalam perbaikan dan pengembangan sementara. Sambil nunggu beres, mainin Pico loncat-loncat dulu di bawah ya!',
  note: 'Semua data akun, streak api, riwayat latihan, dan progres belajarmu tetap aman tersimpan.',
};

/** Gabungkan data overrides dari Supabase / Admin dengan default secara aman. */
export function normalizeMaintenanceConfig(raw) {
  const src = raw && typeof raw === 'object' ? raw : {};
  return {
    enabled: src.enabled === true,
    scheduleWindow: typeof src.scheduleWindow === 'string' && src.scheduleWindow.trim()
      ? src.scheduleWindow.trim().slice(0, 120)
      : MAINTENANCE_CONFIG.scheduleWindow,
    startTimeText: typeof src.startTimeText === 'string' && src.startTimeText.trim()
      ? src.startTimeText.trim().slice(0, 40)
      : MAINTENANCE_CONFIG.startTimeText,
    endTimeText: typeof src.endTimeText === 'string' && src.endTimeText.trim()
      ? src.endTimeText.trim().slice(0, 40)
      : MAINTENANCE_CONFIG.endTimeText,
    endIso: typeof src.endIso === 'string' ? src.endIso.trim().slice(0, 64) : '',
    title: typeof src.title === 'string' && src.title.trim()
      ? src.title.trim().slice(0, 120)
      : MAINTENANCE_CONFIG.title,
    message: typeof src.message === 'string' && src.message.trim()
      ? src.message.trim().slice(0, 600)
      : MAINTENANCE_CONFIG.message,
    note: typeof src.note === 'string' && src.note.trim()
      ? src.note.trim().slice(0, 240)
      : MAINTENANCE_CONFIG.note,
  };
}

/**
 * Tentukan apakah halaman Maintenance harus ditampilkan ke pengguna saat ini.
 * - Jika `config.enabled` bukan `true` -> FALSE (mati total).
 * - Rute `/login` dan `/admin-dashboard` SELALU bebas akses agar Admin tidak pernah terkunci.
 * - Akun Admin (`aldokraksaan@gmail.com`) selalu bisa mengakses seluruh website meski maintenance aktif.
 */
export function shouldShowMaintenancePage({
  config,
  pathname = '/',
  userEmail = '',
  adminEmail = ADMIN_MAINTENANCE_EMAIL,
}) {
  if (!config || config.enabled !== true) return false;
  const cleanPath = String(pathname || '/').replace(/\/+$/, '') || '/';
  if (cleanPath === '/login' || cleanPath === '/admin-dashboard') return false;
  if (
    userEmail &&
    adminEmail &&
    String(userEmail).trim().toLowerCase() === String(adminEmail).trim().toLowerCase()
  ) {
    return false;
  }
  return true;
}

/**
 * Hitung target timestamp (ms) menuju waktu selesai perbaikan,
 * memakai `config.endIso` jika diisi, atau jam dari `endTimeText` (default 01.00 WIB).
 */
export function getMaintenanceTargetMs(nowMs = Date.now(), config = MAINTENANCE_CONFIG) {
  const cfg = normalizeMaintenanceConfig(config);
  if (cfg.endIso) {
    const parsed = Date.parse(cfg.endIso);
    if (Number.isFinite(parsed)) return parsed;
  }

  let targetHour = 1;
  let targetMin = 0;
  const hm = /^(\d{1,2})[.:](\d{2})/.exec(cfg.endTimeText || '');
  if (hm) {
    const h = Number(hm[1]);
    const m = Number(hm[2]);
    if (h >= 0 && h <= 23 && m >= 0 && m <= 59) {
      targetHour = h;
      targetMin = m;
    }
  }

  // Konversi ke jam WIB (UTC+7) secara deterministik tanpa tergantung zona waktu browser
  const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
  const wibNow = new Date(nowMs + WIB_OFFSET_MS);

  const year = wibNow.getUTCFullYear();
  const month = wibNow.getUTCMonth();
  const day = wibNow.getUTCDate();
  const nowMinutes = wibNow.getUTCHours() * 60 + wibNow.getUTCMinutes();
  const targetMinutes = targetHour * 60 + targetMin;

  const targetDay = nowMinutes >= targetMinutes ? day + 1 : day;
  return Date.UTC(year, month, targetDay, targetHour, targetMin, 0) - WIB_OFFSET_MS;
}
