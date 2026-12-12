-- ENG.CORE: обновление №3 — ники, друзья, коины LS, магазин. Можно запускать повторно.
-- Сначала должны быть выполнены schema.sql и update-2.sql.

-- ================= Профиль: ник и баланс LS =================
alter table public.profiles add column if not exists nickname text;
alter table public.profiles add column if not exists ls_balance int not null default 0;
alter table public.profiles add column if not exists ls_total int not null default 0;

create or replace function public.gen_nickname(p_base text) returns text
language plpgsql as $$
declare b text; n text; i int := 0;
begin
  b := lower(regexp_replace(coalesce(p_base, ''), '[^a-zA-Z0-9_]', '', 'g'));
  if length(b) < 3 then b := 'user' || b; end if;
  b := left(b, 16);
  n := b;
  while exists (select 1 from public.profiles where lower(nickname) = n) and i < 50 loop
    i := i + 1;
    n := b || (floor(random() * 9000) + 1000)::int::text;
  end loop;
  return n;
end $$;

do $$
declare r record;
begin
  for r in select id, telegram_username, name from public.profiles where nickname is null or nickname = '' order by created_at loop
    update public.profiles set nickname = public.gen_nickname(coalesce(nullif(r.telegram_username, ''), r.name)) where id = r.id;
  end loop;
end $$;

create unique index if not exists profiles_nickname_uq on public.profiles (lower(nickname));

create or replace function public.set_default_nickname() returns trigger
language plpgsql as $$
begin
  if new.nickname is null or new.nickname = '' then
    new.nickname := public.gen_nickname(coalesce(nullif(new.telegram_username, ''), new.name));
  end if;
  return new;
end $$;
drop trigger if exists profiles_nick_trg on public.profiles;
create trigger profiles_nick_trg before insert on public.profiles for each row execute function public.set_default_nickname();

-- Пользователь не может сам менять роль, Telegram-поля, баланс LS и ник (ник — только через set_nickname)
create or replace function public.protect_profile() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    new.role := old.role;
    new.telegram_chat_id := old.telegram_chat_id;
    new.telegram_username := old.telegram_username;
    if coalesce(current_setting('eng.ls_ok', true), '') <> '1' then
      new.ls_balance := old.ls_balance;
      new.ls_total := old.ls_total;
    end if;
    if coalesce(current_setting('eng.nick_ok', true), '') <> '1' then
      new.nickname := old.nickname;
    end if;
  end if;
  return new;
end $$;

create or replace function public.set_nickname(p_nick text) returns text
language plpgsql security definer set search_path = public as $$
declare n text := lower(regexp_replace(trim(coalesce(p_nick, '')), '^@', ''));
begin
  if auth.uid() is null then raise exception 'Нет авторизации'; end if;
  if n !~ '^[a-z0-9_]{3,20}$' then raise exception 'Ник: 3–20 символов, только латиница, цифры и _'; end if;
  if n in ('admin', 'administrator', 'support', 'engcore', 'eng_core', 'moderator', 'owner') and not public.is_admin() then
    raise exception 'Этот ник зарезервирован';
  end if;
  if exists (select 1 from public.profiles where lower(nickname) = n and id <> auth.uid()) then
    raise exception 'Этот ник уже занят';
  end if;
  perform set_config('eng.nick_ok', '1', true);
  update public.profiles set nickname = n where id = auth.uid();
  perform set_config('eng.nick_ok', '', true);
  return n;
end $$;

-- ================= LS: журнал начислений =================
create table if not exists public.ls_ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount int not null,
  reason text not null default '',
  ref text,
  created_at timestamptz not null default now()
);
create unique index if not exists ls_ledger_ref_uq on public.ls_ledger (user_id, ref) where ref is not null;
create index if not exists ls_ledger_user_idx on public.ls_ledger (user_id, created_at desc);
alter table public.ls_ledger enable row level security;
drop policy if exists ls_ledger_read on public.ls_ledger;
create policy ls_ledger_read on public.ls_ledger for select to authenticated using (user_id = auth.uid() or public.is_admin());
grant select on public.ls_ledger to authenticated;

create or replace function public.ls_apply() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  perform set_config('eng.ls_ok', '1', true);
  update public.profiles
    set ls_balance = ls_balance + new.amount,
        ls_total = ls_total + case when new.reason = 'refund' then 0 else greatest(new.amount, 0) end
    where id = new.user_id;
  perform set_config('eng.ls_ok', '', true);
  return new;
end $$;
drop trigger if exists ls_ledger_apply on public.ls_ledger;
create trigger ls_ledger_apply after insert on public.ls_ledger for each row execute function public.ls_apply();

-- За каждое правильно решённое задание (один раз на задание): 1 LS за простые типы, 2 LS за сложные
create or replace function public.ls_award_exercise() returns trigger
language plpgsql security definer set search_path = public as $$
declare t text; a int;
begin
  if new.correct is not true then return new; end if;
  select type into t from public.exercises where id = new.exercise_id and kind <> 'entry';
  if t is null then return new; end if;
  a := case when t in ('mc', 'match', 'tf') then 1 else 2 end;
  insert into public.ls_ledger (user_id, amount, reason, ref)
    values (new.user_id, a, 'exercise', 'ex:' || new.exercise_id)
    on conflict (user_id, ref) where ref is not null do nothing;
  return new;
end $$;
drop trigger if exists ls_award_trg on public.exercise_results;
create trigger ls_award_trg after insert or update on public.exercise_results for each row execute function public.ls_award_exercise();

-- Если задания уже решались раньше — начислим LS задним числом
insert into public.ls_ledger (user_id, amount, reason, ref)
select r.user_id, case when e.type in ('mc', 'match', 'tf') then 1 else 2 end, 'exercise', 'ex:' || r.exercise_id
from public.exercise_results r join public.exercises e on e.id = r.exercise_id
where r.correct and e.kind <> 'entry'
on conflict (user_id, ref) where ref is not null do nothing;

-- ================= Друзья =================
create table if not exists public.friendships (
  user_id uuid not null references public.profiles(id) on delete cascade,
  friend_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'accepted')),
  created_at timestamptz not null default now(),
  primary key (user_id, friend_id),
  check (user_id <> friend_id)
);
create unique index if not exists friendships_pair_uq on public.friendships (least(user_id, friend_id), greatest(user_id, friend_id));
alter table public.friendships enable row level security;
drop policy if exists friendships_read on public.friendships;
create policy friendships_read on public.friendships for select to authenticated using (user_id = auth.uid() or friend_id = auth.uid() or public.is_admin());
grant select on public.friendships to authenticated;

-- Карточка пользователя: без друга показываем только ник, имя и уровень
create or replace function public.user_card(p_id uuid, p_full boolean) returns jsonb
language sql security definer set search_path = public as $$
  select jsonb_build_object('id', p.id, 'nickname', p.nickname, 'name', p.name, 'level_id', p.current_level_id)
    || case when p_full then jsonb_build_object(
      'ls_total', p.ls_total,
      'topics_done', (select count(*) from public.topic_progress t where t.user_id = p.id and t.completed),
      'words_learned', (select count(*) from public.user_words w where w.user_id = p.id and w.learned),
      'last_active_at', p.last_active_at, 'created_at', p.created_at) else '{}'::jsonb end
  from public.profiles p where p.id = p_id;
$$;
revoke all on function public.user_card(uuid, boolean) from public, anon, authenticated;

create or replace function public.find_user(p_nick text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n text := lower(regexp_replace(trim(coalesce(p_nick, '')), '^@', '')); uid uuid; rel text; f record;
begin
  if auth.uid() is null then raise exception 'Нет авторизации'; end if;
  select id into uid from public.profiles where lower(nickname) = n;
  if uid is null then return null; end if;
  if uid = auth.uid() then rel := 'self';
  else
    select * into f from public.friendships where (user_id = auth.uid() and friend_id = uid) or (user_id = uid and friend_id = auth.uid());
    if not found then rel := 'none';
    elsif f.status = 'accepted' then rel := 'friends';
    elsif f.user_id = auth.uid() then rel := 'pending_out';
    else rel := 'pending_in'; end if;
  end if;
  return jsonb_build_object('relation', rel) || public.user_card(uid, rel in ('self', 'friends'));
end $$;

create or replace function public.friend_request(p_nick text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare n text := lower(regexp_replace(trim(coalesce(p_nick, '')), '^@', '')); uid uuid; f record;
begin
  if auth.uid() is null then raise exception 'Нет авторизации'; end if;
  select id into uid from public.profiles where lower(nickname) = n;
  if uid is null then raise exception 'Пользователь с таким ником не найден'; end if;
  if uid = auth.uid() then raise exception 'Нельзя добавить самого себя'; end if;
  select * into f from public.friendships where (user_id = auth.uid() and friend_id = uid) or (user_id = uid and friend_id = auth.uid());
  if found then
    if f.status = 'accepted' then raise exception 'Вы уже друзья'; end if;
    if f.user_id = auth.uid() then raise exception 'Заявка уже отправлена'; end if;
    update public.friendships set status = 'accepted' where user_id = uid and friend_id = auth.uid();
    return jsonb_build_object('status', 'accepted', 'user_id', uid);
  end if;
  insert into public.friendships (user_id, friend_id) values (auth.uid(), uid);
  return jsonb_build_object('status', 'sent', 'user_id', uid);
end $$;

create or replace function public.friend_respond(p_user uuid, p_accept boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Нет авторизации'; end if;
  if p_accept then
    update public.friendships set status = 'accepted' where user_id = p_user and friend_id = auth.uid() and status = 'pending';
  else
    delete from public.friendships where user_id = p_user and friend_id = auth.uid() and status = 'pending';
  end if;
end $$;

create or replace function public.friend_remove(p_user uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'Нет авторизации'; end if;
  delete from public.friendships where (user_id = auth.uid() and friend_id = p_user) or (user_id = p_user and friend_id = auth.uid());
end $$;

create or replace function public.my_friends() returns jsonb
language plpgsql security definer set search_path = public as $$
declare res jsonb;
begin
  if auth.uid() is null then raise exception 'Нет авторизации'; end if;
  select jsonb_build_object(
    'friends', coalesce((select jsonb_agg(public.user_card(case when f.user_id = auth.uid() then f.friend_id else f.user_id end, true)) from public.friendships f where f.status = 'accepted' and auth.uid() in (f.user_id, f.friend_id)), '[]'::jsonb),
    'incoming', coalesce((select jsonb_agg(public.user_card(f.user_id, false)) from public.friendships f where f.status = 'pending' and f.friend_id = auth.uid()), '[]'::jsonb),
    'outgoing', coalesce((select jsonb_agg(public.user_card(f.friend_id, false)) from public.friendships f where f.status = 'pending' and f.user_id = auth.uid()), '[]'::jsonb)
  ) into res;
  return res;
end $$;

-- ================= Магазин =================
create table if not exists public.shop_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  emoji text not null default '🎁',
  price int not null check (price > 0),
  stock int check (stock is null or stock >= 0),
  active boolean not null default true,
  position int not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.shop_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  item_id uuid references public.shop_items(id) on delete set null,
  item_title text not null,
  price int not null,
  status text not null default 'new' check (status in ('new', 'done', 'cancelled')),
  created_at timestamptz not null default now()
);
alter table public.shop_items enable row level security;
alter table public.shop_orders enable row level security;
drop policy if exists shop_items_read on public.shop_items;
create policy shop_items_read on public.shop_items for select to authenticated using (active or public.is_admin());
drop policy if exists shop_items_admin on public.shop_items;
create policy shop_items_admin on public.shop_items for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists shop_orders_read on public.shop_orders;
create policy shop_orders_read on public.shop_orders for select to authenticated using (user_id = auth.uid() or public.is_admin());
grant select, insert, update, delete on public.shop_items to authenticated;
grant select on public.shop_orders to authenticated;

create or replace function public.buy_item(p_item uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare it public.shop_items; bal int; oid uuid;
begin
  if auth.uid() is null then raise exception 'Нет авторизации'; end if;
  select * into it from public.shop_items where id = p_item and active for update;
  if not found then raise exception 'Товар недоступен'; end if;
  if it.stock is not null and it.stock <= 0 then raise exception 'Товар закончился'; end if;
  select ls_balance into bal from public.profiles where id = auth.uid() for update;
  if bal < it.price then raise exception 'Недостаточно LS: нужно %, у вас %', it.price, bal; end if;
  if it.stock is not null then update public.shop_items set stock = stock - 1 where id = it.id; end if;
  insert into public.shop_orders (user_id, item_id, item_title, price) values (auth.uid(), it.id, it.title, it.price) returning id into oid;
  insert into public.ls_ledger (user_id, amount, reason, ref) values (auth.uid(), -it.price, 'purchase', 'order:' || oid);
  return jsonb_build_object('order_id', oid, 'title', it.title, 'price', it.price);
end $$;

create or replace function public.admin_order_status(p_order uuid, p_status text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare o public.shop_orders;
begin
  if not public.is_admin() then raise exception 'Только для администратора'; end if;
  if p_status not in ('new', 'done', 'cancelled') then raise exception 'Неверный статус'; end if;
  select * into o from public.shop_orders where id = p_order for update;
  if not found then raise exception 'Заказ не найден'; end if;
  if o.status = 'cancelled' and p_status <> 'cancelled' then raise exception 'Отменённый заказ нельзя вернуть'; end if;
  if p_status = 'cancelled' and o.status <> 'cancelled' then
    insert into public.ls_ledger (user_id, amount, reason, ref) values (o.user_id, o.price, 'refund', 'refund:' || o.id) on conflict (user_id, ref) where ref is not null do nothing;
    update public.shop_items set stock = stock + 1 where id = o.item_id and stock is not null;
  end if;
  update public.shop_orders set status = p_status where id = p_order;
  return jsonb_build_object('user_id', o.user_id, 'title', o.item_title, 'status', p_status);
end $$;

create or replace function public.admin_grant_ls(p_user uuid, p_amount int, p_reason text) returns int
language plpgsql security definer set search_path = public as $$
declare bal int;
begin
  if not public.is_admin() then raise exception 'Только для администратора'; end if;
  select ls_balance into bal from public.profiles where id = p_user for update;
  if not found then raise exception 'Пользователь не найден'; end if;
  if bal + p_amount < 0 then raise exception 'Баланс не может стать отрицательным (сейчас %)', bal; end if;
  insert into public.ls_ledger (user_id, amount, reason) values (p_user, p_amount, left(coalesce(nullif(trim(p_reason), ''), 'admin'), 80));
  return bal + p_amount;
end $$;

-- Права на вызов функций: только вошедшие пользователи
do $$
declare f text;
begin
  foreach f in array array[
    'set_nickname(text)', 'find_user(text)', 'friend_request(text)', 'friend_respond(uuid,boolean)',
    'friend_remove(uuid)', 'my_friends()', 'buy_item(uuid)', 'admin_order_status(uuid,text)', 'admin_grant_ls(uuid,integer,text)'
  ] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
