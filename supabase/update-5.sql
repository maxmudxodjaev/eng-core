-- ENG.CORE · обновление 5: расширенная админка (статистика, лента, карточка игрока, игры BLITZ)
-- Сначала выполните update-4.sql (он дополнен), затем этот файл. Можно запускать повторно.

create or replace function public.admin_stats() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Нет доступа'; end if;
  return jsonb_build_object(
    'users', (select count(*) from public.profiles),
    'new_today', (select count(*) from public.profiles where created_at >= date_trunc('day', now())),
    'new_week', (select count(*) from public.profiles where created_at >= now() - interval '7 days'),
    'active_today', (select count(*) from public.profiles where last_active_at >= date_trunc('day', now())),
    'active_week', (select count(*) from public.profiles where last_active_at >= now() - interval '7 days'),
    'tg', (select count(*) from public.profiles where telegram_chat_id is not null),
    'attempts_today', (select count(*) from public.attempts where created_at >= date_trunc('day', now())),
    'attempts_total', (select count(*) from public.attempts),
    'blitz_today', (select count(*) from public.blitz_players where user_id is not null and finished and created_at >= date_trunc('day', now())),
    'blitz_total', (select count(*) from public.blitz_players where user_id is not null and finished),
    'ls_issued', (select coalesce(sum(amount), 0) from public.ls_ledger where amount > 0),
    'ls_spent', (select coalesce(-sum(amount), 0) from public.ls_ledger where reason = 'purchase'),
    'orders_new', (select count(*) from public.shop_orders where status = 'new'),
    'levels', (select coalesce(jsonb_agg(jsonb_build_object('level', l.title, 'n', (select count(*) from public.profiles p where p.current_level_id = l.id)) order by l.position), '[]'::jsonb) from public.levels l),
    'days', (select coalesce(jsonb_agg(jsonb_build_object('d', to_char(g, 'DD.MM'),
        'learn', (select count(*) from public.attempts a where a.created_at >= g and a.created_at < g + interval '1 day'),
        'blitz', (select count(*) from public.blitz_players b where b.user_id is not null and b.finished and b.created_at >= g and b.created_at < g + interval '1 day'),
        'new', (select count(*) from public.profiles p where p.created_at >= g and p.created_at < g + interval '1 day')) order by g), '[]'::jsonb)
      from generate_series(date_trunc('day', now()) - interval '13 days', date_trunc('day', now()), interval '1 day') g));
end $$;

create or replace function public.admin_feed(p_limit int default 80, p_user uuid default null) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Нет доступа'; end if;
  return (select coalesce(jsonb_agg(to_jsonb(e) order by e.at desc), '[]'::jsonb) from (
    select * from (
      select p.created_at as at, p.id as uid, p.name, p.nickname, 'signup' as kind, 'Зарегистрировался' as text from public.profiles p
      union all
      select a.created_at, a.user_id, p.name, p.nickname, 'learn',
        case a.kind when 'final' then 'Финальный тест' when 'ielts' then 'IELTS' else 'Практика' end || ': ' || coalesce(t.title, '—') || ' — ' || a.score || '/' || a.total || ' (' || a.percent || '%)'
      from public.attempts a join public.profiles p on p.id = a.user_id left join public.topics t on t.id = a.topic_id
      union all
      select e.created_at, e.user_id, p.name, p.nickname, 'entry', 'Вступительный тест, уровень ' || e.level_id || ': ' || e.score || '/' || e.total || case when e.passed then ' ✓ сдан' else ' ✗ не сдан' end
      from public.entry_attempts e join public.profiles p on p.id = e.user_id
      union all
      select b.created_at, b.user_id, p.name, p.nickname, 'blitz', 'CORE BLITZ: ' || b.place || ' место, ' || b.score || '/10, +' || b.reward || ' LS'
      from public.blitz_players b join public.profiles p on p.id = b.user_id where b.finished
      union all
      select l.created_at, l.user_id, p.name, p.nickname, 'ls', (case when l.amount > 0 then '+' else '' end) || l.amount || ' LS · ' || l.reason
      from public.ls_ledger l join public.profiles p on p.id = l.user_id where l.reason not in ('exercise')
      union all
      select o.created_at, o.user_id, p.name, p.nickname, 'order', 'Заказ: ' || o.item_title || ' (' || o.price || ' LS) — ' || o.status
      from public.shop_orders o join public.profiles p on p.id = o.user_id
    ) u where p_user is null or u.uid = p_user
    order by u.at desc limit least(greatest(p_limit, 1), 300)
  ) e);
end $$;

create or replace function public.admin_user_detail(p_user uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Нет доступа'; end if;
  return jsonb_build_object(
    'profile', (select to_jsonb(p) from public.profiles p where p.id = p_user),
    'email', (select email from auth.users where id = p_user),
    'levels', (select coalesce(jsonb_agg(level_id order by level_id), '[]'::jsonb) from public.user_levels where user_id = p_user),
    'topics_done', (select count(*) from public.topic_progress where user_id = p_user and completed),
    'words_learned', (select count(*) from public.user_words where user_id = p_user and learned),
    'friends', (select count(*) from public.friendships where status = 'accepted' and (user_id = p_user or friend_id = p_user)),
    'progress', (select coalesce(jsonb_agg(jsonb_build_object('title', t.title, 'level', t.level_id, 'section', t.section, 'best', tp.best_percent, 'attempts', tp.attempts, 'done', tp.completed, 'at', tp.updated_at) order by tp.updated_at desc), '[]'::jsonb)
      from public.topic_progress tp join public.topics t on t.id = tp.topic_id where tp.user_id = p_user),
    'attempts', (select coalesce(jsonb_agg(jsonb_build_object('title', t.title, 'kind', a.kind, 'score', a.score, 'total', a.total, 'percent', a.percent, 'at', a.created_at) order by a.created_at desc), '[]'::jsonb)
      from (select * from public.attempts where user_id = p_user order by created_at desc limit 60) a left join public.topics t on t.id = a.topic_id),
    'entry', (select coalesce(jsonb_agg(to_jsonb(e) - 'user_id' order by e.created_at desc), '[]'::jsonb) from public.entry_attempts e where e.user_id = p_user),
    'mistakes', (select coalesce(jsonb_agg(jsonb_build_object('prompt', x.prompt, 'type', x.type, 'answer', x.answer, 'data', x.data, 'at', x.updated_at) order by x.updated_at desc), '[]'::jsonb)
      from (select e.prompt, e.type, e.answer, e.data, r.updated_at from public.exercise_results r join public.exercises e on e.id = r.exercise_id
            where r.user_id = p_user and not r.correct order by r.updated_at desc limit 60) x),
    'blitz', (select coalesce(jsonb_agg(jsonb_build_object('at', b.created_at, 'place', b.place, 'score', b.score, 'elapsed', b.elapsed, 'reward', b.reward, 'answers', b.answers) order by b.created_at desc), '[]'::jsonb)
      from (select * from public.blitz_players where user_id = p_user and finished order by created_at desc limit 30) b),
    'ledger', (select coalesce(jsonb_agg(jsonb_build_object('amount', amount, 'reason', reason, 'at', created_at) order by created_at desc), '[]'::jsonb)
      from (select * from public.ls_ledger where user_id = p_user order by created_at desc limit 80) l),
    'orders', (select coalesce(jsonb_agg(jsonb_build_object('item', item_title, 'price', price, 'status', status, 'at', created_at) order by created_at desc), '[]'::jsonb)
      from public.shop_orders where user_id = p_user)
  );
end $$;

create or replace function public.admin_blitz_games(p_limit int default 40) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Нет доступа'; end if;
  return (select coalesce(jsonb_agg(g order by (g->>'at') desc), '[]'::jsonb) from (
    select jsonb_build_object('id', m.id, 'at', m.created_at, 'level', l.title, 'status', m.status,
      'players', (select jsonb_agg(jsonb_build_object('name', p.name, 'bot', p.bot_id is not null, 'score', p.score, 'elapsed', p.elapsed, 'place', p.place, 'reward', p.reward, 'finished', p.finished, 'answers', p.answers) order by p.id)
                  from public.blitz_players p where p.match_id = m.id)) as g
    from public.blitz_matches m join public.levels l on l.id = m.level_id
    where exists (select 1 from public.blitz_players p where p.match_id = m.id and p.user_id is not null)
    order by m.created_at desc limit least(greatest(p_limit, 1), 200)) t);
end $$;

revoke all on function public.admin_stats(), public.admin_feed(int, uuid), public.admin_user_detail(uuid), public.admin_blitz_games(int) from public, anon;
grant execute on function public.admin_stats(), public.admin_feed(int, uuid), public.admin_user_detail(uuid), public.admin_blitz_games(int) to authenticated;
