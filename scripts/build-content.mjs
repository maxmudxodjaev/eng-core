// Превращает компактные файлы контента (scripts/content/levelN.js, ielts.js)
// в строки для таблиц Supabase: levels, topics, exercises, words, ielts_tasks.
import crypto from 'node:crypto';
import { LEVELS } from './content/levels.js';

const hash = (s) => crypto.createHash('sha1').update(s).digest();
export const uid = (key) => {
  const h = hash(key);
  h[6] = (h[6] & 0x0f) | 0x50;
  h[8] = (h[8] & 0x3f) | 0x80;
  const x = h.subarray(0, 16).toString('hex');
  return `${x.slice(0, 8)}-${x.slice(8, 12)}-${x.slice(12, 16)}-${x.slice(16, 20)}-${x.slice(20)}`;
};

function rngFrom(seed) {
  let a = hash(seed).readUInt32LE(0);
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffle = (arr, rnd) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const pick = (arr, n, rnd) => shuffle(arr, rnd).slice(0, n);

// ---------- генераторы упражнений ----------
function mcRow(prompt, options, correctIdx, expl, rnd, extra = {}) {
  const correct = options[correctIdx];
  const opts = shuffle(options, rnd);
  return { type: 'mc', prompt, data: { options: opts }, answer: opts.indexOf(correct), explanation: expl, ...extra };
}

function grammarExercises(topic, key, rnd) {
  const out = [];
  topic.bank.forEach((item, i) => {
    const [tpl, bad, wrongs, expl, ru] = item;
    const m = tpl.match(/\{([^}]+)\}/);
    if (!m) throw new Error(`${key}: нет {ответа} в "${tpl}"`);
    const alts = m[1].split('|');
    const ans = alts[0];
    const ok = tpl.replace(m[0], ans);
    const blank = tpl.replace(m[0], '___');
    const fillWith = (w) => tpl.replace(m[0], w);
    out.push(mcRow(blank, [ans, ...wrongs.slice(0, 3)], 0, expl, rnd, { type: 'mc' }));
    out.push({ type: 'fill', prompt: blank, data: { hint: ru || null }, answer: alts, explanation: `${expl} Правильно: «${ok}».` });
    const words = ok.split(' ');
    out.push({ type: 'build', prompt: ru || 'Составьте предложение', data: { words: shuffle(words, rnd) }, answer: [ok], explanation: `Правильный порядок: «${ok}». ${expl}` });
    const variants = [...new Set([ok, bad, ...wrongs.slice(0, 2).map(fillWith)])].slice(0, 4);
    out.push(mcRow(bad, variants, variants.indexOf(ok), `${expl} Правильно: «${ok}».`, rnd, { type: 'mistake' }));
  });
  return shuffle(out, rnd);
}

function vocabExercises(words, rnd) {
  const out = [];
  for (let i = 0; i + 5 <= words.length; i += 5) {
    const pairs = words.slice(i, i + 5).map((w) => [w[0], w[1]]);
    out.push({ type: 'match', prompt: 'Соедините слова с переводом', data: { pairs }, answer: pairs, explanation: pairs.map((p) => `${p[0]} — ${p[1]}`).join('; ') });
  }
  const all = words.map((w) => w[1]);
  const allEn = words.map((w) => w[0]);
  const mcWords = pick(words, 12, rnd);
  mcWords.forEach((w, i) => {
    if (i % 2 === 0) {
      const wrong = pick(all.filter((x) => x !== w[1]), 3, rnd);
      out.push(mcRow(`Что значит «${w[0]}»?`, [w[1], ...wrong], 0, `${w[0]} ${w[2]} — «${w[1]}». Пример: ${w[4]}`, rnd, { type: 'mc' }));
    } else {
      const wrong = pick(allEn.filter((x) => x !== w[0]), 3, rnd);
      out.push(mcRow(`Как будет по-английски «${w[1]}»?`, [w[0], ...wrong], 0, `«${w[1]}» — ${w[0]} ${w[2]}. Пример: ${w[4]}`, rnd, { type: 'mc' }));
    }
  });
  const fills = shuffle(words, rnd).filter((w) => new RegExp(`\\b${w[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(w[4]));
  fills.slice(0, 6).forEach((w) => {
    const re = new RegExp(`\\b${w[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    out.push({ type: 'fill', prompt: w[4].replace(re, '___'), data: { hint: `${w[1]} (${w[3]})` }, answer: [w[0]], explanation: `${w[0]} ${w[2]} — «${w[1]}». ${w[4]}` });
  });
  return out;
}

function readingExercises(r, rnd) {
  return r.questions.map((q) => {
    if (q.t === 'tf') {
      const options = r.tfng ? ['True', 'False', 'Not Given'] : ['True', 'False'];
      return { type: 'reading', prompt: q.q, passage: r.passage, data: { options }, answer: q.a, explanation: q.e };
    }
    const o = shuffle(q.o, rnd);
    return { type: 'reading', prompt: q.q, passage: r.passage, data: { options: o }, answer: o.indexOf(q.o[q.a]), explanation: q.e };
  });
}

function logicExercises(items, rnd) {
  return items.map((q) => mcRow(q.q, q.o, q.a, q.e, rnd, { type: 'logic' }));
}

// ---------- сборка ----------
export function buildAll(contents) {
  const levels = LEVELS.map((l, i) => ({ ...l, position: i + 1 }));
  const topics = [];
  const exercises = [];
  const words = [];
  const ieltsTasks = [];

  const addTopic = (levelId, section, slug, meta, position) => {
    const id = uid(`topic:${levelId}:${slug}`);
    topics.push({ id, level_id: levelId, section, slug, title: meta.title, summary: meta.summary || '', theory: meta.theory || '', examples: meta.examples || [], script: meta.script || null, position, published: true });
    return id;
  };
  const addEx = (topicId, levelId, kind, rows) => {
    rows.forEach((r, i) => {
      exercises.push({
        id: uid(`ex:${kind}:${topicId}:${i}:${r.prompt}`),
        topic_id: topicId, level_id: levelId, kind, type: r.type,
        prompt: r.prompt, passage: r.passage || null, data: r.data || {},
        answer: r.answer ?? null, explanation: r.explanation || '', position: i + 1,
      });
    });
    return rows;
  };

  for (const lvl of LEVELS) {
    const c = contents[lvl.id];
    if (!c) continue;
    const rnd = rngFrom(`level${lvl.id}`);
    let pos = 1;
    const pool = [];

    c.grammar.forEach((g) => {
      const id = addTopic(lvl.id, 'grammar', g.slug, g, pos++);
      const rows = addEx(id, lvl.id, 'practice', grammarExercises(g, `L${lvl.id}/${g.slug}`, rnd));
      pool.push(...rows.map((r) => ({ ...r, _cat: 'grammar' })));
    });

    const vId = addTopic(lvl.id, 'vocabulary', 'vocabulary', { ...c.vocab, examples: c.vocab.words.slice(0, 5).map((w) => [`${w[0]} ${w[2]}`, w[1]]) }, pos++);
    c.vocab.words.forEach((w, i) => words.push({ id: uid(`word:${lvl.id}:${w[0]}`), level_id: lvl.id, en: w[0], ru: w[1], transcription: w[2], pos: w[3], example: w[4], position: i + 1 }));
    const vRows = addEx(vId, lvl.id, 'practice', vocabExercises(c.vocab.words, rnd));
    pool.push(...vRows.map((r) => ({ ...r, _cat: 'vocab' })));

    (c.vocabExtra || []).forEach((v) => {
      const id = addTopic(lvl.id, 'vocabulary', v.slug, { ...v, examples: v.words.slice(0, 5).map((w) => [`${w[0]} ${w[2]}`, w[1]]) }, pos++);
      v.words.forEach((w, i) => words.push({ id: uid(`word:${lvl.id}:${w[0]}`), level_id: lvl.id, en: w[0], ru: w[1], transcription: w[2], pos: w[3], example: w[4], position: 100 + i }));
      pool.push(...addEx(id, lvl.id, 'practice', vocabExercises(v.words, rnd)).map((r) => ({ ...r, _cat: 'vocab' })));
    });

    const rId = addTopic(lvl.id, 'reading', 'reading', { ...c.reading, theory: c.reading.theory }, pos++);
    const rRows = addEx(rId, lvl.id, 'practice', readingExercises(c.reading, rnd));
    pool.push(...rRows.map((r) => ({ ...r, _cat: 'reading' })));
    (c.readingExtra || []).forEach((r) => {
      const id = addTopic(lvl.id, 'reading', r.slug, r, pos++);
      pool.push(...addEx(id, lvl.id, 'practice', readingExercises(r, rnd)).map((x) => ({ ...x, _cat: 'reading' })));
    });

    const lId = addTopic(lvl.id, 'logic', 'logic', c.logic, pos++);
    const lRows = addEx(lId, lvl.id, 'practice', logicExercises(c.logic.items, rnd));
    pool.push(...lRows.map((r) => ({ ...r, _cat: 'logic' })));
    (c.logicExtra || []).forEach((l) => {
      const id = addTopic(lvl.id, 'logic', l.slug, l, pos++);
      pool.push(...addEx(id, lvl.id, 'practice', logicExercises(l.items, rnd)).map((x) => ({ ...x, _cat: 'logic' })));
    });

    // Practice: 25 смешанных заданий
    const practiceRows = pick(pool, 25, rnd);
    const pId = addTopic(lvl.id, 'practice', 'practice', {
      title: `${lvl.title}: смешанная практика`,
      summary: '25 заданий из всех разделов уровня — закрепляем всё сразу.',
      theory: `## Как работает практика\n- Вопросы идут по одному, после каждого — разбор.\n- В конце вы увидите результат и процент.\n- Результат сохраняется, а темы отмечаются пройденными, когда набрано **70%** и больше.\n\nЕсли что-то непонятно — вернитесь в тему и спросите AI-репетитора.`,
      examples: [],
    }, pos++);
    addEx(pId, lvl.id, 'practice', practiceRows.map(strip));

    // Final: 25 заданий, по возможности других
    const used = new Set(practiceRows.map((r) => r.prompt));
    let fpool = pool.filter((r) => !used.has(r.prompt));
    if (fpool.length < 25) fpool = [...fpool, ...pool.filter((r) => used.has(r.prompt))];
    const finalRows = pick(fpool, 25, rnd);
    const fId = addTopic(lvl.id, 'final', 'final-test', {
      title: `${lvl.title}: итоговый тест`,
      summary: 'Финальная проверка уровня: 25 вопросов, проходной балл — 70%.',
      theory: `## Итоговый тест уровня ${lvl.title}\n- 25 вопросов по грамматике, словарю, чтению и логике.\n- Проходной балл — **70%**.\n- Подсказок во время теста нет — но после каждого ответа вы увидите разбор.\n\nУдачи!`,
      examples: [],
    }, pos++);
    addEx(fId, lvl.id, 'final', finalRows.map(strip));

    // Entry test: 22 вопроса, только автопроверяемые на сервере (без match)
    const g = pool.filter((r) => r._cat === 'grammar');
    const v = pool.filter((r) => r._cat === 'vocab' && r.type !== 'match');
    const lg = pool.filter((r) => r._cat === 'logic');
    const rd = pool.filter((r) => r._cat === 'reading').slice(0, 3);
    const entry = shuffle([...pick(g, 10, rnd), ...pick(v, 5, rnd), ...pick(lg, 4, rnd), ...rd], rnd);
    // читательские вопросы идут подряд, чтобы текст не повторялся
    const entrySorted = [...entry.filter((r) => r._cat !== 'reading'), ...entry.filter((r) => r._cat === 'reading')];
    addEx(uid(`entry:${lvl.id}`), lvl.id, 'entry', entrySorted.map(strip));
    // entry-упражнения не привязаны к теме
    exercises.forEach((e) => { if (e.kind === 'entry' && e.topic_id === uid(`entry:${lvl.id}`)) e.topic_id = null; });
  }

  // ---- IELTS ----
  const ie = contents.ielts;
  if (ie) {
    let pos = 100;
    ie.reading.forEach((r) => {
      const id = addTopic(7, 'ielts_reading', `ielts-reading-${r.slug}`, r, pos++);
      addEx(id, 7, 'practice', readingExercises(r, rngFrom(r.slug)));
    });
    ie.listening.forEach((r) => {
      const id = addTopic(7, 'ielts_listening', `ielts-listening-${r.slug}`, { ...r, script: r.script }, pos++);
      addEx(id, 7, 'practice', logicExercises(r.questions.map((q) => ({ ...q })), rngFrom(r.slug)).map((x) => ({ ...x, type: 'mc' })));
    });
    ie.writing.forEach((t, i) => ieltsTasks.push({ id: uid(`ielts:w:${i}`), section: 'writing', title: t.title, part: t.part, prompt: t.prompt, min_words: t.min_words, tips: t.tips || '', position: i + 1 }));
    ie.speaking.forEach((t, i) => ieltsTasks.push({ id: uid(`ielts:s:${i}`), section: 'speaking', title: t.title, part: t.part, prompt: t.prompt, min_words: 0, tips: t.tips || '', position: i + 1 }));
  }

  return { levels, topics, exercises, words, ieltsTasks };
}

function strip(r) {
  const { _cat, ...rest } = r;
  return rest;
}

export async function loadContents() {
  const contents = {};
  for (const l of LEVELS) {
    try { contents[l.id] = (await import(`./content/level${l.id}.js`)).default; } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
    // Дополнительные темы: scripts/content/extraN.js → { grammar, vocab, reading, logic } (всё — массивы)
    try {
      const x = (await import(`./content/extra${l.id}.js`)).default;
      const c = contents[l.id];
      if (c) { c.grammar = [...c.grammar, ...(x.grammar || [])]; c.vocabExtra = x.vocab || []; c.readingExtra = x.reading || []; c.logicExtra = x.logic || []; }
    } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
  }
  try { contents.ielts = (await import('./content/ielts.js')).default; } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
  return contents;
}
