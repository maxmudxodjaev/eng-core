-- ENG.CORE — схема Supabase. Выполните целиком в SQL Editor (можно повторно).
-- Перед этим: Authentication → Providers → включите "Allow anonymous sign-ins".

create extension if not exists pgcrypto;

-- ---------- Таблицы ----------
create table if not exists public.levels (
  id smallint primary key,
  slug text unique not null,
  title text not null,
  cefr text,
  description text,
  color text default '#2563eb',
  position smallint not null default 0
);

-- Уровни создаются здесь, чтобы регистрация работала даже до npm run seed
insert into public.levels (id, slug, title, cefr, description, color, position) values
  (1, 'beginner', 'Beginner', 'A1', 'Первые слова, простые фразы и базовая грамматика с нуля.', '#22c55e', 1),
  (2, 'elementary', 'Elementary', 'A2', 'Рассказываем о прошлом, сравниваем и общаемся в простых ситуациях.', '#14b8a6', 2),
  (3, 'pre-intermediate', 'Pre-Intermediate', 'A2+/B1', 'Опыт, планы и уверенное общение на бытовые темы.', '#0ea5e9', 3),
  (4, 'intermediate', 'Intermediate', 'B1+', 'Условия, модальные глаголы и свободная беседа.', '#2563eb', 4),
  (5, 'upper-intermediate', 'Upper-Intermediate', 'B2', 'Пассив, косвенная речь и сложные тексты.', '#6366f1', 5),
  (6, 'advanced', 'Advanced', 'C1', 'Тонкая грамматика, идиомы и академический английский.', '#8b5cf6', 6),
  (7, 'ielts', 'IELTS', 'B2–C1', 'Reading, Listening, Writing и Speaking в формате экзамена.', '#ec4899', 7)
on conflict (id) do nothing;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null default 'Student',
  role text not null default 'user' check (role in ('user','admin')),
  current_level_id smallint references public.levels(id) default 1,
  telegram_chat_id bigint,
  telegram_username text,
  notify_enabled boolean not null default true,
  last_active_at timestamptz default now(),
  created_at timestamptz default now()
);

create table if not exists public.topics (
  id uuid primary key default gen_random_uuid(),
  level_id smallint not null references public.levels(id) on delete cascade,
  section text not null check (section in ('grammar','vocabulary','reading','logic','practice','final','ielts_reading','ielts_listening')),
  slug text not null,
  title text not null,
  summary text default '',
  theory text default '',
  examples jsonb not null default '[]',
  script text,
  position int not null default 0,
  published boolean not null default true,
  unique (level_id, slug)
);

-- kind: practice | final | entry (entry — только через RPC)
create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  topic_id uuid references public.topics(id) on delete cascade,
  level_id smallint not null references public.levels(id) on delete cascade,
  kind text not null default 'practice' check (kind in ('practice','final','entry')),
  type text not null check (type in ('mc','fill','build','match','reading','mistake','logic','tf')),
  prompt text not null,
  passage text,
  data jsonb not null default '{}',
  answer jsonb,
  explanation text default '',
  position int not null default 0
);
create index if not exists exercises_topic_idx on public.exercises(topic_id);
create index if not exists exercises_level_kind_idx on public.exercises(level_id, kind);

create table if not exists public.words (
  id uuid primary key default gen_random_uuid(),
  level_id smallint not null references public.levels(id) on delete cascade,
  en text not null,
  ru text not null,
  transcription text,
  pos text,
  example text,
  position int not null default 0
);
create index if not exists words_level_idx on public.words(level_id);

create table if not exists public.ielts_tasks (
  id uuid primary key default gen_random_uuid(),
  section text not null check (section in ('writing','speaking')),
  title text not null,
  part text,
  prompt text not null,
  min_words int default 0,
  tips text default '',
  position int not null default 0
);

-- ---------- Прогресс пользователя ----------
create table if not exists public.user_levels (
  user_id uuid not null references public.profiles(id) on delete cascade,
  level_id smallint not null references public.levels(id) on delete cascade,
  unlocked_at timestamptz default now(),
  primary key (user_id, level_id)
);

create table if not exists public.topic_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  topic_id uuid not null references public.topics(id) on delete cascade,
  theory_viewed boolean not null default false,
  best_score int not null default 0,
  best_total int not null default 0,
  best_percent int not null default 0,
  attempts int not null default 0,
  completed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz default now(),
  primary key (user_id, topic_id)
);

create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  topic_id uuid references public.topics(id) on delete set null,
  level_id smallint references public.levels(id) on delete set null,
  kind text not null default 'practice',  -- practice | final | ielts
  score int not null,
  total int not null,
  percent int not null,
  created_at timestamptz default now()
);
create index if not exists attempts_user_idx on public.attempts(user_id, created_at desc);

create table if not exists public.exercise_results (
  user_id uuid not null references public.profiles(id) on delete cascade,
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  correct boolean not null,
  updated_at timestamptz default now(),
  primary key (user_id, exercise_id)
);

create table if not exists public.entry_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  level_id smallint not null references public.levels(id) on delete cascade,
  score int not null,
  total int not null,
  percent int not null,
  passed boolean not null,
  created_at timestamptz default now()
);

create table if not exists public.user_words (
  user_id uuid not null references public.profiles(id) on delete cascade,
  word_id uuid not null references public.words(id) on delete cascade,
  favorite boolean not null default false,
  learned boolean not null default false,
  updated_at timestamptz default now(),
  primary key (user_id, word_id)
);

create table if not exists public.ielts_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  task_id uuid references public.ielts_tasks(id) on delete set null,
  section text not null,
  title text,
  text_body text not null,
  word_count int default 0,
  band numeric(2,1),
  feedback text,
  created_at timestamptz default now()
);

create table if not exists public.ai_cache (
  topic_id uuid primary key references public.topics(id) on delete cascade,
  content text not null,
  updated_at timestamptz default now()
);

create table if not exists public.telegram_links (
  code text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  expires_at timestamptz not null
);

-- ---------- Вспомогательные функции ----------
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.has_level(p_level smallint) returns boolean
language sql stable security definer set search_path = public as $$
  select p_level = 1
    or exists (select 1 from public.user_levels where user_id = auth.uid() and level_id = p_level)
    or public.is_admin();
$$;

-- Профиль при анонимной регистрации (имя берётся из user_metadata.name)
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  begin
    insert into public.profiles (id, name)
    values (new.id, coalesce(nullif(trim(new.raw_user_meta_data->>'name'), ''), 'Student'))
    on conflict (id) do nothing;
    insert into public.user_levels (user_id, level_id) values (new.id, 1) on conflict do nothing;
  exception when others then
    -- регистрация не должна падать; профиль досоздастся на клиенте
    raise warning 'handle_new_user failed: %', sqlerrm;
  end;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Пользователь не может сам менять роль и Telegram-поля
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    new.role := old.role;
    new.telegram_chat_id := old.telegram_chat_id;
    new.telegram_username := old.telegram_username;
  end if;
  return new;
end $$;
drop trigger if exists protect_profile_trg on public.profiles;
create trigger protect_profile_trg before update on public.profiles
  for each row execute function public.protect_profile();

-- Нормализация ответа для проверки текстовых заданий
create or replace function public.norm_answer(t text) returns text
language sql immutable as $$
  select lower(regexp_replace(regexp_replace(trim(coalesce(t,'')), '[.!?]+$', ''), '\s+', ' ', 'g'));
$$;

-- ---------- Вступительный тест (проверка на сервере) ----------
create or replace function public.get_entry_test(p_level smallint)
returns table (id uuid, type text, prompt text, passage text, data jsonb, "position" int)
language sql stable security definer set search_path = public as $$
  select e.id, e.type, e.prompt, e.passage, e.data, e.position
  from public.exercises e
  where e.kind = 'entry' and e.level_id = p_level and auth.uid() is not null
  order by e.position;
$$;

create or replace function public.submit_entry_test(p_level smallint, p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  ex record; resp text; ok boolean; total int := 0; score int := 0; pct int; passed boolean;
  wrong jsonb := '[]'::jsonb;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  for ex in select * from public.exercises where kind = 'entry' and level_id = p_level loop
    total := total + 1;
    resp := p_answers ->> ex.id::text;
    ok := false;
    if resp is not null then
      if jsonb_typeof(ex.answer) = 'number' then
        ok := (ex.answer #>> '{}') = resp;
      else
        ok := exists (select 1 from jsonb_array_elements_text(ex.answer) a where public.norm_answer(a) = public.norm_answer(resp));
      end if;
    end if;
    if ok then score := score + 1; else wrong := wrong || to_jsonb(ex.id); end if;
  end loop;
  if total = 0 then raise exception 'no entry test for level %', p_level; end if;
  pct := round(score * 100.0 / total);
  passed := pct >= 70;
  insert into public.entry_attempts (user_id, level_id, score, total, percent, passed)
  values (auth.uid(), p_level, score, total, pct, passed);
  if passed then
    insert into public.user_levels (user_id, level_id) values (auth.uid(), p_level) on conflict do nothing;
    update public.profiles set current_level_id = p_level where id = auth.uid();
  end if;
  return jsonb_build_object('score', score, 'total', total, 'percent', pct, 'passed', passed, 'wrong', wrong);
end $$;

grant execute on function public.get_entry_test(smallint) to authenticated;
grant execute on function public.submit_entry_test(smallint, jsonb) to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.has_level(smallint) to authenticated;

-- ---------- RLS ----------
alter table public.levels enable row level security;
alter table public.profiles enable row level security;
alter table public.topics enable row level security;
alter table public.exercises enable row level security;
alter table public.words enable row level security;
alter table public.ielts_tasks enable row level security;
alter table public.user_levels enable row level security;
alter table public.topic_progress enable row level security;
alter table public.attempts enable row level security;
alter table public.exercise_results enable row level security;
alter table public.entry_attempts enable row level security;
alter table public.user_words enable row level security;
alter table public.ielts_submissions enable row level security;
alter table public.ai_cache enable row level security;
alter table public.telegram_links enable row level security;

do $$ declare r record; begin
  for r in select policyname, tablename from pg_policies where schemaname = 'public' loop
    execute format('drop policy if exists %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

-- Каталог: читают все вошедшие, пишет только админ
create policy levels_read on public.levels for select to authenticated using (true);
create policy levels_admin on public.levels for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy topics_read on public.topics for select to authenticated using ((published and public.has_level(level_id)) or public.is_admin());
create policy topics_admin on public.topics for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy exercises_read on public.exercises for select to authenticated using ((kind <> 'entry' and public.has_level(level_id)) or public.is_admin());
create policy exercises_admin on public.exercises for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy words_read on public.words for select to authenticated using (public.has_level(level_id));
create policy words_admin on public.words for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy ielts_tasks_read on public.ielts_tasks for select to authenticated using (public.has_level(7::smallint));
create policy ielts_tasks_admin on public.ielts_tasks for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Профили
create policy profiles_read on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy profiles_insert on public.profiles for insert to authenticated with check (id = auth.uid() and role = 'user');
create policy profiles_update on public.profiles for update to authenticated using (id = auth.uid() or public.is_admin()) with check (id = auth.uid() or public.is_admin());
create policy profiles_delete_admin on public.profiles for delete to authenticated using (public.is_admin());

-- Открытые уровни: читать можно свои; выдаёт только RPC / админ
create policy user_levels_read on public.user_levels for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy user_levels_admin on public.user_levels for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Прогресс — только свой
create policy topic_progress_own on public.topic_progress for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy topic_progress_admin on public.topic_progress for select to authenticated using (public.is_admin());
create policy attempts_own on public.attempts for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy attempts_admin on public.attempts for select to authenticated using (public.is_admin());
create policy exercise_results_own on public.exercise_results for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy entry_attempts_read on public.entry_attempts for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy user_words_own on public.user_words for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy ielts_sub_own on public.ielts_submissions for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy ielts_sub_admin on public.ielts_submissions for select to authenticated using (public.is_admin());

-- ai_cache и telegram_links — только сервер (service role обходит RLS), клиентам доступа нет
create policy ai_cache_admin on public.ai_cache for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- Права на таблицы
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
revoke all on public.telegram_links from authenticated;
revoke insert, update, delete on public.entry_attempts from authenticated;

-- ENG.CORE: обновление №2 (план обучения + расписание сообщений). Можно запускать повторно.
drop policy if exists profiles_insert on public.profiles;
create policy profiles_insert on public.profiles for insert to authenticated with check (id = auth.uid() and role = 'user');

create table if not exists public.study_plans (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  level_id smallint not null references public.levels(id),
  months smallint not null default 4 check (months between 1 and 24),
  started_on date not null default current_date,
  send_hour smallint not null default 9 check (send_hour between 0 and 23),
  tz_offset int not null default 300,
  active boolean not null default true,
  last_sent_on date,
  updated_at timestamptz default now()
);

create table if not exists public.scheduled_messages (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  text text not null,
  send_time text not null default '12:00',
  tz_offset int not null default 300,
  repeat text not null default 'daily' check (repeat in ('daily','once')),
  send_date date,
  active boolean not null default true,
  last_sent_on date,
  created_at timestamptz default now()
);

alter table public.study_plans enable row level security;
alter table public.scheduled_messages enable row level security;
drop policy if exists plans_own on public.study_plans;
create policy plans_own on public.study_plans for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists plans_admin on public.study_plans;
create policy plans_admin on public.study_plans for select to authenticated using (public.is_admin());
drop policy if exists sched_admin on public.scheduled_messages;
create policy sched_admin on public.scheduled_messages for all to authenticated using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.study_plans, public.scheduled_messages to authenticated;
