import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { notify } from '../lib/api.js';
import { Async, Empty, Icon, useToast } from '../components/ui.jsx';
import Quiz from '../components/Quiz.jsx';

export default function EntryTest() {
  const levelId = Number(useParams().levelId);
  const { levels, unlocked, refresh } = useAuth();
  const nav = useNavigate();
  const toast = useToast();
  const level = levels.find((l) => l.id === levelId);
  useTitle(level ? `Вступительный тест: ${level.title}` : '');
  const [result, setResult] = useState(null);
  const [round, setRound] = useState(0);
  const state = useAsync(() => q(supabase.rpc('get_entry_test', { p_level: levelId })), [levelId, round]);

  if (!level) return <Navigate to="/levels" replace />;
  if (unlocked.includes(levelId) && !result) return <Empty icon="unlock" title={`${level.title} уже открыт`} text="Вступительный тест не нужен." action={<Link className="btn btn-primary mt" to={`/levels/${level.slug}`}>Перейти к уровню</Link>} />;

  const submit = async (list) => {
    try {
      const answers = Object.fromEntries(list.map((a) => [a.id, a.resp]));
      const r = await q(supabase.rpc('submit_entry_test', { p_level: levelId, p_answers: answers }));
      setResult({ ...r, questions: state.data });
      notify({ type: r.passed ? 'level_unlocked' : 'level_failed', title: level.title, percent: r.percent });
      if (r.passed) { await refresh(); toast(`Уровень ${level.title} открыт!`); }
    } catch (e) { toast(e.message, 'err'); }
  };

  if (result) {
    const wrongSet = new Set(result.wrong);
    return (
      <div className="card result fade-up">
        <div className="ring" style={{ '--p': result.percent, background: `conic-gradient(${result.passed ? 'var(--green)' : 'var(--red)'} ${result.percent}%, var(--surface-2) 0)` }}><div><strong>{result.percent}%</strong><span>{result.score} из {result.total}</span></div></div>
        <h2>{result.passed ? `Уровень ${level.title} открыт! 🎉` : 'Тест не сдан'}</h2>
        <p className="muted">{result.passed ? 'Вы набрали 70% и выше — теперь можно учиться на этом уровне.' : 'Нужно минимум 70%. Уровень остаётся закрытым — вы можете попробовать снова в любой момент.'}</p>
        <div className="row center wrap gap">
          {result.passed ? <Link className="btn btn-primary btn-lg" to={`/levels/${level.slug}`}>Начать уровень<Icon name="arrow" size={18} /></Link>
            : <><button className="btn btn-primary" onClick={() => { setResult(null); setRound((x) => x + 1); }}><Icon name="refresh" size={18} />Попробовать снова</button><Link className="btn btn-ghost" to="/levels">К уровням</Link></>}
        </div>
        {!result.passed && result.questions && (
          <div className="review">
            <h3>В каких вопросах была ошибка</h3>
            {result.questions.filter((x) => wrongSet.has(x.id)).map((x) => <div className="review-item" key={x.id}><div className="review-q">{x.prompt}</div></div>)}
            <p className="small muted">Правильные ответы в тесте не показываются. Закрытый тест — это проверка знаний, а не тренировка.</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <Async state={state} empty={<Empty icon="file" title="Теста пока нет" text="Для этого уровня не добавлен вступительный тест." />}>
      {(qs) => (
        <>
          <div className="alert alert-info" style={{ maxWidth: 760, margin: '0 auto 16px' }}>
            <div><b>Вступительный тест · {level.title}</b> — {qs.length} вопросов, проходной балл 70%. Во время теста правильные ответы не показываются.</div>
          </div>
          <Quiz questions={qs.map((x) => ({ ...x, answer: null, explanation: '' }))} mode="test" allowAI={false} onSubmit={submit} />
        </>
      )}
    </Async>
  );
}
