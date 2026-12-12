import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { supabase, q } from '../lib/supabase.js';
import { api } from '../lib/api.js';
import { useTitle } from '../lib/hooks.js';
import { inTelegram } from '../lib/tg.js';
import { Icon, useToast } from '../components/ui.jsx';
import PasswordField from '../components/PasswordField.jsx';
import { checkPassword } from '../lib/password.js';

function PasswordCard() {
  const toast = useToast();
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [busy, setBusy] = useState(false);
  const ok = checkPassword(p1).valid && p1 === p2;
  const save = async (e) => {
    e.preventDefault(); setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: p1 });
    setBusy(false);
    if (error) toast(error.message, 'err'); else { toast('Пароль изменён'); setP1(''); setP2(''); }
  };
  return (
    <form className="card" onSubmit={save}>
      <h3>Смена пароля</h3>
      <PasswordField id="np1" label="Новый пароль" value={p1} onChange={setP1} meter autoComplete="new-password" />
      <PasswordField id="np2" label="Повторите пароль" value={p2} onChange={setP2} autoComplete="new-password" />
      <button className="btn btn-primary" disabled={!ok || busy}>{busy ? 'Сохраняем…' : 'Изменить пароль'}</button>
    </form>
  );
}

export default function Settings() {
  useTitle('Профиль');
  const { profile, refresh, signOut, isAdmin } = useAuth();
  const toast = useToast();
  const nav = useNavigate();
  const [name, setName] = useState(profile.name);
  const [nick, setNick] = useState(profile.nickname || '');
  const [busy, setBusy] = useState('');
  const [waiting, setWaiting] = useState(false);
  const timer = useRef();
  const linked = !!profile.telegram_chat_id;

  useEffect(() => () => clearInterval(timer.current), []);
  useEffect(() => { if (linked && waiting) { setWaiting(false); clearInterval(timer.current); toast('Telegram подключён!'); } }, [linked, waiting, toast]);

  const run = async (key, fn) => { setBusy(key); try { await fn(); } catch (e) { toast(e.message, 'err'); } setBusy(''); };

  const saveName = () => run('name', async () => {
    if (name.trim().length < 2) throw new Error('Имя слишком короткое');
    await q(supabase.from('profiles').update({ name: name.trim() }).eq('id', profile.id));
    await refresh(); toast('Имя сохранено');
  });
  const saveNick = () => run('nick', async () => {
    const { error } = await supabase.rpc('set_nickname', { p_nick: nick });
    if (error) throw new Error(error.message);
    await refresh(); toast('Ник сохранён');
  });
  const connect = () => run('tg', async () => {
    const r = await api('/telegram/link', {});
    window.open(r.url, '_blank', 'noopener');
    setWaiting(true);
    let n = 0;
    clearInterval(timer.current);
    timer.current = setInterval(() => { n += 1; refresh(); if (n > 60) { clearInterval(timer.current); setWaiting(false); } }, 3000);
  });
  const disconnect = () => run('untg', async () => { await api('/telegram/unlink', {}); await refresh(); toast('Telegram отключён'); });
  const test = () => run('test', async () => { await api('/telegram/test', {}); toast('Сообщение отправлено в Telegram'); });
  const toggleNotify = () => run('notify', async () => { await q(supabase.from('profiles').update({ notify_enabled: !profile.notify_enabled }).eq('id', profile.id)); await refresh(); });

  return (
    <>
      <div className="page-head"><div><h1>Профиль и настройки</h1><p className="muted">Имя, уведомления и аккаунт.</p></div></div>
      <div className="grid grid-2">
        <div className="card">
          <h3>Профиль</h3>
          <div className="field"><label className="label" htmlFor="nm">Имя</label><input id="nm" className="input" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} /></div>
          <button className="btn btn-primary" onClick={saveName} disabled={busy === 'name' || name.trim() === profile.name}>Сохранить</button>
          {isAdmin && <span className="badge badge-amber" style={{ marginLeft: 12 }}>Администратор</span>}
          <div className="field" style={{ marginTop: 18 }}>
            <label className="label" htmlFor="nick">Ник (уникальный, по нему вас найдут друзья)</label>
            <div className="row gap wrap"><input id="nick" className="input" style={{ flex: '1 1 180px', width: 'auto' }} value={nick} maxLength={20} onChange={(e) => setNick(e.target.value.replace(/^@/, ''))} autoCapitalize="off" spellCheck="false" /><button className="btn btn-soft" onClick={saveNick} disabled={busy === 'nick' || nick.trim().toLowerCase() === (profile.nickname || '')}>Сохранить ник</button></div>
            <span className="small muted">3–20 символов: латиница, цифры и _</span>
          </div>
        </div>
        <div className="card">
          <div className="row gap" style={{ marginBottom: 10 }}><div className="level-num" style={{ '--c': '#0ea5e9' }}><Icon name="telegram" /></div><div><h3 style={{ margin: 0 }}>Telegram</h3><span className="small muted">Результаты и напоминания в мессенджере</span></div></div>
          {linked ? (
            <>
              <div className="alert alert-ok" style={{ marginBottom: 14 }}>Подключено{profile.telegram_username ? ` как @${profile.telegram_username}` : ''}</div>
              <label className="row gap small" style={{ marginBottom: 14, cursor: 'pointer' }}><input type="checkbox" checked={profile.notify_enabled} onChange={toggleNotify} /> Присылать уведомления</label>
              <div className="row gap wrap"><button className="btn btn-soft" onClick={test} disabled={busy === 'test'}>Отправить тест</button><button className="btn btn-ghost" onClick={disconnect} disabled={busy === 'untg'}>Отключить</button></div>
            </>
          ) : (
            <>
              <p className="muted small">Нажмите кнопку — откроется бот. Нажмите в нём «Start», и аккаунт привяжется автоматически.</p>
              <button className="btn btn-primary" onClick={connect} disabled={busy === 'tg' || waiting}>{waiting ? 'Ждём подтверждения в боте…' : 'Подключить Telegram'}</button>
            </>
          )}
        </div>
        {!inTelegram && <PasswordCard />}
        <div className="card">
          <h3>Аккаунт</h3>
          <p className="muted small">Вы вошли по логину и паролю — прогресс сохраняется в аккаунте, войти можно с любого устройства.</p>
          <div className="row gap wrap">
            {!inTelegram && <button className="btn btn-danger" onClick={() => { if (confirm('Выйти из аккаунта?')) signOut().then(() => nav('/')); }}><Icon name="logout" size={18} />Выйти</button>}
            {isAdmin && <button className="btn btn-ghost" onClick={() => nav('/admin')}><Icon name="shield" size={18} />Админ-панель</button>}
          </div>
        </div>
      </div>
    </>
  );
}
