// Проверка контента: npm run validate
import { buildAll, loadContents } from './build-content.mjs';
import { LEVELS } from './content/levels.js';

const contents = await loadContents();
const { topics, exercises, words, ieltsTasks } = buildAll(contents);
let errors = 0;
const err = (m) => { errors++; console.log('  ✗', m); };

const topicById = Object.fromEntries(topics.map((t) => [t.id, t]));
const ids = new Set();
for (const e of exercises) {
  if (ids.has(e.id)) err(`дубликат id упражнения: ${e.prompt}`);
  ids.add(e.id);
  const where = `[L${e.level_id} ${e.kind} ${e.type}] «${String(e.prompt).slice(0, 50)}»`;
  if (!e.prompt) err(`пустой prompt ${where}`);
  if (['mc', 'reading', 'mistake', 'logic'].includes(e.type)) {
    const o = e.data.options;
    if (!Array.isArray(o) || o.length < 2) err(`нет options ${where}`);
    else {
      if (!Number.isInteger(e.answer) || e.answer < 0 || e.answer >= o.length) err(`плохой индекс ответа ${where}`);
      if (new Set(o).size !== o.length) err(`повтор вариантов ${where}: ${o.join(' | ')}`);
    }
  }
  if (e.type === 'fill' && !(Array.isArray(e.answer) && e.answer.length)) err(`fill без ответа ${where}`);
  if (e.type === 'build' && !(e.data.words?.length >= 3)) err(`build: слишком короткое предложение ${where}`);
  if (e.type === 'match' && e.data.pairs?.length !== 5) err(`match: нужно 5 пар ${where}`);
  if (!e.explanation) err(`нет объяснения ${where}`);
}

// дубликаты слов внутри уровня (одинаковый id → ошибка upsert)
const seenW = new Set();
for (const w of words) { const k = `${w.level_id}:${w.en.toLowerCase()}`; if (seenW.has(k)) err(`дубликат слова ${w.en} (уровень ${w.level_id})`); seenW.add(k); }
// дубли варианта ответа: правильный ответ среди неправильных блоков
for (const e of exercises) { if (e.type === 'mc' && e.kind === 'practice' && e.data.options && new Set(e.data.options.map((o) => o.toLowerCase())).size !== e.data.options.length) err(`повтор вариантов: ${e.prompt}`); }

console.log('\nУровень              темы  упр.  слов  entry');
for (const l of LEVELS) {
  const ts = topics.filter((t) => t.level_id === l.id);
  const ex = exercises.filter((e) => e.level_id === l.id && e.kind !== 'entry').length;
  const en = exercises.filter((e) => e.level_id === l.id && e.kind === 'entry').length;
  const w = words.filter((x) => x.level_id === l.id).length;
  console.log(`${l.title.padEnd(20)} ${String(ts.length).padStart(4)} ${String(ex).padStart(5)} ${String(w).padStart(5)} ${String(en).padStart(6)}`);
  if (!contents[l.id]) { err(`нет файла level${l.id}.js`); continue; }
  if (w < 30) err(`${l.title}: слов ${w} < 30`);
  if (en < 20 || en > 25) err(`${l.title}: entry-вопросов ${en}`);
  for (const t of ts) {
    const n = exercises.filter((e) => e.topic_id === t.id).length;
    const min = ['reading', 'logic'].includes(t.section) || t.section.startsWith('ielts') ? 6 : 20;
    if (n < min) err(`${l.title}/${t.slug}: заданий ${n} < ${min}`);
  }
  for (const s of ['grammar', 'vocabulary', 'reading', 'logic', 'practice', 'final']) if (!ts.some((t) => t.section === s)) err(`${l.title}: нет раздела ${s}`);
}
console.log(`\nВсего: тем ${topics.length}, упражнений ${exercises.length}, слов ${words.length}, IELTS-задач ${ieltsTasks.length}`);
console.log(errors ? `\n${errors} ошибок` : '\nВсё ок ✔');
process.exit(errors ? 1 : 0);
