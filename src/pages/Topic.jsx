import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { api } from '../lib/api.js';
import { SECTION_LABEL, speak } from '../lib/grade.js';
import { Async, Icon } from '../components/ui.jsx';
import Markdown from '../components/Markdown.jsx';
import LessonBoard from '../components/LessonBoard.jsx';

function AiTutor({ topic }) {
  const [exp, setExp] = useState({ loading: true, text: '', error: '' });
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef();

  const load = (refresh = false) => {
    setExp({ loading: true, text: '', error: '' });
    api('/ai/explain', { topicId: topic.id, refresh }).then((r) => setExp({ loading: false, text: r.content, error: '' }), (e) => setExp({ loading: false, text: '', error: e.message }));
  };
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [topic.id]);
  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }); }, [msgs, busy]);

  const send = async (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const next = [...msgs, { role: 'user', content: text }];
    setMsgs(next); setInput(''); setBusy(true);
    try {
      const r = await api('/ai/chat', { topicId: topic.id, messages: next });
      setMsgs([...next, { role: 'assistant', content: r.content }]);
    } catch (x) { setMsgs([...next, { role: 'assistant', content: `⚠️ ${x.message}` }]); }
    setBusy(false);
  };

  return (
    <div className="card ai-panel">
      <div className="ai-head">
        <div className="ico"><Icon name="sparkles" size={18} /></div>
        <div className="grow"><h3 style={{ margin: 0 }}>AI-репетитор</h3><span className="small muted">Объясняет тему под ваш уровень</span></div>
        <button className="icon-btn" title="Объяснить заново" onClick={() => load(true)} disabled={exp.loading}><Icon name="refresh" size={18} /></button>
      </div>
      {exp.loading && <><div className="skeleton" style={{ width: '90%' }} /><div className="skeleton" style={{ width: '75%' }} /><div className="skeleton" style={{ width: '82%' }} /><div className="skeleton" style={{ width: '60%' }} /></>}
      {exp.error && <div className="alert alert-info"><div>AI сейчас недоступен: {exp.error}<br /><span className="small">Теория слева полностью доступна, задания проверяются без AI.</span></div></div>}
      {exp.text && <div className="ai-box" style={{ marginTop: 0 }}><Markdown text={exp.text} /></div>}

      <div className="chat">
        {msgs.map((m, i) => <div key={i} className={`msg ${m.role === 'user' ? 'user' : 'ai'}`}>{m.role === 'user' ? m.content : <Markdown text={m.content} />}</div>)}
        {busy && <div className="msg ai"><div className="skeleton" style={{ width: 120, margin: 0 }} /></div>}
        <div ref={end} />
      </div>
      <form className="chat-form" onSubmit={send}>
        <input className="input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Задайте вопрос по теме…" maxLength={500} />
        <button className="btn btn-primary" disabled={busy || !input.trim()} aria-label="Отправить"><Icon name="send" size={18} /></button>
      </form>
    </div>
  );
}

export default function Topic() {
  const { id } = useParams();
  const [textMode, setTextMode] = useState(false);
  const { user, levels } = useAuth();
  const state = useAsync(async () => {
    const topic = await q(supabase.from('topics').select('*').eq('id', id).single());
    const [{ count }, prog] = await Promise.all([
      supabase.from('exercises').select('id', { count: 'exact', head: true }).eq('topic_id', id),
      supabase.from('topic_progress').select('*').eq('user_id', user.id).eq('topic_id', id).maybeSingle(),
    ]);
    if (!prog.data?.theory_viewed) supabase.from('topic_progress').upsert({ user_id: user.id, topic_id: id, theory_viewed: true, ...(prog.data ? {} : {}) }, { onConflict: 'user_id,topic_id' }).then(() => {});
    return { topic, count, progress: prog.data };
  }, [id, user.id]);
  useTitle(state.data?.topic.title);

  return (
    <Async state={state}>
      {({ topic, count, progress }) => {
        const level = levels.find((l) => l.id === topic.level_id);
        const ielts = topic.section.startsWith('ielts');
        const boardable = !textMode && !ielts && !topic.script && topic.section !== 'final' && topic.theory;
        if (boardable) {
          return (
            <>
              <div className="crumbs"><Link to="/path">Путь</Link> / <span>{SECTION_LABEL[topic.section]}</span></div>
              <LessonBoard topic={topic} count={count || 0} onText={() => setTextMode(true)} />
            </>
          );
        }
        return (
          <>
            <div className="crumbs"><Link to="/levels">Уровни</Link> / <Link to={ielts ? '/ielts' : `/levels/${level?.slug}`}>{ielts ? 'IELTS' : level?.title}</Link> / <span>{SECTION_LABEL[topic.section]}</span></div>
            <div className="page-head">
              <div>
                <span className="badge">{SECTION_LABEL[topic.section]}</span>
                <h1 style={{ marginTop: 10 }}>{topic.title}</h1>
                <p className="muted">{topic.summary}</p>
              </div>
              <div className="row gap wrap">
                {progress?.completed && <span className="badge badge-green">✓ Пройдено · {progress.best_percent}%</span>}
                {topic.section === 'vocabulary' && <Link className="btn btn-ghost" to={`/vocabulary?level=${topic.level_id}`}><Icon name="book" size={18} />Словарь уровня</Link>}
                {count > 0 && <Link className="btn btn-primary btn-lg" to={`/practice/${topic.id}`}>{topic.section === 'final' ? 'Начать тест' : 'Начать практику'} · {count}<Icon name="arrow" size={18} /></Link>}
              </div>
            </div>
            <div className="two-col">
              <div className="col" style={{ gap: 20 }}>
                {topic.script && <div className="card"><h3>🎧 Listening</h3><p className="muted small">Прослушайте запись (можно несколько раз), затем отвечайте на вопросы.</p><Link className="btn btn-soft" to={`/practice/${topic.id}`}>Слушать и отвечать</Link></div>}
                <div className="card">
                  <h3>Теория</h3>
                  {topic.theory ? <Markdown text={topic.theory} /> : <p className="muted">Теория пока не добавлена.</p>}
                </div>
                {topic.examples?.length > 0 && (
                  <div className="card">
                    <h3>Примеры</h3>
                    {topic.examples.map(([en, ru], i) => (
                      <div className="example" key={i}>
                        <div><b>{en}</b><span>{ru}</span></div>
                        <button className="icon-btn" aria-label="Произнести" onClick={() => speak(en.replace(/\/.*?\//g, ''))}><Icon name="volume" size={18} /></button>
                      </div>
                    ))}
                  </div>
                )}
                {count > 0 && <div className="card-soft row between wrap gap"><div><b>Готовы проверить себя?</b><div className="small muted">{count} заданий · по одному, с разбором ошибок</div></div><Link className="btn btn-primary" to={`/practice/${topic.id}`}>К заданиям<Icon name="arrow" size={18} /></Link></div>}
              </div>
              <div style={{ position: 'sticky', top: 80 }}><AiTutor topic={topic} /></div>
            </div>
          </>
        );
      }}
    </Async>
  );
}
