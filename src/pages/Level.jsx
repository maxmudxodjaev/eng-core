import { Link, Navigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { loadTopicsWithProgress, coreTopics, levelProgress } from '../lib/data.js';
import { SECTION_LABEL, SECTION_ICON, SECTION_ORDER } from '../lib/grade.js';
import { Async, Empty, Icon, Progress } from '../components/ui.jsx';

export default function Level() {
  const { slug } = useParams();
  const { user, levels, unlocked } = useAuth();
  const level = levels.find((l) => l.slug === slug);
  useTitle(level?.title);
  const state = useAsync(() => loadTopicsWithProgress(user.id), [user.id]);

  if (!level) return <Navigate to="/levels" replace />;
  if (!unlocked.includes(level.id)) {
    return <Empty icon="lock" title={`${level.title} закрыт`} text="Сдайте вступительный тест этого уровня, чтобы открыть его." action={<Link className="btn btn-primary mt" to={`/entry/${level.id}`}>Пройти вступительный тест</Link>} />;
  }

  return (
    <>
      <div className="crumbs"><Link to="/levels">Уровни</Link> / <span>{level.title}</span></div>
      <Async state={state}>
        {(d) => {
          const list = coreTopics(d.topics, level.id);
          const p = levelProgress(d.topics, d.progress, level.id);
          return (
            <>
              <div className="page-head">
                <div><h1>{level.title} <span className="cefr">{level.cefr}</span></h1><p className="muted">{level.description}</p></div>
                <div style={{ minWidth: 220 }}><div className="row between small"><span className="muted">Прогресс уровня</span><b>{p.percent}%</b></div><Progress value={p.percent} color={level.color} /></div>
              </div>
              {level.id === 7 && (
                <Link to="/ielts" className="card card-hover row gap mb" style={{ background: 'var(--blue-50)' }}>
                  <div className="level-num" style={{ '--c': level.color }}><Icon name="trophy" /></div>
                  <div className="grow"><h3 style={{ margin: 0 }}>IELTS-раздел: Reading, Listening, Writing, Speaking</h3><span className="muted small">Тренировочные тесты и статистика</span></div><Icon name="arrow" />
                </Link>
              )}
              {SECTION_ORDER.map((s) => {
                const items = list.filter((t) => t.section === s);
                if (!items.length) return null;
                return (
                  <section className="section-block" key={s}>
                    <div className="section-title"><div className="ico"><Icon name={SECTION_ICON[s]} size={18} /></div><h3 style={{ margin: 0 }}>{SECTION_LABEL[s]}</h3></div>
                    {items.map((t) => {
                      const pr = d.progress[t.id];
                      return (
                        <Link key={t.id} to={`/topic/${t.id}`} className="topic-row">
                          <div className={`topic-status ${pr?.completed ? 'done' : pr ? 'part' : ''}`}><Icon name="check" size={16} /></div>
                          <div className="grow"><b>{t.title}</b><div className="small muted">{t.summary}</div></div>
                          {pr ? <span className={`badge ${pr.completed ? 'badge-green' : 'badge-amber'}`}>{pr.best_percent}%</span> : <Icon name="arrow" size={18} className="muted" />}
                        </Link>
                      );
                    })}
                  </section>
                );
              })}
              {list.length === 0 && <Empty icon="book" title="Тем пока нет" text="Администратор ещё не добавил темы этого уровня." />}
            </>
          );
        }}
      </Async>
    </>
  );
}
