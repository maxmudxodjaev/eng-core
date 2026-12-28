-- ENG.CORE · обновление 7: матч с другом и выбор темы в CORE BLITZ
-- Выполняйте ПОСЛЕ update-4.sql (и update-5, update-6). Можно запускать повторно.

alter table public.blitz_bank add column if not exists theme text;
alter table public.blitz_matches add column if not exists theme text not null default 'mix';
alter table public.blitz_matches add column if not exists friend boolean not null default false;

-- Темы существующих вопросов
update public.blitz_bank set theme = 'ielts' where theme is null and level_id = 7;
update public.blitz_bank set theme = 'words' where theme is null and (prompt like 'Как по-английски%' or prompt like 'Синоним%' or prompt like 'Что значит%' or prompt like 'Формальный%' or prompt like 'Противоположность%' or prompt like 'Сколько дней%' or prompt like '«%');
update public.blitz_bank set theme = 'grammar' where theme is null;

-- Новые вопросы по темам: еда, путешествия, работа и учёба, Новый год (по 12 шт.)
insert into public.blitz_bank (level_id, type, prompt, data, answer, theme)
select x.level_id, x.type, x.prompt, x.data, x.answer, x.theme
from jsonb_to_recordset($q$[{"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «хлеб»?", "data": {"options": ["bread", "milk", "cheese", "rice"]}, "answer": "bread"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «молоко»?", "data": {"options": ["milk", "meat", "salt", "juice"]}, "answer": "milk"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «яйцо»?", "data": {"options": ["egg", "eel", "ear", "oil"]}, "answer": "egg"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «сыр»?", "data": {"options": ["cheese", "cherry", "chicken", "cheek"]}, "answer": "cheese"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «курица»?", "data": {"options": ["chicken", "cheese", "kitchen", "cherry"]}, "answer": "chicken"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «рис»?", "data": {"options": ["rice", "rich", "rise", "road"]}, "answer": "rice"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «сок»?", "data": {"options": ["juice", "jam", "jar", "jeans"]}, "answer": "juice"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «сахар»?", "data": {"options": ["sugar", "salt", "soup", "sauce"]}, "answer": "sugar"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как по-английски «завтрак»?", "data": {"options": ["breakfast", "dinner", "lunch", "supper box"]}, "answer": "breakfast"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Какое слово означает «овощи»?", "data": {"options": ["vegetables", "fruits", "nuts", "drinks"]}, "answer": "vegetables"}, {"theme": "food", "level_id": 1, "type": "mc", "prompt": "Как сказать «Я голоден»?", "data": {"options": ["I'm hungry", "I'm thirsty", "I'm tired", "I'm angry"]}, "answer": "I'm hungry"}, {"theme": "food", "level_id": 1, "type": "fill", "prompt": "I drink ___ in the morning. (молоко)", "data": {"hint": "milk"}, "answer": ["milk"]}, {"theme": "travel", "level_id": 1, "type": "mc", "prompt": "Как по-английски «билет»?", "data": {"options": ["ticket", "table", "token", "ticker"]}, "answer": "ticket"}, {"theme": "travel", "level_id": 1, "type": "mc", "prompt": "Как по-английски «аэропорт»?", "data": {"options": ["airport", "airplane", "harbour", "station"]}, "answer": "airport"}, {"theme": "travel", "level_id": 1, "type": "mc", "prompt": "Как по-английски «паспорт»?", "data": {"options": ["passport", "password", "passenger", "postcard"]}, "answer": "passport"}, {"theme": "travel", "level_id": 1, "type": "mc", "prompt": "Как по-английски «чемодан»?", "data": {"options": ["suitcase", "suit", "briefcase box", "backpack pocket"]}, "answer": "suitcase"}, {"theme": "travel", "level_id": 1, "type": "mc", "prompt": "Как по-английски «отель»?", "data": {"options": ["hotel", "hostel bed", "motel room", "house"]}, "answer": "hotel"}, {"theme": "travel", "level_id": 1, "type": "mc", "prompt": "Как по-английски «карта (местности)»?", "data": {"options": ["map", "mop", "mat", "cap"]}, "answer": "map"}, {"theme": "travel", "level_id": 1, "type": "mc", "prompt": "Как по-английски «поезд»?", "data": {"options": ["train", "tram bus", "plane", "taxi"]}, "answer": "train"}, {"theme": "travel", "level_id": 2, "type": "mc", "prompt": "Как по-английски «прибытие»?", "data": {"options": ["arrival", "departure", "delay", "boarding"]}, "answer": "arrival"}, {"theme": "travel", "level_id": 2, "type": "mc", "prompt": "Как спросить дорогу до вокзала?", "data": {"options": ["How do I get to the station?", "Where is my ticket cheap?", "What is the station time?", "Who goes to station?"]}, "answer": "How do I get to the station?"}, {"theme": "travel", "level_id": 2, "type": "mc", "prompt": "Что значит «to book a room»?", "data": {"options": ["забронировать номер", "купить комнату", "убрать номер", "открыть окно"]}, "answer": "забронировать номер"}, {"theme": "travel", "level_id": 2, "type": "fill", "prompt": "I would like to ___ a room. (забронировать)", "data": {"hint": "book"}, "answer": ["book", "reserve"]}, {"theme": "travel", "level_id": 2, "type": "mc", "prompt": "Что значит «luggage»?", "data": {"options": ["багаж", "билет", "карта", "окно"]}, "answer": "багаж"}, {"theme": "work", "level_id": 2, "type": "mc", "prompt": "Как по-английски «собеседование»?", "data": {"options": ["interview", "interval", "interest", "internet"]}, "answer": "interview"}, {"theme": "work", "level_id": 2, "type": "mc", "prompt": "Как по-английски «зарплата»?", "data": {"options": ["salary", "sailor", "salad", "safety"]}, "answer": "salary"}, {"theme": "work", "level_id": 2, "type": "mc", "prompt": "Как по-английски «коллега»?", "data": {"options": ["colleague", "college", "calendar", "cabinet"]}, "answer": "colleague"}, {"theme": "work", "level_id": 2, "type": "mc", "prompt": "Как по-английски «встреча (рабочая)»?", "data": {"options": ["meeting", "melting", "method", "message"]}, "answer": "meeting"}, {"theme": "work", "level_id": 1, "type": "mc", "prompt": "Как по-английски «экзамен»?", "data": {"options": ["exam", "example", "exit", "excuse"]}, "answer": "exam"}, {"theme": "work", "level_id": 2, "type": "mc", "prompt": "Как по-английски «расписание»?", "data": {"options": ["schedule", "school", "screen", "scale"]}, "answer": "schedule"}, {"theme": "work", "level_id": 3, "type": "mc", "prompt": "Как по-английски «крайний срок»?", "data": {"options": ["deadline", "headline", "dead end", "outline"]}, "answer": "deadline"}, {"theme": "work", "level_id": 1, "type": "mc", "prompt": "Как сказать «Я опаздываю»?", "data": {"options": ["I'm late", "I'm early", "I'm lazy", "I'm lost"]}, "answer": "I'm late"}, {"theme": "work", "level_id": 3, "type": "mc", "prompt": "Что значит «to hire»?", "data": {"options": ["нанимать на работу", "увольнять", "учиться", "отдыхать"]}, "answer": "нанимать на работу"}, {"theme": "work", "level_id": 1, "type": "mc", "prompt": "Что значит «homework»?", "data": {"options": ["домашнее задание", "рабочее место", "школьный двор", "каникулы"]}, "answer": "домашнее задание"}, {"theme": "work", "level_id": 2, "type": "fill", "prompt": "I have a job ___ tomorrow. (собеседование)", "data": {"hint": "interview"}, "answer": ["interview"]}, {"theme": "work", "level_id": 1, "type": "mc", "prompt": "Выберите правильно: He ___ in an office.", "data": {"options": ["works", "work", "working", "worked now"]}, "answer": "works"}, {"theme": "ny", "level_id": 1, "type": "mc", "prompt": "Как сказать «С Новым годом!»?", "data": {"options": ["Happy New Year!", "Happy Birthday!", "Merry Easter!", "Good morning!"]}, "answer": "Happy New Year!"}, {"theme": "ny", "level_id": 1, "type": "mc", "prompt": "Как по-английски «ёлка»?", "data": {"options": ["Christmas tree", "Christmas star", "Christmas table", "pine drink"]}, "answer": "Christmas tree"}, {"theme": "ny", "level_id": 1, "type": "mc", "prompt": "Как по-английски «подарок»?", "data": {"options": ["gift", "gate", "gold", "grape"]}, "answer": "gift"}, {"theme": "ny", "level_id": 1, "type": "mc", "prompt": "Как по-английски «снег»?", "data": {"options": ["snow", "snack", "show", "soap"]}, "answer": "snow"}, {"theme": "ny", "level_id": 1, "type": "mc", "prompt": "Как по-английски «снеговик»?", "data": {"options": ["snowman", "snowball cup", "snow fox", "snowboard"]}, "answer": "snowman"}, {"theme": "ny", "level_id": 2, "type": "mc", "prompt": "Как по-английски «салют»?", "data": {"options": ["fireworks", "firefighter", "flowers", "fireplace"]}, "answer": "fireworks"}, {"theme": "ny", "level_id": 1, "type": "mc", "prompt": "Как по-английски «Дед Мороз»?", "data": {"options": ["Santa Claus", "Santa Maria", "Saint Winter", "Snow King"]}, "answer": "Santa Claus"}, {"theme": "ny", "level_id": 2, "type": "mc", "prompt": "Как по-английски «мандарин»?", "data": {"options": ["tangerine", "tomato", "orange juice", "lemon"]}, "answer": "tangerine"}, {"theme": "ny", "level_id": 3, "type": "mc", "prompt": "Как по-английски «гирлянда»?", "data": {"options": ["fairy lights", "fire lamps", "fairy tale", "candy lines"]}, "answer": "fairy lights"}, {"theme": "ny", "level_id": 2, "type": "mc", "prompt": "Как сказать «загадать желание»?", "data": {"options": ["make a wish", "do a wish", "take a wish", "say a wish"]}, "answer": "make a wish"}, {"theme": "ny", "level_id": 1, "type": "fill", "prompt": "Merry ___!", "data": {"hint": "Christmas"}, "answer": ["Christmas"]}, {"theme": "ny", "level_id": 2, "type": "fill", "prompt": "Make a ___ at midnight. (желание)", "data": {"hint": "wish"}, "answer": ["wish"]}]$q$::jsonb) as x(level_id smallint, type text, prompt text, data jsonb, answer jsonb, theme text)
where not exists (select 1 from public.blitz_bank b where b.theme = x.theme and b.prompt = x.prompt);

create table if not exists public.blitz_invites (
  id uuid primary key default gen_random_uuid(),
  from_user uuid not null references public.profiles(id) on delete cascade,
  to_user uuid not null references public.profiles(id) on delete cascade,
  match_id uuid not null references public.blitz_matches(id) on delete cascade,
  theme text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
create index if not exists blitz_invites_to_idx on public.blitz_invites (to_user, status, created_at desc);
alter table public.blitz_invites enable row level security;

-- Запуск матча с учётом темы
create or replace function public.blitz_start(p_match uuid) returns void
language plpgsql security definer set search_path = public as $$
declare mt public.blitz_matches; n int; qs uuid[]; b record; lvl int;
begin
  select * into mt from public.blitz_matches where id = p_match for update;
  if not found or mt.status <> 'waiting' then return; end if;
  lvl := least(mt.level_id, 7);
  select count(*) into n from public.blitz_players where match_id = p_match;
  for b in select * from public.blitz_bots
      where abs(level_id - mt.level_id) <= 2
        and id not in (select bot_id from public.blitz_players where match_id = p_match and bot_id is not null)
      order by random() limit greatest(3 - n, 0)
  loop
    insert into public.blitz_players (match_id, bot_id, name, level_id, score, elapsed, finished)
    values (p_match, b.id, b.name, b.level_id,
      (select count(*) from generate_series(1, 10) where random() < b.skill)::int,
      round((10 * b.pace * (0.8 + random() * 0.5))::numeric, 1), false);
  end loop;
  select count(*) into n from public.blitz_players where match_id = p_match;
  for b in select * from public.blitz_bots
      where id not in (select bot_id from public.blitz_players where match_id = p_match and bot_id is not null)
      order by random() limit greatest(3 - n, 0)
  loop
    insert into public.blitz_players (match_id, bot_id, name, level_id, score, elapsed, finished)
    values (p_match, b.id, b.name, b.level_id,
      (select count(*) from generate_series(1, 10) where random() < b.skill)::int,
      round((10 * b.pace * (0.8 + random() * 0.5))::numeric, 1), false);
  end loop;
  -- подбор вопросов: слова-темы берём по всем уровням, грамматику и «всё подряд» по уровню игрока
  select array_agg(id) into qs from (
    select id from public.blitz_bank
      where case
        when mt.theme in ('words', 'food', 'travel', 'work', 'ny') then theme = mt.theme
        when mt.theme = 'ielts' then theme = 'ielts'
        when mt.theme = 'grammar' then theme = 'grammar' and level_id between greatest(lvl - 1, 1) and lvl
        else theme <> 'ielts' and level_id between greatest(lvl - 1, 1) and lvl end
      order by random() limit 10) q;
  if coalesce(array_length(qs, 1), 0) < 10 then
    select array_agg(id) into qs from (
      select id from public.blitz_bank
      where case when mt.theme = 'mix' then theme <> 'ielts' else theme = mt.theme end
      order by random() limit 10) q;
  end if;
  if coalesce(array_length(qs, 1), 0) < 10 then
    select array_agg(id) into qs from (select id from public.blitz_bank order by random() limit 10) q;
  end if;
  update public.blitz_matches set status = 'running', started_at = now(), question_ids = coalesce(qs, '{}') where id = p_match;
end $$;
revoke all on function public.blitz_start(uuid) from public, anon, authenticated;

-- Состояние матча (с отменой неотвеченных приглашений)
create or replace function public.blitz_state(p_match uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); mt public.blitz_matches;
begin
  if not exists (select 1 from public.blitz_players where match_id = p_match and user_id = uid) then
    raise exception 'Матч не найден';
  end if;
  select * into mt from public.blitz_matches where id = p_match;
  if mt.status = 'waiting' and mt.friend and now() > mt.created_at + interval '130 seconds'
     and (select count(*) from public.blitz_players where match_id = p_match and user_id is not null) < 2 then
    update public.blitz_matches set status = 'cancelled' where id = p_match;
    update public.blitz_invites set status = 'expired' where match_id = p_match and status = 'pending';
    mt.status := 'cancelled';
  end if;
  if mt.status = 'waiting' and now() >= mt.start_at then
    perform public.blitz_start(p_match);
    select * into mt from public.blitz_matches where id = p_match;
  end if;
  return jsonb_build_object(
    'status', mt.status, 'now', now(), 'started_at', mt.started_at, 'total', cardinality(mt.question_ids),
    'theme', mt.theme, 'friend', mt.friend,
    'players', (select coalesce(jsonb_agg(jsonb_build_object('name', p.name, 'level', l.title, 'color', l.color, 'me', p.user_id = uid) order by p.id), '[]'::jsonb)
                from public.blitz_players p join public.levels l on l.id = p.level_id where p.match_id = p_match));
end $$;

-- Приглашение друга в матч с выбранной темой
create or replace function public.blitz_invite(p_friend uuid, p_theme text) returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); lvl smallint; m uuid;
begin
  if uid is null then raise exception 'Нужно войти'; end if;
  if p_theme not in ('mix', 'grammar', 'words', 'food', 'travel', 'work', 'ny', 'ielts') then raise exception 'Неизвестная тема'; end if;
  if not exists (select 1 from public.friendships f where f.status = 'accepted' and ((f.user_id = uid and f.friend_id = p_friend) or (f.user_id = p_friend and f.friend_id = uid))) then
    raise exception 'Играть можно только с друзьями';
  end if;
  update public.blitz_matches set status = 'cancelled' where id in (select match_id from public.blitz_invites where from_user = uid and status = 'pending');
  update public.blitz_invites set status = 'expired' where from_user = uid and status = 'pending';
  select coalesce(current_level_id, 1) into lvl from public.profiles where id = uid;
  insert into public.blitz_matches (level_id, start_at, theme, friend) values (coalesce(lvl, 1), now() + interval '10 minutes', p_theme, true) returning id into m;
  insert into public.blitz_players (match_id, user_id, name, level_id) values (m, uid, public.blitz_display_name(uid), coalesce(lvl, 1));
  insert into public.blitz_invites (from_user, to_user, match_id, theme) values (uid, p_friend, m, p_theme);
  return m;
end $$;

-- Мои входящие приглашения (последние 2 минуты)
create or replace function public.blitz_my_invites() returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', i.id, 'theme', i.theme, 'name', public.blitz_display_name(i.from_user), 'at', i.created_at) order by i.created_at desc), '[]'::jsonb)
  from public.blitz_invites i join public.blitz_matches m on m.id = i.match_id
  where i.to_user = auth.uid() and i.status = 'pending' and m.status = 'waiting' and i.created_at > now() - interval '120 seconds'
$$;

create or replace function public.blitz_invite_respond(p_invite uuid, p_accept boolean) returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); inv public.blitz_invites; lvl smallint;
begin
  select * into inv from public.blitz_invites where id = p_invite and to_user = uid and status = 'pending' for update;
  if not found then raise exception 'Приглашение уже недействительно'; end if;
  if not p_accept then
    update public.blitz_invites set status = 'declined' where id = inv.id;
    update public.blitz_matches set status = 'cancelled' where id = inv.match_id;
    return null;
  end if;
  if not exists (select 1 from public.blitz_matches where id = inv.match_id and status = 'waiting') then
    update public.blitz_invites set status = 'expired' where id = inv.id;
    raise exception 'Друг уже отменил игру';
  end if;
  select coalesce(current_level_id, 1) into lvl from public.profiles where id = uid;
  insert into public.blitz_players (match_id, user_id, name, level_id) values (inv.match_id, uid, public.blitz_display_name(uid), coalesce(lvl, 1)) on conflict do nothing;
  update public.blitz_matches set start_at = now() + interval '2 seconds' where id = inv.match_id;
  update public.blitz_invites set status = 'accepted' where id = inv.id;
  return inv.match_id;
end $$;

-- Отмена своего приглашения
create or replace function public.blitz_cancel(p_match uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  update public.blitz_matches set status = 'cancelled' where id = p_match and status = 'waiting' and friend
    and exists (select 1 from public.blitz_players where match_id = p_match and user_id = auth.uid());
  update public.blitz_invites set status = 'expired' where match_id = p_match and from_user = auth.uid() and status = 'pending';
end $$;

-- Общая очередь: тема для случайного матча
create or replace function public.blitz_join(p_theme text default 'mix') returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); lvl smallint; m uuid;
begin
  if uid is null then raise exception 'Нужно войти'; end if;
  if p_theme not in ('mix', 'grammar', 'words', 'food', 'travel', 'work', 'ny', 'ielts') then p_theme := 'mix'; end if;
  select coalesce(current_level_id, 1) into lvl from public.profiles where id = uid;
  lvl := coalesce(lvl, 1);
  select m1.id into m from public.blitz_matches m1
    where m1.status = 'waiting' and not m1.friend and m1.level_id = lvl and m1.theme = p_theme and m1.start_at > now()
      and (select count(*) from public.blitz_players p where p.match_id = m1.id) < 3
      and not exists (select 1 from public.blitz_players p where p.match_id = m1.id and p.user_id = uid)
    order by m1.created_at limit 1 for update skip locked;
  if m is null then
    insert into public.blitz_matches (level_id, start_at, theme) values (lvl, now() + (2 + random()) * interval '1 second', p_theme) returning id into m;
  end if;
  insert into public.blitz_players (match_id, user_id, name, level_id) values (m, uid, public.blitz_display_name(uid), lvl) on conflict do nothing;
  return m;
end $$;
drop function if exists public.blitz_join();

revoke all on function public.blitz_invite(uuid, text), public.blitz_my_invites(), public.blitz_invite_respond(uuid, boolean), public.blitz_cancel(uuid), public.blitz_join(text), public.blitz_state(uuid) from public, anon;
grant execute on function public.blitz_invite(uuid, text), public.blitz_my_invites(), public.blitz_invite_respond(uuid, boolean), public.blitz_cancel(uuid), public.blitz_join(text), public.blitz_state(uuid) to authenticated;
