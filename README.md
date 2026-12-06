# ENG.CORE — платформа изучения английского (Beginner → IELTS)

React + Vite · React Router · глобальный CSS · Supabase (БД, Auth по логину и паролю, RLS) · AI API · Telegram Bot API.

## Что внутри
- **7 уровней** (Beginner … IELTS). Beginner открыт всем; остальные — по вступительному тесту (22 вопроса, 70%). Предыдущие проходить не нужно. Тест проверяется **на сервере БД** (RPC `submit_entry_test`), правильные ответы клиенту не отдаются.
- В каждом уровне: Grammar (2 темы), Vocabulary, Reading, Logic, Practice (25 заданий), Final Test (25 заданий).
- Типы заданий: Multiple Choice, Fill in the Blanks, Sentence Building, Word Matching, Reading Comprehension, Find the Mistake, Logical Thinking. Вопросы по одному, разбор после ответа, итог с процентом, сохранение прогресса.
- **AI-репетитор** в каждой теме: объясняет под уровень, отвечает на вопросы, разбирает ошибки. Задания и правильные ответы берутся только из Supabase — AI их не придумывает и не меняет.
- **Словарь** по уровням: транскрипция, часть речи, пример, поиск, карточки, избранное, «выучено», озвучка.
- **IELTS**: Reading (T/F/NG), Listening (озвучка в браузере), Writing и Speaking (AI-оценка band, распознавание речи), Grammar, Vocabulary, статистика.
- **Личный кабинет**, **админ-панель** (пользователи, уровни, темы, задания, словари, IELTS, рассылка), **Telegram-уведомления**.
- **Аккаунт:** регистрация и вход по логину и паролю (почта не нужна), индикатор надёжности пароля, смена пароля в профиле. Прогресс хранится в аккаунте и доступен с любого устройства.
- Демо-данные: 88 тем (по 12 на уровень + IELTS-раздел), ~1770 заданий, 420 слов, 10 IELTS-задач (Writing/Speaking).

## Быстрый старт
1. `npm install`
2. Создайте проект на [supabase.com](https://supabase.com).
   - **Authentication → Sign In / Providers → Email:** включён, а **Confirm email — выключить** (логин превращается во внутренний адрес `login@engcore.app`, письма не отправляются).
   - **SQL Editor** → вставьте и выполните `supabase/schema.sql`.
3. `cp .env.example .env` и заполните:
   - `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` (Project Settings → API),
   - `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (service_role — только сервер!),
   - `AI_API_KEY` (+ `AI_BASE_URL`, `AI_MODEL`; подойдёт любой OpenAI-совместимый API),
   - `TELEGRAM_BOT_TOKEN` и `VITE_TELEGRAM_BOT_USERNAME` (бот создаётся у @BotFather),
   - `ADMIN_SECRET` — любая длинная случайная строка.
4. (запасной вариант без service-ключа: `npm run seed:sql` создаст файлы в `supabase/seed/` — выполните их по порядку в SQL Editor)
   `npm run validate` — проверка контента, затем `npm run seed` — загрузка демо-данных в Supabase.
5. `npm run dev` — сайт на http://localhost:5173, API на :8787.

### Как стать админом
Откройте `/admin` → введите `ADMIN_SECRET` из `.env`. Права выдаются на сервере (роль нельзя поменять с клиента — защищено триггером и RLS). Дальше админы назначаются в разделе «Пользователи».

### Telegram
В **Профиль → Подключить Telegram** → откроется бот → «Start». Локально бот работает через long polling; на хостинге задайте `PUBLIC_URL` — будет webhook. Токен бота хранится только на сервере. Уведомления: тема пройдена, уровень открыт, итоговый тест, IELTS, ежедневное напоминание, рассылка от админа.

## Безопасность
- RLS включён на всех таблицах. Закрытый уровень недоступен (темы, задания, слова) без прохождения теста.
- Entry-вопросы не читаются напрямую, только через RPC без ответов.
- Прогресс виден только владельцу; роль и Telegram-поля профиля пользователь менять не может.
- `SUPABASE_SERVICE_ROLE_KEY`, `AI_API_KEY`, `TELEGRAM_BOT_TOKEN` — без префикса `VITE_`, на клиент не попадают. AI-запросы ограничены по частоте.

## Публикация
`npm run build`, затем `npm start` — Express отдаёт `dist/` и `/api` с одного порта (подойдёт Render, Railway, Fly.io, VPS). Задайте те же переменные окружения и `PUBLIC_URL`.

## Структура
```
src/            React-приложение (pages, components, lib, context, styles/global.css)
server/         Express: AI, Telegram, админ-операции
supabase/       schema.sql (таблицы, связи, RLS, RPC)
scripts/        content/*.js — контент уровней; build-content, validate, seed
```
Новый контент проще всего добавлять через админ-панель или в `scripts/content/levelN.js` / `extraN.js` (доп. темы) + `npm run seed` (id детерминированы — повторный запуск обновляет данные).

## Ограничения
- В темах Reading и Logic по 8 заданий (в каждом уровне по 2 текста и 2 набора логики), в остальных — 24–25; Practice и Final собирают вопросы со всего уровня.
- Восстановления пароля по почте нет (логин не привязан к почте): запомните пароль. Админ может удалить аккаунт, но не сбросить пароль.
- Band-оценки AI и расчёт по % — ориентировочные, не официальные.


## Telegram Mini App (бот @engcore_lc_bot)

1. В Supabase SQL Editor выполните `supabase/update-2.sql` (таблицы планов и рассылок).
2. В `.env` заполните `TELEGRAM_BOT_TOKEN`, `PUBLIC_URL` (https!) и `ADMIN_TELEGRAM_USERNAMES`.
3. Запуск: `npm run build && npm start`. Для теста без хостинга: `cloudflared tunnel --url http://localhost:8787` и адрес в `PUBLIC_URL`.
4. В боте `/start` → кнопка «Открыть ENG.CORE». Регистрация не нужна: вход по Telegram-аккаунту.
5. Раздел «План»: уровень + срок (мес.) → слова каждый день, грамматика через день приходят в бот.
6. Админка → «Рассылки»: разовое сообщение всем, расписание (daily/once, время, текст), «Написать» конкретному пользователю.
