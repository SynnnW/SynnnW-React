// ─── 26Menfess — Auth Hook ───────────────────────────────────────────────────
// Satu langganan onAuthStateChange, di-share via Context di MenfessApp.
// Semua guard di 26Menfess menunggu ready=true sebelum redirect.

import { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '@/supabaseClient';
import { checkIsAdmin, checkIsOwner } from './api';

export const MfAuthContext = createContext(null);

export function useMfAuth() {
  const ctx = useContext(MfAuthContext);
  if (!ctx) throw new Error('useMfAuth harus dipakai di dalam MenfessApp');
  return ctx;
}

/** Provider; pasang sekali di MenfessApp. */
export function useMfAuthState() {
  const [user,       setUser]       = useState(null);
  const [isAdmin,    setIsAdmin]    = useState(false);
  const [isOwner,    setIsOwner]    = useState(false);
  const [ready,      setReady]      = useState(!isSupabaseConfigured);
  const [rolesReady, setRolesReady] = useState(!isSupabaseConfigured);

  // 1) Sinkronisasi sesi Auth — JANGAN panggil supabase.rpc/from di dalam onAuthStateChange
  //    karena di @supabase/supabase-js v2 hal itu memicu deadlock Web Locks (stuck loading).
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setReady(true);
      setRolesReady(true);
      return undefined;
    }

    let alive = true;

    // Fallback keras: halaman tidak boleh pernah macet di loader lebih dari 2.5 detik
    const safetyTimer = setTimeout(() => {
      if (alive) setReady(true);
    }, 2500);

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!alive) return;
        setUser(data?.session?.user ?? null);
        setReady(true);
      })
      .catch(() => {
        if (!alive) return;
        setUser(null);
        setReady(true);
      })
      .finally(() => {
        clearTimeout(safetyTimer);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (!alive) return;
      const nextUser = session?.user ?? null;
      setUser(nextUser);
      if (event === 'SIGNED_OUT' || !nextUser) {
        setIsAdmin(false);
        setIsOwner(false);
        setRolesReady(true);
      }
      setReady(true);
    });

    return () => {
      alive = false;
      clearTimeout(safetyTimer);
      sub?.subscription?.unsubscribe();
    };
  }, []);

  // 2) Cek role admin/owner secara terpisah di luar auth lock Supabase
  const userId = user?.id ?? null;
  const isAnonUser = Boolean(user?.is_anonymous);

  useEffect(() => {
    if (!ready) return undefined;
    if (!isSupabaseConfigured || !userId || isAnonUser) {
      setIsAdmin(false);
      setIsOwner(false);
      setRolesReady(true);
      return undefined;
    }

    let alive = true;
    setRolesReady(false);

    const roleTimer = setTimeout(() => {
      if (alive) setRolesReady(true);
    }, 4500);

    // Defer 0ms agar pasti berjalan di luar siklus lock getSession/onAuthStateChange
    const startTimer = setTimeout(() => {
      Promise.all([checkIsAdmin(), checkIsOwner()])
        .then(([admin, owner]) => {
          if (!alive) return;
          setIsAdmin(Boolean(admin));
          setIsOwner(Boolean(owner));
        })
        .catch(() => {
          if (!alive) return;
          setIsAdmin(false);
          setIsOwner(false);
        })
        .finally(() => {
          clearTimeout(roleTimer);
          if (alive) setRolesReady(true);
        });
    }, 0);

    return () => {
      alive = false;
      clearTimeout(startTimer);
      clearTimeout(roleTimer);
    };
  }, [ready, userId, isAnonUser]);

  const isAnon = Boolean(user && user.is_anonymous);

  return { user, isAnon, isAdmin, isOwner, ready, rolesReady };
}
