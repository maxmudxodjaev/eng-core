import { useState } from 'react';
import { supabase } from '../lib/supabase.js';
import { useAsync } from '../lib/hooks.js';
import { Async, Empty, Modal } from '../components/ui.jsx';

const dt = (v) => (v ? new Date(v).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—');
const rpc = async (name, args) => { const { data, error } = await supabase.rpc(name, args); if (error) throw new Error(error.message); return data; };
const KIND = { signup: '🆕', learn: '📘', entry: '🧪', blitz: '⚡', ls: '🪙', order: '🎁' };
const show = (v) => (v === null || v === undefined || v === '' ? '— (нет ответа)' : typeof v === 'object' ? JSON.stringify(v) : String(v));

export function Stats() {
  const state = useAsync(() => rpc('admin_stats'), []);
  const card = (n, l) => <div className="card stat" key={l}><b>{n}</b><span>{l}</span></div>;
  return (
    <Async state={state}>
      {(d) => {
        const max = Math.max(1, ...d.days.map((x) => x.learn + x.blitz));
        return (
          <>
            <div className="grid grid-4 mb">
              {card(d.users, 'Всего пользователей')}{card(d.new_today, 'Новых сегодня')}{card(d.new_week, 'Новых за неделю')}{card(d.tg, 'Подключили Telegram')}
              {card(d.active_today, 'Активны сегодня')}{card(d.active_week, 'Активны за 7 дней')}{card(d.attempts_today, 'Попыток сегодня')}{card(d.attempts_total, 'Попыток всего')}
              {card(d.blitz_today, 'BLITZ-игр сегодня')}{card(d.blitz_total, 'BLITZ-игр всего')}{card(d.ls_issued, 'LS выдано всего')}{card(d.orders_new, 'Новых заказов')}
            </div>
            <div className="card mb">
              <h3 style={{ marginTop: 0 }}>Активность за 14 дней</h3>
              <div className="adm-bars">
                {d.days.map((x) => (
                  <div key={x.d} className="adm-bar" title={`${x.d}: практика ${x.learn}, BLITZ ${x.blitz}, новых ${x.new}`}>
                    <div className="adm-col"><i className="b" style={{ height: `${(x.blitz / max) * 100}%` }} /><i className="l" style={{ height: `${(x.learn / max) * 100}%` }} /></div>
                    <span>{x.d.slice(0, 2)}</span>
                  </div>
                ))}
              </div>
              <p className="muted small">Синий — практика и тесты, жёлтый — CORE BLITZ.</p>
            </div>
            <div className="card">
              <h3 style={{ marginTop: 0 }}>Пользователи по уровням</h3>
              {d.levels.map((l) => <div key={l.level} className="row between" style={{ padding: '4px 0' }}><span>{l.level}</span><b>{l.n}</b></div>)}
            </div>
          </>
        );
      }}
    </Async>
  );
}

export function Feed({ onUser }) {
  const [kind, setKind] = useState('');
  const state = useAsync(() => rpc('admin_feed', { p_limit: 200 }), []);
  const kinds = [['', 'Все'], ['learn', '📘 Учёба'], ['blitz', '⚡ BLITZ'], ['entry', '🧪 Тесты'], ['ls', '🪙 LS'], ['order', '🎁 Заказы'], ['signup', '🆕 Новые']];
  return (
    <>
      <div className="row wrap mb" style={{ gap: 8 }}>{kinds.map(([k, l]) => <button key={k} type="button" className={`chip ${kind === k ? 'chip-on' : ''}`} onClick={() => setKind(k)}>{l}</button>)}
        <button type="button" className="btn btn-sm btn-ghost" onClick={state.reload}>Обновить</button></div>
      <Async state={state} empty={<Empty icon="clock" title="Событий пока нет" />}>
        {(rows) => (
          <div className="card">
            {rows.filter((r) => !kind || r.kind === kind).map((r, i) => (
              <div key={i} className="adm-ev">
                <span>{KIND[r.kind]}</span>
                <button type="button" className="link-btn" onClick={() => onUser(r.uid)}>{r.name}{r.nickname ? ` @${r.nickname}` : ''}</button>
                <span className="grow">{r.text}</span>
                <span className="muted small">{dt(r.at)}</span>
              </div>
            ))}
          </div>
        )}
      </Async>
    </>
  );
}

function AnswerList({ list }) {
  if (!list?.length) return <p className="muted small">Ответы не записаны (игра сыграна до обновления).</p>;
  return list.map((a, i) => (
    <div key={i} className="adm-ans"><span>{a.ok ? '✅' : '❌'}</span><span className="grow">{a.q}<br /><span className="muted small">Ответ игрока: {show(a.given)}{a.ok ? '' : ` · верно: ${show(a.right)}`}</span></span></div>
  ));
}

export function BlitzGames() {
  const [open, setOpen] = useState(null);
  const state = useAsync(() => rpc('admin_blitz_games', { p_limit: 60 }), []);
  return (
    <Async state={state} empty={<Empty icon="trophy" title="Игр пока не было" />}>
      {(rows) => rows.map((g) => (
        <div key={g.id} className="card mb">
          <div className="row between"><b>{g.level} · {dt(g.at)}</b><span className="muted small">{g.status}</span></div>
          {g.players.map((p, i) => (
            <div key={i}>
              <button type="button" className="adm-pl" onClick={() => setOpen(open === `${g.id}${i}` ? null : `${g.id}${i}`)}>
                <span>{p.place ? ['🥇', '🥈', '🥉'][p.place - 1] : '·'}</span>
                <b className="grow" style={{ textAlign: 'left' }}>{p.name}{p.bot ? ' 🤖' : ''}</b>
                <span>{p.score ?? '—'}/10</span><span className="muted small">{p.elapsed ? `${Math.round(p.elapsed)} с` : ''}</span>{p.reward ? <span>+{p.reward} LS</span> : null}
              </button>
              {open === `${g.id}${i}` && (p.bot ? <p className="muted small">Соперник-бот: результат смоделирован.</p> : <AnswerList list={p.answers} />)}
            </div>
          ))}
        </div>
      ))}
    </Async>
  );
}

export function UserDetail({ id, onClose }) {
  const [tab, setTab] = useState('progress');
  const state = useAsync(() => rpc('admin_user_detail', { p_user: id }), [id]);
  const tabs = [['progress', 'Темы'], ['attempts', 'Попытки'], ['mistakes', 'Ошибки'], ['blitz', 'BLITZ'], ['ls', 'LS'], ['orders', 'Заказы']];
  return (
    <Modal title="Карточка игрока" onClose={onClose} wide>
      <Async state={state}>
        {(d) => {
          const p = d.profile || {};
          return (
            <>
              <div className="adm-head">
                <b style={{ fontSize: '1.15rem' }}>{p.name} {p.nickname ? <span className="muted">@{p.nickname}</span> : null}</b>
                <div className="muted small">{d.email || '—'} · Telegram: {p.telegram_username ? `@${p.telegram_username}` : p.telegram_chat_id ? 'подключён' : 'нет'} · с {dt(p.created_at)} · был(а) {dt(p.last_active_at)}</div>
                <div className="row wrap" style={{ gap: 8, marginTop: 8 }}>
                  <span className="chip">Уровень {p.current_level_id}</span><span className="chip">Открыты: {d.levels.join(', ') || 1}</span>
                  <span className="chip">LS {p.ls_balance} (всего {p.ls_total})</span><span className="chip">Тем: {d.topics_done}</span>
                  <span className="chip">Слов: {d.words_learned}</span><span className="chip">Друзей: {d.friends}</span>
                </div>
              </div>
              <div className="tabs mb mt">{tabs.map(([k, l]) => <button key={k} className={`tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>)}</div>
              {tab === 'progress' && (d.progress.length ? d.progress.map((x, i) => <div key={i} className="adm-ev"><span>{x.done ? '✅' : '⏳'}</span><span className="grow">{x.title} <span className="muted small">· L{x.level} · {x.section}</span></span><b>{x.best}%</b><span className="muted small">{x.attempts} поп. · {dt(x.at)}</span></div>) : <p className="muted">Тем не начато.</p>)}
              {tab === 'attempts' && (<>
                {d.entry.map((e, i) => <div key={`e${i}`} className="adm-ev"><span>🧪</span><span className="grow">Вступительный, уровень {e.level_id}: {e.score}/{e.total} {e.passed ? '✓' : '✗'}</span><span className="muted small">{dt(e.created_at)}</span></div>)}
                {d.attempts.map((a, i) => <div key={i} className="adm-ev"><span>📘</span><span className="grow">{a.title || '—'} <span className="muted small">· {a.kind}</span></span><b>{a.score}/{a.total} ({a.percent}%)</b><span className="muted small">{dt(a.at)}</span></div>)}
                {!d.attempts.length && !d.entry.length && <p className="muted">Попыток нет.</p>}</>)}
              {tab === 'mistakes' && (d.mistakes.length ? d.mistakes.map((m, i) => <div key={i} className="adm-ans"><span>❌</span><span className="grow">{m.prompt}<br /><span className="muted small">{m.type} · верный ответ: {show(m.data?.options && typeof m.answer === 'number' ? m.data.options[m.answer] : m.answer)} · {dt(m.at)}</span></span></div>) : <p className="muted">Ошибок нет.</p>)}
              {tab === 'blitz' && (d.blitz.length ? d.blitz.map((b, i) => (
                <details key={i} className="adm-det"><summary>{['🥇', '🥈', '🥉'][b.place - 1] || '·'} {b.place} место · {b.score}/10 · {Math.round(b.elapsed)} с · +{b.reward} LS · {dt(b.at)}</summary><AnswerList list={b.answers} /></details>
              )) : <p className="muted">В BLITZ не играл(а).</p>)}
              {tab === 'ls' && (d.ledger.length ? d.ledger.map((l, i) => <div key={i} className="adm-ev"><b style={{ minWidth: 50 }}>{l.amount > 0 ? '+' : ''}{l.amount}</b><span className="grow">{l.reason}</span><span className="muted small">{dt(l.at)}</span></div>) : <p className="muted">Операций нет.</p>)}
              {tab === 'orders' && (d.orders.length ? d.orders.map((o, i) => <div key={i} className="adm-ev"><span>🎁</span><span className="grow">{o.item} · {o.price} LS</span><span className="badge badge-gray">{o.status}</span><span className="muted small">{dt(o.at)}</span></div>) : <p className="muted">Заказов нет.</p>)}
            </>
          );
        }}
      </Async>
    </Modal>
  );
}
