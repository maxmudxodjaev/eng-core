import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { bandFromPercent } from '../lib/grade.js';
import { Async, Empty, Icon, Progress } from '../components/ui.jsx';

const TABS = [
  ['overview', 'Статистика'], ['reading', 'Reading'], ['listening', 'Listening'], ['writing', 'Writing'], ['speaking', 'Speaking'], ['grammar', 'Grammar'], ['vocabulary', 'Vocabulary'],
];
const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
const fmt = (n) => (n == null ? '—' : (Math.round(n * 2) / 2).toFixed(1));

export default function Ielts() {
  useTitle('IELTS');
  const { user, unlocked, levels } = useAuth();
  const [tab, setTab] = useState('overview');
  const lvl = levels.find((l) => l.id === 7);
  const open = unlocked.includes(7);

  const state = useAsync(async () => {
    if (!open) return null;
    const [topics, tasks, progress, attempts, subs] = await Promise.all([
      q(supabase.from('topics').select('id,section,title,summary,slug,position').eq('level_id', 7).order('position')),
      q(supabase.from('ielts_tasks').select('*').order('position')),
      q(supabase.from('topic_progress').select('*').eq('user_id', user.id)),
      q(supabase.from('attempts').select('*, topics(section,title)').eq('user_id', user.id).eq('kind', 'ielts').order('created_at', { ascending: false })),
      q(supabase.from('ielts_submissions').select('*').eq('user_id', user.id).order('created_at', { ascending: false })),
    ]);
    return { topics, tasks, pm: Object.fromEntries(progress.map((p) => [p.topic_id, p])), attempts, subs };
  }, [open, user.id]);

  if (!open) {
    return <Empty icon="lock" title="IELTS закрыт" text="Раздел открывается после вступительного теста уровня IELTS (20–25 вопросов, 70%)." action={<Link className="btn btn-primary mt" to="/entry/7">Пройти вступительный тест</Link>} />;
  }

  return (
    <>
      <div className="page-head">
        <div><h1>IELTS</h1><p className="muted">Reading, Listening, Writing, Speaking, Grammar и Vocabulary. Баллы band — ориентировочные.</p></div>
        <Link className="btn btn-ghost" to={`/levels/${lvl?.slug || 'ielts'}`}>Уровень IELTS целиком<Icon name="arrow" size={18} /></Link>
      </div>
      <div className="tabs mb">{TABS.map(([k, l]) => <button key={k} className={`tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>)}</div>
      <Async state={state}>
        {(d) => {
          const bySection = (s) => d.attempts.filter((a) => a.topics?.section === s);
          const readBands = bySection('ielts_reading').map((a) => bandFromPercent(a.percent));
          const listBands = bySection('ielts_listening').map((a) => bandFromPercent(a.percent));
          const wBands = d.subs.filter((s) => s.section === 'writing' && s.band).map((s) => Number(s.band));
          const sBands = d.subs.filter((s) => s.section === 'speaking' && s.band).map((s) => Number(s.band));
          const all = [...readBands, ...listBands, ...wBands, ...sBands];
          const overall = avg([avg(readBands), avg(listBands), avg(wBands), avg(sBands)].filter((x) => x != null));

          if (tab === 'overview') {
            const rows = [['Reading', readBands, d.attempts.filter((a) => a.topics?.section === 'ielts_reading').length], ['Listening', listBands, bySection('ielts_listening').length], ['Writing', wBands, d.subs.filter((s) => s.section === 'writing').length], ['Speaking', sBands, d.subs.filter((s) => s.section === 'speaking').length]];
            return (
              <div className="grid grid-2 stagger">
                <div className="card"><span className="muted small">Ориентировочный Overall Band</span><div className="score-big" style={{ margin: '8px 0' }}>{fmt(overall)}</div><p className="muted small" style={{ margin: 0 }}>{all.length ? `На основе ${all.length} результатов` : 'Пройдите тренировочный тест или отправьте Writing/Speaking, чтобы увидеть оценку.'}</p></div>
                <div className="card">
                  <h3>По разделам</h3>
                  <div className="bars">
                    {rows.map(([n, b, c]) => <div className="bar-row" key={n}><span>{n}</span><Progress value={((avg(b) || 0) / 9) * 100} /><b>{fmt(avg(b))}</b></div>)}
                  </div>
                  <p className="small muted" style={{ marginBottom: 0, marginTop: 12 }}>Попыток: Reading {rows[0][2]}, Listening {rows[1][2]}, Writing {rows[2][2]}, Speaking {rows[3][2]}</p>
                </div>
                <div className="card" style={{ gridColumn: '1 / -1' }}>
                  <h3>Последние попытки</h3>
                  {d.attempts.length + d.subs.length === 0 ? <Empty icon="chart" title="Пока пусто" text="Начните с любого раздела выше." /> : (
                    <div className="col" style={{ gap: 10 }}>
                      {d.attempts.slice(0, 5).map((a) => <div className="row between gap" key={a.id}><span>{a.topics?.title}</span><span className="badge">{a.percent}% · band {fmt(bandFromPercent(a.percent))}</span></div>)}
                      {d.subs.slice(0, 5).map((s) => <div className="row between gap" key={s.id}><span>{s.title}</span><span className="badge">{s.section} · band {fmt(s.band)}</span></div>)}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          if (['reading', 'listening', 'grammar', 'vocabulary'].includes(tab)) {
            const sec = tab === 'reading' ? 'ielts_reading' : tab === 'listening' ? 'ielts_listening' : tab;
            const list = d.topics.filter((t) => t.section === sec);
            if (!list.length) return <Empty icon="file" title="Пока нет тестов" text="Администратор ещё не добавил материалы." />;
            return (
              <div className="stagger">
                {list.map((t) => {
                  const p = d.pm[t.id];
                  return (
                    <Link key={t.id} to={`/topic/${t.id}`} className="topic-row">
                      <div className={`topic-status ${p?.completed ? 'done' : p ? 'part' : ''}`}><Icon name="check" size={16} /></div>
                      <div className="grow"><b>{t.title}</b><div className="small muted">{t.summary}</div></div>
                      {p ? <span className="badge">{p.best_percent}% · band {fmt(bandFromPercent(p.best_percent))}</span> : <Icon name="arrow" size={18} />}
                    </Link>
                  );
                })}
              </div>
            );
          }

          const list = d.tasks.filter((t) => t.section === tab);
          if (!list.length) return <Empty icon="pen" title="Заданий пока нет" />;
          return (
            <div className="grid grid-2 stagger">
              {list.map((t) => {
                const mine = d.subs.filter((s) => s.task_id === t.id);
                const best = mine.reduce((m, s) => Math.max(m, Number(s.band) || 0), 0);
                return (
                  <Link to={`/ielts/task/${t.id}`} className="card card-hover" key={t.id}>
                    <div className="row between"><span className="badge">{t.part}</span>{mine.length > 0 && <span className="badge badge-green">band {fmt(best)}</span>}</div>
                    <h3 style={{ marginTop: 12 }}>{t.title}</h3>
                    <p className="muted small" style={{ margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{t.prompt}</p>
                  </Link>
                );
              })}
            </div>
          );
        }}
      </Async>
    </>
  );
}
