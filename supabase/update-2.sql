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
