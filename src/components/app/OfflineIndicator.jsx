// src/components/app/OfflineIndicator.jsx
// Banner ringan non-intrusif saat perangkat kehilangan koneksi internet.
import { useOnlineStatus } from './usePWAInstall';

export default function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="sw-offline-toast" role="status" aria-live="polite">
      <i className="fa-solid fa-wifi" aria-hidden="true" />
      <span>Mode Offline — Data lokal &amp; Streak tetap tersimpan.</span>
    </div>
  );
}
