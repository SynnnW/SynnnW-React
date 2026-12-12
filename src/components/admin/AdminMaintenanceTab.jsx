// src/components/admin/AdminMaintenanceTab.jsx
// Tab khusus Admin untuk menyalakan/mematikan mode Maintenance serta mengedit judul,
// pesan, catatan, jadwal, dan target countdown secara live (disimpan di Supabase settings/maintenance).
import { lazy, Suspense, useEffect, useState } from 'react';
import { MAINTENANCE_CONFIG, normalizeMaintenanceConfig } from '@/config/maintenance';
import { saveMaintenanceConfig, subscribeMaintenanceConfig } from '@/lib/maintenanceStore';

const MaintenancePage = lazy(() => import('@/pages/MaintenancePage'));

function isoToLocalInput(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function localInputToIso(val) {
  if (!val) return '';
  const d = new Date(val);
  return Number.isNaN(d.getTime()) ? '' : d.toISOString();
}

export default function AdminMaintenanceTab() {
  const [form, setForm] = useState(() => ({ ...MAINTENANCE_CONFIG }));
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    const unsub = subscribeMaintenanceConfig((cfg) => {
      setForm(normalizeMaintenanceConfig(cfg));
    });
    return () => unsub();
  }, []);

  const persist = async (nextDraft, feedbackText) => {
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      const saved = await saveMaintenanceConfig(nextDraft);
      setForm(saved);
      setStatusMsg(feedbackText);
      setTimeout(() => setStatusMsg(''), 3500);
    } catch (e) {
      setErrorMsg(`Gagal menyimpan ke database (${e?.message || 'cek koneksi/izin Supabase'}).`);
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = () => {
    const nextEnabled = !form.enabled;
    persist(
      { ...form, enabled: nextEnabled },
      nextEnabled
        ? '✓ Mode Maintenance AKTIF untuk pengunjung (Admin tetap bebas akses).'
        : '✓ Mode Maintenance DIMATIKAN TOTAL — website normal kembali!'
    );
  };

  const handleSaveForm = (e) => {
    e.preventDefault();
    persist(form, '✓ Pengaturan tampilan & jadwal Maintenance berhasil disimpan!');
  };

  const handleReset = () => {
    persist(
      { ...MAINTENANCE_CONFIG, enabled: false },
      '✓ Pengaturan Maintenance direset ke default (MATI TOTAL).'
    );
  };

  return (
    <>
      <div className="da-page-header">
        <div>
          <h1 className="da-page-title">Mode <em>Maintenance</em></h1>
          <p className="da-page-sub">
            Kontrol penuh halaman maintenance global — default mati total, bisa dinyalakan &amp; diedit kapan aja oleh Admin.
          </p>
        </div>
      </div>

      {/* ── Kartu Status & Sakelar Cepat ── */}
      <div className="da-panel" style={{ maxWidth: 760, marginBottom: 18 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '4px 10px',
                  borderRadius: 999,
                  fontSize: '.72rem',
                  fontWeight: 700,
                  letterSpacing: '.06em',
                  textTransform: 'uppercase',
                  background: form.enabled
                    ? 'color-mix(in srgb, var(--bad, #ef4444) 16%, transparent)'
                    : 'color-mix(in srgb, var(--ok, #22c55e) 16%, transparent)',
                  color: form.enabled ? 'var(--bad, #ef4444)' : 'var(--ok, #22c55e)',
                  border: `1px solid ${form.enabled ? 'color-mix(in srgb, var(--bad, #ef4444) 45%, transparent)' : 'color-mix(in srgb, var(--ok, #22c55e) 45%, transparent)'}`,
                }}
              >
                <i className={`fa-solid ${form.enabled ? 'fa-triangle-exclamation' : 'fa-circle-check'}`} aria-hidden="true" />
                {form.enabled ? 'AKTIF · Pengunjung Lihat Maintenance' : 'MATI TOTAL · Website Normal'}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '.82rem', color: 'var(--text-dim)', lineHeight: 1.55 }}>
              Akun Admin (<strong>aldokraksaan@gmail.com</strong>), halaman <code>/login</code>, dan <code>/admin-dashboard</code>{' '}
              selalu bebas akses supaya Admin nggak pernah terkunci.
            </p>
          </div>

          <button
            type="button"
            className={`da-btn ${form.enabled ? 'da-btn-green' : 'da-btn-red'}`}
            onClick={handleToggle}
            disabled={saving}
            style={{ minWidth: 210 }}
          >
            <i className={`fa-solid ${form.enabled ? 'fa-power-off' : 'fa-screwdriver-wrench'}`} aria-hidden="true" />
            {form.enabled ? 'Matikan Total Maintenance' : 'Aktifkan Maintenance'}
          </button>
        </div>
      </div>

      {/* ── Form Kustomisasi Konten & Jadwal ── */}
      <form className="da-panel" style={{ maxWidth: 760 }} onSubmit={handleSaveForm}>
        <h3 className="da-panel-title">
          <i className="fa-solid fa-pen-to-square" aria-hidden="true" /> Otak-Atik Teks &amp; Jadwal Maintenance
        </h3>

        <div className="da-field">
          <label htmlFor="mt-cfg-title">Judul Utama</label>
          <input
            id="mt-cfg-title"
            className="da-input"
            value={form.title}
            maxLength={120}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            placeholder="Website Sedang Dirombak Dulu Ya"
          />
        </div>

        <div className="da-field">
          <label htmlFor="mt-cfg-msg">Pesan Utama</label>
          <textarea
            id="mt-cfg-msg"
            className="da-input"
            rows={3}
            maxLength={600}
            value={form.message}
            onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            placeholder="Tulis penjelasan santai untuk pengunjung..."
            style={{ resize: 'vertical', minHeight: 84 }}
          />
        </div>

        <div className="da-field">
          <label htmlFor="mt-cfg-note">Catatan Keamanan Data (baris bawah)</label>
          <input
            id="mt-cfg-note"
            className="da-input"
            value={form.note}
            maxLength={240}
            onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
            placeholder="Semua data akun, streak api, dan progres belajarmu tetap aman."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <div className="da-field">
            <label htmlFor="mt-cfg-win">Label Jadwal (Header)</label>
            <input
              id="mt-cfg-win"
              className="da-input"
              value={form.scheduleWindow}
              maxLength={120}
              onChange={(e) => setForm((p) => ({ ...p, scheduleWindow: e.target.value }))}
              placeholder="14.00 WIB – 01.00 WIB"
            />
          </div>

          <div className="da-field">
            <label htmlFor="mt-cfg-start">Jam Mulai</label>
            <input
              id="mt-cfg-start"
              className="da-input"
              value={form.startTimeText}
              maxLength={40}
              onChange={(e) => setForm((p) => ({ ...p, startTimeText: e.target.value }))}
              placeholder="14.00 WIB"
            />
          </div>

          <div className="da-field">
            <label htmlFor="mt-cfg-end">Estimasi Selesai</label>
            <input
              id="mt-cfg-end"
              className="da-input"
              value={form.endTimeText}
              maxLength={40}
              onChange={(e) => setForm((p) => ({ ...p, endTimeText: e.target.value }))}
              placeholder="01.00 WIB"
            />
          </div>
        </div>

        <div className="da-field">
          <label htmlFor="mt-cfg-iso">Target Tanggal &amp; Jam Countdown Spesifik (Opsional)</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <input
              id="mt-cfg-iso"
              type="datetime-local"
              className="da-input"
              style={{ maxWidth: 280 }}
              value={isoToLocalInput(form.endIso)}
              onChange={(e) => setForm((p) => ({ ...p, endIso: localInputToIso(e.target.value) }))}
            />
            {form.endIso && (
              <button
                type="button"
                className="da-btn"
                onClick={() => setForm((p) => ({ ...p, endIso: '' }))}
              >
                Kosongkan
              </button>
            )}
          </div>
          <span style={{ fontSize: '.72rem', color: 'var(--text-dim)' }}>
            Kalau dikosongkan, countdown otomatis ngitung menuju jam Estimasi Selesai ({form.endTimeText || '01.00 WIB'}) terdekat.
          </span>
        </div>

        <div className="da-btn-actions" style={{ marginTop: 18, flexWrap: 'wrap', gap: 10 }}>
          <button type="submit" className="da-btn da-btn-green" disabled={saving}>
            <i className={saving ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-floppy-disk'} aria-hidden="true" />
            {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
          </button>
          <button type="button" className="da-btn" onClick={() => setPreviewOpen(true)}>
            <i className="fa-solid fa-eye" aria-hidden="true" /> Preview Halaman
          </button>
          <button type="button" className="da-btn" onClick={handleReset} disabled={saving}>
            <i className="fa-solid fa-rotate-left" aria-hidden="true" /> Reset Default (Mati)
          </button>
        </div>

        {statusMsg && <p className="da-msg-success" style={{ marginTop: 12 }}>{statusMsg}</p>}
        {errorMsg && <p style={{ marginTop: 12, color: 'var(--bad, #ef4444)', fontSize: '.82rem' }}>{errorMsg}</p>}
      </form>

      {/* ── Live Preview Modal (tanpa mengaktifkan untuk pengunjung) ── */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Preview Halaman Maintenance"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1200,
            background: 'var(--bg)',
            overflowY: 'auto',
          }}
        >
          <div
            style={{
              position: 'sticky',
              top: 0,
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '10px 18px',
              background: 'var(--bg2)',
              borderBottom: '1px solid var(--border)',
              fontSize: '.82rem',
            }}
          >
            <span>
              <strong>Mode Preview Admin</strong> — Pengunjung{' '}
              {form.enabled ? 'SAAT INI melihat halaman ini.' : 'TIDAK melihat halaman ini (maintenance mati).'}
            </span>
            <button type="button" className="da-btn da-btn-green" onClick={() => setPreviewOpen(false)}>
              <i className="fa-solid fa-xmark" aria-hidden="true" /> Tutup Preview
            </button>
          </div>
          <Suspense fallback={<div style={{ padding: 32 }}>Memuat preview…</div>}>
            <MaintenancePage config={form} />
          </Suspense>
        </div>
      )}
    </>
  );
}
