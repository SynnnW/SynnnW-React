// src/config/maintenance.js
// Template konfigurasi mode maintenance global untuk seluruh website synnnw.com.
// Ubah MAINTENANCE_ENABLED menjadi `false` kapan saja untuk membuka kembali seluruh halaman website.

export const MAINTENANCE_CONFIG = {
  /** Jika true, SEMUA rute website otomatis menampilkan halaman Maintenance + game Pico Runner */
  enabled: true,

  /** Teks jadwal perbaikan yang tampil di layar */
  scheduleWindow: '14.00 WIB – 01.00 WIB (Besok Pagi · Malam Minggu)',
  startTimeText: '14.00 WIB',
  endTimeText: '01.00 WIB',

  /**
   * Opsional: isi ISO timestamp WIB spesifik (mis. '2026-05-10T01:00:00+07:00') jika ingin target tetap.
   * Jika dikosongkan (''), countdown otomatis menghitung sisa waktu menuju pukul 01.00 WIB terdekat.
   */
  endIso: '',

  /** Judul & pesan santai dari Ns. Leo */
  title: 'Website Sedang Dirombak Dulu Ya',
  message:
    'Maaf, website ini sedang dalam perbaikan dan pengembangan dari pukul 14.00 siang sampai pukul 01.00 pagi besok (Malam Minggu). Ns. Leo-nya lagi pusing mau rombak website nih — sambil nunggu beres, mainin Pico loncat-loncat dulu di bawah!',
  note: 'Semua data akun, streak api, riwayat latihan, dan progres belajarmu tetap aman tersimpan.',
};

/**
 * Hitung target timestamp (ms) menuju jam 01.00 WIB berikutnya,
 * atau memakai `endIso` jika dikonfigurasi secara eksplisit.
 */
export function getMaintenanceTargetMs(nowMs = Date.now()) {
  if (MAINTENANCE_CONFIG.endIso) {
    const parsed = Date.parse(MAINTENANCE_CONFIG.endIso);
    if (Number.isFinite(parsed)) return parsed;
  }

  // Konversi ke jam WIB (UTC+7) secara deterministik tanpa tergantung zona waktu browser
  const WIB_OFFSET_MS = 7 * 60 * 60 * 1000;
  const wibNow = new Date(nowMs + WIB_OFFSET_MS);

  const year = wibNow.getUTCFullYear();
  const month = wibNow.getUTCMonth();
  const day = wibNow.getUTCDate();
  const hour = wibNow.getUTCHours();

  // Jika sekarang >= 01:00 WIB, targetnya 01:00 WIB besok; jika 00:00–00:59 WIB, targetnya 01:00 WIB hari ini
  const targetDay = hour >= 1 ? day + 1 : day;
  const targetUtcMs = Date.UTC(year, month, targetDay, 1, 0, 0) - WIB_OFFSET_MS;
  return targetUtcMs;
}
