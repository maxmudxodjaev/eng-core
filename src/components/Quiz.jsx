import { useEffect, useMemo, useRef, useState } from 'react';
import { grade, kindOf, correctText, respText, TYPE_LABEL, TYPE_HINT } from '../lib/grade.js';
import { api } from '../lib/api.js';
import { haptic } from '../lib/tg.js';
import { Icon, Progress } from './ui.jsx';
import Markdown from './Markdown.jsx';

const ready = (ex, r) => {
  const k = kindOf(ex);
  if (k === 'choice') return r !== null && r !== undefined;
  if (k === 'match') return r && Object.keys(r).length === ex.data.pairs.length;
  return typeof r === 'string' && r.trim().length > 0;
};

function Choice({ ex, value, onChange, locked }) {
  return (
    <div className="options">
      {ex.data.options.map((o, i) => {
        let cls = 'option';
        if (value === i) cls += ' selected';
        if (locked) { if (i === ex.answer) cls += ' correct'; else if (value === i) cls += ' wrong'; }
        return (
          <button key={i} className={cls} disabled={locked} onClick={() => onChange(i)}>
            <span className="opt-key">{String.fromCharCode(65 + i)}</span><span>{o}</span>
          </button>
        );
      })}
    </div>
  );
}

function Fill({ ex, value, onChange, locked, onEnter }) {
  const ref = useRef();
  useEffect(() => { ref.current?.focus(); }, []);
  const ok = locked && grade(ex, value);
  return (
    <div>
      <input ref={ref} className={`input input-lg ${locked ? (ok ? 'ok' : 'bad') : ''}`} value={value || ''} disabled={locked}
        placeholder="Ваш ответ…" autoCapitalize="off" autoComplete="off" spellCheck="false"
        onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && onEnter()} />
      {ex.data.hint && <p className="hint">Подсказка: {ex.data.hint}</p>}
    </div>
  );
}

function Build({ ex, onChange, locked }) {
  const [picked, setPicked] = useState([]);
  const words = ex.data.words;
  const toggle = (i) => {
    if (locked) return;
    const next = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i];
    setPicked(next); onChange(next.map((x) => words[x]).join(' '));
  };
  return (
    <div>
      <div className={`build-line ${locked ? (grade(ex, picked.map((x) => words[x]).join(' ')) ? 'ok' : 'bad') : ''}`}>
        {picked.length === 0 && <span className="muted">Нажимайте на слова ниже…</span>}
        {picked.map((i, n) => <button key={n} className="chip chip-on" onClick={() => toggle(i)}>{words[i]}</button>)}
      </div>
      <div className="build-bank">
        {words.map((w, i) => <button key={i} className={`chip ${picked.includes(i) ? 'chip-used' : ''}`} disabled={locked} onClick={() => toggle(i)}>{w}</button>)}
      </div>
    </div>
  );
}

function Match({ ex, value = {}, onChange, locked }) {
  const pairs = ex.data.pairs;
  const right = useMemo(() => [...pairs.map((p) => p[1])].sort(() => Math.random() - 0.5), [ex.id]);
  const [sel, setSel] = useState(null);
  const used = Object.values(value);
  const pickRight = (r) => {
    if (locked || !sel) return;
    const next = { ...value }; Object.keys(next).forEach((k) => { if (next[k] === r) delete next[k]; });
    next[sel] = r; onChange(next); setSel(null);
  };
  const clearLeft = (l) => { if (locked) return; const n = { ...value }; delete n[l]; onChange(n); setSel(l); };
  return (
    <div className="match">
      <div className="match-col">
        {pairs.map(([l, r]) => {
          let cls = 'match-item'; if (sel === l) cls += ' sel'; if (value[l]) cls += ' paired';
          if (locked) cls += value[l] === r ? ' correct' : ' wrong';
          return <button key={l} className={cls} onClick={() => (value[l] ? clearLeft(l) : setSel(l))}><b>{l}</b>{value[l] && <span className="match-to">→ {value[l]}</span>}</button>;
        })}
      </div>
      <div className="match-col">
        {right.map((r) => <button key={r} className={`match-item ${used.includes(r) ? 'used' : ''}`} disabled={locked || used.includes(r) || !sel} onClick={() => pickRight(r)}>{r}</button>)}
      </div>
    </div>
  );
}

export default function Quiz({ questions, mode = 'learn', onFinish, onSubmit, allowAI = true, finishLabel = 'Завершить', children }) {
  const [idx, setIdx] = useState(0);
  const [resp, setResp] = useState(null);
  const [checked, setChecked] = useState(false);
  const [log, setLog] = useState([]);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [ai, setAi] = useState({ loading: false, text: '', error: '' });
  const ex = questions[idx];
  const test = mode === 'test';
  const total = questions.length;

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [idx, done]);

  const reset = () => { setIdx(0); setResp(null); setChecked(false); setLog([]); setDone(false); setAi({ loading: false, text: '', error: '' }); };

  const advance = async (entry) => {
    const next = [...log, entry];
    setLog(next); setResp(null); setChecked(false); setAi({ loading: false, text: '', error: '' });
    if (idx + 1 < total) { setIdx(idx + 1); return; }
    if (test) {
      setBusy(true);
      try { await onSubmit(next.map((l) => ({ id: l.ex.id, resp: l.resp }))); } finally { setBusy(false); }
    } else {
      const score = next.filter((l) => l.correct).length;
      setDone(true);
      onFinish?.({ log: next, score, total, percent: Math.round((score * 100) / total) });
    }
  };

  const primary = () => {
    if (!ready(ex, resp) || busy) return;
    if (test) return advance({ ex, resp, correct: false });
    if (!checked) { setChecked(true); haptic(grade(ex, resp) ? 'ok' : 'bad'); return; }
    return advance({ ex, resp, correct: grade(ex, resp) });
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Enter' && !done && (kindOf(ex || {}) !== 'fill' || checked)) primary(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const explainAI = async () => {
    setAi({ loading: true, text: '', error: '' });
    try {
      const r = await api('/ai/mistake', { exerciseId: ex.id, userAnswer: respText(ex, resp) });
      setAi({ loading: false, text: r.content, error: '' });
    } catch (e) { setAi({ loading: false, text: '', error: e.message }); }
  };

  if (done) {
    const score = log.filter((l) => l.correct).length;
    const pct = Math.round((score * 100) / total);
    const wrong = log.filter((l) => !l.correct);
    return (
      <div className="card result fade-up">
        <div className="ring" style={{ '--p': pct }}><div><strong>{pct}%</strong><span>{score} из {total}</span></div></div>
        <h2>{pct >= 90 ? 'Отличный результат! 🎉' : pct >= 70 ? 'Тема пройдена! ✅' : 'Нужно ещё потренироваться'}</h2>
        <p className="muted">{pct >= 70 ? 'Вы набрали проходной балл (70%). Прогресс сохранён.' : 'Для прохождения нужно 70%. Повторите теорию и попробуйте снова — лучший результат сохраняется.'}</p>
        <div className="row center wrap gap">{children}<button className="btn btn-ghost" onClick={reset}><Icon name="refresh" size={18} />Пройти заново</button></div>
        {wrong.length > 0 && (
          <div className="review">
            <h3>Разбор ошибок ({wrong.length})</h3>
            {wrong.map((l, i) => (
              <div key={i} className="review-item">
                <div className="review-q">{l.ex.prompt}</div>
                <div className="review-a bad">Ваш ответ: {respText(l.ex, l.resp)}</div>
                <div className="review-a good">Верно: {correctText(l.ex)}</div>
                {l.ex.explanation && <div className="muted small">{l.ex.explanation}</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  const k = kindOf(ex);
  const isOk = checked && grade(ex, resp);
  const prevPassage = idx > 0 ? questions[idx - 1].passage : null;
  return (
    <div className="quiz fade-up" key={idx}>
      <div className="quiz-head">
        <span className="badge">{TYPE_LABEL[ex.type]}</span>
        <span className="muted small">Вопрос {idx + 1} из {total}</span>
      </div>
      <Progress value={(idx / total) * 100} height={6} />
      {ex.passage && (
        <details className="passage" open={prevPassage !== ex.passage || idx === 0}>
          <summary>Текст для чтения</summary>
          <p>{ex.passage}</p>
        </details>
      )}
      <div className="card q-card">
        <p className="q-hint">{TYPE_HINT[ex.type]}</p>
        <h2 className="q-prompt">{ex.prompt}</h2>
        {k === 'choice' && <Choice ex={ex} value={resp} onChange={setResp} locked={checked} />}
        {k === 'fill' && <Fill ex={ex} value={resp} onChange={setResp} locked={checked} onEnter={primary} />}
        {k === 'build' && <Build ex={ex} onChange={setResp} locked={checked} />}
        {k === 'match' && <Match ex={ex} value={resp || {}} onChange={setResp} locked={checked} />}

        {checked && !test && (
          <div className={`feedback ${isOk ? 'ok' : 'bad'}`}>
            <strong>{isOk ? '✓ Верно!' : '✗ Неверно'}</strong>
            {!isOk && <div>Правильный ответ: <b>{correctText(ex)}</b></div>}
            {ex.explanation && <p>{ex.explanation}</p>}
            {!isOk && allowAI && (
              <>
                {!ai.text && <button className="btn btn-sm btn-soft" onClick={explainAI} disabled={ai.loading}><Icon name="sparkles" size={16} />{ai.loading ? 'AI думает…' : 'Разобрать ошибку с AI'}</button>}
                {ai.error && <p className="small bad-text">{ai.error}</p>}
                {ai.text && <div className="ai-box"><Markdown text={ai.text} /></div>}
              </>
            )}
          </div>
        )}
      </div>
      <div className="quiz-actions">
        <button className="btn btn-primary btn-lg" disabled={!ready(ex, resp) || busy} onClick={primary}>
          {busy ? 'Проверяем…' : test ? (idx + 1 === total ? 'Завершить тест' : 'Далее') : !checked ? 'Проверить' : idx + 1 === total ? finishLabel : 'Дальше'}
          <Icon name="arrow" size={18} />
        </button>
      </div>
    </div>
  );
}
