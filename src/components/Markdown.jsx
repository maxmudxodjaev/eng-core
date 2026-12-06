import { Fragment } from 'react';

function inline(text) {
  const parts = [];
  const re = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let last = 0; let m; let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith('**')) parts.push(<strong key={i++}>{t.slice(2, -2)}</strong>);
    else if (t.startsWith('`')) parts.push(<code key={i++}>{t.slice(1, -1)}</code>);
    else parts.push(<em key={i++}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

// Лёгкий markdown: ## заголовки, - списки, 1. списки, **жирный**, *курсив*, `код`
export default function Markdown({ text = '', className = '' }) {
  const lines = String(text).split('\n');
  const out = []; let list = null; let ordered = false; let para = [];
  const flushPara = () => { if (para.length) { out.push(<p key={out.length}>{inline(para.join(' '))}</p>); para = []; } };
  const flushList = () => {
    if (list) { const items = list.map((l, i) => <li key={i}>{inline(l)}</li>); out.push(ordered ? <ol key={out.length}>{items}</ol> : <ul key={out.length}>{items}</ul>); list = null; }
  };
  for (const raw of lines) {
    const l = raw.trimEnd();
    if (!l.trim()) { flushPara(); flushList(); continue; }
    const h = l.match(/^(#{1,3})\s+(.*)/);
    const li = l.match(/^\s*[-•*]\s+(.*)/);
    const ol = l.match(/^\s*\d+[.)]\s+(.*)/);
    if (h) { flushPara(); flushList(); out.push(<h4 key={out.length}>{inline(h[2])}</h4>); }
    else if (li || ol) { flushPara(); const isOl = !!ol; if (list && ordered !== isOl) flushList(); ordered = isOl; (list ||= []).push((li || ol)[1]); }
    else { flushList(); para.push(l.trim()); }
  }
  flushPara(); flushList();
  return <div className={`md ${className}`}>{out.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</div>;
}
