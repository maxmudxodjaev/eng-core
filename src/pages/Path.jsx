import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase } from '../lib/supabase.js';
import { loadTopicsWithProgress, coreTopics, levelProgress } from '../lib/data.js';
import { SECTION_ICON, SECTION_LABEL } from '../lib/grade.js';
import { Async, Empty, Icon, Progress, useToast } from '../components/ui.jsx';

const W = 320; const AMP = 70; const GAP = 132; const BANNER = 76; const CHEST_EVERY = 5; const CHEST_LS = 5;

function Chest({ state }) {
  const open = state === 'claimed';
  return (
    <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
      <rect x="8" y="26" width="48" height="28" rx="4" fill={open ? '#8b6a2b' : '#c98a1c'} />
      <rect x="8" y="26" width="48" height="8" fill="#f2c94c" />
      <path d={open ? 'M8 26 L14 8 H50 L56 26 Z' : 'M8 26 C8 14 18 10 32 10 C46 10 56 14 56 26 Z'} fill={open ? '#e0a63a' : '#f2c94c'} />
      <rect x="28" y="30" width="8" height="12" rx="2" fill="#7a4e08" />
      {open && <g fill="#fff"><circle cx="22" cy="16" r="2" /><circle cx="42" cy="14" r="2.4" /><circle cx="32" cy="12" r="1.6" /></g>}
    </svg>
  );
}

export default function Path() {
  useTitle('Путь');
  const { user, profile, levels, unlocked, refresh } = useAuth();
  const toast = useToast();
  const [params, setParams] = useSearchParams();
  const [busy, setBusy] = useState('');
  const openLevels = levels.filter((l) => unlocked.includes(l.id));
  const wanted = Number(params.get('level')) || profile.current_level_id || 1;
  const level = openLevels.find((l) => l.id === wanted) || openLevels[0] || levels[0];

  const state = useAsync(async () => {
    const tp = await loadTopicsWithProgress(user.id);
    const { data } = await supabase.from('ls_ledger').select('ref').eq('user_id', user.id).like('ref', 'chest:%');
    return { ...tp, claimed: new Set((data || []).map((r) => r.ref)) };
  }, [user.id]);

  const claim = async (idx) => {
    setBusy(`c${idx}`);
    const { data, error } = await supabase.rpc('claim_chest', { p_level: level.id, p_idx: idx });
    setBusy('');
    if (error) { toast(error.message, 'err'); return; }
    toast(`🎁 Сундук открыт: +${data} LS!`); refresh(); state.reload();
  };

  const layout = useMemo(() => {
    if (!state.data || !level) return null;
    const { topics, progress, claimed } = state.data;
    const list = coreTopics(topics, level.id);
    const curIdx = list.findIndex((t) => !progress[t.id]?.completed);
    const items = []; let y = 56; let n = 0; let lastSection = null;
    const place = (it) => { it.n = n; it.x = W / 2 + Math.sin(n * 0.9) * AMP; it.y = y; n += 1; y += GAP; items.push(it); };
    list.forEach((t, i) => {
      if (t.section !== lastSection) { items.push({ kind: 'banner', section: t.section, y: y - 34 }); y += BANNER - 30; lastSection = t.section; }
      const done = !!progress[t.id]?.completed;
      place({ kind: 'topic', t, i, done, cur: i === curIdx, locked: curIdx !== -1 && i > curIdx, pct: progress[t.id]?.best_percent || 0 });
      if ((i + 1) % CHEST_EVERY === 0) {
        const idx = (i + 1) / CHEST_EVERY;
        const isClaimed = claimed.has(`chest:${level.id}:${idx}`);
        const ready = list.slice(0, i + 1).every((x) => progress[x.id]?.completed);
        place({ kind: 'chest', idx, st: isClaimed ? 'claimed' : ready ? 'ready' : 'locked' });
      }
    });
    return { list, items, height: y + 20, curIdx, next: list[curIdx], p: levelProgress(topics, progress, level.id) };
  }, [state.data, level]);

  const nodes = layout?.items.filter((i) => i.kind !== 'banner') || [];
  const d = nodes.reduce((acc, it, k) => {
    if (!k) return `M${it.x} ${it.y}`;
    const p = nodes[k - 1]; const my = (p.y + it.y) / 2;
    return `${acc} C${p.x} ${my} ${it.x} ${my} ${it.x} ${it.y}`;
  }, '');

  return (
    <>
      <div className="page-head">
        <div><h1>Ваш путь</h1><p className="muted">Проходите темы по порядку, открывайте сундуки и копите LS.</p></div>
        <Link to="/levels" className="btn btn-ghost btn-sm">Все уровни</Link>
      </div>
      <div className="row wrap mb" style={{ gap: 8 }}>
        {openLevels.map((l) => <button key={l.id} type="button" className={`chip ${level.id === l.id ? 'chip-on' : ''}`} onClick={() => setParams({ level: l.id })}>{l.title}</button>)}
      </div>
      <Async state={state}>
        {() => (layout && layout.list.length === 0
          ? <Empty icon="layers" title="В этом уровне пока нет тем" text="Выберите другой уровень." />
          : (
            <div className="path-panel">
              <div className="path-head" style={{ '--c': level.color }}>
                <div>
                  <span className="path-kicker">{level.title} · {level.cefr}</span>
                  <h2>{layout.next ? layout.next.title : 'Уровень пройден! 🎉'}</h2>
                  <span className="path-sub">{layout.next ? `Тема дня · ${SECTION_LABEL[layout.next.section]}` : 'Выберите следующий уровень'}</span>
                </div>
                <div className="path-pct"><b>{layout.p.percent}%</b><Progress value={layout.p.percent} height={6} /></div>
              </div>
              <div className="path-wrap" style={{ width: W, height: layout.height }}>
                <svg className="path-line" width={W} height={layout.height}><path d={d} fill="none" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 14" /></svg>
                {layout.items.map((it, k) => {
                  if (it.kind === 'banner') return <div key={`b${k}`} className="p-banner" style={{ top: it.y }}><span>{SECTION_LABEL[it.section]}</span></div>;
                  const pos = { left: it.x - 38, top: it.y - 38 };
                  if (it.kind === 'chest') {
                    return (
                      <div key={`c${it.idx}`} className="p-item" style={pos}>
                        <button type="button" className={`p-node p-chest ${it.st}`} disabled={it.st !== 'ready' || busy === `c${it.idx}`} onClick={() => claim(it.idx)} aria-label="Сундук">
                          <Chest state={it.st} />
                        </button>
                        <div className="p-label">{it.st === 'claimed' ? 'Открыт' : it.st === 'ready' ? `Заберите +${CHEST_LS} LS` : `Награда ${CHEST_LS} LS`}</div>
                        {it.st === 'ready' && <div className="p-bubble">ОТКРЫТЬ</div>}
                      </div>
                    );
                  }
                  const t = it.t; const stars = it.pct >= 90 ? 3 : it.pct >= 80 ? 2 : 1;
                  const cls = it.done ? 'done' : it.cur ? 'cur' : it.locked ? 'lock' : 'open';
                  const inner = it.done ? <Icon name="check" size={32} /> : it.locked ? <Icon name="lock" size={28} /> : <Icon name={SECTION_ICON[t.section] || 'book'} size={30} />;
                  return (
                    <div key={t.id} className="p-item" style={pos}>
                      {it.locked
                        ? <button type="button" className={`p-node ${cls}`} onClick={() => toast('Сначала пройдите предыдущую тему', 'err')} aria-label={t.title}>{inner}</button>
                        : <Link to={`/topic/${t.id}`} className={`p-node ${cls}`} style={{ '--c': level.color }} aria-label={t.title}>{inner}</Link>}
                      {it.cur && <div className="p-bubble">НАЧАТЬ</div>}
                      <div className="p-label">{t.title}</div>
                      {it.done && <div className="p-stars" aria-label={`${stars} из 3`}>{[1, 2, 3].map((s) => <Icon key={s} name="star" size={14} className={s <= stars ? 'on' : ''} />)}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
      </Async>
    </>
  );
}
