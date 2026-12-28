import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase } from '../lib/supabase.js';
import { haptic } from '../lib/tg.js';
import { Icon, Spinner, useToast } from '../components/ui.jsx';
import LsCoin from '../components/LsCoin.jsx';
import { THEMES, themeOf } from '../lib/blitz.js';

const DURATION = 120;
const MEDAL = ['🥇', '🥈', '🥉'];
const PLACE_LS = { 1: 15, 2: 8, 3: 4 };
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;

function Board({ days, setDays }) {
  const state = useAsync(async () => {
    const { data, error } = await supabase.rpc('blitz_leaderboard', { p_days: days });
    if (error) throw error;
    return data || [];
  }, [days]);
  return (
    <div className="card blitz-board">
      <div className="row between mb" style={{ gap: 8 }}>
        <h3 style={{ margin: 0 }}>Таблица лидеров</h3>
        <div className="row" style={{ gap: 6 }}>
          <button type="button" className={`chip ${days === 7 ? 'chip-on' : ''}`} onClick={() => setDays(7)}>Неделя</button>
          <button type="button" className={`chip ${days === null ? 'chip-on' : ''}`} onClick={() => setDays(null)}>Всё время</button>
        </div>
      </div>
      {state.loading && <Spinner />}
      {state.error && <p className="muted small">Не удалось загрузить. Выполнен ли update-4.sql?</p>}
      {state.data && !state.data.length && <p className="muted">Пока никого нет. Сыграйте первым!</p>}
      {state.data && state.data.map((r, i) => (
        <div key={`${r.name}${i}`} className={`blitz-row ${r.me ? 'me' : ''}`}>
          <span className="blitz-rank">{MEDAL[i] || i + 1}</span>
          <span className="grow">
            <b>{r.name}</b>
            <span className="blitz-lvl" style={{ '--c': r.color }}>{r.level}</span>
          </span>
          <span className="small muted">{r.wins} 🏆 · {r.games} игр</span>
          <b className="blitz-pts">{r.points}</b>
        </div>
      ))}
    </div>
  );
}

export default function Blitz() {
  useTitle('CORE BLITZ');
  const { profile, refresh } = useAuth();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [phase, setPhase] = useState('home'); // home | search | play | result
  const [theme, setTheme] = useState('mix');
  const [friendWait, setFriendWait] = useState(false);
  const [days, setDays] = useState(7);
  const [match, setMatch] = useState(null);
  const [players, setPlayers] = useState([]);
  const [qs, setQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(DURATION);
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const answers = useRef([]);
  const endAt = useRef(0);
  const sent = useRef(false);
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);

  const search = async (existing, th = theme) => {
    setPhase('search'); setPlayers([]); setResult(null); setFriendWait(!!existing);
    let m = existing;
    if (!m) {
      const { data, error } = await supabase.rpc('blitz_join', { p_theme: th });
      if (error) { toast(error.message, 'err'); setPhase('home'); return; }
      m = data;
    }
    setMatch(m);
    const t0 = Date.now();
    const poll = async () => {
      if (!alive.current) return;
      const { data: st, error: e2 } = await supabase.rpc('blitz_state', { p_match: m });
      if (e2) { toast(e2.message, 'err'); setPhase('home'); return; }
      setPlayers(st.players || []);
      if (st.friend) setFriendWait(true);
      if (st.status === 'cancelled') { toast('Друг не принял приглашение', 'err'); setPhase('home'); return; }
      if (st.status === 'running') {
        const { data: q, error: e3 } = await supabase.rpc('blitz_questions', { p_match: m });
        if (e3 || !q?.length) { toast('Не хватает заданий для игры', 'err'); setPhase('home'); return; }
        const gone = Math.max(0, (Date.parse(st.now) - Date.parse(st.started_at)) / 1000);
        endAt.current = Date.now() + (DURATION - gone) * 1000;
        answers.current = []; sent.current = false;
        setQs(q); setIdx(0); setText(''); setLeft(DURATION - gone);
        setTimeout(() => alive.current && setPhase('play'), Math.max(0, 1200 - (Date.now() - t0 - 2500)));
        return;
      }
      setTimeout(poll, st.friend ? 1500 : 800);
    };
    poll();
  };
  const cancelWait = async () => {
    if (match) await supabase.rpc('blitz_cancel', { p_match: match });
    alive.current = false; setPhase('home');
    setTimeout(() => { alive.current = true; }, 50);
  };

  // Вход по приглашению друга: /blitz?match=<id>
  useEffect(() => {
    const m = params.get('match');
    if (m && phase === 'home') { setParams({}, { replace: true }); search(m); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const finish = async () => {
    if (sent.current) return;
    sent.current = true;
    const { data, error } = await supabase.rpc('blitz_submit', { p_match: match, p_answers: answers.current });
    if (error) { toast(error.message, 'err'); setPhase('home'); return; }
    setResult(data); setPhase('result'); refresh();
    haptic?.(data.place === 1 ? 'success' : 'light');
  };

  useEffect(() => {
    if (phase !== 'play') return undefined;
    const t = setInterval(() => {
      const l = (endAt.current - Date.now()) / 1000;
      setLeft(l);
      if (l <= 0) { clearInterval(t); finish(); }
    }, 250);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const answer = (a) => {
    const q = qs[idx];
    answers.current = [...answers.current, { id: q.id, a }];
    haptic?.('light');
    if (idx + 1 >= qs.length) { finish(); return; }
    setIdx(idx + 1); setText('');
  };

  if (phase === 'search') {
    return (
      <div className="blitz-stage">
        <div className="blitz-radar"><Icon name="sparkles" size={34} /></div>
        <h2>{friendWait ? 'Ждём друга…' : 'Ищем соперников…'}</h2>
        <p className="muted">{friendWait ? 'Игра начнётся, как только друг примет приглашение' : 'Обычно это занимает 2–3 секунды'}</p>
        <div className="blitz-lobby">
          {[0, 1, 2].map((i) => {
            const p = players[i];
            return <div key={i} className={`blitz-slot ${p ? 'on' : ''}`}>{p ? <><b>{p.name}</b><span style={{ '--c': p.color }} className="blitz-lvl">{p.level}</span></> : <span className="muted">…</span>}</div>;
          })}
        </div>
        {friendWait && <button className="btn btn-ghost btn-sm" onClick={cancelWait}>Отменить</button>}
      </div>
    );
  }

  if (phase === 'play' && qs[idx]) {
    const q = qs[idx];
    const opts = q.type === 'tf' ? (q.data?.options || ['True', 'False']) : q.data?.options || [];
    return (
      <div className="blitz-play">
        <div className="blitz-top">
          <span className="chip chip-on">{idx + 1} / {qs.length}</span>
          <span className={`blitz-timer ${left < 20 ? 'hot' : ''}`}><Icon name="clock" size={18} />{fmt(left)}</span>
        </div>
        <div className="blitz-bar"><i style={{ width: `${Math.max(0, (left / DURATION) * 100)}%` }} /></div>
        <div className="card blitz-q">
          <h2>{q.prompt}</h2>
          {q.type === 'fill' ? (
            <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) answer(text.trim()); }} className="stack">
              {q.data?.hint && <p className="muted small">Подсказка: {q.data.hint}</p>}
              <input className="input" autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="Впишите слово" autoCapitalize="none" autoComplete="off" />
              <button className="btn btn-primary" disabled={!text.trim()}>Ответить<Icon name="arrow" size={18} /></button>
              <button type="button" className="link-btn small" onClick={() => answer('')}>Пропустить</button>
            </form>
          ) : (
            <div className="stack">
              {opts.map((o, i) => <button key={i} type="button" className="blitz-opt" onClick={() => answer(o)}>{o}</button>)}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === 'result' && result) {
    const p = result.place;
    return (
      <div className="blitz-stage">
        <div className="blitz-medal">{MEDAL[p - 1] || '🎖️'}</div>
        <h2>{p} место · {result.score} из {result.total}</h2>
        <p className="muted">Время: {Math.round(result.elapsed)} сек</p>
        {result.reward > 0
          ? <div className="ls-chip big"><LsCoin size={24} /><b>+{result.reward} LS</b></div>
          : <p className="muted small">Дневной лимит LS за BLITZ достигнут (100). Играть можно дальше!</p>}
        <div className="card blitz-board" style={{ width: '100%', maxWidth: 420 }}>
          {(result.standings || []).map((r, i) => (
            <div key={i} className={`blitz-row ${r.me ? 'me' : ''}`}>
              <span className="blitz-rank">{MEDAL[i] || i + 1}</span>
              <span className="grow"><b>{r.name}</b></span>
              <span className="small muted">{r.score}/{result.total}</span>
            </div>
          ))}
        </div>
        <div className="row" style={{ gap: 10 }}>
          <button className="btn btn-primary" onClick={() => search(undefined)}>Играть ещё<Icon name="refresh" size={18} /></button>
          <button className="btn btn-ghost" onClick={() => setPhase('home')}>К таблице</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="blitz-hero">
        <div>
          <span className="path-kicker">Мини-игра</span>
          <h1>CORE BLITZ</h1>
          <p>10 вопросов за 2 минуты против двух соперников. Призовые места: 🥇 {PLACE_LS[1]} LS · 🥈 {PLACE_LS[2]} LS · 🥉 {PLACE_LS[3]} LS.</p>
          <div className="blitz-themes">
            {THEMES.map((t) => <button key={t.id} type="button" className={`chip ${theme === t.id ? 'chip-on' : ''}`} onClick={() => setTheme(t.id)}>{t.icon} {t.title}</button>)}
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => search(undefined)}>Играть: {themeOf(theme).title}<Icon name="arrow" size={20} /></button>
          <p className="small" style={{ opacity: .7, marginTop: 10 }}>До 100 LS в день. В матче могут участвовать тренировочные соперники.</p>
        </div>
      </div>
      <Board days={days} setDays={setDays} />
    </>
  );
}
