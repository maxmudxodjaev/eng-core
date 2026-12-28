import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api.js';
import { speak } from '../lib/grade.js';
import { Icon } from './ui.jsx';
import Mascot from './Mascot.jsx';

// Разбор мини-markdown в сегменты мела: **жирное** (жёлтым), *курсив* (голубым), `код`
function segs(text) {
  return text.split(/(\*\*.+?\*\*|\*.+?\*|`.+?`)/g).filter(Boolean).map((p) => {
    if (p.startsWith('**')) return { t: p.slice(2, -2), s: 'hl' };
    if (p.startsWith('`')) return { t: p.slice(1, -1), s: 'hl' };
    if (p.startsWith('*')) return { t: p.slice(1, -1), s: 'ex' };
    return { t: p };
  });
}
const plainLen = (sg) => sg.reduce((n, x) => n + x.t.length, 0);
const mkLine = (text, extra = {}) => {
  const bullet = /^[-•]\s+/.test(text);
  const sg = segs(text.replace(/^[-•]\s+/, ''));
  return { sg, bullet, len: plainLen(sg), ...extra };
};

function buildSteps(topic) {
  const steps = [{ kind: 'title', lines: [mkLine(`Тема: **${topic.title}**`, { big: true }), ...(topic.summary ? [mkLine(topic.summary)] : [])] }];
  const blocks = (topic.theory || '').split(/^##\s+/m).map((b) => b.trim()).filter(Boolean);
  blocks.forEach((b) => {
    const [head, ...rest] = b.split('\n');
    const lines = rest.map((l) => l.trim()).filter(Boolean).map((l) => mkLine(l));
    if (!rest.length) { steps.push({ kind: 'block', heading: '', lines: [mkLine(head)] }); return; }
    // длинные блоки делим по 5 строк, чтобы помещались на доске
    for (let i = 0; i < lines.length; i += 5) steps.push({ kind: 'block', heading: i ? `${head} (продолжение)` : head, lines: lines.slice(i, i + 5) });
  });
  if (topic.examples?.length) {
    const ex = topic.examples.slice(0, 5);
    steps.push({ kind: 'examples', heading: 'Примеры', lines: ex.flatMap(([en, ru]) => [mkLine(en, { en: true, say: en }), mkLine(`— ${ru}`, { ru: true })]) });
  }
  steps.push({ kind: 'memo', heading: 'Запоминалка', lines: [] });
  steps.push({ kind: 'final', lines: [] });
  return steps;
}

const SAY = {
  title: ['Привет! Я Аксель 🐾 Сегодня разберём новую тему!'],
  block: ['Смотри на доску и запоминай!', 'Это важно, запомни хорошо ✍️', 'Следи за правилом!', 'Почти как в русском, только чуть иначе.'],
  examples: ['Давай посмотрим, как это звучит. Нажми 🔊, чтобы услышать!'],
  memo: ['А теперь секрет, чтобы не забыть!'],
  final: ['Всё понятно? Тогда приступим к практике! 💪'],
};

function Chalk({ line, shown }) {
  let left = shown;
  const out = [];
  line.sg.forEach((x, i) => {
    if (left <= 0) return;
    const part = x.t.slice(0, left); left -= part.length;
    out.push(<span key={i} className={x.s ? `ch-${x.s}` : undefined}>{part}</span>);
  });
  return <>{out}</>;
}

export default function LessonBoard({ topic, count, onText }) {
  const steps = useMemo(() => buildSteps(topic), [topic]);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const [memo, setMemo] = useState({ loading: false, lines: null });
  const step = steps[i];
  const lines = step.kind === 'memo' && memo.lines ? memo.lines : step.lines;
  const total = lines.reduce((n, l) => n + l.len, 0);
  const typing = shown < total;
  const timer = useRef();

  useEffect(() => { setShown(0); }, [i, memo.lines]);
  useEffect(() => {
    if (!typing) return undefined;
    timer.current = setInterval(() => setShown((s) => Math.min(total, s + (total > 160 ? 2 : 1))), 24);
    return () => clearInterval(timer.current);
  }, [typing, total, i, memo.lines]);

  // Запоминалка от AI (с запасным вариантом, если AI недоступен)
  useEffect(() => {
    if (step.kind !== 'memo' || memo.lines || memo.loading) return;
    setMemo({ loading: true, lines: null });
    const fallback = () => [mkLine('Повторяй примеры вслух 3 раза.'), mkLine('Придумай своё предложение по теме.'), mkLine('Реши 3 задания сегодня и 3 завтра.')];
    api('/ai/memo', { topicId: topic.id }).then((r) => {
      const ls = String(r.content || '').split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 5).map((l) => mkLine(l.replace(/^#+\s*/, '')));
      setMemo({ loading: false, lines: ls.length ? ls : fallback() });
    }, () => setMemo({ loading: false, lines: fallback() }));
  }, [step.kind]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => { if (typing) { setShown(total); return; } if (i < steps.length - 1) setI(i + 1); };
  const say = (SAY[step.kind] || SAY.block)[i % (SAY[step.kind] || SAY.block).length];
  let off = 0;
  const waiting = step.kind === 'memo' && memo.loading;

  return (
    <div className="lesson">
      <div className="lesson-top">
        <div className="lesson-dots">{steps.map((_, k) => <i key={k} className={k === i ? 'on' : k < i ? 'done' : ''} />)}</div>
        <button type="button" className="link-btn small" onClick={onText}>Показать теорию текстом</button>
      </div>
      <div className="lesson-stage">
        <div className="lesson-mascot">
          <div className="lesson-bubble">{waiting ? 'Сейчас придумаю… ✨' : say}</div>
          <Mascot talking={typing || waiting} size={150} />
        </div>
        <div className="board" onClick={() => typing && setShown(total)} role="presentation">
          <div className="board-in">
            {step.kind === 'title' && <div className="board-kicker">Урок</div>}
            {step.heading && <div className="board-h">{step.heading}</div>}
            {waiting && <div className="board-line"><span className="ch-ex">Аксель думает</span><span className="dots"><i>.</i><i>.</i><i>.</i></span></div>}
            {step.kind === 'final' && <div className="board-final"><div className="board-big">Приступим к практике!</div><div className="ch-ex">Заданий в теме: {count}</div></div>}
            {lines.map((l, k) => {
              const start = off; off += l.len;
              const sh = Math.max(0, Math.min(l.len, shown - start));
              if (!sh) return null;
              const done = sh >= l.len;
              return (
                <div key={k} className={`board-line ${l.big ? 'big' : ''} ${l.bullet ? 'bul' : ''} ${l.ru ? 'ru' : ''} ${l.en ? 'en' : ''}`}>
                  <Chalk line={l} shown={sh} />
                  {l.say && done && <button type="button" className="board-say" aria-label="Произнести" onClick={(e) => { e.stopPropagation(); speak(l.say); }}><Icon name="volume" size={16} /></button>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="lesson-nav">
        <button type="button" className="btn btn-ghost" disabled={i === 0} onClick={() => setI(i - 1)}>Назад</button>
        {i < steps.length - 1
          ? <button type="button" className="btn btn-primary" onClick={next}>{typing ? 'Показать сразу' : 'Дальше'}<Icon name="arrow" size={18} /></button>
          : (count > 0
            ? <Link className="btn btn-primary btn-lg" to={`/practice/${topic.id}`}>Приступим!<Icon name="arrow" size={18} /></Link>
            : <Link className="btn btn-primary" to="/path">К карте<Icon name="arrow" size={18} /></Link>)}
      </div>
      {i < steps.length - 1 && count > 0 && <div className="center small"><Link className="link-btn" to={`/practice/${topic.id}`}>Пропустить урок, сразу к заданиям</Link></div>}
    </div>
  );
}
