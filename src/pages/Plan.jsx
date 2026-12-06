import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { useAsync, useTitle } from '../lib/hooks.js';
import { supabase, q } from '../lib/supabase.js';
import { speak } from '../lib/grade.js';
import { buildLesson, localDate, wordsPerDay, DAYS_PER_MONTH } from '../../shared/plan.js';
import { Async, Empty, Icon, Progress, useToast } from '../components/ui.jsx';

const MONTHS = [1, 2, 3, 4, 6, 9, 12];
const HOURS = Array.from({ length: 17 }, (_, i) => i + 6);

function PlanForm({ initial, onSaved, onCancel }) {
  const { user, levels, unlocked, profile } = useAuth();
  const toast = useToast();
  const [level, setLevel] = useState(initial?.level_id || unlocked[unlocked.length - 1] || 1);
  const [months, setMonths] = useState(initial?.months || 4);
  const [hour, setHour] = useState(initial?.send_hour ?? 9);
  const [count, setCount] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setCount(null);
    supabase.from('words').select('id', { count: 'exact', head: true }).eq('level_id', level).then(({ count: c }) => setCount(c || 0));
  }, [level]);

  const wpd = count ? wordsPerDay(count, months) : null;
  const save = async () => {
    setBusy(true);
    try {
      await q(supabase.from('study_plans').upsert({
        user_id: user.id, level_id: level, months, send_hour: hour, active: true,
        tz_offset: -new Date().getTimezoneOffset(), started_on: localDate(-new Date().getTimezoneOffset()),
        last_sent_on: null, updated_at: new Date().toISOString(),
      }));
      toast('План сохранён');
      onSaved();
    } catch (e) { toast(e.message, 'err'); }
    setBusy(false);
  };

  return (
    <div className="card fade-up">
      <h2>{initial ? 'Изменить план' : 'Создать план обучения'}</h2>
      <p className="muted">За сколько вы хотите пройти уровень? Слова будут приходить каждый день, а новая тема грамматики — через день.</p>
      <div className="field"><label className="label">Уровень</label>
        <select className="select" value={level} onChange={(e) => setLevel(Number(e.target.value))}>
          {levels.filter((l) => unlocked.includes(l.id)).map((l) => <option key={l.id} value={l.id}>{l.title} ({l.cefr})</option>)}
        </select></div>
      <div className="field"><label className="label">Срок</label>
        <div className="row gap wrap" style={{ gap: 8 }}>{MONTHS.map((m) => <button key={m} type="button" className={`chip ${months === m ? 'chip-on' : ''}`} onClick={() => setMonths(m)}>{m} мес.</button>)}</div></div>
      <div className="field"><label className="label">Во сколько присылать урок (ваше время)</label>
        <select className="select" value={hour} onChange={(e) => setHour(Number(e.target.value))}>{HOURS.map((h) => <option key={h} value={h}>{String(h).padStart(2, '0')}:00</option>)}</select></div>
      <div className="alert alert-info" style={{ marginBottom: 16 }}>
        <div>{count === null ? 'Считаем…' : <>≈ <b>{wpd} {wpd === 1 ? 'слово' : 'слов'} в день</b> · грамматика через день · всего {months * DAYS_PER_MONTH} дней{count < months * DAYS_PER_MONTH * wpd ? <><br /><span className="small">В уровне {count} слов — после них идёт повторение.</span></> : null}</>}</div>
      </div>
      {!profile.telegram_chat_id && <div className="alert alert-error" style={{ marginBottom: 16 }}><div>Чтобы получать уроки в Telegram, подключите бота в профиле. Урок дня всегда виден здесь.</div></div>}
      <div className="row gap wrap"><button className="btn btn-primary" onClick={save} disabled={busy || !count}>{busy ? 'Сохраняем…' : 'Начать курс'}<Icon name="arrow" size={18} /></button>{onCancel && <button className="btn btn-ghost" onClick={onCancel}>Отмена</button>}</div>
    </div>
  );
}

export default function Plan() {
  useTitle('План обучения');
  const { user, levels } = useAuth();
  const toast = useToast();
  const [edit, setEdit] = useState(false);
  const state = useAsync(async () => {
    const plan = (await q(supabase.from('study_plans').select('*').eq('user_id', user.id).maybeSingle()));
    if (!plan) return { plan: null };
    const [words, grammar] = await Promise.all([
      q(supabase.from('words').select('*').eq('level_id', plan.level_id).order('position')),
      q(supabase.from('topics').select('id,title,summary').eq('level_id', plan.level_id).eq('section', 'grammar').eq('published', true).order('position')),
    ]);
    return { plan, words, grammar };
  }, [user.id]);

  const toggle = async (plan) => {
    await supabase.from('study_plans').update({ active: !plan.active }).eq('user_id', user.id);
    state.reload(); toast(plan.active ? 'Рассылка уроков остановлена' : 'Рассылка уроков включена');
  };

  return (
    <>
      <div className="page-head"><div><h1>План обучения</h1><p className="muted">Слова — каждый день, грамматика — через день.</p></div></div>
      <Async state={state}>
        {({ plan, words, grammar }) => {
          if (!plan || edit) return <PlanForm initial={plan} onSaved={() => { setEdit(false); state.reload(); }} onCancel={plan ? () => setEdit(false) : null} />;
          const lv = levels.find((l) => l.id === plan.level_id);
          const lesson = buildLesson(plan, words, grammar, localDate(-new Date().getTimezoneOffset()));
          if (lesson.finished) return <Empty icon="trophy" title="Курс завершён! 🎓" text={`Вы прошли план по уровню ${lv?.title}. Создайте новый.`} action={<button className="btn btn-primary mt" onClick={() => setEdit(true)}>Новый план</button>} />;
          return (
            <div className="stagger">
              <div className="card hero-card">
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <span className="badge" style={{ background: 'rgba(255,255,255,.2)', color: '#fff' }}>{lv?.title} · {plan.months} мес.</span>
                  <h1 style={{ marginTop: 12 }}>День {lesson.day} из {lesson.totalDays}</h1>
                  <div className="row gap" style={{ maxWidth: 420 }}><Progress value={(lesson.day / lesson.totalDays) * 100} /><b>{Math.round((lesson.day / lesson.totalDays) * 100)}%</b></div>
                  <p style={{ marginTop: 10, marginBottom: 0 }}>{plan.active ? `Урок приходит в Telegram в ${String(plan.send_hour).padStart(2, '0')}:00` : 'Рассылка в Telegram приостановлена'}</p>
                </div>
              </div>

              <div className="card mt">
                <div className="row between wrap gap" style={{ marginBottom: 12 }}><h3 style={{ margin: 0 }}>🔤 Слова дня {lesson.review && <span className="badge badge-amber">повторение</span>}</h3><Link to={`/vocabulary?level=${plan.level_id}`} className="small">Весь словарь →</Link></div>
                {lesson.words.length === 0 ? <p className="muted">В уровне пока нет слов.</p> : lesson.words.map((w) => (
                  <div className="example" key={w.id}>
                    <div><b>{w.en} <span className="ipa">{w.transcription}</span></b><span>{w.ru} · {w.example}</span></div>
                    <button className="icon-btn" aria-label="Произнести" onClick={() => speak(w.en)}><Icon name="volume" size={18} /></button>
                  </div>
                ))}
              </div>

              <div className="card mt">
                <h3>📖 Тема дня</h3>
                {lesson.grammar ? (
                  <Link to={`/topic/${lesson.grammar.id}`} className="topic-row" style={{ marginBottom: 0 }}>
                    <div className="grow"><b>{lesson.grammar.title}</b><div className="small muted">{lesson.grammar.summary}</div></div><Icon name="arrow" size={18} />
                  </Link>
                ) : <p className="muted" style={{ margin: 0 }}>Сегодня без новой грамматики — повторите слова. Новая тема будет завтра.</p>}
              </div>

              <div className="row gap wrap mt">
                <button className="btn btn-ghost" onClick={() => setEdit(true)}>Изменить план</button>
                <button className="btn btn-ghost" onClick={() => toggle(plan)}>{plan.active ? 'Остановить рассылку' : 'Возобновить рассылку'}</button>
              </div>
            </div>
          );
        }}
      </Async>
    </>
  );
}
