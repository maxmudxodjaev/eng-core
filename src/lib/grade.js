export const CHOICE_TYPES = ['mc', 'reading', 'mistake', 'logic', 'tf'];
export const kindOf = (ex) => (CHOICE_TYPES.includes(ex.type) ? 'choice' : ex.type); // choice | fill | build | match

export const norm = (s) =>
  String(s ?? '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.!?]+$/, '').replace(/\s+/g, ' ').trim();

// resp: choice → индекс; fill/build → строка; match → { left: right }
export function grade(ex, resp) {
  const k = kindOf(ex);
  if (resp === undefined || resp === null || resp === '') return false;
  if (k === 'choice') return Number(resp) === ex.answer;
  if (k === 'match') return (ex.data.pairs || []).every(([l, r]) => resp[l] === r);
  return (ex.answer || []).some((a) => norm(a) === norm(resp));
}

export function correctText(ex) {
  const k = kindOf(ex);
  if (k === 'choice') return ex.data.options[ex.answer];
  if (k === 'match') return (ex.data.pairs || []).map((p) => `${p[0]} — ${p[1]}`).join('; ');
  return ex.answer[0];
}

export function respText(ex, resp) {
  const k = kindOf(ex);
  if (k === 'choice') return resp == null ? '—' : ex.data.options[resp];
  if (k === 'match') return Object.entries(resp || {}).map(([l, r]) => `${l} — ${r}`).join('; ') || '—';
  return resp || '—';
}

export const TYPE_LABEL = {
  mc: 'Multiple Choice', fill: 'Fill in the Blanks', build: 'Sentence Building', match: 'Word Matching',
  reading: 'Reading Comprehension', mistake: 'Find the Mistake', logic: 'Logical Thinking', tf: 'True / False',
};
export const TYPE_HINT = {
  mc: 'Выберите правильный вариант', fill: 'Впишите пропущенное слово', build: 'Составьте предложение из слов',
  match: 'Соедините пары', reading: 'Прочитайте текст и ответьте', mistake: 'Найдите ошибку и выберите верное предложение',
  logic: 'Подумайте и выберите ответ', tf: 'Верно или неверно?',
};

export const SECTION_LABEL = {
  grammar: 'Grammar', vocabulary: 'Vocabulary', reading: 'Reading', logic: 'Logic', practice: 'Practice', final: 'Final Test',
  ielts_reading: 'IELTS Reading', ielts_listening: 'IELTS Listening',
};
export const SECTION_ICON = { grammar: 'book', vocabulary: 'layers', reading: 'file', logic: 'puzzle', practice: 'target', final: 'trophy', ielts_reading: 'file', ielts_listening: 'volume' };
export const SECTION_ORDER = ['grammar', 'vocabulary', 'reading', 'logic', 'practice', 'final'];

export const bandFromPercent = (p) => Math.max(1, Math.round((p / 100) * 9 * 2) / 2);

export const speak = (text, lang = 'en-US', rate = 0.95) => {
  if (!('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang; u.rate = rate;
  window.speechSynthesis.speak(u);
  return true;
};
