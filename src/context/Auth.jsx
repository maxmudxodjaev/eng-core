import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase, configured, q } from '../lib/supabase.js';
import { api } from '../lib/api.js';
import { tg } from '../lib/tg.js';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined); // undefined = загрузка
  const [profile, setProfile] = useState(null);
  const [unlocked, setUnlocked] = useState([1]);
  const [levels, setLevels] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async (user) => {
    try {
      setError('');
      let prof = (await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle()).data;
      if (!prof) {
        prof = await q(supabase.from('profiles').insert({ id: user.id, name: user.user_metadata?.name || 'Student' }).select().single());
        await supabase.from('user_levels').upsert({ user_id: user.id, level_id: 1 });
      }
      const [ul, lv] = await Promise.all([
        q(supabase.from('user_levels').select('level_id').eq('user_id', user.id)),
        q(supabase.from('levels').select('*').order('position')),
      ]);
      setProfile(prof);
      setUnlocked([...new Set([1, ...ul.map((x) => x.level_id)])]);
      setLevels(lv);
      supabase.from('profiles').update({ last_active_at: new Date().toISOString() }).eq('id', user.id).then(() => {});
    } catch (e) {
      setError(e.message.includes('relation') || e.message.includes('schema cache') ? 'Таблицы не найдены. Выполните supabase/schema.sql в SQL Editor.' : e.message);
    }
  }, []);

  useEffect(() => {
    if (!configured) { setSession(null); return; }
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session?.user) load(session.user);
    else { setProfile(null); setUnlocked([1]); }
  }, [session?.user?.id, load]);

  const toEmail = (login) => `${login.trim().toLowerCase()}@engcore.app`;
  const checkLogin = (login) => {
    if (!/^[a-zA-Z0-9_.-]{3,24}$/.test(login.trim())) throw new Error('Логин: 3–24 символа, латинские буквы, цифры, _ . -');
  };
  const mapErr = (m) => {
    if (/already registered|already been registered/i.test(m)) return 'Этот логин уже занят';
    if (/invalid login/i.test(m)) return 'Неверный логин или пароль';
    if (/rate limit|too many/i.test(m)) return 'Слишком много попыток, подождите минуту';
    if (/signups? (not allowed|disabled)/i.test(m)) return 'Регистрация отключена в Supabase (Authentication → Sign In / Providers → Email).';
    return m;
  };

  const signUp = useCallback(async (login, password) => {
    checkLogin(login);
    const { data, error: err } = await supabase.auth.signUp({ email: toEmail(login), password, options: { data: { name: login.trim() } } });
    if (err) throw new Error(mapErr(err.message));
    if (!data.session) throw new Error('В Supabase включено подтверждение почты. Отключите: Authentication → Sign In / Providers → Email → Confirm email = OFF.');
  }, []);

  const signIn = useCallback(async (login, password) => {
    checkLogin(login);
    const { error: err } = await supabase.auth.signInWithPassword({ email: toEmail(login), password });
    if (err) throw new Error(mapErr(err.message));
  }, []);

  const tgLogin = useCallback(async () => {
    const r = await api('/telegram/auth', { initData: tg.initData });
    const { error: err } = await supabase.auth.setSession({ access_token: r.access_token, refresh_token: r.refresh_token });
    if (err) throw new Error(err.message);
  }, []);

  const signOut = useCallback(async () => { await supabase.auth.signOut(); setProfile(null); }, []);
  const refresh = useCallback(() => (session?.user ? load(session.user) : null), [session, load]);

  const value = useMemo(() => ({
    configured, session, user: session?.user || null, profile, unlocked, levels, error,
    loading: session === undefined || (session && !profile && !error),
    isAdmin: profile?.role === 'admin', signUp, signIn, tgLogin, signOut, refresh, setProfile,
  }), [session, profile, unlocked, levels, error, signUp, signIn, tgLogin, signOut, refresh]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
