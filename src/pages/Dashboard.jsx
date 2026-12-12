import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { loadTopicsWithProgress, coreTopics, levelProgress } from '../lib/data.js';
import { SECTION_LABEL } from '../lib/grade.js';
import { Async, Icon, Progress, Empty } from '../components/ui.jsx';
import LsCoin from '../components/LsCoin.jsx';

export default function Dashboard() {
  useTitle('Личный кабинет');
  const { profile, user, levels, unlocked } = useAuth();
  const state = useAsync(async () => {
    const [tp, solved, words, entries, attempts] = await Promise.all([
      loadTopicsWithProgress(user.id),
      q(supabase.from('exercise_results').select('exercise_id', { count: 'exact', head: false }).eq('user_id', user.id).eq('correct', true)),
      q(supabase.from('user_words').select('word_id').eq('user_id', user.id).eq('learned', true)),
      q(supabase.from('entry_attempts').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(5)),
      q(supabase.from('attempts').select('*, topics(title)').eq('user_id', user.id).order('created_at', { ascending: false }).limit(6)),
    ]);
    return { ...tp, solved: solved.length, words: words.length, entries, attempts };
  }, [user.id]);

  return (
    <Async state={state}>
      {(d) => {
        const lvl = levels.find((l) => l.id === (profile.current_level_id || 1)) || levels[0];
        const lp = levelProgress(d.topics, d.progress, lvl.id);
        const next = coreTopics(d.topics, lvl.id).find((t) => !d.progress[t.id]?.completed);
        const allCore = d.topics.filter((t) => unlocked.includes(t.level_id) && t.section !== 'ielts_reading' && t.section !== 'ielts_listening');
        const doneAll = allCore.filter((t) => d.progress[t.id]?.completed).length;
        const overall = allCore.length ? Math.round((doneAll * 100) / allCore.length) : 0;
        return (
          <div className="stagger">
            <div className="card hero-card">
              <div className="row between wrap gap-lg" style={{ position: 'relative', zIndex: 1 }}>
                <div className="grow" style={{ minWidth: 240 }}>
                  <span className="badge" style={{ background: 'rgba(255,255,255,.2)', color: '#fff' }}>{lvl.title} · {lvl.cefr}</span>
                  <h1 style={{ marginTop: 12 }}>Привет, {profile.name}! 👋</h1>
                  <p>{next ? `Следующий шаг: ${SECTION_LABEL[next.section]} — ${next.title}` : 'Вы прошли все темы уровня. Выберите следующий!'}</p>
                  <div className="row gap" style={{ maxWidth: 420 }}><Progress value={lp.percent} /><b>{lp.percent}%</b></div>
                </div>
                {next
                  ? <Link className="btn btn-primary btn-lg" to={`/topic/${next.id}`}>Продолжить обучение<Icon name="arrow" size={18} /></Link>
                  : <Link className="btn btn-primary btn-lg" to="/levels">Выбрать уровень<Icon name="arrow" size={18} /></Link>}
              </div>
            </div>

            <div className="grid grid-4 mt">
              {[
                ['target', overall + '%', 'Общий прогресс'],
                ['check', doneAll, 'Пройдено тем'],
                ['puzzle', d.solved, 'Решено заданий'],
                ['book', d.words, 'Выучено слов'],
              ].map(([i, v, l]) => <div className="card stat" key={l}><div className="ico"><Icon name={i} /></div><b>{v}</b><span>{l}</span></div>)}
            </div>

            <div className="grid grid-2 mt">
              <Link to="/shop" className="card card-hover row gap">
                <LsCoin size={44} />
                <div className="grow"><h3 style={{ margin: 0 }}>{profile.ls_balance ?? 0} LS</h3><span className="small muted">Решайте задания и меняйте LS на подарки</span></div><Icon name="arrow" />
              </Link>
              <Link to="/friends" className="card card-hover row gap">
                <div className="level-num"><Icon name="users" /></div>
                <div className="grow"><h3 style={{ margin: 0 }}>Друзья</h3><span className="small muted">Ваш ник: @{profile.nickname}</span></div><Icon name="arrow" />
              </Link>
            </div>

            <Link to="/plan" className="card card-hover row gap mt" style={{ background: 'var(--blue-50)' }}>
              <div className="level-num"><Icon name="clock" /></div>
              <div className="grow"><h3 style={{ margin: 0 }}>План обучения</h3><span className="small muted">Слова каждый день и грамматика через день — урок приходит в Telegram</span></div><Icon name="arrow" />
            </Link>

            <div className="grid grid-2 mt">
              <div className="card">
                <div className="row between mb"><h3 style={{ margin: 0 }}>Уровни</h3><Link to="/levels" className="small">Все уровни →</Link></div>
                <div className="col" style={{ gap: 14 }}>
                  {levels.map((l) => {
                    const p = levelProgress(d.topics, d.progress, l.id);
                    const open = unlocked.includes(l.id);
                    return (
                      <Link key={l.id} to={`/levels/${l.slug}`} className="row gap" style={{ color: 'inherit' }}>
                        <div className="level-num" style={{ '--c': l.color, width: 36, height: 36, fontSize: '.9rem' }}>{open ? l.id : <Icon name="lock" size={16} />}</div>
                        <div className="grow"><div className="row between"><b>{l.title}</b><span className="small muted">{open ? `${p.done}/${p.total}` : 'закрыт'}</span></div><Progress value={open ? p.percent : 0} color={l.color} height={6} /></div>
                      </Link>
                    );
                  })}
                </div>
              </div>
              <div className="card">
                <h3>Результаты тестов</h3>
                {d.entries.length === 0 && d.attempts.length === 0 ? (
                  <Empty icon="chart" title="Пока нет результатов" text="Пройдите практику или вступительный тест — результаты появятся здесь." />
                ) : (
                  <div className="col" style={{ gap: 10 }}>
                    {d.entries.map((e) => (
                      <div className="row between gap" key={e.id}>
                        <span className="grow">Вступительный тест · {levels.find((l) => l.id === e.level_id)?.title}</span>
                        <span className={`badge ${e.passed ? 'badge-green' : 'badge-red'}`}>{e.percent}% {e.passed ? '✓' : '✗'}</span>
                      </div>
                    ))}
                    {d.attempts.map((a) => (
                      <div className="row between gap" key={a.id}>
                        <span className="grow" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.kind === 'final' ? '🏆 ' : ''}{a.topics?.title || 'Практика'}</span>
                        <span className={`badge ${a.percent >= 70 ? 'badge-green' : 'badge-amber'}`}>{a.percent}%</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      }}
    </Async>
  );
}
