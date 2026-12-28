-- ENG.CORE · обновление 6: запоминалки от AI для уроков на доске
create table if not exists public.ai_memo (
  topic_id uuid primary key references public.topics(id) on delete cascade,
  content text not null,
  updated_at timestamptz default now()
);
alter table public.ai_memo enable row level security;
-- политик нет: читает и пишет только сервер (service role)
