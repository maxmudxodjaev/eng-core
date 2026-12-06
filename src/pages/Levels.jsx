import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { loadTopicsWithProgress, levelProgress } from '../lib/data.js';
import { Async, Icon, Progress } from '../components/ui.jsx';

export default function Levels() {
  useTitle('Уровни');
  const { user, levels, unlocked } = useAuth();
  const state = useAsync(async () => {
    const [tp, entries] = await Promise.all([
      loadTopicsWithProgress(user.id),
      q(supabase.from('entry_attempts').select('level_id,percent,passed').eq('user_id', user.id)),
    ]);
    return { ...tp, entries };
  }, [user.id]);

  return (
    <>
      <div className="page-head">
        <div><h1>Уровни</h1><p className="muted">Выберите любой уровень. Закрытый открывается вступительным тестом (20–25 вопросов, проходной балл 70%) — предыдущие проходить не нужно.</p></div>
      </div>
      <Async state={state}>
        {(d) => (
          <div className="grid grid-2 stagger">
            {levels.map((l) => {
              const open = unlocked.includes(l.id);
              const p = levelProgress(d.topics, d.progress, l.id);
              const tries = d.entries.filter((e) => e.level_id === l.id);
              const best = tries.reduce((m, e) => Math.max(m, e.percent), 0);
              return (
                <div key={l.id} className={`card level-card card-hover ${open ? '' : 'locked'}`} style={{ '--c': l.color }}>
                  <div className="row gap">
                    <div className="level-num">{open ? l.id : <Icon name="lock" size={20} />}</div>
                    <div className="grow"><h3 style={{ margin: 0 }}>{l.title}</h3><span className="cefr">{l.cefr}</span></div>
                    {open ? <span className="badge badge-green"><Icon name="unlock" size={14} />Открыт</span> : <span className="badge badge-gray"><Icon name="lock" size={14} />Закрыт</span>}
                  </div>
                  <p className="muted" style={{ margin: '14px 0' }}>{l.description}</p>
                  {open ? (
                    <>
                      <div className="row gap"><Progress value={p.percent} color={l.color} /><b className="small">{p.percent}%</b></div>
                      <div className="row between mt"><span className="small muted">Пройдено {p.done} из {p.total} тем</span><Link className="btn btn-primary btn-sm" to={`/levels/${l.slug}`}>{p.done ? 'Продолжить' : 'Начать'}<Icon name="arrow" size={16} /></Link></div>
                    </>
                  ) : (
                    <div className="row between wrap gap">
                      <span className="small muted">{tries.length ? `Попыток: ${tries.length}, лучший результат ${best}% (нужно 70%)` : 'Нужен вступительный тест'}</span>
                      <Link className="btn btn-soft btn-sm" to={`/entry/${l.id}`}>Пройти тест<Icon name="arrow" size={16} /></Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </Async>
    </>
  );
}
