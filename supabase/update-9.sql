-- ENG.CORE · обновление 9: умные рассылки (по расписанию, неактивным, новые уроки по времени)
-- Выполните целиком в Supabase → SQL Editor. Можно запускать повторно.

-- Настройки автоматических рассылок (читает и меняет только админ; сервер ходит с ключом service role)
create table if not exists public.app_settings (
  key text primary key,
  value jsonb not null default '{}',
  updated_at timestamptz default now()
);
alter table public.app_settings enable row level security;
drop policy if exists app_settings_admin on public.app_settings;
create policy app_settings_admin on public.app_settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.app_settings (key, value) values
  ('inactive', jsonb_build_object('enabled', true, 'days', 3, 'repeat_days', 7, 'send_time', '18:00',
     'text', E'{name}, мы скучаем! 👋\n\nВы не заходили в ENG.CORE уже несколько дней. Вернитесь на 5 минут: «Путь» ждёт, а за ежедневные занятия вы получаете LS 🪙\n\nНачните с одной темы или раунда CORE BLITZ ⚡')),
  ('lesson_release', jsonb_build_object('enabled', true,
     'text', E'🆕 {name}, вышел новый урок!\n\n{title} ({level})\n\nЗаходите и проходите, пока свежо 🚀'))
on conflict (key) do nothing;

alter table public.profiles add column if not exists last_nudge_at timestamptz;
alter table public.topics add column if not exists publish_at timestamptz;
alter table public.topics add column if not exists notified_at timestamptz;
create index if not exists topics_publish_idx on public.topics (publish_at) where published = false and publish_at is not null;
