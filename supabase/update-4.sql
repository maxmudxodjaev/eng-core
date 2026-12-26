-- ENG.CORE · обновление 4: сундуки на карте пути (+ CORE BLITZ ниже)
-- Выполните целиком в Supabase → SQL Editor. Можно запускать повторно.

create or replace function public.claim_chest(p_level smallint, p_idx int) returns int
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); done_n int; r text := 'chest:' || p_level || ':' || p_idx; ins int;
begin
  if uid is null then raise exception 'Нужно войти'; end if;
  if p_idx < 1 or p_idx > 100 then raise exception 'Неверный сундук'; end if;
  if not exists (select 1 from public.user_levels where user_id = uid and level_id = p_level) and p_level <> 1 then
    raise exception 'Уровень закрыт';
  end if;
  select count(*) into done_n
    from public.topic_progress tp join public.topics t on t.id = tp.topic_id
    where tp.user_id = uid and tp.completed and t.level_id = p_level and t.published
      and t.section in ('grammar','vocabulary','reading','logic','practice','final');
  if done_n < p_idx * 5 then raise exception 'Сундук ещё закрыт: пройдите больше тем'; end if;
  insert into public.ls_ledger (user_id, amount, reason, ref) values (uid, 5, 'chest', r)
    on conflict (user_id, ref) where ref is not null do nothing;
  get diagnostics ins = row_count;
  if ins = 0 then raise exception 'Сундук уже открыт'; end if;
  return 5;
end $$;
revoke all on function public.claim_chest(smallint, int) from public, anon;
grant execute on function public.claim_chest(smallint, int) to authenticated;

-- ============================================================
-- CORE BLITZ: мини-игра на 3 игрока, 10 вопросов, 2 минуты
-- ============================================================
create table if not exists public.blitz_bots (
  id smallint primary key,
  name text not null,
  level_id smallint not null,
  skill numeric not null,      -- вероятность верного ответа
  pace numeric not null        -- секунд на вопрос (в среднем)
);
alter table public.blitz_bots add column if not exists base_points int not null default 0;
alter table public.blitz_bots add column if not exists base_games int not null default 0;
alter table public.blitz_bots add column if not exists base_wins int not null default 0;
alter table public.blitz_bots add column if not exists base_week int not null default 0;
alter table public.blitz_bots add column if not exists rate numeric not null default 1;
insert into public.blitz_bots (id, name, level_id, skill, pace, base_points, base_games, base_wins, base_week, rate) values
  (1, 'Alisher_K', 1, 0.7, 9, 310, 34, 6, 37, 0.9),
  (2, 'Madina', 2, 0.75, 8, 520, 58, 10, 62, 1.4),
  (3, 'Dmitry V.', 3, 0.8, 8, 740, 82, 15, 89, 1.8),
  (4, 'Aigul', 2, 0.65, 10, 260, 29, 5, 31, 0.8),
  (5, 'Kamron', 4, 0.8, 7, 980, 109, 20, 118, 2.2),
  (6, 'Sofia L.', 3, 0.85, 7, 1260, 140, 25, 151, 2.6),
  (7, 'Timur_99', 5, 0.85, 7, 1720, 191, 34, 206, 3.2),
  (8, 'Nilufar', 1, 0.6, 10, 150, 17, 3, 18, 0.6),
  (9, 'Artem S.', 6, 0.9, 6, 2310, 257, 46, 277, 3.8),
  (10, 'Jasmin', 4, 0.78, 7, 880, 98, 18, 106, 2.0),
  (11, 'Bobur', 2, 0.68, 9, 410, 46, 8, 49, 1.1),
  (12, 'Elena K.', 5, 0.82, 7, 1490, 166, 30, 179, 2.9),
  (13, 'Sardor', 3, 0.72, 8, 600, 67, 12, 72, 1.5),
  (14, 'Leyla', 6, 0.88, 6, 1980, 220, 40, 238, 3.4)
on conflict (id) do update set name = excluded.name, level_id = excluded.level_id, skill = excluded.skill, pace = excluded.pace, base_points = excluded.base_points, base_games = excluded.base_games, base_wins = excluded.base_wins, base_week = excluded.base_week, rate = excluded.rate;

create table if not exists public.blitz_matches (
  id uuid primary key default gen_random_uuid(),
  level_id smallint not null,
  created_at timestamptz not null default now(),
  start_at timestamptz not null,
  started_at timestamptz,
  status text not null default 'waiting',
  question_ids uuid[] not null default '{}'
);
create table if not exists public.blitz_players (
  id bigint generated always as identity primary key,
  match_id uuid not null references public.blitz_matches(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  bot_id smallint references public.blitz_bots(id),
  name text not null,
  level_id smallint not null,
  score int,
  elapsed numeric,
  finished boolean not null default false,
  place smallint,
  reward int not null default 0,
  answers jsonb,
  created_at timestamptz not null default now(),
  check ((user_id is null) <> (bot_id is null))
);
create unique index if not exists blitz_players_user_uq on public.blitz_players (match_id, user_id) where user_id is not null;
alter table public.blitz_players add column if not exists answers jsonb;
create index if not exists blitz_players_match_idx on public.blitz_players (match_id);
create index if not exists blitz_players_user_idx on public.blitz_players (user_id, created_at desc);
alter table public.blitz_bots enable row level security;
alter table public.blitz_matches enable row level security;
alter table public.blitz_players enable row level security;
-- политик нет: всё идёт только через RPC

-- Банк вопросов для BLITZ (140 шт., по 20 на уровень). Варианты ответов перемешиваются при каждой игре.
create table if not exists public.blitz_bank (
  id uuid primary key default gen_random_uuid(),
  level_id smallint not null,
  type text not null check (type in ('mc','fill','tf')),
  prompt text not null,
  data jsonb not null default '{}',
  answer jsonb not null
);
alter table public.blitz_bank enable row level security;
delete from public.blitz_bank;
insert into public.blitz_bank (level_id, type, prompt, data, answer)
select level_id, type, prompt, data, answer from jsonb_to_recordset($bank$[{"level_id": 1, "type": "mc", "prompt": "I ___ a student.", "data": {"options": ["am", "is", "are", "be"]}, "answer": "am"}, {"level_id": 1, "type": "mc", "prompt": "She ___ from Spain.", "data": {"options": ["is", "am", "are", "be"]}, "answer": "is"}, {"level_id": 1, "type": "mc", "prompt": "They ___ my friends.", "data": {"options": ["are", "is", "am", "be"]}, "answer": "are"}, {"level_id": 1, "type": "mc", "prompt": "___ is your name?", "data": {"options": ["What", "Who", "Where", "When"]}, "answer": "What"}, {"level_id": 1, "type": "mc", "prompt": "Как по-английски «яблоко»?", "data": {"options": ["apple", "table", "water", "book"]}, "answer": "apple"}, {"level_id": 1, "type": "mc", "prompt": "Как по-английски «собака»?", "data": {"options": ["dog", "cat", "bird", "fish"]}, "answer": "dog"}, {"level_id": 1, "type": "mc", "prompt": "This is ___ apple.", "data": {"options": ["an", "a", "two", "many"]}, "answer": "an"}, {"level_id": 1, "type": "mc", "prompt": "He ___ tea every morning.", "data": {"options": ["drinks", "drink", "drinking", "drunk"]}, "answer": "drinks"}, {"level_id": 1, "type": "mc", "prompt": "Противоположность слова «big»:", "data": {"options": ["small", "tall", "long", "old"]}, "answer": "small"}, {"level_id": 1, "type": "mc", "prompt": "Сколько дней в неделе?", "data": {"options": ["seven", "five", "six", "eight"]}, "answer": "seven"}, {"level_id": 1, "type": "fill", "prompt": "I ___ two brothers. (иметь)", "data": {"hint": "have"}, "answer": ["have"]}, {"level_id": 1, "type": "fill", "prompt": "My mother ___ in a hospital. (работать)", "data": {"hint": "work"}, "answer": ["works"]}, {"level_id": 1, "type": "fill", "prompt": "Monday, Tuesday, ___", "data": {"hint": "среда"}, "answer": ["Wednesday"]}, {"level_id": 1, "type": "fill", "prompt": "The sky is ___.", "data": {"hint": "синее"}, "answer": ["blue"]}, {"level_id": 1, "type": "fill", "prompt": "We ___ at home now. (быть)", "data": {"hint": "be"}, "answer": ["are"]}, {"level_id": 1, "type": "tf", "prompt": "Верно ли утверждение: «cat» значит «кошка».", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 1, "type": "tf", "prompt": "Верно ли утверждение: Фраза «She are a teacher» правильная.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 1, "type": "tf", "prompt": "Верно ли утверждение: The sun is cold.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 1, "type": "tf", "prompt": "Верно ли утверждение: В неделе семь дней (a week has seven days).", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 1, "type": "tf", "prompt": "Верно ли утверждение: «Thank you» — вежливая фраза.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 2, "type": "mc", "prompt": "Yesterday I ___ to the cinema.", "data": {"options": ["went", "go", "goes", "going"]}, "answer": "went"}, {"level_id": 2, "type": "mc", "prompt": "There ___ two books on the table.", "data": {"options": ["are", "is", "am", "be"]}, "answer": "are"}, {"level_id": 2, "type": "mc", "prompt": "She is ___ than her sister.", "data": {"options": ["taller", "tall", "more tall", "tallest"]}, "answer": "taller"}, {"level_id": 2, "type": "mc", "prompt": "I can ___ English.", "data": {"options": ["speak", "speaks", "speaking", "to speak"]}, "answer": "speak"}, {"level_id": 2, "type": "mc", "prompt": "What time ___ you get up?", "data": {"options": ["do", "does", "are", "is"]}, "answer": "do"}, {"level_id": 2, "type": "mc", "prompt": "Как по-английски «дорогой» (о цене)?", "data": {"options": ["expensive", "cheap", "early", "empty"]}, "answer": "expensive"}, {"level_id": 2, "type": "mc", "prompt": "___ you like coffee?", "data": {"options": ["Do", "Does", "Are", "Is"]}, "answer": "Do"}, {"level_id": 2, "type": "mc", "prompt": "We are going ___ the park.", "data": {"options": ["to", "at", "in", "on"]}, "answer": "to"}, {"level_id": 2, "type": "mc", "prompt": "He ___ TV now.", "data": {"options": ["is watching", "watches", "watch", "watched"]}, "answer": "is watching"}, {"level_id": 2, "type": "mc", "prompt": "My birthday is ___ May.", "data": {"options": ["in", "on", "at", "to"]}, "answer": "in"}, {"level_id": 2, "type": "fill", "prompt": "She ___ fish. (не любит)", "data": {"hint": "not like"}, "answer": ["doesn't like", "does not like"]}, {"level_id": 2, "type": "fill", "prompt": "I have ___ apple.", "data": {}, "answer": ["an"]}, {"level_id": 2, "type": "fill", "prompt": "There ___ a cat under the table.", "data": {}, "answer": ["is"]}, {"level_id": 2, "type": "fill", "prompt": "Yesterday we ___ football. (play)", "data": {"hint": "play"}, "answer": ["played"]}, {"level_id": 2, "type": "fill", "prompt": "Water boils at 100 ___ Celsius.", "data": {}, "answer": ["degrees"]}, {"level_id": 2, "type": "tf", "prompt": "Верно ли утверждение: «Children» — множественное число от «child».", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 2, "type": "tf", "prompt": "Верно ли утверждение: Фраза «He go to school» правильная.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 2, "type": "tf", "prompt": "Верно ли утверждение: Артикль «a» ставится перед гласными звуками.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 2, "type": "tf", "prompt": "Верно ли утверждение: «Always» — наречие частоты.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 2, "type": "tf", "prompt": "Верно ли утверждение: «Ten past two» — это 2:10.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 3, "type": "mc", "prompt": "I have lived here ___ 2019.", "data": {"options": ["since", "for", "from", "ago"]}, "answer": "since"}, {"level_id": 3, "type": "mc", "prompt": "If it rains, we ___ at home.", "data": {"options": ["will stay", "would stay", "stayed", "had stayed"]}, "answer": "will stay"}, {"level_id": 3, "type": "mc", "prompt": "This bridge ___ in 1990.", "data": {"options": ["was built", "built", "is built", "has built"]}, "answer": "was built"}, {"level_id": 3, "type": "mc", "prompt": "You ___ wear a seatbelt. It's the law.", "data": {"options": ["must", "might", "can", "would"]}, "answer": "must"}, {"level_id": 3, "type": "mc", "prompt": "He is interested ___ music.", "data": {"options": ["in", "on", "at", "of"]}, "answer": "in"}, {"level_id": 3, "type": "mc", "prompt": "She has ___ finished her homework.", "data": {"options": ["already", "ago", "yesterday", "tomorrow"]}, "answer": "already"}, {"level_id": 3, "type": "mc", "prompt": "Как по-английски «опыт»?", "data": {"options": ["experience", "experiment", "expert", "expense"]}, "answer": "experience"}, {"level_id": 3, "type": "mc", "prompt": "There isn't ___ milk in the fridge.", "data": {"options": ["any", "some", "a", "many"]}, "answer": "any"}, {"level_id": 3, "type": "mc", "prompt": "We ___ dinner when the phone rang.", "data": {"options": ["were having", "had", "have", "are having"]}, "answer": "were having"}, {"level_id": 3, "type": "mc", "prompt": "I ___ my keys. I can't find them.", "data": {"options": ["have lost", "lose", "was losing", "will lose"]}, "answer": "have lost"}, {"level_id": 3, "type": "fill", "prompt": "I have never ___ such a big dog. (see)", "data": {"hint": "see"}, "answer": ["seen"]}, {"level_id": 3, "type": "fill", "prompt": "If I ___ time, I'll help you. (have)", "data": {"hint": "have"}, "answer": ["have"]}, {"level_id": 3, "type": "fill", "prompt": "He is ___ player in the team. (good)", "data": {"hint": "good"}, "answer": ["the best"]}, {"level_id": 3, "type": "fill", "prompt": "She wants ___ French. (learn)", "data": {"hint": "learn"}, "answer": ["to learn"]}, {"level_id": 3, "type": "fill", "prompt": "Look! It ___. (snow)", "data": {"hint": "snow"}, "answer": ["is snowing"]}, {"level_id": 3, "type": "tf", "prompt": "Верно ли утверждение: «Much» употребляется с исчисляемыми существительными.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 3, "type": "tf", "prompt": "Верно ли утверждение: «I have been to Paris» значит, что вы бывали в Париже.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 3, "type": "tf", "prompt": "Верно ли утверждение: «Used to» описывает привычки в прошлом.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 3, "type": "tf", "prompt": "Верно ли утверждение: У глагола «can» есть форма прошедшего времени «could».", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 3, "type": "tf", "prompt": "Верно ли утверждение: Фраза «Despite it rained» грамматически правильная.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 4, "type": "mc", "prompt": "If I ___ you, I would apologise.", "data": {"options": ["were", "am", "was being", "will be"]}, "answer": "were"}, {"level_id": 4, "type": "mc", "prompt": "By next year, she ___ here for ten years.", "data": {"options": ["will have worked", "will work", "has worked", "works"]}, "answer": "will have worked"}, {"level_id": 4, "type": "mc", "prompt": "He suggested ___ to the cinema.", "data": {"options": ["going", "to go", "go", "went"]}, "answer": "going"}, {"level_id": 4, "type": "mc", "prompt": "The meeting ___ because of the storm.", "data": {"options": ["was cancelled", "cancelled", "has cancel", "cancelling"]}, "answer": "was cancelled"}, {"level_id": 4, "type": "mc", "prompt": "I wish I ___ more free time.", "data": {"options": ["had", "have", "will have", "would have"]}, "answer": "had"}, {"level_id": 4, "type": "mc", "prompt": "She is the woman ___ car was stolen.", "data": {"options": ["whose", "who", "which", "whom"]}, "answer": "whose"}, {"level_id": 4, "type": "mc", "prompt": "I'm not used to ___ up early.", "data": {"options": ["getting", "get", "got", "gets"]}, "answer": "getting"}, {"level_id": 4, "type": "mc", "prompt": "Hardly ___ the house when it began to rain.", "data": {"options": ["had we left", "we left", "did we left", "we had left"]}, "answer": "had we left"}, {"level_id": 4, "type": "mc", "prompt": "Как по-английски «достижение»?", "data": {"options": ["achievement", "advertisement", "agreement", "argument"]}, "answer": "achievement"}, {"level_id": 4, "type": "mc", "prompt": "You ___ have told me earlier! I was worried.", "data": {"options": ["should", "would", "shall", "need"]}, "answer": "should"}, {"level_id": 4, "type": "fill", "prompt": "I look forward to ___ from you. (hear)", "data": {"hint": "hear"}, "answer": ["hearing"]}, {"level_id": 4, "type": "fill", "prompt": "The film was so boring ___ I fell asleep.", "data": {}, "answer": ["that"]}, {"level_id": 4, "type": "fill", "prompt": "She ___ here since 2018. (work)", "data": {"hint": "work"}, "answer": ["has worked", "has been working"]}, {"level_id": 4, "type": "fill", "prompt": "Neither of them ___ ready. (be, past)", "data": {"hint": "be"}, "answer": ["was"]}, {"level_id": 4, "type": "fill", "prompt": "He told me he ___ busy the day before. (be)", "data": {"hint": "be"}, "answer": ["had been"]}, {"level_id": 4, "type": "tf", "prompt": "Верно ли утверждение: «I wish I were rich» — правильный вариант фразы.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 4, "type": "tf", "prompt": "Верно ли утверждение: «Few» означает «мало, почти нет».", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 4, "type": "tf", "prompt": "Верно ли утверждение: «Make a decision» — правильное сочетание.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 4, "type": "tf", "prompt": "Верно ли утверждение: «Do a mistake» — правильное сочетание.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 4, "type": "tf", "prompt": "Верно ли утверждение: Пассив от «They built it» — «It was built».", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 5, "type": "mc", "prompt": "No sooner had he arrived ___ it started to rain.", "data": {"options": ["than", "when", "that", "as"]}, "answer": "than"}, {"level_id": 5, "type": "mc", "prompt": "She ___ have forgotten; she never forgets anything.", "data": {"options": ["can't", "mustn't", "shouldn't", "needn't"]}, "answer": "can't"}, {"level_id": 5, "type": "mc", "prompt": "I'd rather you ___ smoke here.", "data": {"options": ["didn't", "don't", "won't", "hadn't"]}, "answer": "didn't"}, {"level_id": 5, "type": "mc", "prompt": "The more you practise, ___ you become.", "data": {"options": ["the better", "better", "the best", "best"]}, "answer": "the better"}, {"level_id": 5, "type": "mc", "prompt": "Синоним слова «reluctant»:", "data": {"options": ["unwilling", "eager", "willing", "keen"]}, "answer": "unwilling"}, {"level_id": 5, "type": "mc", "prompt": "He denied ___ the window.", "data": {"options": ["breaking", "to break", "break", "having break"]}, "answer": "breaking"}, {"level_id": 5, "type": "mc", "prompt": "It's high time we ___.", "data": {"options": ["left", "leave", "will leave", "had left"]}, "answer": "left"}, {"level_id": 5, "type": "mc", "prompt": "Not only ___ late, but he also forgot the documents.", "data": {"options": ["was he", "he was", "did he", "he is"]}, "answer": "was he"}, {"level_id": 5, "type": "mc", "prompt": "___ the rain, we went out.", "data": {"options": ["In spite of", "Although", "Because", "Despite of"]}, "answer": "In spite of"}, {"level_id": 5, "type": "mc", "prompt": "Как по-английски «ухудшаться»?", "data": {"options": ["deteriorate", "accelerate", "estimate", "motivate"]}, "answer": "deteriorate"}, {"level_id": 5, "type": "fill", "prompt": "Had I known, I ___ you. (tell)", "data": {"hint": "tell"}, "answer": ["would have told"]}, {"level_id": 5, "type": "fill", "prompt": "She insisted ___ paying for dinner.", "data": {}, "answer": ["on"]}, {"level_id": 5, "type": "fill", "prompt": "He is said ___ very rich. (be)", "data": {"hint": "be"}, "answer": ["to be"]}, {"level_id": 5, "type": "fill", "prompt": "By the time we arrived, the film ___. (already/start)", "data": {"hint": "start"}, "answer": ["had already started"]}, {"level_id": 5, "type": "fill", "prompt": "I'm looking forward ___ meeting you.", "data": {}, "answer": ["to"]}, {"level_id": 5, "type": "tf", "prompt": "Верно ли утверждение: «Whom» употребляется как дополнение.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 5, "type": "tf", "prompt": "Верно ли утверждение: «Effect» — всегда глагол, а «affect» — всегда существительное.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 5, "type": "tf", "prompt": "Верно ли утверждение: «Fewer» употребляется с исчисляемыми существительными.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 5, "type": "tf", "prompt": "Верно ли утверждение: «Who's» означает то же, что «whose».", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 5, "type": "tf", "prompt": "Верно ли утверждение: В «I suggest that he go» использовано сослагательное наклонение.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 6, "type": "mc", "prompt": "Синоним слова «ubiquitous»:", "data": {"options": ["omnipresent", "rare", "hidden", "ancient"]}, "answer": "omnipresent"}, {"level_id": 6, "type": "mc", "prompt": "Что значит «ephemeral»?", "data": {"options": ["short-lived", "eternal", "heavy", "expensive"]}, "answer": "short-lived"}, {"level_id": 6, "type": "mc", "prompt": "Scarcely had she sat down ___ the phone rang.", "data": {"options": ["when", "than", "that", "then"]}, "answer": "when"}, {"level_id": 6, "type": "mc", "prompt": "He is far from ___ satisfied.", "data": {"options": ["being", "be", "been", "to be"]}, "answer": "being"}, {"level_id": 6, "type": "mc", "prompt": "«To bite the bullet» значит:", "data": {"options": ["to face something unpleasant bravely", "to eat quickly", "to start a fight", "to stay silent"]}, "answer": "to face something unpleasant bravely"}, {"level_id": 6, "type": "mc", "prompt": "«A blessing in disguise» —", "data": {"options": ["a good thing that seemed bad at first", "a secret gift", "a hidden danger", "a religious holiday"]}, "answer": "a good thing that seemed bad at first"}, {"level_id": 6, "type": "mc", "prompt": "Were it not for your help, I ___ failed.", "data": {"options": ["would have", "will have", "had", "am"]}, "answer": "would have"}, {"level_id": 6, "type": "mc", "prompt": "Что значит «mitigate»?", "data": {"options": ["make less severe", "make worse", "ignore", "repeat"]}, "answer": "make less severe"}, {"level_id": 6, "type": "mc", "prompt": "The committee ___ to postpone the vote.", "data": {"options": ["resolved", "resolution", "resolute", "resolving"]}, "answer": "resolved"}, {"level_id": 6, "type": "mc", "prompt": "Формальный синоним слова «begin»:", "data": {"options": ["commence", "kick off", "get going", "set off"]}, "answer": "commence"}, {"level_id": 6, "type": "fill", "prompt": "Little ___ he know what awaited him.", "data": {}, "answer": ["did"]}, {"level_id": 6, "type": "fill", "prompt": "She spoke so quietly that I could ___ hear her.", "data": {"hint": "едва"}, "answer": ["hardly", "barely", "scarcely"]}, {"level_id": 6, "type": "fill", "prompt": "He is by far the ___ student. (intelligent)", "data": {"hint": "intelligent"}, "answer": ["most intelligent"]}, {"level_id": 6, "type": "fill", "prompt": "Not until the lecture ended ___ I realise it.", "data": {}, "answer": ["did"]}, {"level_id": 6, "type": "fill", "prompt": "The project was a success, ___ the initial doubts.", "data": {}, "answer": ["despite", "in spite of"]}, {"level_id": 6, "type": "tf", "prompt": "Верно ли утверждение: «Ameliorate» значит «улучшать».", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 6, "type": "tf", "prompt": "Верно ли утверждение: «Disinterested» и «uninterested» всегда означают одно и то же.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 6, "type": "tf", "prompt": "Верно ли утверждение: «Cacophony» — это резкая смесь звуков.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 6, "type": "tf", "prompt": "Верно ли утверждение: Формы глагола «lie» (лежать): lie, lay, lain.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 6, "type": "tf", "prompt": "Верно ли утверждение: «Proceed» и «precede» имеют одинаковое значение.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 7, "type": "mc", "prompt": "Слово-связка для противопоставления:", "data": {"options": ["However", "Moreover", "Therefore", "Furthermore"]}, "answer": "However"}, {"level_id": 7, "type": "mc", "prompt": "Слово-связка для добавления информации:", "data": {"options": ["Moreover", "However", "Nevertheless", "Although"]}, "answer": "Moreover"}, {"level_id": 7, "type": "mc", "prompt": "Минимальный объём эссе IELTS Writing Task 2:", "data": {"options": ["250 words", "150 words", "400 words", "100 words"]}, "answer": "250 words"}, {"level_id": 7, "type": "mc", "prompt": "Минимальный объём IELTS Writing Task 1:", "data": {"options": ["150 words", "250 words", "50 words", "400 words"]}, "answer": "150 words"}, {"level_id": 7, "type": "mc", "prompt": "Сколько частей в IELTS Speaking?", "data": {"options": ["3 parts", "2 parts", "4 parts", "5 parts"]}, "answer": "3 parts"}, {"level_id": 7, "type": "mc", "prompt": "«Sharply increased» описывает:", "data": {"options": ["a fast change", "a slight change", "no change", "a fall"]}, "answer": "a fast change"}, {"level_id": 7, "type": "mc", "prompt": "Фраза «The graph illustrates…» используется в:", "data": {"options": ["Writing Task 1", "Listening", "Speaking Part 1", "Reading"]}, "answer": "Writing Task 1"}, {"level_id": 7, "type": "mc", "prompt": "В Reading «NOT GIVEN» значит:", "data": {"options": ["the text doesn't say", "the statement is false", "the statement is true", "the question is wrong"]}, "answer": "the text doesn't say"}, {"level_id": 7, "type": "mc", "prompt": "Шкала оценок IELTS:", "data": {"options": ["0 to 9", "1 to 5", "1 to 10", "0 to 100"]}, "answer": "0 to 9"}, {"level_id": 7, "type": "mc", "prompt": "Какое слово подходит для вывода в конце эссе?", "data": {"options": ["In conclusion", "For instance", "In addition", "On the contrary"]}, "answer": "In conclusion"}, {"level_id": 7, "type": "fill", "prompt": "The number of cars ___ sharply in 2010. (rise, past)", "data": {"hint": "rise"}, "answer": ["rose"]}, {"level_id": 7, "type": "fill", "prompt": "Overall, sales ___ over the period. (increase, past)", "data": {"hint": "increase"}, "answer": ["increased"]}, {"level_id": 7, "type": "fill", "prompt": "In conclusion, I ___ agree with this opinion. (сильно)", "data": {}, "answer": ["strongly"]}, {"level_id": 7, "type": "fill", "prompt": "There was a slight ___ in prices. (падение)", "data": {"hint": "fall"}, "answer": ["fall", "decrease", "decline", "drop", "dip"]}, {"level_id": 7, "type": "fill", "prompt": "On the one ___, cars are convenient.", "data": {}, "answer": ["hand"]}, {"level_id": 7, "type": "tf", "prompt": "Верно ли утверждение: В Task 2 нужно выразить своё мнение, если вопрос этого требует.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 7, "type": "tf", "prompt": "Верно ли утверждение: Writing Task 2 весит больше, чем Task 1.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}, {"level_id": 7, "type": "tf", "prompt": "Верно ли утверждение: В Academic Writing можно использовать сленг.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 7, "type": "tf", "prompt": "Верно ли утверждение: Аудио в Listening проигрывается дважды.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Неверно"}, {"level_id": 7, "type": "tf", "prompt": "Верно ли утверждение: В Speaking Part 2 даётся минута на подготовку.", "data": {"options": ["Верно", "Неверно"]}, "answer": "Верно"}]$bank$::jsonb)
  as x(level_id smallint, type text, prompt text, data jsonb, answer jsonb);

create or replace function public.blitz_display_name(uid uuid) returns text
language sql stable security definer set search_path = public as $$
  select coalesce(nullif(nickname, ''), nullif(name, ''), 'Игрок') from public.profiles where id = uid
$$;
revoke all on function public.blitz_display_name(uuid) from public, anon, authenticated;

-- Вход в очередь. Ждём 2–3 секунды: если кто-то ещё ищет — играем вместе, иначе подключатся соперники
create or replace function public.blitz_join() returns uuid
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); lvl smallint; m uuid; n int;
begin
  if uid is null then raise exception 'Нужно войти'; end if;
  select coalesce(current_level_id, 1) into lvl from public.profiles where id = uid;
  lvl := coalesce(lvl, 1);
  select m1.id into m from public.blitz_matches m1
    where m1.status = 'waiting' and m1.level_id = lvl and m1.start_at > now()
      and (select count(*) from public.blitz_players p where p.match_id = m1.id) < 3
      and not exists (select 1 from public.blitz_players p where p.match_id = m1.id and p.user_id = uid)
    order by m1.created_at limit 1 for update skip locked;
  if m is null then
    insert into public.blitz_matches (level_id, start_at)
      values (lvl, now() + (2 + random()) * interval '1 second') returning id into m;
  end if;
  insert into public.blitz_players (match_id, user_id, name, level_id)
    values (m, uid, public.blitz_display_name(uid), lvl)
    on conflict do nothing;
  return m;
end $$;

-- Запуск матча: добираем ботов, выбираем 10 одинаковых вопросов
create or replace function public.blitz_start(p_match uuid) returns void
language plpgsql security definer set search_path = public as $$
declare mt public.blitz_matches; n int; qs uuid[]; b record; need int;
begin
  select * into mt from public.blitz_matches where id = p_match for update;
  if not found or mt.status <> 'waiting' then return; end if;
  select count(*) into n from public.blitz_players where match_id = p_match;
  need := 3 - n;
  for b in select * from public.blitz_bots
      where abs(level_id - mt.level_id) <= 2
        and id not in (select bot_id from public.blitz_players where match_id = p_match and bot_id is not null)
      order by random() limit greatest(need, 0)
  loop
    insert into public.blitz_players (match_id, bot_id, name, level_id, score, elapsed, finished)
    values (p_match, b.id, b.name, b.level_id,
      (select count(*) from generate_series(1, 10) where random() < b.skill)::int,
      round((10 * b.pace * (0.8 + random() * 0.5))::numeric, 1), false);
  end loop;
  -- если подходящих ботов не хватило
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
  select array_agg(id) into qs from (
    select id from public.blitz_bank
      where level_id between greatest(least(mt.level_id, 7) - 1, 1) and least(mt.level_id, 7)
      order by random() limit 10) q;
  if coalesce(array_length(qs, 1), 0) < 10 then
    select array_agg(id) into qs from (
      select id from public.blitz_bank where level_id <= least(mt.level_id, 7) order by random() limit 10) q;
  end if;
  update public.blitz_matches set status = 'running', started_at = now(), question_ids = coalesce(qs, '{}') where id = p_match;
end $$;
revoke all on function public.blitz_start(uuid) from public, anon, authenticated;

-- Состояние матча (опрос раз в секунду)
create or replace function public.blitz_state(p_match uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); mt public.blitz_matches;
begin
  if not exists (select 1 from public.blitz_players where match_id = p_match and user_id = uid) then
    raise exception 'Матч не найден';
  end if;
  select * into mt from public.blitz_matches where id = p_match;
  if mt.status = 'waiting' and now() >= mt.start_at then
    perform public.blitz_start(p_match);
    select * into mt from public.blitz_matches where id = p_match;
  end if;
  return jsonb_build_object(
    'status', mt.status, 'now', now(), 'started_at', mt.started_at, 'total', cardinality(mt.question_ids),
    'players', (select coalesce(jsonb_agg(jsonb_build_object('name', p.name, 'level', l.title, 'color', l.color, 'me', p.user_id = uid) order by p.id), '[]'::jsonb)
                from public.blitz_players p join public.levels l on l.id = p.level_id where p.match_id = p_match));
end $$;

-- Вопросы без ответов
create or replace function public.blitz_questions(p_match uuid) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); mt public.blitz_matches;
begin
  if not exists (select 1 from public.blitz_players where match_id = p_match and user_id = uid) then raise exception 'Матч не найден'; end if;
  select * into mt from public.blitz_matches where id = p_match;
  if mt.status <> 'running' then return '[]'::jsonb; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object('id', e.id, 'type', e.type, 'prompt', e.prompt,
            'data', case when e.type = 'mc' then jsonb_build_object('options', (select jsonb_agg(o order by random()) from jsonb_array_elements(e.data -> 'options') o)) else e.data end)
            order by array_position(mt.question_ids, e.id)), '[]'::jsonb)
          from public.blitz_bank e where e.id = any(mt.question_ids));
end $$;

-- Сдача ответов: проверка на сервере, место, награда
create or replace function public.blitz_submit(p_match uuid, p_answers jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := auth.uid(); mt public.blitz_matches; me public.blitz_players;
  sc int := 0; el numeric; pl int; rwd int := 0; today int; q record; a jsonb; ok boolean; total int; standings jsonb; det jsonb := '[]'::jsonb; ra jsonb;
begin
  select * into me from public.blitz_players where match_id = p_match and user_id = uid for update;
  if not found then raise exception 'Матч не найден'; end if;
  if me.finished then raise exception 'Результат уже сохранён'; end if;
  select * into mt from public.blitz_matches where id = p_match;
  if mt.status <> 'running' then raise exception 'Матч ещё не начался'; end if;
  el := least(extract(epoch from (now() - mt.started_at)), 120);
  if extract(epoch from (now() - mt.started_at)) > 135 then el := 120; p_answers := '[]'::jsonb; end if;
  total := cardinality(mt.question_ids);
  for q in select e.id, e.type, e.answer, e.prompt from public.blitz_bank e where e.id = any(mt.question_ids) loop
    a := (select x -> 'a' from jsonb_array_elements(coalesce(p_answers, '[]'::jsonb)) x where x ->> 'id' = q.id::text limit 1);
    if a is null or a = 'null'::jsonb then
      det := det || jsonb_build_object('q', q.prompt, 'given', null, 'right', q.answer, 'ok', false);
      continue;
    end if;
    if q.type = 'fill' then
      ok := exists (select 1 from jsonb_array_elements_text(q.answer) acc where lower(btrim(acc)) = lower(btrim(a #>> '{}')));
    else
      ok := (a #>> '{}') = (q.answer #>> '{}');
    end if;
    if ok then sc := sc + 1; end if;
    det := det || jsonb_build_object('q', q.prompt, 'given', a, 'right', q.answer, 'ok', ok);
  end loop;
  -- место: сравниваем с соперниками (боты — по заранее посчитанному результату)
  select 1 + count(*) into pl from public.blitz_players o
    where o.match_id = p_match and o.id <> me.id and (o.finished or o.bot_id is not null)
      and (o.score > sc or (o.score = sc and o.elapsed < el));
  pl := least(pl, 3);
  rwd := case pl when 1 then 15 when 2 then 8 else 4 end;
  select coalesce(sum(amount), 0) into today from public.ls_ledger where user_id = uid and reason = 'blitz' and created_at >= date_trunc('day', now());
  rwd := greatest(least(rwd, 100 - today), 0);
  update public.blitz_players set score = sc, elapsed = el, finished = true, place = pl, reward = rwd, answers = det where id = me.id;
  update public.blitz_players u set place = least(r.rk, 3) from (
    select o.id, rank() over (order by o.score desc, o.elapsed) as rk from public.blitz_players o
    where o.match_id = p_match and o.score is not null and (o.finished or o.bot_id is not null)) r
    where u.id = r.id and u.bot_id is not null;
  if rwd > 0 then
    insert into public.ls_ledger (user_id, amount, reason, ref) values (uid, rwd, 'blitz', 'blitz:' || p_match)
      on conflict (user_id, ref) where ref is not null do nothing;
  end if;
  select jsonb_agg(jsonb_build_object('name', o.name, 'score', o.score, 'elapsed', o.elapsed, 'me', o.user_id = uid) order by o.score desc nulls last, o.elapsed)
    into standings from public.blitz_players o where o.match_id = p_match and (o.finished or o.bot_id is not null);
  return jsonb_build_object('score', sc, 'total', total, 'place', pl, 'elapsed', el, 'reward', rwd, 'standings', standings);
end $$;

-- Таблица лидеров (p_days = 7 для недели, null = за всё время)
create or replace function public.blitz_leaderboard(p_days int default null) returns jsonb
language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(to_jsonb(x) - 'k' order by x.points desc, x.games desc), '[]'::jsonb) from (
    select * from (
      select 'u' || p.user_id as k, max(p.name) as name, max(l.title) as level, max(l.color) as color,
        count(*)::int as games, (count(*) filter (where p.place = 1))::int as wins,
        sum(case p.place when 1 then 15 when 2 then 8 else 4 end)::int as points,
        bool_or(p.user_id = auth.uid()) as me
      from public.blitz_players p
        join public.blitz_matches m on m.id = p.match_id
        join public.levels l on l.id = p.level_id
      where p.user_id is not null and p.finished and (p_days is null or m.created_at > now() - make_interval(days => p_days))
      group by p.user_id
      union all
      select 'b' || b.id, b.name, l.title, l.color,
        (case when p_days is null then b.base_games else 0 end + coalesce(s.g, 0) + floor(b.rate * d.dd / 9))::int,
        (case when p_days is null then b.base_wins else 0 end + coalesce(s.w, 0) + floor(b.rate * d.dd / 45))::int,
        (case when p_days is null then b.base_points else b.base_week end + coalesce(s.pts, 0) + floor(b.rate * d.dd))::int,
        false
      from public.blitz_bots b
        join public.levels l on l.id = b.level_id
        cross join lateral (select case when p_days is null then greatest(current_date - date '2026-12-25', 0) else extract(isodow from now())::int - 1 end as dd) d
        left join lateral (
          select count(*) as g, count(*) filter (where p.place = 1) as w, sum(case p.place when 1 then 15 when 2 then 8 else 4 end) as pts
          from public.blitz_players p join public.blitz_matches m on m.id = p.match_id
          where p.bot_id = b.id and p.place is not null and (p_days is null or m.created_at > now() - make_interval(days => p_days))
        ) s on true
    ) u order by points desc limit 20
  ) x
$$;

revoke all on function public.blitz_join(), public.blitz_state(uuid), public.blitz_questions(uuid), public.blitz_submit(uuid, jsonb), public.blitz_leaderboard(int) from public, anon;
grant execute on function public.blitz_join(), public.blitz_state(uuid), public.blitz_questions(uuid), public.blitz_submit(uuid, jsonb), public.blitz_leaderboard(int) to authenticated;
