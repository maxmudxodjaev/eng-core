import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { api, notify } from '../lib/api.js';
import { Async, Icon, useToast } from '../components/ui.jsx';
import Markdown from '../components/Markdown.jsx';

const words = (t) => (t.trim() ? t.trim().split(/\s+/).length : 0);
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export default function IeltsTask() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const [text, setText] = useState('');
  const [sec, setSec] = useState(0);
  const [running, setRunning] = useState(false);
  const [rec, setRec] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fb, setFb] = useState(null);
  const recog = useRef(null);

  const state = useAsync(async () => {
    const task = await q(supabase.from('ielts_tasks').select('*').eq('id', id).single());
    const subs = await q(supabase.from('ielts_submissions').select('*').eq('user_id', user.id).eq('task_id', id).order('created_at', { ascending: false }));
    return { task, subs };
  }, [id, user.id]);
  useTitle(state.data?.task.title);

  useEffect(() => {
    if (!running) return undefined;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);
  useEffect(() => () => recog.current?.stop?.(), []);

  const SR = typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const toggleRec = () => {
    if (rec) { recog.current?.stop(); setRec(false); return; }
    const r = new SR();
    r.lang = 'en-US'; r.continuous = true; r.interimResults = false;
    r.onresult = (e) => { const t = Array.from(e.results).slice(e.resultIndex).map((x) => x[0].transcript).join(' '); setText((p) => `${p} ${t}`.trim()); };
    r.onend = () => setRec(false); r.onerror = () => setRec(false);
    recog.current = r; r.start(); setRec(true); setRunning(true);
  };

  const submit = async (task, reload) => {
    setBusy(true); setFb(null);
    try {
      const r = await api('/ai/feedback', { section: task.section, prompt: task.prompt, text });
      setFb(r);
      await q(supabase.from('ielts_submissions').insert({ user_id: user.id, task_id: task.id, section: task.section, title: task.title, text_body: text, word_count: words(text), band: r.band, feedback: r.content }));
      setRunning(false); reload();
      if (r.band) notify({ type: 'ielts_done', title: task.title, percent: r.band * 10 });
    } catch (e) { toast(e.message, 'err'); }
    setBusy(false);
  };

  return (
    <Async state={state}>
      {({ task, subs }) => {
        const wc = words(text);
        const speaking = task.section === 'speaking';
        const enough = speaking ? wc >= 15 : wc >= Math.min(task.min_words || 50, 50);
        return (
          <>
            <div className="crumbs"><Link to="/ielts">IELTS</Link> / <span>{speaking ? 'Speaking' : 'Writing'}</span></div>
            <div className="page-head"><div><span className="badge">{task.part}</span><h1 style={{ marginTop: 10 }}>{task.title}</h1></div>
              <div className="row gap"><span className="timer row" style={{ gap: 6 }}><Icon name="clock" size={18} />{mmss(sec)}</span><button className="btn btn-ghost btn-sm" onClick={() => setRunning(!running)}>{running ? 'Пауза' : 'Старт'}</button></div>
            </div>
            <div className="two-col">
              <div className="col" style={{ gap: 16 }}>
                <div className="card"><h3>Задание</h3><p style={{ whiteSpace: 'pre-line', marginBottom: 0 }}>{task.prompt}</p></div>
                <div className="card">
                  <div className="row between wrap gap mb" style={{ marginBottom: 12 }}>
                    <h3 style={{ margin: 0 }}>{speaking ? 'Ваш ответ (текст речи)' : 'Ваше эссе'}</h3>
                    <span className={`badge ${!speaking && wc >= task.min_words ? 'badge-green' : 'badge-gray'}`}>{wc} слов{!speaking && task.min_words ? ` / мин. ${task.min_words}` : ''}</span>
                  </div>
                  {speaking && (
                    <div className="row gap wrap" style={{ marginBottom: 12 }}>
                      {SR ? <button className={`btn ${rec ? 'btn-danger' : 'btn-soft'}`} onClick={toggleRec}>{rec ? <><span className="rec" />Остановить запись</> : <><Icon name="mic" size={18} />Говорить (распознавание речи)</>}</button> : <span className="small muted">Распознавание речи недоступно в этом браузере — введите ответ текстом.</span>}
                      <span className="small muted">Речь превращается в текст, который можно поправить.</span>
                    </div>
                  )}
                  <textarea className="textarea" style={{ minHeight: speaking ? 180 : 300 }} value={text} onChange={(e) => { setText(e.target.value); if (!running && !sec) setRunning(true); }} placeholder={speaking ? 'Ваш ответ на английском…' : 'Начните писать эссе на английском…'} />
                  <div className="row between wrap gap" style={{ marginTop: 14 }}>
                    <span className="small muted">Оценку даёт AI-экзаменатор: это ориентир, а не официальный балл.</span>
                    <button className="btn btn-primary" disabled={busy || !enough} onClick={() => submit(task, state.reload)}><Icon name="sparkles" size={18} />{busy ? 'Оцениваем…' : 'Получить оценку'}</button>
                  </div>
                </div>
                {fb && (
                  <div className="card ai-panel fade-up">
                    <div className="row between"><h3 style={{ margin: 0 }}>Оценка AI-экзаменатора</h3>{fb.band && <span className="badge" style={{ fontSize: '1rem' }}>Band {fb.band.toFixed(1)}</span>}</div>
                    <Markdown text={fb.content} />
                  </div>
                )}
              </div>
              <div className="col" style={{ gap: 16 }}>
                {task.tips && <div className="card-soft"><h3>Советы</h3><Markdown text={task.tips} /></div>}
                <div className="card">
                  <h3>Мои попытки</h3>
                  {subs.length === 0 ? <p className="muted small" style={{ margin: 0 }}>Пока нет отправленных ответов.</p> : subs.map((s) => (
                    <details key={s.id} style={{ marginBottom: 10 }}>
                      <summary style={{ cursor: 'pointer' }}><b>Band {s.band ?? '—'}</b> · {s.word_count} слов · <span className="muted small">{new Date(s.created_at).toLocaleDateString('ru-RU')}</span></summary>
                      <p className="small muted" style={{ whiteSpace: 'pre-line' }}>{s.text_body}</p>
                      <Markdown text={s.feedback || ''} />
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </>
        );
      }}
    </Async>
  );
}
