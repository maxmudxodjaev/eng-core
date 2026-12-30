// ENG.CORE API: AI-репетитор, Telegram и админ-операции.
// Все секретные ключи (AI, Telegram, service role) живут только здесь.
import express from 'express';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { buildLesson, localDate, localHour, localMinutes } from '../shared/plan.js';

const env = process.env;
const PORT = Number(env.PORT || 8787);
const SUPABASE_URL = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
const SERVICE_KEY = env.SUPABASE_SERVICE_ROLE_KEY;
const ANON_KEY = env.VITE_SUPABASE_ANON_KEY || env.SUPABASE_ANON_KEY;
// По умолчанию — бесплатный Groq: достаточно указать только AI_API_KEY. Ключ вида sk-... без AI_BASE_URL считается ключом OpenAI.
const AI_KEY = env.AI_API_KEY || '';
const AI_OPENAI = AI_KEY.startsWith('sk-') && !AI_KEY.startsWith('sk-or-');
const AI = {
  base: (env.AI_BASE_URL || (AI_OPENAI ? 'https://api.openai.com/v1' : 'https://api.groq.com/openai/v1')).replace(/\/$/, ''),
  key: AI_KEY,
  model: env.AI_MODEL || (AI_OPENAI ? 'gpt-4o-mini' : 'llama-3.3-70b-versatile'),
};
const TG_TOKEN = env.TELEGRAM_BOT_TOKEN;
const ON_VERCEL = !!process.env.VERCEL;
const TG_SECRET = env.TELEGRAM_WEBHOOK_SECRET || crypto.createHash('sha256').update(`wh:${env.TELEGRAM_BOT_TOKEN || ''}`).digest('hex').slice(0, 32);

if (!SUPABASE_URL || !SERVICE_KEY) console.warn('⚠ Не заданы SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY — API работать не будет.');
const sb = createClient(SUPABASE_URL || 'http://localhost', SERVICE_KEY || 'missing', { auth: { persistSession: false } });

const app = express();
// Vercel сам разбирает тело запроса — не даём express.json читать поток повторно
app.use((req, _res, next) => { if (process.env.VERCEL && req.method !== 'GET' && req.body && typeof req.body === 'object') req._body = true; next(); });
app.use(express.json({ limit: '200kb' }));

// ---------- утилиты ----------
const wrap = (fn) => (req, res) => Promise.resolve(fn(req, res)).catch((e) => {
  console.error(e);
  res.status(e.status || 500).json({ error: e.message || 'Server error' });
});
const httpErr = (status, message) => Object.assign(new Error(message), { status });

async function auth(req, _res, next) {
  try {
    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (!token) throw httpErr(401, 'Нет авторизации');
    const { data, error } = await sb.auth.getUser(token);
    if (error || !data?.user) throw httpErr(401, 'Сессия недействительна');
    req.user = data.user;
    const { data: profile, error: pErr } = await sb.from('profiles').select('*').eq('id', data.user.id).maybeSingle();
    if (pErr) throw httpErr(500, `Сервер не может читать базу: ${pErr.message}. Проверьте SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY (нужен ключ service_role, а не anon) в .env и перезапустите npm run dev.`);
    if (!profile) throw httpErr(KEY_OK ? 401 : 500, KEY_OK ? 'Профиль не найден: выйдите и зарегистрируйтесь заново' : 'В .env вместо секретного ключа вставлен публичный (anon/publishable). Нужен service_role / Secret key — замените SUPABASE_SERVICE_ROLE_KEY и перезапустите npm run dev.');
    req.profile = profile;
    next();
  } catch (e) { next(e); }
}
const adminOnly = (req, _res, next) => (req.profile?.role === 'admin' ? next() : next(httpErr(403, 'Только для администратора')));

const hits = new Map();
function limit(max, windowMs) {
  return (req, _res, next) => {
    const k = `${req.user.id}:${req.path}`;
    const now = Date.now();
    const arr = (hits.get(k) || []).filter((t) => now - t < windowMs);
    if (arr.length >= max) return next(httpErr(429, 'Слишком много запросов, подождите немного'));
    arr.push(now); hits.set(k, arr); next();
  };
}

async function canAccessLevel(userId, levelId) {
  if (levelId === 1) return true;
  const { data } = await sb.from('user_levels').select('level_id').eq('user_id', userId).eq('level_id', levelId).maybeSingle();
  return !!data;
}

// ---------- AI ----------
const LEVEL_STYLE = {
  1: 'Ученик — абсолютный новичок (A1). Объясняй по-русски, очень просто, короткими предложениями. Английские примеры — только простейшие, с переводом.',
  2: 'Уровень A2. Объясняй по-русски, просто. Примеры на английском с переводом.',
  3: 'Уровень A2+/B1. Объясняй по-русски, добавляй простые английские фразы.',
  4: 'Уровень B1+. Объясняй по-русски, примеры на английском, перевод только для сложного.',
  5: 'Уровень B2. Можно смешивать русский и английский, давай нюансы употребления.',
  6: 'Уровень C1. Объясняй кратко, больше английского, показывай тонкости и частые ошибки.',
  7: 'Подготовка к IELTS. Объясняй чётко, привязывай к критериям экзамена, давай примеры в формате IELTS.',
};
const SYSTEM = (levelId, extra = '') => `Ты — AI-репетитор английского платформы ENG.CORE. ${LEVEL_STYLE[levelId] || ''}
Правила: не придумывай «официальные» задания платформы и не меняй правильные ответы — они хранятся в базе. Если ученик просит упражнения, можешь дать короткие примеры для самопроверки, явно называя их «мини-примерами». Отвечай дружелюбно, структурно, без воды. Используй markdown-lite: ## заголовки, - списки, **жирный**. ${extra}`;

async function callAI(messages, { maxTokens = 900, temperature = 0.4 } = {}) {
  if (!AI.key) throw httpErr(503, 'AI не настроен: задайте AI_API_KEY на сервере');
  const r = await fetch(`${AI.base}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${AI.key}` },
    body: JSON.stringify({ model: AI.model, messages, max_tokens: maxTokens, temperature }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw httpErr(502, `AI error: ${j?.error?.message || r.status}`);
  return j.choices?.[0]?.message?.content?.trim() || '';
}

async function loadTopic(req, topicId) {
  const { data: topic } = await sb.from('topics').select('*').eq('id', topicId).maybeSingle();
  if (!topic) throw httpErr(404, 'Тема не найдена');
  if (!(await canAccessLevel(req.user.id, topic.level_id)) && req.profile.role !== 'admin') throw httpErr(403, 'Уровень закрыт');
  return topic;
}
const topicBrief = (t) => `Тема: ${t.title}\nУровень №${t.level_id}, раздел: ${t.section}\nКонспект темы:\n${(t.theory || '').slice(0, 2500)}\nПримеры: ${JSON.stringify(t.examples || []).slice(0, 800)}`;

app.get('/api/health', (_req, res) => res.json({ ok: true, ai: !!AI.key, telegram: !!TG_TOKEN }));

app.post('/api/ai/explain', auth, limit(20, 600000), wrap(async (req, res) => {
  const topic = await loadTopic(req, req.body.topicId);
  if (!req.body.refresh) {
    const { data: cached } = await sb.from('ai_cache').select('content').eq('topic_id', topic.id).maybeSingle();
    if (cached) return res.json({ content: cached.content, cached: true });
  }
  const content = await callAI([
    { role: 'system', content: SYSTEM(topic.level_id) },
    { role: 'user', content: `${topicBrief(topic)}\n\nОбъясни тему: 1) суть простыми словами, 2) главные правила, 3) 4–5 примеров с переводом, 4) 2–3 типичные ошибки русскоговорящих и как их избежать. Не больше 350 слов.` },
  ], { maxTokens: 1000 });
  await sb.from('ai_cache').upsert({ topic_id: topic.id, content, updated_at: new Date().toISOString() });
  res.json({ content, cached: false });
}));

app.post('/api/ai/memo', auth, limit(30, 600000), wrap(async (req, res) => {
  const topic = await loadTopic(req, req.body.topicId);
  const { data: cached } = await sb.from('ai_memo').select('content').eq('topic_id', topic.id).maybeSingle();
  if (cached) return res.json({ content: cached.content, cached: true });
  const content = await callAI([
    { role: 'system', content: SYSTEM(topic.level_id, 'Ты пишешь короткие запоминалки для школьной доски.') },
    { role: 'user', content: `${topicBrief(topic)}\n\nПридумай запоминалку для этой темы: 3 короткие строки на русском. Каждая строка до 90 символов, без заголовков и списков. Строка 1 — главное правило в одной фразе. Строка 2 — ассоциация или рифма для запоминания. Строка 3 — совет, как быстро проверить себя. Примеры на английском пиши *курсивом*.` },
  ], { maxTokens: 300 });
  await sb.from('ai_memo').upsert({ topic_id: topic.id, content, updated_at: new Date().toISOString() });
  res.json({ content, cached: false });
}));

app.post('/api/ai/chat', auth, limit(30, 600000), wrap(async (req, res) => {
  const topic = await loadTopic(req, req.body.topicId);
  const history = (Array.isArray(req.body.messages) ? req.body.messages : []).slice(-8).map((m) => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '').slice(0, 1200) }));
  if (!history.length) throw httpErr(400, 'Пустое сообщение');
  const content = await callAI([{ role: 'system', content: SYSTEM(topic.level_id, `Отвечай на вопросы ученика по теме. Контекст:\n${topicBrief(topic)}`) }, ...history], { maxTokens: 700 });
  res.json({ content });
}));

app.post('/api/ai/mistake', auth, limit(40, 600000), wrap(async (req, res) => {
  const { data: ex } = await sb.from('exercises').select('*').eq('id', req.body.exerciseId).maybeSingle();
  if (!ex || ex.kind === 'entry') throw httpErr(404, 'Задание не найдено');
  if (!(await canAccessLevel(req.user.id, ex.level_id)) && req.profile.role !== 'admin') throw httpErr(403, 'Уровень закрыт');
  let correct = ex.answer;
  if (typeof ex.answer === 'number') correct = ex.data.options?.[ex.answer];
  if (ex.type === 'match') correct = (ex.data.pairs || []).map((p) => p.join(' = ')).join('; ');
  const content = await callAI([
    { role: 'system', content: SYSTEM(ex.level_id, 'Разбирай ошибку: почему ответ ученика неверный, почему правильный верный, и как запомнить правило. Правильный ответ НЕ меняй — он дан в базе. До 150 слов.') },
    { role: 'user', content: `Задание: ${ex.prompt}\n${ex.passage ? `Текст: ${ex.passage}\n` : ''}Ответ ученика: ${String(req.body.userAnswer ?? '').slice(0, 300)}\nПравильный ответ (из базы): ${JSON.stringify(correct)}\nОфициальное объяснение: ${ex.explanation}` },
  ], { maxTokens: 500 });
  res.json({ content });
}));

app.post('/api/ai/feedback', auth, limit(10, 600000), wrap(async (req, res) => {
  const { section, prompt, text } = req.body;
  if (!['writing', 'speaking'].includes(section)) throw httpErr(400, 'Неверный раздел');
  const body = String(text || '').slice(0, 6000);
  if (body.trim().split(/\s+/).length < 15) throw httpErr(400, 'Слишком короткий текст для оценки');
  const criteria = section === 'writing'
    ? 'Task Achievement/Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy'
    : 'Fluency and Coherence, Lexical Resource, Grammatical Range and Accuracy (произношение оценить нельзя — ответ дан текстом)';
  const out = await callAI([
    { role: 'system', content: SYSTEM(7, `Ты опытный экзаменатор IELTS. Оцени ответ по критериям: ${criteria}. Дай оценку по каждому критерию (шкала 1–9, шаг 0.5), 3 сильные стороны, 3 главные ошибки с исправлениями и совет. Последняя строка ответа строго в формате: BAND: X.X (общий ориентировочный балл).`) },
    { role: 'user', content: `Задание: ${String(prompt || '').slice(0, 1500)}\n\nОтвет ученика:\n${body}` },
  ], { maxTokens: 1100, temperature: 0.3 });
  const m = out.match(/BAND:\s*([0-9](?:\.[05])?)/i);
  res.json({ content: out.replace(/\n?BAND:.*$/i, '').trim(), band: m ? Number(m[1]) : null });
}));

// ---------- Telegram ----------
async function tg(method, payload) {
  if (!TG_TOKEN) throw httpErr(503, 'Telegram не настроен: задайте TELEGRAM_BOT_TOKEN на сервере');
  const r = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  const j = await r.json().catch(() => ({}));
  if (!j.ok) throw httpErr(502, `Telegram: ${j.description || r.status}`);
  return j.result;
}
const sendTg = (chatId, text) => tg('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true });
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

let botUsername = env.VITE_TELEGRAM_BOT_USERNAME || '';
async function ensureBot() {
  if (!botUsername && TG_TOKEN) botUsername = (await tg('getMe', {})).username;
  return botUsername;
}

app.post('/api/telegram/link', auth, limit(10, 600000), wrap(async (req, res) => {
  const bot = await ensureBot();
  const code = crypto.randomBytes(6).toString('hex');
  await sb.from('telegram_links').delete().eq('user_id', req.user.id);
  await sb.from('telegram_links').insert({ code, user_id: req.user.id, expires_at: new Date(Date.now() + 15 * 60000).toISOString() });
  res.json({ url: `https://t.me/${bot}?start=${code}`, bot });
}));

app.post('/api/telegram/unlink', auth, wrap(async (req, res) => {
  await sb.from('profiles').update({ telegram_chat_id: null, telegram_username: null }).eq('id', req.user.id);
  res.json({ ok: true });
}));

app.post('/api/telegram/test', auth, limit(5, 600000), wrap(async (req, res) => {
  if (!req.profile.telegram_chat_id) throw httpErr(400, 'Telegram не подключён');
  await sendTg(req.profile.telegram_chat_id, `✅ <b>ENG.CORE</b>: уведомления работают, ${esc(req.profile.name)}!`);
  res.json({ ok: true });
}));

app.post('/api/telegram/notify', auth, limit(30, 600000), wrap(async (req, res) => {
  const p = req.profile;
  if (!p.telegram_chat_id || !p.notify_enabled || !TG_TOKEN) return res.json({ sent: false });
  const { type, title, percent, level } = req.body || {};
  const t = esc(String(title || '').slice(0, 80));
  const pc = Math.max(0, Math.min(100, Number(percent) || 0));
  const messages = {
    topic_completed: `🎯 <b>${t}</b> пройдена! Результат: <b>${pc}%</b>. Так держать!`,
    level_unlocked: `🔓 Открыт уровень <b>${t}</b> (${pc}%). Добро пожаловать на новый уровень!`,
    level_failed: `📘 Вступительный тест <b>${t}</b>: ${pc}%. Нужно 70% — попробуйте ещё раз после повторения.`,
    final_passed: `🏆 Итоговый тест <b>${t}</b> сдан на <b>${pc}%</b>!`,
    ielts_done: `🎓 IELTS: <b>${t}</b> — ориентировочный band <b>${(pc / 10).toFixed(1)}</b>.`,
  };
  const msg = messages[type];
  if (!msg) throw httpErr(400, 'Неизвестный тип уведомления');
  await sendTg(p.telegram_chat_id, msg);
  res.json({ sent: true });
}));

const AUTO_URL = env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '';
const PUBLIC_URL = (env.PUBLIC_URL || AUTO_URL).replace(/\/$/, '');
let seenUrl = '';
const fromReq = (req) => { const h = req.headers['x-forwarded-host'] || req.headers.host || ''; if (h && !/^localhost|^127\./.test(h)) seenUrl = `https://${String(h).split(',')[0]}`; };
const baseUrl = () => PUBLIC_URL || seenUrl;
const isHttps = () => baseUrl().startsWith('https://');
const webBtn = (text, p = '') => ({ inline_keyboard: [[{ text, web_app: { url: `${baseUrl()}${p}` } }]] });
const sendKb = (chatId, text, markup) => tg('sendMessage', { chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true, reply_markup: markup });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function handleUpdate(u) {
  const m = u.message;
  if (!m?.text) return;
  const chatId = m.chat.id;
  const [cmd, arg] = m.text.trim().split(/\s+/);
  if (cmd === '/start' && arg) {
    const { data: link } = await sb.from('telegram_links').select('*').eq('code', arg).maybeSingle();
    if (!link || new Date(link.expires_at) < new Date()) return sendTg(chatId, '⚠️ Ссылка устарела. Нажмите «Подключить Telegram» на сайте ещё раз.');
    await sb.from('profiles').update({ telegram_chat_id: chatId, telegram_username: m.from?.username || null }).eq('id', link.user_id);
    await sb.from('telegram_links').delete().eq('code', arg);
    return sendTg(chatId, '✅ Telegram подключён к ENG.CORE. Буду присылать уроки и уведомления.\n\n/stop — отключить уведомления');
  }
  if (cmd === '/stop') {
    await sb.from('profiles').update({ notify_enabled: false }).eq('telegram_chat_id', chatId);
    return sendTg(chatId, '🔕 Уведомления отключены. Включить можно в профиле приложения.');
  }
  if (cmd === '/plan') return isHttps() ? sendKb(chatId, '📅 Ваш план обучения и урок дня:', webBtn('Открыть план', '/plan')) : sendTg(chatId, 'Откройте приложение кнопкой меню внизу слева.');
  let acc = '';
  try { const r = await ensureTgUser(m.from); acc = `✅ Аккаунт подключён: <b>${esc(r.name)}</b>\n\n`; } catch (e) { console.error('auto-connect:', e.message); }
  const name = esc(m.from?.first_name || 'друг');
  if (!isHttps()) return sendTg(chatId, `👋 Привет, <b>${name}</b>!\n\n${acc}Это <b>ENG.CORE</b> — английский от Beginner до IELTS. Откройте приложение кнопкой меню внизу слева. Регистрация не нужна.`);
  return sendKb(chatId, `👋 Привет, <b>${name}</b>!\n\n${acc}Это <b>ENG.CORE</b> — английский от Beginner до IELTS. Регистрация не нужна: вы войдёте под своим Telegram-аккаунтом.\n\n📅 Выберите срок обучения — и я буду присылать слова каждый день и грамматику через день.`, webBtn('🚀 Открыть ENG.CORE'));
}

app.post('/api/telegram/webhook/:secret', wrap(async (req, res) => {
  if (req.params.secret !== TG_SECRET) return res.sendStatus(403);
  fromReq(req);
  await handleUpdate(req.body).catch(console.error);
  await maybeTick();
  res.sendStatus(200);
}));

// Vercel: бот работает через webhook. Откройте один раз https://ВАШ-САЙТ/api/telegram/setup
async function setupTelegram() {
  await ensureBot();
  await tg('setWebhook', { url: `${baseUrl()}/api/telegram/webhook/${TG_SECRET}`, allowed_updates: ['message', 'callback_query'] });
  await tg('setMyCommands', { commands: [{ command: 'start', description: 'Открыть ENG.CORE' }, { command: 'plan', description: 'План и урок дня' }, { command: 'stop', description: 'Отключить уведомления' }] });
  if (isHttps()) await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'ENG.CORE', web_app: { url: baseUrl() } } });
  return botUsername;
}
const setupPage = wrap(async (req, res) => {
  fromReq(req);
  const rows = [];
  const add = (ok, title, hint = '') => rows.push({ ok, title, hint });
  add(!!SUPABASE_URL, 'VITE_SUPABASE_URL', 'Добавьте переменную в Vercel → Settings → Environment Variables');
  add(!!ANON_KEY, 'VITE_SUPABASE_ANON_KEY', 'Публичный (anon / publishable) ключ Supabase');
  add(KEY_OK, 'SUPABASE_SERVICE_ROLE_KEY', `Нужен СЕКРЕТНЫЙ ключ (service_role / sb_secret_…). Сейчас роль: ${keyRole(SERVICE_KEY || '')}`);
  if (KEY_OK) {
    for (const t of ['levels', 'exercises', 'study_plans', 'scheduled_messages']) {
      const { error } = await sb.from(t).select('*', { head: true, count: 'exact' }).limit(1);
      add(!error, `База: таблица ${t}`, t === 'study_plans' || t === 'scheduled_messages' ? 'Выполните supabase/update-2.sql в SQL Editor' : 'Выполните supabase/schema.sql и seed-файлы');
    }
  }
  add(!!AI_KEY, 'AI_API_KEY', 'Не обязательно: без него AI-объяснения выключены');
  add(!!env.ADMIN_TELEGRAM_USERNAMES, 'ADMIN_TELEGRAM_USERNAMES', 'Ваш юзернейм в Telegram без @ — чтобы стать админом');
  add(isHttps(), `Адрес сайта: ${baseUrl() || 'не определён'}`, 'Откройте эту страницу по https-адресу сайта');
  if (TG_TOKEN && isHttps()) {
    try {
      const name = await setupTelegram();
      const info = await tg('getWebhookInfo', {});
      add(true, `Бот @${name} подключён`);
      add(!info.last_error_message, 'Webhook Telegram', info.last_error_message || '');
    } catch (e) { add(false, 'Telegram', e.message); }
  } else add(!!TG_TOKEN, 'TELEGRAM_BOT_TOKEN', 'Токен от @BotFather');
  const good = rows.every((r) => r.ok || r.title === 'AI_API_KEY');
  res.type('html').send(`<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>ENG.CORE setup</title><body style="font:16px system-ui;max-width:640px;margin:30px auto;padding:0 16px"><h2>${good ? '✅ Всё работает — напишите боту /start' : '⚠️ Есть что исправить'}</h2>${rows.map((r) => `<p>${r.ok ? '✅' : '❌'} <b>${esc(r.title)}</b>${!r.ok && r.hint ? `<br><small>${esc(r.hint)}</small>` : ''}</p>`).join('')}<p><small>После исправления обновите эту страницу.</small></p>`);
});
app.get('/api/setup', setupPage);
app.get('/api/telegram/setup', setupPage);
// Рассылки на Vercel: внешний cron (cron-job.org) дёргает этот адрес раз в минуту
app.get('/api/cron', wrap(async (_req, res) => {
  const report = await tick();
  const now = new Date(Date.now() + 300 * 60000);
  res.json({ ok: true, tashkent_time: now.toISOString().slice(11, 16), report });
}));

async function startTelegram() {
  if (!TG_TOKEN) return console.log('ℹ Telegram: токен не задан, бот отключён');
  try {
    await ensureBot();
    await tg('deleteWebhook', {});
    await tg('setMyCommands', { commands: [{ command: 'start', description: 'Открыть ENG.CORE' }, { command: 'plan', description: 'План и урок дня' }, { command: 'stop', description: 'Отключить уведомления' }] });
    if (isHttps()) await tg('setChatMenuButton', { menu_button: { type: 'web_app', text: 'ENG.CORE', web_app: { url: baseUrl() } } });
    console.log(`✓ Telegram-бот @${botUsername} запущен${isHttps() ? `, приложение: ${baseUrl()}` : ' (PUBLIC_URL не задан — используйте кнопку меню из BotFather)'}`);
    let offset = 0;
    (async function loop() {
      for (;;) {
        try {
          const r = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/getUpdates?timeout=25&offset=${offset}`);
          const j = await r.json();
          for (const u of j.result || []) { offset = u.update_id + 1; await handleUpdate(u).catch(console.error); }
        } catch { await sleep(4000); }
      }
    })();
  } catch (e) { console.error('Telegram init:', e.message); }
}

// ---------- Вход через Telegram Mini App ----------
function verifyInitData(initData) {
  const p = new URLSearchParams(initData);
  const hash = p.get('hash');
  p.delete('hash');
  if (!hash) throw httpErr(401, 'Нет данных Telegram — откройте приложение через бота');
  const str = [...p.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = crypto.createHmac('sha256', 'WebAppData').update(TG_TOKEN).digest();
  const calc = crypto.createHmac('sha256', secret).update(str).digest('hex');
  const ok = calc.length === hash.length && crypto.timingSafeEqual(Buffer.from(calc), Buffer.from(hash));
  if (!ok) throw httpErr(401, 'Подпись Telegram не прошла проверку');
  if (Date.now() / 1000 - Number(p.get('auth_date') || 0) > 86400) throw httpErr(401, 'Сессия Telegram устарела — откройте приложение заново');
  return JSON.parse(p.get('user') || '{}');
}

// Создаёт (или находит) аккаунт по Telegram-пользователю, подключает чат и имя. Вызывается из /start и при входе в Mini App.
async function ensureTgUser(tu) {
  if (!ANON_KEY) throw httpErr(500, 'Не задан VITE_SUPABASE_ANON_KEY');
  if (!KEY_OK) throw httpErr(500, 'SUPABASE_SERVICE_ROLE_KEY должен быть секретным ключом (service_role / sb_secret_…)');
  const email = `tg${tu.id}@engcore.app`;
  const password = crypto.createHmac('sha256', `engcore-pw:${SERVICE_KEY}`).update(String(tu.id)).digest('hex');
  const name = String(tu.username || tu.first_name || `user${tu.id}`).slice(0, 40);
  const anon = createClient(SUPABASE_URL, ANON_KEY, { auth: { persistSession: false } });
  let { data, error } = await anon.auth.signInWithPassword({ email, password });
  if (error) {
    const c = await sb.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { name } });
    if (c.error && !/already/i.test(c.error.message)) throw httpErr(500, c.error.message);
    ({ data, error } = await anon.auth.signInWithPassword({ email, password }));
    if (error) throw httpErr(500, error.message);
  }
  const uid = data.user.id;
  const admins = String(env.ADMIN_TELEGRAM_USERNAMES || '').split(',').map((x) => x.trim().replace(/^@/, '').toLowerCase()).filter(Boolean);
  const patch = { name, telegram_chat_id: tu.id, telegram_username: tu.username || null, last_active_at: new Date().toISOString() };
  if (tu.username && admins.includes(tu.username.toLowerCase())) patch.role = 'admin';
  const { data: prof } = await sb.from('profiles').select('id').eq('id', uid).maybeSingle();
  if (prof) await sb.from('profiles').update(patch).eq('id', uid);
  else await sb.from('profiles').insert({ id: uid, ...patch });
  await sb.from('user_levels').upsert({ user_id: uid, level_id: 1 });
  return { uid, name, session: data.session };
}

app.post('/api/telegram/auth', wrap(async (req, res) => {
  if (!TG_TOKEN) throw httpErr(503, 'TELEGRAM_BOT_TOKEN не задан на сервере');
  const tu = verifyInitData(String(req.body.initData || ''));
  if (!tu.id) throw httpErr(401, 'Нет пользователя Telegram');
  const { session } = await ensureTgUser(tu);
  res.json({ access_token: session.access_token, refresh_token: session.refresh_token });
}));

// ---------- Ежедневные уроки и расписание сообщений ----------
async function lessonFor(plan, today) {
  const [w, g] = await Promise.all([
    sb.from('words').select('en,ru,transcription,pos,example').eq('level_id', plan.level_id).order('position'),
    sb.from('topics').select('id,title,summary').eq('level_id', plan.level_id).eq('section', 'grammar').eq('published', true).order('position'),
  ]);
  return buildLesson(plan, w.data || [], g.data || [], today);
}

async function sendLessons() {
  const { data: plans } = await sb.from('study_plans').select('*, profiles!inner(name, telegram_chat_id, notify_enabled)').eq('active', true);
  for (const plan of plans || []) {
    const pr = plan.profiles;
    const today = localDate(plan.tz_offset);
    if (!pr?.telegram_chat_id || !pr.notify_enabled || plan.last_sent_on === today || localHour(plan.tz_offset) < plan.send_hour) continue;
    try {
      const lesson = await lessonFor(plan, today);
      const { data: lv } = await sb.from('levels').select('title').eq('id', plan.level_id).maybeSingle();
      if (lesson.finished) {
        await sendTg(pr.telegram_chat_id, `🎓 Поздравляем, ${esc(pr.name)}! Вы прошли курс <b>${esc(lv?.title)}</b> по плану. Выберите новый срок или уровень в разделе «План».`);
        await sb.from('study_plans').update({ active: false, last_sent_on: today }).eq('user_id', plan.user_id);
        continue;
      }
      let text = `📚 <b>${esc(lv?.title)}</b> · день ${lesson.day} из ${lesson.totalDays}${lesson.review ? ' · повторение' : ''}\n\n🔤 <b>Слова дня:</b>\n`;
      text += lesson.words.map((w) => `• <b>${esc(w.en)}</b> ${esc(w.transcription || '')} — ${esc(w.ru)}\n   <i>${esc(w.example || '')}</i>`).join('\n');
      if (lesson.grammar) text += `\n\n📖 <b>Тема дня (грамматика):</b> ${esc(lesson.grammar.title)}\n${esc(lesson.grammar.summary || '')}`;
      else text += '\n\n💡 Завтра — новая тема грамматики.';
      if (isHttps()) await sendKb(pr.telegram_chat_id, text, webBtn('Открыть урок', '/plan'));
      else await sendTg(pr.telegram_chat_id, text);
      await sb.from('study_plans').update({ last_sent_on: today }).eq('user_id', plan.user_id);
      await sleep(60);
    } catch (e) { console.error('lesson', plan.user_id, e.message); }
  }
}

const pmap = async (arr, n, fn) => { for (let i = 0; i < arr.length; i += n) await Promise.all(arr.slice(i, i + n).map(fn)); };
const parseTime = (t) => { const m = String(t || '').match(/(\d{1,2})\s*[:.\-]\s*(\d{2})/); return m ? Number(m[1]) * 60 + Number(m[2]) : null; };

async function sendScheduled(report = []) {
  const { data: msgs, error } = await sb.from('scheduled_messages').select('*').eq('active', true);
  if (error) { report.push({ error: `Не читается таблица scheduled_messages: ${error.message}. Выполните supabase/update-2.sql` }); return; }
  for (const m of msgs || []) {
    const name = m.title || String(m.text).slice(0, 30);
    const today = localDate(m.tz_offset);
    const target = parseTime(m.send_time);
    const now = localMinutes(m.tz_offset);
    if (target === null) { report.push({ name, skipped: `неверное время «${m.send_time}», пишите ЧЧ:ММ, например 08:00` }); continue; }
    if (m.last_sent_on === today) { report.push({ name, skipped: 'сегодня уже отправлено' }); continue; }
    if (now < target) { report.push({ name, skipped: `ещё рано (сейчас ${Math.floor(now / 60)}:${String(now % 60).padStart(2, '0')}, нужно ${m.send_time})` }); continue; }
    if (now > target + 360) { report.push({ name, skipped: 'время прошло более 6 часов назад — отправится завтра' }); continue; }
    if (m.repeat === 'once' && String(m.send_date) !== today) { report.push({ name, skipped: `разовое, дата ${m.send_date || 'не указана'}` }); continue; }
    // атомарно «занимаем» отправку, чтобы два запуска не продублировали сообщение
    const { data: claimed } = await sb.from('scheduled_messages').update({ last_sent_on: today, ...(m.repeat === 'once' ? { active: false } : {}) }).eq('id', m.id).or(`last_sent_on.is.null,last_sent_on.neq.${today}`).select('id');
    if (!claimed?.length) { report.push({ name, skipped: 'уже отправляется другим запуском' }); continue; }
    const { data: users } = await sb.from('profiles').select('telegram_chat_id,name').not('telegram_chat_id', 'is', null).eq('notify_enabled', true);
    let ok = 0;
    await pmap(users || [], 20, async (u) => { try { await sendTg(u.telegram_chat_id, `${m.title ? `<b>${esc(m.title)}</b>\n` : ''}${fillName(m.text, u.name)}`); ok++; } catch { /* пользователь заблокировал бота */ } });
    report.push({ name, sent: ok, total: users?.length || 0 });
    console.log(`✓ Рассылка «${name}» → ${ok}/${users?.length || 0}`);
  }
}

// {name}/{имя} → имя пользователя (текст экранируется для Telegram HTML)
const fillName = (text, name) => esc(text).replace(/\{(name|имя)\}/gi, esc(String(name || '').trim() || 'друг'));
const getSetting = async (key) => (await sb.from('app_settings').select('value').eq('key', key).maybeSingle()).data?.value || null;

// Напоминание тем, кто давно не заходил
async function sendInactive(report = []) {
  const cfg = await getSetting('inactive');
  if (!cfg?.enabled) return;
  const today = localDate(300);
  const target = parseTime(cfg.send_time || '18:00');
  const now = localMinutes(300);
  if (target === null || now < target || now > target + 360) return;
  if (cfg.last_run === today) return;
  // атомарно занимаем сегодняшний запуск
  const { data: claimed } = await sb.from('app_settings').update({ value: { ...cfg, last_run: today } }).eq('key', 'inactive').select('key');
  if (!claimed?.length) return;
  const days = Math.max(1, Number(cfg.days) || 3);
  const repeat = Math.max(1, Number(cfg.repeat_days) || 7);
  const limitInactive = new Date(Date.now() - days * 864e5).toISOString();
  const limitNudge = new Date(Date.now() - repeat * 864e5).toISOString();
  const { data: users } = await sb.from('profiles').select('id,name,telegram_chat_id,last_active_at,created_at,last_nudge_at')
    .not('telegram_chat_id', 'is', null).eq('notify_enabled', true).limit(2000);
  const list = (users || []).filter((u) => (u.last_active_at || u.created_at) < limitInactive && (!u.last_nudge_at || u.last_nudge_at < limitNudge));
  let ok = 0;
  await pmap(list, 20, async (u) => {
    try {
      if (isHttps()) await sendKb(u.telegram_chat_id, fillName(cfg.text, u.name), webBtn('Вернуться', '/path')); else await sendTg(u.telegram_chat_id, fillName(cfg.text, u.name));
      await sb.from('profiles').update({ last_nudge_at: new Date().toISOString() }).eq('id', u.id); ok++;
    } catch { /* заблокировал бота */ }
  });
  report.push({ name: 'Неактивные', sent: ok, total: list.length });
}

// Публикация уроков по времени и уведомление
async function releaseTopics(report = []) {
  const { data: due } = await sb.from('topics').select('id,title,level_id,section').eq('published', false).not('publish_at', 'is', null).lte('publish_at', new Date().toISOString()).limit(20);
  if (!due?.length) return;
  const cfg = (await getSetting('lesson_release')) || { enabled: true, text: '🆕 {name}, вышел новый урок: {title} ({level})' };
  const { data: lvs } = await sb.from('levels').select('id,title');
  for (const t of due) {
    const { data: claimed } = await sb.from('topics').update({ published: true, notified_at: new Date().toISOString() }).eq('id', t.id).eq('published', false).select('id');
    if (!claimed?.length) continue;
    if (!cfg.enabled) { report.push({ name: `Урок «${t.title}»`, published: true }); continue; }
    const lvTitle = lvs?.find((l) => l.id === t.level_id)?.title || '';
    let q = sb.from('profiles').select('id,name,telegram_chat_id').not('telegram_chat_id', 'is', null).eq('notify_enabled', true).limit(3000);
    let users = (await q).data || [];
    if (t.level_id > 1) {
      const { data: ul } = await sb.from('user_levels').select('user_id').eq('level_id', t.level_id);
      const set = new Set((ul || []).map((r) => r.user_id));
      users = users.filter((u) => set.has(u.id));
    }
    let ok = 0;
    await pmap(users, 20, async (u) => {
      const text = esc(cfg.text).replace(/\{(name|имя)\}/gi, esc(u.name || 'друг')).replace(/\{title\}/gi, esc(t.title)).replace(/\{level\}/gi, esc(lvTitle));
      try { if (isHttps()) await sendKb(u.telegram_chat_id, text, webBtn('Открыть урок', `/topic/${t.id}`)); else await sendTg(u.telegram_chat_id, text); ok++; } catch { /* пропуск */ }
    });
    report.push({ name: `Новый урок «${t.title}»`, sent: ok, total: users.length });
    console.log(`✓ Урок «${t.title}» опубликован → ${ok}/${users.length}`);
  }
}

let ticking = false;
let lastTick = 0;
async function tick(report = []) {
  if (!TG_TOKEN) { report.push({ error: 'TELEGRAM_BOT_TOKEN не задан' }); return report; }
  if (!KEY_OK) { report.push({ error: 'SUPABASE_SERVICE_ROLE_KEY не секретный' }); return report; }
  if (ticking) return report;
  ticking = true; lastTick = Date.now();
  try { await sendLessons(); await sendScheduled(report); await releaseTopics(report); await sendInactive(report); } catch (e) { console.error('tick:', e.message); report.push({ error: e.message }); }
  ticking = false;
  return report;
}
// На Vercel нет постоянного процесса: проверяем расписание при каждом обращении к боту (не чаще раза в минуту)
const maybeTick = async () => { if (Date.now() - lastTick > 60000) await tick().catch(() => {}); };
if (!ON_VERCEL) { setInterval(tick, 60000); setTimeout(tick, 15000); }

// ---------- Админ ----------
app.post('/api/admin/claim', auth, limit(5, 600000), wrap(async (req, res) => {
  if (!env.ADMIN_SECRET) throw httpErr(503, 'ADMIN_SECRET не задан на сервере');
  const a = Buffer.from(String(req.body.secret || ''));
  const b = Buffer.from(env.ADMIN_SECRET);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) throw httpErr(403, 'Неверный ключ');
  await sb.from('profiles').update({ role: 'admin' }).eq('id', req.user.id);
  res.json({ ok: true });
}));

// ---------- Друзья и магазин: уведомления в Telegram ----------
app.post('/api/friends/notify', auth, limit(20, 600000), wrap(async (req, res) => {
  const uid = String(req.body.userId || '');
  const { data: f } = await sb.from('friendships').select('status').eq('user_id', req.user.id).eq('friend_id', uid).maybeSingle();
  const { data: f2 } = f ? { data: null } : await sb.from('friendships').select('status').eq('user_id', uid).eq('friend_id', req.user.id).maybeSingle();
  const rel = f || f2;
  if (!rel) return res.json({ sent: false });
  const { data: target } = await sb.from('profiles').select('telegram_chat_id, notify_enabled').eq('id', uid).maybeSingle();
  if (!target?.telegram_chat_id || !target.notify_enabled) return res.json({ sent: false });
  const me = `${esc(req.profile.name)} (@${esc(req.profile.nickname || '')})`;
  const text = f?.status === 'pending' ? `👥 <b>${me}</b> хочет добавить вас в друзья. Откройте раздел «Друзья», чтобы принять заявку.` : `✅ <b>${me}</b> теперь ваш друг в ENG.CORE!`;
  if (isHttps()) await sendKb(target.telegram_chat_id, text, webBtn('Открыть друзей', '/friends')).catch(() => {}); else await sendTg(target.telegram_chat_id, text).catch(() => {});
  res.json({ sent: true });
}));

app.post('/api/blitz/notify', auth, limit(20, 600000), wrap(async (req, res) => {
  const uid = String(req.body.userId || '');
  const { data: fr } = await sb.from('friendships').select('status').eq('status', 'accepted')
    .or(`and(user_id.eq.${req.user.id},friend_id.eq.${uid}),and(user_id.eq.${uid},friend_id.eq.${req.user.id})`).maybeSingle();
  if (!fr) return res.json({ sent: false });
  const { data: target } = await sb.from('profiles').select('telegram_chat_id, notify_enabled').eq('id', uid).maybeSingle();
  if (!target?.telegram_chat_id || !target.notify_enabled) return res.json({ sent: false });
  const text = `⚔️ <b>${esc(req.profile.name)}</b> зовёт вас сыграть в CORE BLITZ! Откройте «Друзья» и примите приглашение в течение 2 минут.`;
  if (isHttps()) await sendKb(target.telegram_chat_id, text, webBtn('Принять вызов', '/friends')).catch(() => {}); else await sendTg(target.telegram_chat_id, text).catch(() => {});
  res.json({ sent: true });
}));

app.post('/api/shop/notify', auth, limit(20, 600000), wrap(async (req, res) => {
  const { data: o } = await sb.from('shop_orders').select('*').eq('id', String(req.body.orderId || '')).eq('user_id', req.user.id).maybeSingle();
  if (!o) throw httpErr(404, 'Заказ не найден');
  const { data: admins } = await sb.from('profiles').select('telegram_chat_id').eq('role', 'admin').not('telegram_chat_id', 'is', null);
  const text = `🛒 <b>Новый заказ</b>\n${esc(o.item_title)} — ${o.price} LS\nПокупатель: ${esc(req.profile.name)} (@${esc(req.profile.nickname || '')})\n\nАдминка → Магазин → Заказы.`;
  for (const a of admins || []) await sendTg(a.telegram_chat_id, text).catch(() => {});
  res.json({ sent: (admins || []).length });
}));

app.post('/api/admin/order-notify', auth, adminOnly, wrap(async (req, res) => {
  const { data: o } = await sb.from('shop_orders').select('*, profiles(telegram_chat_id)').eq('id', String(req.body.orderId || '')).maybeSingle();
  if (!o) throw httpErr(404, 'Заказ не найден');
  const chat = o.profiles?.telegram_chat_id;
  if (!chat) return res.json({ sent: false });
  const text = o.status === 'done' ? `🎁 Ваш заказ «${esc(o.item_title)}» выдан! Спасибо, что учитесь с ENG.CORE.` : o.status === 'cancelled' ? `↩️ Заказ «${esc(o.item_title)}» отменён, ${o.price} LS возвращены на ваш баланс.` : `📦 Статус заказа «${esc(o.item_title)}» обновлён.`;
  await sendTg(chat, text).catch(() => {});
  res.json({ sent: true });
}));

app.post('/api/admin/tick', auth, adminOnly, wrap(async (_req, res) => {
  lastTick = 0; ticking = false;
  const report = await tick();
  res.json({ report });
}));

app.post('/api/admin/broadcast', auth, adminOnly, wrap(async (req, res) => {
  const text = String(req.body.text || '').slice(0, 1500).trim();
  if (!text) throw httpErr(400, 'Пустой текст');
  const { data } = await sb.from('profiles').select('telegram_chat_id,name').not('telegram_chat_id', 'is', null).eq('notify_enabled', true);
  let sent = 0;
  // {name} / {имя} подставляется именем каждого пользователя
  const personal = (n) => esc(text).replace(/\{(name|имя)\}/gi, esc(String(n || '').trim() || 'друг'));
  for (const u of data || []) { try { await sendTg(u.telegram_chat_id, personal(u.name)); sent++; } catch { /* пропускаем */ } }
  res.json({ sent, total: data?.length || 0 });
}));

app.post('/api/admin/message', auth, adminOnly, wrap(async (req, res) => {
  const text = String(req.body.text || '').slice(0, 1500).trim();
  if (!text) throw httpErr(400, 'Пустой текст');
  const { data: u } = await sb.from('profiles').select('telegram_chat_id').eq('id', req.body.userId).maybeSingle();
  if (!u?.telegram_chat_id) throw httpErr(400, 'У пользователя не подключён Telegram');
  await sendTg(u.telegram_chat_id, `📩 ${esc(text)}`);
  res.json({ ok: true });
}));

app.delete('/api/admin/users/:id', auth, adminOnly, wrap(async (req, res) => {
  if (req.params.id === req.user.id) throw httpErr(400, 'Нельзя удалить себя');
  const { error } = await sb.auth.admin.deleteUser(req.params.id);
  if (error) throw httpErr(500, error.message);
  res.json({ ok: true });
}));

// ---------- Статика (production) ----------
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use((err, _req, res, _next) => res.status(err.status || 500).json({ error: err.message || 'Server error' }));

function keyRole(k = '') {
  if (k.startsWith('sb_secret_')) return 'service_role';
  if (k.startsWith('sb_publishable_')) return 'anon';
  try { return JSON.parse(Buffer.from(k.split('.')[1], 'base64url').toString()).role; } catch { return 'unknown'; }
}
const KEY_OK = keyRole(SERVICE_KEY) === 'service_role';

(async () => {
  if (!SUPABASE_URL || !SERVICE_KEY) return;
  if (!KEY_OK) { console.error(`✗ SUPABASE_SERVICE_ROLE_KEY — это НЕ секретный ключ (роль: ${keyRole(SERVICE_KEY)}). Возьмите ключ «service_role» (legacy) или «Secret key» (sb_secret_…) в Supabase → Project Settings → API Keys, вставьте в .env и перезапустите.`); return; }
  const { error } = await sb.from('levels').select('id').limit(1);
  if (error) console.error(`✗ Supabase: ${error.message} — проверьте SUPABASE_SERVICE_ROLE_KEY (service_role) в .env`);
  else console.log('✓ Supabase: ключ service_role работает');
})();

if (!ON_VERCEL) app.listen(PORT, () => { console.log(`ENG.CORE API → http://localhost:${PORT}`); startTelegram(); });
export default app;
