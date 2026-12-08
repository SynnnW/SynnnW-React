// Lapisan kompatibilitas untuk firebase/auth, datanya betulan dari Supabase Auth.
import { supabase } from '../supabaseClient';

export class GoogleAuthProvider {}

// Instance generik, dipertahankan buat pola lama `import { provider } from '../firebase'`.
export const provider = new GoogleAuthProvider();

// Dipertahankan supaya pola lama `getAuth(app)` / `getAuth(quizApp)` tetap bisa
// dipanggil — cuma ada satu sesi Supabase Auth, jadi ini cuma handle generik.
export function getAuth() {
  return { __isSupabaseAuthHandle: true };
}

export async function updateProfile(_user, updates = {}) {
  const payload = {};
  if (updates.displayName !== undefined) payload.full_name = updates.displayName;
  if (updates.photoURL !== undefined) payload.avatar_url = updates.photoURL;
  const { error } = await supabase.auth.updateUser({ data: payload });
  if (error) throw error;
}

export async function signInAnonymously() {
  const { data, error } = await supabase.auth.signInAnonymously();
  if (error) throw error;
  return { user: mapUser(data.user) };
}

export async function signInWithEmailAndPassword(_authHandle, email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return { user: mapUser(data.user) };
}

export async function createUserWithEmailAndPassword(_authHandle, email, password, extraMeta = {}) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: Object.keys(extraMeta).length ? { data: extraMeta } : undefined,
  });
  if (error) throw error;
  return { user: mapUser(data.user), session: data.session || null };
}

export function setPersistence() {
  // Supabase persist session secara default (localStorage) — no-op di sini,
  // dipertahankan cuma supaya pemanggilan lama `setPersistence(auth, browserLocalPersistence)` tidak error.
  return Promise.resolve();
}
export const browserLocalPersistence = 'LOCAL';

function mapUser(u) {
  if (!u) return null;
  return {
    uid: u.id,
    email: u.email,
    displayName: u.user_metadata?.full_name || u.user_metadata?.name || u.email,
    photoURL: u.user_metadata?.avatar_url || u.user_metadata?.picture || null,
    emailVerified: !!u.email_confirmed_at,
    isAnonymous: Boolean(u.is_anonymous),
    provider: u.app_metadata?.provider || null,
    providers: Array.isArray(u.app_metadata?.providers) ? u.app_metadata.providers : [],
    raw: u,
  };
}

function isEmbeddedIframe() {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

export async function signInWithPopup(_authHandle, _providerArg, options = {}) {
  // Di luar iframe (browser normal / production Vercel): pakai redirect flow Supabase bawaan.
  if (!isEmbeddedIframe()) {
    const redirectTo = typeof options?.redirectTo === 'string' && options.redirectTo
      ? options.redirectTo
      : window.location.href;
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo },
    });
    if (error) throw error;
    return data;
  }

  // Di dalam iframe (mis. AI Studio Preview): Google menolak dimuat di dalam iframe
  // (X-Frame-Options: DENY), jadi buka URL OAuth provider langsung di popup window
  // dan terima sesi balik lewat /oauth-callback.html + postMessage.
  const popup = window.open(
    'about:blank',
    'synnnw_google_oauth',
    'width=520,height=680,menubar=no,toolbar=no,status=no'
  );
  if (!popup) {
    const err = new Error('Popup login Google diblokir browser. Izinkan pop-up untuk situs ini lalu coba lagi.');
    err.code = 'auth/popup-blocked';
    throw err;
  }

  const callbackUrl = `${window.location.origin}/oauth-callback.html`;
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: callbackUrl,
        skipBrowserRedirect: true,
      },
    });
    if (error) throw error;
    const authUrl = data?.url || '';
    if (!authUrl) throw new Error('URL login Google tidak tersedia dari Supabase.');
    popup.location.replace(authUrl);
  } catch (err) {
    try { popup.close(); } catch { /* ignore */ }
    throw err;
  }

  return new Promise((resolve, reject) => {
    let settled = false;
    let pollTimer = null;
    let timeoutTimer = null;

    const cleanup = () => {
      window.removeEventListener('message', onMessage);
      if (pollTimer) clearInterval(pollTimer);
      if (timeoutTimer) clearTimeout(timeoutTimer);
    };
    const finishOk = (val) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(val);
    };
    const finishErr = (err) => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(err);
    };

    const onMessage = async (event) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (!msg || msg.type !== 'SYNNNW_OAUTH_CALLBACK') return;

      if (msg.error) {
        finishErr(new Error(msg.error_description || msg.error));
        return;
      }

      try {
        let sessionUser = null;
        if (msg.access_token && msg.refresh_token) {
          const { data: sData, error: sErr } = await supabase.auth.setSession({
            access_token: msg.access_token,
            refresh_token: msg.refresh_token,
          });
          if (sErr) throw sErr;
          sessionUser = sData?.user || sData?.session?.user || null;
        } else if (msg.code) {
          const { data: cData, error: cErr } = await supabase.auth.exchangeCodeForSession(msg.code);
          if (cErr) throw cErr;
          sessionUser = cData?.user || cData?.session?.user || null;
        }
        finishOk({ user: mapUser(sessionUser) });
      } catch (e) {
        finishErr(e);
      }
    };

    window.addEventListener('message', onMessage);

    pollTimer = setInterval(() => {
      if (popup.closed) {
        const err = new Error('Jendela login Google ditutup sebelum selesai.');
        err.code = 'auth/popup-closed-by-user';
        finishErr(err);
      }
    }, 500);

    timeoutTimer = setTimeout(() => {
      try { popup.close(); } catch { /* ignore */ }
      finishErr(
        new Error(
          'Waktu login Google habis. Jika muncul di preview, pastikan URL preview sudah ditambahkan di Redirect URLs Supabase.'
        )
      );
    }, 120000);
  });
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export function onAuthStateChanged(_authHandle, callback) {
  let lastSig = undefined;
  let lastMapped = undefined;

  const emit = (rawUser) => {
    const mapped = mapUser(rawUser);
    const sig = mapped
      ? `${mapped.uid}|${mapped.email || ''}|${mapped.displayName || ''}|${mapped.photoURL || ''}|${mapped.isAnonymous}|${mapped.provider || ''}`
      : 'null';
    if (sig === lastSig) return;
    lastSig = sig;
    lastMapped = mapped;
    callback(lastMapped);
  };

  supabase.auth
    .getSession()
    .then(({ data }) => emit(data.session?.user))
    .catch(() => emit(null));
  const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
    emit(session?.user);
  });
  return () => sub.subscription.unsubscribe();
}
