// Login /26menfess/masuk — diarahkan ke halaman login utama tunggal (/login)
// agar seluruh fitur website memakai satu pintu masuk & satu sesi Supabase yang sama.
import { Navigate, useLocation } from 'react-router-dom';
import { safeNext } from '@/components/menfess/utils';
import { buildLoginUrl } from '@/lib/authRedirect';

export default function Login() {
  const loc = useLocation();
  const dest = safeNext(loc.search);
  return <Navigate to={buildLoginUrl({ next: dest, from: 'menfess' })} replace />;
}
