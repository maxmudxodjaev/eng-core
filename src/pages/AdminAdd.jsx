import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/Auth.jsx';
import { supabase } from '../lib/supabase.js';
import { Icon, useToast } from '../components/ui.jsx';

const ENTRY = 'entry';
const TYPES = [['mc', 'Выбор ответа (A, B, C, D)'], ['fill', 'Вписать слово'], ['build', 'Составить предложение']];
const SECTION_RU = { grammar: 'Grammar', vocabulary: 'Vocabulary', reading: 'Reading', logic: 'Logic', practice: 'Practice', final: 'Final Test' };
const shuffle = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };

// ---- построение строки задания из простых полей ----
function makeExercise({ type, prompt, options, correct, answers, hint, sentence, explanation }) {
  const p = (prompt || '').trim();
  if (type === 'mc') {
    const opts = options.map((o) => o.trim()).filter(Boolean);
    if (!p) throw new Error('Напишите вопрос');
    if (opts.length < 2) throw new Error('Нужно минимум 2 варианта ответа');
    const text = options[correct]?.trim();
    if (!text) throw new Error('Отметьте правильный вариант (он не должен быть пустым)');
    return { type: 'mc', prompt: p, data: { options: opts }, answer: opts.indexOf(text), explanation: explanation || '' };
  }
  if (type === 'fill') {
    const ans = answers.split(/\n|\//).map((a) => a.trim()).filter(Boolean);
    if (!p) throw new Error('Напишите вопрос (пропуск обозначьте ___)');
    if (!ans.length) throw new Error('Укажите правильный ответ');
    return { type: 'fill', prompt: p, data: hint ? { hint } : {}, answer: ans, explanation: explanation || '' };
  }
  const s = (sentence || '').trim();
  if (s.split(/\s+/).length < 2) throw new Error('Напишите предложение из 2+ слов');
  const words = shuffle(s.replace(/[.!?]+$/, '').split(/\s+/));
  return { type: 'build', prompt: p || 'Составьте предложение', data: { words }, answer: [s.replace(/[.!?]+$/, '')], explanation: explanation || '' };
}

// ---- разбор строк «пачкой» ----
function parseExerciseLine(line) {
  let explanation = '';
  const ci = line.indexOf('//');
  if (ci >= 0) { explanation = line.slice(ci + 2).trim(); line = line.slice(0, ci).trim(); }
  if (/^build\s*:/i.test(line)) return makeExercise({ type: 'build', sentence: line.replace(/^build\s*:/i, ''), explanation });
  if (line.includes('=>')) {
    const [q, a] = line.split('=>');
    return makeExercise({ type: 'fill', prompt: q, answers: a, explanation });
  }
  const parts = line.split('|').map((x) => x.trim()).filter(Boolean);
  if (parts.length < 3) throw new Error('Ожидается: вопрос | вариант | вариант* (звёздочка у верного)');
  const [q, ...rest] = parts;
  const starred = rest.map((o, i) => (o.endsWith('*') ? i : -1)).filter((i) => i >= 0);
  if (starred.length !== 1) throw new Error('Отметьте ровно один верный вариант звёздочкой *');
  const options = rest.map((o) => o.replace(/\*$/, '').trim());
  return makeExercise({ type: 'mc', prompt: q, options, correct: starred[0], explanation });
}
function parseWordLine(line) {
  const p = line.split(/\t|\|/).map((x) => x.trim());
  if (p.length < 2 || !p[0] || !p[1]) throw new Error('Ожидается: слово | перевод | транскрипция | пример');
  return { en: p[0], ru: p[1], transcription: p[2] || '', example: p[3] || '', pos: '' };
}

export default function AdminAdd() {
  const { levels } = useAuth();
  const toast = useToast();
  const [level, setLevel] = useState(1);
  const [mode, setMode] = useState('task');
  const [topics, setTopics] = useState([]);
  const [target, setTarget] = useState('');
  const [count, setCount] = useState(0);
  const [busy, setBusy] = useState(false);

  // форма задания
  const [type, setType] = useState('mc');
  const [prompt, setPrompt] = useState('');
  const [options, setOptions] = useState(['', '', '', '']);
  const [correct, setCorrect] = useState(0);
  const [answers, setAnswers] = useState('');
  const [hint, setHint] = useState('');
  const [sentence, setSentence] = useState('');
  const [explanation, setExplanation] = useState('');
  // слово
  const [w, setW] = useState({ en: '', ru: '', transcription: '', example: '' });
  // пачка
  const [bulkKind, setBulkKind] = useState('tasks');
  const [bulk, setBulk] = useState('');

  useEffect(() => {
    supabase.from('topics').select('id,title,section,position').eq('level_id', level).order('position').then(({ data }) => {
      const list = data || [];
      setTopics(list);
      setTarget((t) => (t === ENTRY || list.some((x) => x.id === t) ? t : list.find((x) => x.section === 'practice')?.id || list[0]?.id || ENTRY));
    });
  }, [level]);

  const targetTopic = topics.find((t) => t.id === target);
  const kind = target === ENTRY ? 'entry' : targetTopic?.section === 'final' ? 'final' : 'practice';

  const nextPosition = async (table, filter) => {
    let qy = supabase.from(table).select('position').order('position', { ascending: false }).limit(1);
    Object.entries(filter).forEach(([k, v]) => { qy = v === null ? qy.is(k, null) : qy.eq(k, v); });
    const { data } = await qy;
    return (data?.[0]?.position ?? -1) + 1;
  };

  const insertExercises = async (list) => {
    if (!target) throw new Error('Выберите тему, в которую добавить задание');
    let pos = await nextPosition('exercises', { level_id: level, kind, topic_id: target === ENTRY ? null : target });
    const rows = list.map((e) => ({ ...e, level_id: level, kind, topic_id: target === ENTRY ? null : target, position: pos++ }));
    for (let i = 0; i < rows.length; i += 100) {
      const { error } = await supabase.from('exercises').insert(rows.slice(i, i + 100));
      if (error) throw new Error(error.message);
    }
  };
  const insertWords = async (list) => {
    const { data: ex } = await supabase.from('words').select('en').eq('level_id', level);
    const have = new Set((ex || []).map((x) => x.en.toLowerCase()));
    const fresh = list.filter((x) => !have.has(x.en.toLowerCase()));
    let pos = await nextPosition('words', { level_id: level });
    const rows = fresh.map((x) => ({ ...x, level_id: level, position: pos++ }));
    for (let i = 0; i < rows.length; i += 100) {
      const { error } = await supabase.from('words').insert(rows.slice(i, i + 100));
      if (error) throw new Error(error.message);
    }
    return { added: rows.length, skipped: list.length - rows.length };
  };

  const run = async (fn) => { setBusy(true); try { await fn(); } catch (e) { toast(e.message, 'err'); } setBusy(false); };

  const saveTask = () => run(async () => {
    await insertExercises([makeExercise({ type, prompt, options, correct, answers, hint, sentence, explanation })]);
    setCount((c) => c + 1); toast('Задание добавлено ✅ Можно писать следующее');
    setPrompt(''); setOptions(['', '', '', '']); setCorrect(0); setAnswers(''); setHint(''); setSentence(''); setExplanation('');
  });
  const saveWord = () => run(async () => {
    const r = await insertWords([parseWordLine(`${w.en}|${w.ru}|${w.transcription}|${w.example}`)]);
    if (r.added) { setCount((c) => c + 1); toast('Слово добавлено ✅'); setW({ en: '', ru: '', transcription: '', example: '' }); } else toast('Такое слово уже есть в этом уровне', 'err');
  });

  const parsed = useMemo(() => {
    const lines = bulk.split('\n').map((l) => l.trim()).filter(Boolean);
    const ok = []; const bad = [];
    lines.forEach((l, i) => { try { ok.push(bulkKind === 'tasks' ? parseExerciseLine(l) : parseWordLine(l)); } catch (e) { bad.push(`Строка ${i + 1}: ${e.message}`); } });
    return { ok, bad };
  }, [bulk, bulkKind]);

  const saveBulk = () => run(async () => {
    if (!parsed.ok.length) throw new Error('Нет корректных строк для загрузки');
    if (parsed.bad.length && !confirm(`${parsed.bad.length} строк с ошибками будут пропущены. Загрузить остальные (${parsed.ok.length})?`)) return;
    if (bulkKind === 'tasks') { await insertExercises(parsed.ok); toast(`Загружено заданий: ${parsed.ok.length} ✅`); setCount((c) => c + parsed.ok.length); }
    else { const r = await insertWords(parsed.ok); toast(`Слов добавлено: ${r.added}${r.skipped ? `, пропущено дублей: ${r.skipped}` : ''} ✅`); setCount((c) => c + r.added); }
    setBulk('');
  });

  const targetSelect = (
    <div className="field">
      <label className="label">2. Куда добавить задание</label>
      <select className="select" value={target} onChange={(e) => setTarget(e.target.value)}>
        <option value={ENTRY}>🚪 Вступительный тест уровня</option>
        {topics.map((t) => <option key={t.id} value={t.id}>{SECTION_RU[t.section] || t.section} — {t.title}</option>)}
      </select>
      <span className="small muted">{target === ENTRY ? 'Вопрос попадёт в тест, который проходят перед открытием уровня.' : kind === 'final' ? 'Вопрос попадёт в итоговый тест уровня.' : 'Задание появится в практике выбранной темы.'}</span>
    </div>
  );

  return (
    <div style={{ maxWidth: 760 }}>
      <div className="card mb">
        <h3>1. Выберите уровень</h3>
        <div className="row wrap" style={{ gap: 8 }}>
          {levels.map((l) => <button key={l.id} type="button" className={`chip ${level === l.id ? 'chip-on' : ''}`} onClick={() => setLevel(l.id)}>{l.id}. {l.title}</button>)}
        </div>
      </div>

      <div className="tabs mb">
        {[['task', 'Задание / вопрос теста'], ['word', 'Слово в словарь'], ['bulk', 'Загрузить пачкой']].map(([k, l]) => <button key={k} className={`tab ${mode === k ? 'active' : ''}`} onClick={() => setMode(k)}>{l}</button>)}
      </div>

      {mode === 'task' && (
        <div className="card">
          {targetSelect}
          <div className="field"><label className="label">3. Тип задания</label>
            <div className="row wrap" style={{ gap: 8 }}>{TYPES.map(([k, l]) => <button key={k} type="button" className={`chip ${type === k ? 'chip-on' : ''}`} onClick={() => setType(k)}>{l}</button>)}</div></div>

          {type !== 'build' && <div className="field"><label className="label">Вопрос{type === 'fill' ? ' (пропуск обозначьте ___)' : ''}</label>
            <textarea className="textarea" rows={2} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={type === 'fill' ? 'She ___ a teacher.' : 'Choose the correct form: She ___ to school every day.'} /></div>}

          {type === 'mc' && (
            <div className="field"><label className="label">Варианты ответа — отметьте верный кружком</label>
              {options.map((o, i) => (
                <div className="row gap" key={i} style={{ marginBottom: 8 }}>
                  <input type="radio" name="correct" checked={correct === i} onChange={() => setCorrect(i)} aria-label={`Верный вариант ${i + 1}`} />
                  <input className="input" value={o} placeholder={`Вариант ${String.fromCharCode(65 + i)}`} onChange={(e) => setOptions(options.map((x, j) => (j === i ? e.target.value : x)))} />
                </div>
              ))}
              {options.length < 6 && <button type="button" className="btn btn-ghost btn-sm" onClick={() => setOptions([...options, ''])}><Icon name="plus" size={16} />Ещё вариант</button>}
            </div>
          )}
          {type === 'fill' && (
            <>
              <div className="field"><label className="label">Правильный ответ (несколько допустимых — каждый с новой строки)</label><textarea className="textarea" rows={2} value={answers} onChange={(e) => setAnswers(e.target.value)} placeholder="goes" /></div>
              <div className="field"><label className="label">Подсказка (необязательно)</label><input className="input" value={hint} onChange={(e) => setHint(e.target.value)} placeholder="go (Present Simple)" /></div>
            </>
          )}
          {type === 'build' && (
            <div className="field"><label className="label">Правильное предложение (слова перемешаются автоматически)</label><input className="input" value={sentence} onChange={(e) => setSentence(e.target.value)} placeholder="She goes to school every day." /></div>
          )}

          <div className="field"><label className="label">Объяснение (необязательно, увидит ученик)</label><textarea className="textarea" rows={2} value={explanation} onChange={(e) => setExplanation(e.target.value)} placeholder="После she глагол получает окончание -es." /></div>
          <div className="row gap wrap"><button className="btn btn-primary" disabled={busy} onClick={saveTask}><Icon name="plus" size={18} />{busy ? 'Сохраняем…' : 'Добавить задание'}</button>{count > 0 && <span className="badge badge-green">Добавлено за сеанс: {count}</span>}</div>
        </div>
      )}

      {mode === 'word' && (
        <div className="card">
          <div className="grid grid-2" style={{ gap: 12 }}>
            <div className="field"><label className="label">Слово (EN)</label><input className="input" value={w.en} onChange={(e) => setW({ ...w, en: e.target.value })} placeholder="apple" /></div>
            <div className="field"><label className="label">Перевод</label><input className="input" value={w.ru} onChange={(e) => setW({ ...w, ru: e.target.value })} placeholder="яблоко" /></div>
            <div className="field"><label className="label">Транскрипция (необязательно)</label><input className="input" value={w.transcription} onChange={(e) => setW({ ...w, transcription: e.target.value })} placeholder="/ˈæpl/" /></div>
            <div className="field"><label className="label">Пример (необязательно)</label><input className="input" value={w.example} onChange={(e) => setW({ ...w, example: e.target.value })} placeholder="I eat an apple." /></div>
          </div>
          <div className="row gap wrap"><button className="btn btn-primary" disabled={busy} onClick={saveWord}><Icon name="plus" size={18} />Добавить слово</button>{count > 0 && <span className="badge badge-green">Добавлено за сеанс: {count}</span>}</div>
        </div>
      )}

      {mode === 'bulk' && (
        <div className="card">
          <div className="row wrap mb" style={{ gap: 8 }}>
            <button type="button" className={`chip ${bulkKind === 'tasks' ? 'chip-on' : ''}`} onClick={() => setBulkKind('tasks')}>Задания</button>
            <button type="button" className={`chip ${bulkKind === 'words' ? 'chip-on' : ''}`} onClick={() => setBulkKind('words')}>Слова</button>
          </div>
          {bulkKind === 'tasks' && targetSelect}
          <div className="alert alert-info mb" style={{ display: 'block' }}>
            {bulkKind === 'tasks' ? (
              <div className="small">
                Каждое задание — с новой строки.<br />
                <b>Выбор ответа:</b> <code>Вопрос | вариант | вариант* | вариант // объяснение</code> (звёздочка у верного)<br />
                <b>Вписать слово:</b> <code>She ___ a teacher. =&gt; is // объяснение</code> (несколько ответов через <code>/</code>)<br />
                <b>Составить предложение:</b> <code>build: She goes to school every day.</code>
              </div>
            ) : (
              <div className="small">Каждое слово — с новой строки: <code>слово | перевод | транскрипция | пример</code>. Транскрипция и пример необязательны. Можно вставить из Excel/Google Таблиц (колонки разделяются табом). Дубли пропускаются.</div>
            )}
          </div>
          <textarea className="textarea" rows={10} value={bulk} onChange={(e) => setBulk(e.target.value)} spellCheck="false"
            placeholder={bulkKind === 'tasks' ? 'She ___ to school. | go | goes* | going // После she → goes\nI ___ a student. => am\nbuild: I like apples' : 'apple | яблоко | /ˈæpl/ | I eat an apple.\ncat | кошка'} />
          <div className="row gap wrap mt">
            <button className="btn btn-primary" disabled={busy || !parsed.ok.length} onClick={saveBulk}><Icon name="plus" size={18} />Загрузить ({parsed.ok.length})</button>
            {parsed.bad.length > 0 && <span className="badge badge-red">Ошибок: {parsed.bad.length}</span>}
          </div>
          {parsed.bad.length > 0 && <ul className="small bad-text" style={{ marginTop: 10, paddingLeft: 18 }}>{parsed.bad.slice(0, 8).map((b) => <li key={b}>{b}</li>)}</ul>}
        </div>
      )}
    </div>
  );
}
