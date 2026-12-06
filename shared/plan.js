// Логика плана обучения — общая для сервера (рассылка) и клиента (страница «План»)
export const DAYS_PER_MONTH = 30;
export const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const diffDays = (a, b) => Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
export const wordsPerDay = (n, months) => clamp(Math.ceil(n / (months * DAYS_PER_MONTH)), 1, 20);
export const localDate = (offsetMin, now = Date.now()) => new Date(now + offsetMin * 60000).toISOString().slice(0, 10);
export const localHour = (offsetMin, now = Date.now()) => new Date(now + offsetMin * 60000).getUTCHours();
export const localMinutes = (offsetMin, now = Date.now()) => { const d = new Date(now + offsetMin * 60000); return d.getUTCHours() * 60 + d.getUTCMinutes(); };

// Урок дня: слова каждый день, грамматика — через день (дни 1, 3, 5 …)
export function buildLesson(plan, words, grammar, today) {
  const totalDays = plan.months * DAYS_PER_MONTH;
  const day = Math.max(1, diffDays(plan.started_on, today) + 1);
  const n = words.length;
  const wpd = wordsPerDay(n, plan.months);
  const start = n ? ((day - 1) * wpd) % n : 0;
  const todays = [];
  for (let i = 0; i < wpd && n; i += 1) todays.push(words[(start + i) % n]);
  const gIdx = Math.floor((day - 1) / 2);
  const hasGrammar = (day - 1) % 2 === 0 && grammar.length > 0;
  return {
    day, totalDays, finished: day > totalDays, wordsPerDay: wpd, words: todays,
    review: n > 0 && (day - 1) * wpd >= n,
    grammar: hasGrammar ? grammar[gIdx % grammar.length] : null,
    grammarNumber: gIdx + 1,
  };
}
