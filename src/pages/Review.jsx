import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase } from '../lib/supabase.js';
import { Async, Empty, Icon, useToast } from '../components/ui.jsx';
import Quiz from '../components/Quiz.jsx';

const shuffle = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const SESSION = 10;

// Вопросы-слова: перевод в обе стороны, 4 варианта
function wordQuestions(words, pool) {
  return words.map((w, n) => {
    const toRu = n % 2 === 0;
    const key = toRu ? 'ru' : 'en';
    const wrong = shuffle(pool.filter((x) => x.id !== w.id && x[key] !== w[key])).slice(0, 3).map((x) => x[key]);
    const options = shuffle([w[key], ...wrong]);
    return { id: `w:${w.id}`, wordId: w.id, type: 'mc', prompt: toRu ? `Как переводится «${w.en}»?` : `Как по-английски «${w.ru}»?`, data: { options }, answer: options.indexOf(w[key]), explanation: w.example ? `${w.en} — ${w.ru}. Пример: ${w.example}` : `${w.en} — ${w.ru}` };
  });
}

export default function Review() {
  useTitle('Повторение');
  const { user, profile, unlocked, refresh } = useAuth();
  const toast = useToast();
  const [mode, setMode] = useState('home');
  const [session, setSession] = useState(null);

  const state = useAsync(async () => {
    const { data: wrongRows } = await supabase.from('exercise_results').select('exercise_id').eq('user_id', user.id).eq('correct', false).order('updated_at', { ascending: false }).limit(200);
    const { data: lw } = await supabase.from('user_words').select('word_id').eq('user_id', user.id).eq('learned', true);
    const { data: words } = await supabase.from('words').select('*').in('level_id', unlocked);
    const learned = new Set((lw || []).map((r) => r.word_id));
    return { wrongIds: (wrongRows || []).map((r) => r.exercise_id), words: words || [], learned };
  }, [user.id, unlocked.join(',')]);

  const startErrors = async (d) => {
    const ids = shuffle(d.wrongIds).slice(0, SESSION);
    const { data } = await supabase.from('exercises').select('*').in('id', ids).neq('kind', 'entry');
    if (!data?.length) { toast('Не удалось загрузить задания', 'err'); return; }
    setSession({ kind: 'errors', questions: shuffle(data) }); setMode('play');
  };
  const startWords = (d) => {
    const todo = d.words.filter((w) => !d.learned.has(w.id));
    const base = todo.length >= 4 ? todo : d.words;
    if (base.length < 4) { toast('Слов для повторения пока мало', 'err'); return; }
    setSession({ kind: 'words', questions: wordQuestions(shuffle(base).slice(0, SESSION), d.words) }); setMode('play');
  };

  const finish = async (res) => {
    try {
      const now = new Date().toISOString();
      if (session.kind === 'errors') {
        const rows = res.log.map((l) => ({ user_id: user.id, exercise_id: l.ex.id, correct: l.correct, updated_at: now }));
        await supabase.from('exercise_results').upsert(rows);
      } else {
        const rows = res.log.filter((l) => l.correct).map((l) => ({ user_id: user.id, word_id: l.ex.wordId, learned: true, updated_at: now }));
        if (rows.length) await supabase.from('user_words').upsert(rows);
      }
      const { data: after } = await supabase.from('profiles').select('ls_balance').eq('id', user.id).maybeSingle();
      const gained = (after?.ls_balance ?? 0) - (profile?.ls_balance ?? 0);
      if (gained > 0) toast(`+${gained} LS заработано! 🪙`);
      refresh();
    } catch (e) { toast(`Не удалось сохранить: ${e.message}`, 'err'); }
  };

  if (mode === 'play' && session) {
    return (
      <>
        <div className="crumbs" style={{ maxWidth: 760, margin: '0 auto 14px' }}><button className="link-btn" onClick={() => { setMode('home'); state.reload(); }}>← Повторение</button></div>
        <Quiz questions={session.questions} onFinish={finish} allowAI={session.kind === 'errors'} finishLabel="Показать результат">
          <button className="btn btn-primary" onClick={() => { setMode('home'); state.reload(); }}>Готово<Icon name="check" size={18} /></button>
        </Quiz>
      </>
    );
  }

  return (
    <>
      <div className="page-head"><div><h1>Повторение</h1><p className="muted">Возвращайтесь к тому, что забывается: так знания остаются надолго.</p></div></div>
      <Async state={state}>
        {(d) => {
          const todo = d.words.filter((w) => !d.learned.has(w.id)).length;
          return (
            <div className="grid grid-2 stagger">
              <div className="card review-card">
                <div className="level-num" style={{ '--c': '#e63946' }}><Icon name="target" /></div>
                <h3>Работа над ошибками</h3>
                <p className="muted">{d.wrongIds.length ? `Заданий, где вы ошибались: ${d.wrongIds.length}. Решите ${Math.min(SESSION, d.wrongIds.length)} из них прямо сейчас.` : 'Ошибок пока нет. Решайте темы на карте, а неверные ответы появятся здесь.'}</p>
                <button className="btn btn-primary" disabled={!d.wrongIds.length} onClick={() => startErrors(d)}>Повторить ошибки<Icon name="arrow" size={18} /></button>
              </div>
              <div className="card review-card">
                <div className="level-num" style={{ '--c': '#2a9d8f' }}><Icon name="layers" /></div>
                <h3>Слова</h3>
                <p className="muted">{todo ? `Невыученных слов: ${todo}. Тренировка из ${SESSION} вопросов: угадайте перевод, и слово отметится выученным.` : 'Все слова отмечены выученными. Можно повторить их ещё раз!'}</p>
                <button className="btn btn-primary" disabled={d.words.length < 4} onClick={() => startWords(d)}>Тренировать слова<Icon name="arrow" size={18} /></button>
              </div>
              {!d.wrongIds.length && d.words.length < 4 && <Empty icon="layers" title="Пока нечего повторять" text="Пройдите несколько тем на карте." action={<Link className="btn btn-primary mt" to="/path">К карте</Link>} />}
            </div>
          );
        }}
      </Async>
    </>
  );
}
