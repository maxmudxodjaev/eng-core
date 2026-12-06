// Уровень 4 — Intermediate (B1+).
export default {
  grammar: [
    {
      slug: 'conditionals',
      title: 'Conditionals: Zero, First, Second',
      summary: 'Предложения с «если»: факты, реальные и нереальные условия.',
      theory: `## Zero Conditional — факты
**If + Present Simple, Present Simple.** Общие истины и законы: *If you heat ice, it melts.*

## First Conditional — реальное будущее
**If + Present Simple, will + глагол.** Условие вполне возможно: *If it rains tomorrow, we will stay at home.*

## Second Conditional — нереальное или маловероятное
**If + Past Simple, would + глагол.** Воображаемая ситуация: *If I had more time, I would learn Chinese.* В этой конструкции после *I / he / she / it* допустимо **were**: *If I were you, I would call him.*

## Главное правило
После **if** не ставим will и would! Ошибка: *If it will rain…*, *If I would have…*

## Порядок частей
Части можно менять местами. Если условие стоит первым, ставим запятую: *If you hurry, you'll catch the bus.* Если вторым, запятая не нужна: *You'll catch the bus if you hurry.*`,
      examples: [
        ['If you mix red and blue, you get purple.', 'Если смешать красный и синий, получится фиолетовый.'],
        ['If she studies hard, she will pass the exam.', 'Если она будет усердно заниматься, она сдаст экзамен.'],
        ['If I won the lottery, I would travel the world.', 'Если бы я выиграл в лотерею, я бы поехал в кругосветное путешествие.'],
        ['What would you do if you lost your phone?', 'Что бы ты сделал, если бы потерял телефон?'],
      ],
      bank: [
        ['If you {heat} ice, it melts.', 'If you will heat ice, it melts.', ['will heat', 'heated', 'would heat'], 'Zero Conditional: if + Present Simple, Present Simple — это закон природы.', 'Если нагреть лёд, он тает.'],
        ['If it {rains} tomorrow, we will stay at home.', 'If it will rain tomorrow, we will stay at home.', ['would rain', 'rained', 'will rain'], 'После if не используем will: в условной части нужен Present Simple.', 'Если завтра пойдёт дождь, мы останемся дома.'],
        ['If I {had} more time, I would learn Chinese.', 'If I would have more time, I would learn Chinese.', ['have', 'will have', 'would have'], 'Second Conditional: if + Past Simple, would + глагол; would после if не ставим.', 'Если бы у меня было больше времени, я бы выучил китайский.'],
        ['If I {were|was} you, I would call him.', 'If I would be you, I would call him.', ['would be', 'am', 'will be'], 'В Second Conditional после if используется Past Simple: were (или was).', 'На твоём месте я бы ему позвонил.'],
        ['If you study hard, you {will|\'ll} pass the exam.', 'If you will study hard, you will pass the exam.', ['did', 'are', 'have'], 'First Conditional: if + Present Simple, will + глагол.', 'Если будешь усердно заниматься, ты сдашь экзамен.'],
        ['What would you do if you {won} the lottery?', 'What would you do if you will win the lottery?', ['win', 'will win', 'would win'], 'С would в главной части в придаточной нужен Past Simple: won.', 'Что бы ты сделал, если бы выиграл в лотерею?'],
      ],
    },
    {
      slug: 'modal-verbs',
      title: 'Modal Verbs',
      summary: 'Can, could, must, have to, should, might: возможность, долг и совет.',
      theory: `## Что нужно знать
Модальные глаголы стоят перед глаголом в **начальной форме без to**: *You should go.* Они не принимают -s в he / she / it.

## Значения
- **can / could** — умение и возможность: *I can swim. I could swim when I was five.* Could — прошедшая форма can.
- **must** — сильная необходимость или запрет: *You must wear a seat belt.* *You mustn't smoke here.*
- **have to** — внешняя обязанность: *I have to work late today.* В прошлом: **had to**.
- **should** — совет: *You should see a doctor.*
- **might / may / could** — возможность: *It might rain.*

## Важная разница
**mustn't** значит «нельзя», а **don't have to** — «необязательно».

## Типичные ошибки
- *must to go* — после must нет to.
- *She must to work yesterday* — для прошлого нужен had to.
- *He cans swim* — у can нет окончания -s.`,
      examples: [
        ['You must wear a helmet.', 'Ты обязан носить шлем.'],
        ['I had to wait for an hour.', 'Мне пришлось ждать целый час.'],
        ['You should drink more water.', 'Тебе следует пить больше воды.'],
        ['She might come to the party.', 'Возможно, она придёт на вечеринку.'],
      ],
      bank: [
        ['You {must|have to} wear a seat belt in a car. It is the law.', 'You must to wear a seat belt in a car. It is the law.', ['can', 'might', 'could'], 'Закон — это сильная необходимость: must или have to; после must нет to.', 'В машине нужно пристёгиваться ремнём. Это закон.'],
        ['She {had to} work late yesterday.', 'She must work late yesterday.', ['must', 'has to', 'should'], 'Для обязанности в прошлом используем had to; must в прошлом не употребляется.', 'Вчера ей пришлось работать допоздна.'],
        ['You look tired. You {should|ought to} go to bed early.', 'You look tired. You should to go to bed early.', ['shouldn\'t', 'can\'t', 'mustn\'t'], 'Совет выражаем с should; после модального глагола to не нужно.', 'Ты выглядишь усталым. Тебе стоит лечь пораньше.'],
        ['I {could} swim when I was five.', 'I can swim when I was five.', ['can', 'must', 'might'], 'Умение в прошлом: could; can используется для настоящего.', 'Я умел плавать, когда мне было пять.'],
        ['Take an umbrella. It {might|may|could} rain this afternoon.', 'Take an umbrella. It might rains this afternoon.', ['has to', 'is going', 'does'], 'Might выражает возможность; после модального глагола нет окончания -s.', 'Возьми зонтик. Сегодня днём может пойти дождь.'],
        ['You {mustn\'t|must not|can\'t|cannot} smoke here. It is dangerous.', 'You don\'t must smoke here. It is dangerous.', ['don\'t have to', 'needn\'t', 'can'], 'Запрет выражаем с mustn\'t; don\'t have to означает лишь «необязательно».', 'Здесь нельзя курить. Это опасно.'],
      ],
    },
  ],
  vocab: {
    title: 'Intermediate: общество, мнение, характер',
    summary: '30 более абстрактных слов для обсуждений и эссе.',
    theory: `## Как учить слова
- Абстрактные слова лучше запоминаются в словосочетаниях: *take an opportunity*, *have a positive attitude*.
- Обращайте внимание на часть речи: от многих слов можно образовать другие (*achieve → achievement*).
- Пробуйте объяснить новое слово по-английски простыми словами.

Полный словарь уровня — в разделе **Vocabulary**.`,
    words: [
      ['achievement', 'достижение', '/əˈtʃiːvmənt/', 'noun', 'Finishing the marathon was a great achievement.'],
      ['challenge', 'вызов, трудная задача', '/ˈtʃælɪndʒ/', 'noun', 'Learning a new language is a big challenge.'],
      ['opportunity', 'возможность, шанс', '/ˌɒpəˈtjuːnəti/', 'noun', 'This job is a great opportunity for her.'],
      ['responsibility', 'ответственность', '/rɪˌspɒnsəˈbɪləti/', 'noun', 'Parents have a responsibility to protect their children.'],
      ['society', 'общество', '/səˈsaɪəti/', 'noun', 'Education is important for society.'],
      ['relationship', 'отношения', '/rɪˈleɪʃnʃɪp/', 'noun', 'They have a close relationship.'],
      ['influence', 'влияние', '/ˈɪnfluəns/', 'noun', 'Friends have a strong influence on teenagers.'],
      ['behaviour', 'поведение', '/bɪˈheɪvjə/', 'noun', 'His behaviour at the party surprised everyone.'],
      ['attitude', 'отношение, позиция', '/ˈætɪtjuːd/', 'noun', 'A positive attitude helps you in difficult times.'],
      ['economy', 'экономика', '/ɪˈkɒnəmi/', 'noun', 'The economy of the country is growing.'],
      ['government', 'правительство', '/ˈɡʌvənmənt/', 'noun', 'The government plans to build new schools.'],
      ['evidence', 'доказательства', '/ˈevɪdəns/', 'noun', 'There is no evidence that he was there.'],
      ['benefit', 'польза, преимущество', '/ˈbenɪfɪt/', 'noun', 'Regular exercise has many health benefits.'],
      ['disadvantage', 'недостаток', '/ˌdɪsədˈvɑːntɪdʒ/', 'noun', 'The main disadvantage of the flat is the noise.'],
      ['available', 'доступный, имеющийся', '/əˈveɪləbl/', 'adjective', 'Is this book available in Russian?'],
      ['essential', 'необходимый', '/ɪˈsenʃl/', 'adjective', 'Sleep is essential for good health.'],
      ['significant', 'значительный', '/sɪɡˈnɪfɪkənt/', 'adjective', 'There was a significant change in the results.'],
      ['obvious', 'очевидный', '/ˈɒbviəs/', 'adjective', 'The answer is obvious.'],
      ['flexible', 'гибкий', '/ˈfleksəbl/', 'adjective', 'I have a flexible work schedule.'],
      ['ambitious', 'амбициозный', '/æmˈbɪʃəs/', 'adjective', 'She is an ambitious young lawyer.'],
      ['generous', 'щедрый', '/ˈdʒenərəs/', 'adjective', 'He is generous with his time and money.'],
      ['honest', 'честный', '/ˈɒnɪst/', 'adjective', 'Please give me an honest answer.'],
      ['struggle', 'бороться, с трудом справляться', '/ˈstrʌɡl/', 'verb', 'Many students struggle with grammar at first.'],
      ['require', 'требовать, нуждаться в', '/rɪˈkwaɪə/', 'verb', 'This job requires good communication skills.'],
      ['avoid', 'избегать', '/əˈvɔɪd/', 'verb', 'You should avoid fast food.'],
      ['consider', 'обдумывать, рассматривать', '/kənˈsɪdə/', 'verb', 'We are considering a move to another city.'],
      ['predict', 'предсказывать', '/prɪˈdɪkt/', 'verb', 'Nobody can predict the future.'],
      ['convince', 'убеждать', '/kənˈvɪns/', 'verb', 'I tried to convince him to stay.'],
      ['afford', 'позволить себе (по деньгам)', '/əˈfɔːd/', 'verb', 'We can\'t afford a new car this year.'],
      ['complain', 'жаловаться', '/kəmˈpleɪn/', 'verb', 'Guests often complain about the noise.'],
    ],
  },
  reading: {
    title: 'Reading: The Future of Work',
    summary: 'Статья об удалённой и гибридной работе и вопросы к ней.',
    theory: `## Как читать
- Найдите главную мысль: обычно она в первом и последнем предложениях.
- Различайте факты, мнения и прогнозы — слова *suggests*, *predict*, *might* показывают, что это не точный факт.
- В заданиях True/False внимательно относитесь к словам *all*, *most*, *only*, *never*: они меняют смысл.
- Не опирайтесь на свои знания — отвечайте только по тексту.`,
    examples: [['If a firm ignores its staff, it might lose its best people.', 'Если фирма игнорирует сотрудников, она может потерять лучших людей.']],
    passage: `Remote work has changed the way many people think about their careers. Before 2020, only a small number of employees worked from home. Today, if a company offers flexible hours, it will often attract more applicants than a company that does not. Supporters say that working from home saves time and money, because people don't have to commute. If you live far from the office, you might save two hours every day. Many workers also say that they can concentrate better in a quiet place. However, remote work is not perfect. Some employees feel lonely, and others find it difficult to separate work from private life. When the office is in your living room, you may easily work until midnight. Managers have also had to adapt. They can't see their team in the same room, so they must trust people and communicate more clearly. Research suggests that the best solution for many companies is a mix: two or three days at home and the rest in the office. If employees could choose, most of them would probably prefer this compromise. Experts predict that hybrid work will become normal in the next decade, but they warn that companies should listen to their staff. If a firm ignores what its employees need, it might lose its best people.`,
    questions: [
      { t: 'mc', q: 'What is the main topic of the text?', o: ['Travel by train', 'Remote and hybrid work', 'Online shopping', 'Office design'], a: 1, e: 'Весь текст о работе из дома и гибридном формате.' },
      { t: 'tf', q: 'Before 2020, most employees worked from home.', a: 1, e: '«Before 2020, only a small number of employees worked from home» — таких было мало.' },
      { t: 'mc', q: 'According to the text, what is one benefit of working from home?', o: ['A higher salary', 'Saving commuting time', 'Free lunch', 'More meetings'], a: 1, e: 'Работа из дома «saves time and money», так как не нужно ездить в офис.' },
      { t: 'mc', q: 'Which problem of remote work is mentioned?', o: ['The internet is slow', 'Work and private life can mix', 'Managers are too strict', 'Offices are too quiet'], a: 1, e: '«difficult to separate work from private life».' },
      { t: 'tf', q: 'When people work remotely, managers can see the whole team in the same room.', a: 1, e: '«They can\'t see their team in the same room».' },
      { t: 'mc', q: 'What mix do many companies find best?', o: ['Five days at home', 'Two or three days at home, the rest in the office', 'One day at home, four in the office', 'Only evenings at home'], a: 1, e: '«two or three days at home and the rest in the office».' },
      { t: 'tf', q: 'Experts think hybrid work will become normal in the next ten years.', a: 0, e: '«the next decade» — это следующие десять лет, верно.' },
      { t: 'mc', q: 'What might happen if a company ignores what its employees need?', o: ['It might lose its best people', 'It will earn more money', 'It will hire more managers', 'It will move to a new office'], a: 0, e: '«it might lose its best people».' },
    ],
  },
  logic: {
    title: 'Logic: дедукция и задачи',
    summary: 'Задачи на порядок, истину и ложь, возраст, цену и логический вывод.',
    theory: `## Как решать
- В задачах на порядок начинайте с того, что известно точно (например, «Bob lives on the first floor»).
- В задачах «правда или ложь» проверяйте каждое предположение: что будет, если этот человек говорит правду?
- В задачах с уравнением обозначьте неизвестное буквой: *pen = x, notebook = 2x*.
- Логический вывод: из «If A, then B» и «not B» следует «not A».`,
    examples: [['If it rains, we stay at home. We did not stay at home. So it did not rain.', 'Если бы шёл дождь, мы остались бы дома. Мы не остались, значит дождя не было.']],
    items: [
      { q: 'Four people live on floors 1 to 4. Cat lives above Dan. Dan lives above Ann. Bob lives on the first floor. Who lives on the top floor?', o: ['Ann', 'Bob', 'Cat', 'Dan'], a: 2, e: 'Bob — 1 этаж. Ann < Dan < Cat, значит Ann — 2, Dan — 3, Cat — 4.' },
      { q: 'Each person either always tells the truth or always lies. A says: "B is lying." B says: "C is lying." C says: "A and B are both lying." Who tells the truth?', o: ['A', 'B', 'C', 'Nobody'], a: 1, e: 'Если правду говорит B, то C лжёт, и A тоже лжёт — всё сходится. Другие варианты дают противоречие.' },
      { q: 'What comes next? 1, 4, 9, 16, 25, ___', o: ['30', '36', '49', '35'], a: 1, e: 'Это квадраты чисел: 1², 2², 3², 4², 5², дальше 6² = 36.' },
      { q: 'Odd one out: economy, government, flexible, society', o: ['economy', 'government', 'flexible', 'society'], a: 2, e: 'Flexible — прилагательное, остальные слова — существительные.' },
      { q: 'A train leaves London at 10:20 and arrives in Manchester at 12:05. A second train takes 15 minutes longer. How long does the second train take?', o: ['1 hour 45 minutes', '2 hours', '2 hours 15 minutes', '1 hour 30 minutes'], a: 1, e: 'Первый поезд едет 1 час 45 минут, второй — на 15 минут дольше, то есть 2 часа.' },
      { q: 'A notebook costs twice as much as a pen. Together they cost 9 euros. How much is the pen?', o: ['2 euros', '3 euros', '4.50 euros', '6 euros'], a: 1, e: 'Ручка = x, блокнот = 2x, вместе 3x = 9, значит x = 3.' },
      { q: 'If it rains, the match is cancelled. The match was not cancelled. What can we say for sure?', o: ['It did not rain.', 'It rained.', 'The match was played in the rain.', 'The players were ill.'], a: 0, e: 'Если бы дождь шёл, матч бы отменили. Матч не отменили, значит дождя не было.' },
      { q: 'Eva is 4 years older than her brother. In 6 years, the sum of their ages will be 40. How old is Eva now?', o: ['14', '16', '18', '20'], a: 1, e: 'Eva = e, брат = e − 4. Через 6 лет: (e + 6) + (e + 2) = 40, 2e = 32, e = 16.' },
    ],
  },
};
