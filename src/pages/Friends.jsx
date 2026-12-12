import { useState } from 'react';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase } from '../lib/supabase.js';
import { api } from '../lib/api.js';
import { Async, Empty, Icon, Modal, useToast } from '../components/ui.jsx';
import LsCoin from '../components/LsCoin.jsx';

const rpc = async (name, args) => {
  const { data, error } = await supabase.rpc(name, args);
  if (error) throw new Error(error.message);
  return data;
};
const ago = (iso) => {
  if (!iso) return 'давно';
  const m = Math.floor((Date.now() - new Date(iso)) / 60000);
  if (m < 5) return 'онлайн';
  if (m < 60) return `${m} мин. назад`;
  if (m < 1440) return `${Math.floor(m / 60)} ч. назад`;
  return `${Math.floor(m / 1440)} дн. назад`;
};
const Avatar = ({ name }) => <span className="avatar avatar-lg">{(name || '?').slice(0, 1).toUpperCase()}</span>;

export default function Friends() {
  useTitle('Друзья');
  const { profile, levels } = useAuth();
  const toast = useToast();
  const [nick, setNick] = useState('');
  const [found, setFound] = useState(undefined);
  const [busy, setBusy] = useState('');
  const [view, setView] = useState(null);
  const state = useAsync(() => rpc('my_friends'), []);
  const lv = (id) => levels.find((l) => l.id === id)?.title || '—';

  const run = async (key, fn) => { setBusy(key); try { await fn(); } catch (e) { toast(e.message, 'err'); } setBusy(''); };

  const search = (e) => {
    e?.preventDefault();
    const n = nick.trim().replace(/^@/, '');
    if (n.length < 3) { toast('Введите ник — минимум 3 символа', 'err'); return; }
    run('find', async () => setFound(await rpc('find_user', { p_nick: n })));
  };
  const add = (n) => run('add', async () => {
    const r = await rpc('friend_request', { p_nick: n });
    api('/friends/notify', { userId: r.user_id }).catch(() => {});
    toast(r.status === 'accepted' ? 'Теперь вы друзья! 🎉' : 'Заявка отправлена');
    state.reload(); setFound(await rpc('find_user', { p_nick: n }));
  });
  const respond = (c, ok) => run('resp', async () => {
    await rpc('friend_respond', { p_user: c.id, p_accept: ok });
    if (ok) { api('/friends/notify', { userId: c.id }).catch(() => {}); toast(`@${c.nickname} теперь ваш друг`); }
    state.reload();
  });
  const remove = (c) => { if (!confirm(`Удалить @${c.nickname} из друзей?`)) return; run('rm', async () => { await rpc('friend_remove', { p_user: c.id }); setView(null); state.reload(); toast('Удалено из друзей'); }); };
  const copy = () => { navigator.clipboard?.writeText(`@${profile.nickname}`); toast('Ник скопирован'); };

  const rel = { none: 'Добавить в друзья', pending_out: 'Заявка отправлена', pending_in: 'Принять заявку', friends: 'Уже друзья', self: 'Это вы' };

  return (
    <>
      <div className="page-head"><div><h1>Друзья</h1><p className="muted">Добавляйте друзей по нику, смотрите их уровень и LS.</p></div></div>

      <div className="card mb">
        <div className="row between wrap gap">
          <div className="row gap"><Avatar name={profile.name} /><div><div className="small muted">Ваш ник</div><b style={{ fontSize: '1.15rem' }}>@{profile.nickname}</b></div></div>
          <button className="btn btn-ghost btn-sm" onClick={copy}><Icon name="copy" size={16} />Скопировать</button>
        </div>
        <p className="muted small" style={{ margin: '10px 0 0' }}>Ник уникален: другого такого нет ни у кого. Поделитесь им с друзьями. Изменить его можно в профиле.</p>
      </div>

      <form className="card mb" onSubmit={search}>
        <h3>Найти по нику</h3>
        <div className="row gap wrap">
          <input className="input" style={{ flex: '1 1 200px', width: 'auto' }} placeholder="@nickname" value={nick} onChange={(e) => setNick(e.target.value)} autoCapitalize="off" autoComplete="off" spellCheck="false" />
          <button className="btn btn-primary" disabled={busy === 'find'}><Icon name="search" size={18} />Найти</button>
        </div>
        {found === null && <p className="muted" style={{ margin: '14px 0 0' }}>Пользователь с таким ником не найден. Проверьте написание.</p>}
        {found && (
          <div className="friend-row mt">
            <Avatar name={found.name} />
            <div className="grow"><b>{found.name}</b><div className="small muted">@{found.nickname} · {lv(found.level_id)}</div></div>
            {found.relation === 'none' && <button className="btn btn-primary btn-sm" disabled={busy === 'add'} onClick={() => add(found.nickname)}><Icon name="plus" size={16} />{rel.none}</button>}
            {found.relation === 'pending_in' && <button className="btn btn-primary btn-sm" disabled={busy === 'add'} onClick={() => add(found.nickname)}>{rel.pending_in}</button>}
            {['pending_out', 'friends', 'self'].includes(found.relation) && <span className="badge">{rel[found.relation]}</span>}
          </div>
        )}
      </form>

      <Async state={state}>
        {(d) => (
          <>
            {d.incoming.length > 0 && (
              <div className="card mb">
                <h3>Заявки в друзья <span className="badge badge-amber">{d.incoming.length}</span></h3>
                {d.incoming.map((c) => (
                  <div className="friend-row" key={c.id}>
                    <Avatar name={c.name} />
                    <div className="grow"><b>{c.name}</b><div className="small muted">@{c.nickname} · {lv(c.level_id)}</div></div>
                    <button className="btn btn-primary btn-sm" disabled={busy === 'resp'} onClick={() => respond(c, true)}>Принять</button>
                    <button className="btn btn-ghost btn-sm" disabled={busy === 'resp'} onClick={() => respond(c, false)}>Отклонить</button>
                  </div>
                ))}
              </div>
            )}

            <div className="card">
              <h3>Мои друзья {d.friends.length > 0 && <span className="badge">{d.friends.length}</span>}</h3>
              {d.friends.length === 0
                ? <Empty icon="users" title="Пока нет друзей" text="Найдите друга по нику и отправьте заявку." />
                : [...d.friends].sort((a, b) => b.ls_total - a.ls_total).map((c) => (
                  <button className="friend-row friend-btn" key={c.id} onClick={() => setView(c)}>
                    <Avatar name={c.name} />
                    <div className="grow"><b>{c.name}</b><div className="small muted">@{c.nickname} · {lv(c.level_id)} · {ago(c.last_active_at)}</div></div>
                    <span className="ls-pill"><LsCoin size={18} />{c.ls_total}</span>
                  </button>
                ))}
            </div>

            {d.outgoing.length > 0 && (
              <p className="muted small mt">Ожидают ответа: {d.outgoing.map((c) => `@${c.nickname}`).join(', ')}</p>
            )}
          </>
        )}
      </Async>

      {view && (
        <Modal title="Профиль друга" onClose={() => setView(null)}>
          <div className="row gap" style={{ marginBottom: 16 }}><Avatar name={view.name} /><div><b style={{ fontSize: '1.15rem' }}>{view.name}</b><div className="muted">@{view.nickname}</div></div></div>
          <div className="grid grid-2" style={{ gap: 10 }}>
            {[['Уровень', lv(view.level_id)], ['Заработано LS', view.ls_total], ['Тем пройдено', view.topics_done], ['Слов выучено', view.words_learned]].map(([l, v]) => (
              <div className="card-soft" key={l} style={{ padding: 14 }}><div className="small muted">{l}</div><b style={{ fontSize: '1.2rem' }}>{v}</b></div>
            ))}
          </div>
          <p className="muted small" style={{ marginTop: 14 }}>Был(а) в сети: {ago(view.last_active_at)} · В ENG.CORE с {new Date(view.created_at).toLocaleDateString('ru-RU')}</p>
          <button className="btn btn-danger btn-sm" onClick={() => remove(view)}>Удалить из друзей</button>
        </Modal>
      )}
    </>
  );
}
