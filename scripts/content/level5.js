// Уровень 5 — Upper-Intermediate (B2)
export default {
  grammar: [
    {
      slug: 'passive-voice',
      title: 'Passive Voice (страдательный залог)',
      summary: 'Когда важно действие или результат, а не тот, кто его совершает.',
      theory: `## Когда использовать
Пассив нужен, если исполнитель неизвестен, неважен или очевиден: *The bridge was built in 1890.* Если исполнитель всё же важен, добавляем **by**: *The book was written by Orwell.*

## Формула
**be (в нужном времени) + Past Participle (V3)**

- Present Simple: *English is spoken here.*
- Past Simple: *The window was broken.*
- Present Continuous: *The road is being repaired.*
- Present Perfect: *The work has been finished.*
- Past Perfect: *The thief had been arrested.*
- Future: *It will be done tomorrow.*
- С модальными: *The door must be locked.*

## Вопрос и отрицание
Меняется только первый вспомогательный глагол: *When was it invented? It wasn't sent.*

## Типичные ошибки
- Забывают be: ~~The report written yesterday~~.
- Путают V2 и V3 (*was build* вместо *was built*).
- Используют пассив с глаголами без объекта (happen, arrive, die) — у них пассива **нет**.

## Совет
Для русскоязычных пассив часто звучит как «-ся» или безличная форма: *Here it is not allowed* — «Здесь не разрешается».`,
      examples: [
        ['The bridge was built in 1890.', 'Мост был построен в 1890 году.'],
        ['The report is being written right now.', 'Отчёт пишется прямо сейчас.'],
        ['The documents have been signed.', 'Документы были подписаны.'],
        ['The windows must be closed.', 'Окна должны быть закрыты.'],
      ],
      bank: [
        ['The bridge {was built} in 1890.', 'The bridge was build in 1890.', ['built', 'has built', 'is built'], 'Past Simple Passive: was/were + V3 (built), а прошедшее время указано годом.', 'Мост был построен в 1890 году.'],
        ['The report {is being written} right now.', 'The report is writing right now.', ['has written', 'writes', 'was writing'], 'Present Continuous Passive: am/is/are + being + V3.', 'Отчёт пишется прямо сейчас.'],
        ['The documents {have been signed} already.', 'The documents have signed already.', ['are signing', 'was signed', 'had signed'], 'Present Perfect Passive: have/has + been + V3; подлежащее documents — множественное число.', 'Документы уже подписаны.'],
        ['The windows {must be closed} before you leave.', 'The windows must be close before you leave.', ['must closed', 'must been closed', 'must being closed'], 'После модального глагола пассив строится как be + V3: must be closed.', 'Окна должны быть закрыты, прежде чем вы уйдёте.'],
        ['By the time we arrived, the thief {had been arrested}.', 'By the time we arrived, the thief had been arrest.', ['has been arrested', 'is being arrested', 'had arrested'], 'Past Perfect Passive: had + been + V3 — действие произошло до другого прошлого момента.', 'К тому времени, как мы приехали, вора уже арестовали.'],
        ['When {was} the telephone invented?', 'When did the telephone invented?', ['did', 'has', 'were'], 'В вопросе в пассиве меняется форма be (was), а did не нужен.', 'Когда был изобретён телефон?'],
      ],
    },
    {
      slug: 'reported-speech',
      title: 'Reported Speech (косвенная речь)',
      summary: 'Как пересказать чужие слова: сдвиг времён, вопросы, say и tell.',
      theory: `## Основная идея
Когда мы пересказываем слова, обычно «отодвигаем» время на шаг назад (**backshift**):
- am/is → was; are → were
- Present Simple → Past Simple: *"I work" → He said he worked.*
- Past Simple → Past Perfect: *"I left" → She said she had left.*
- will → would; can → could; may → might

## Изменение слов
now → then; today → that day; yesterday → the day before; tomorrow → the next day / the following day; here → there; this → that.

## Say и tell
- **say** (без объекта): *He said that he was busy.*
- **tell** (всегда с объектом): *He told me that he was busy.*
Ошибка: ~~He said me~~.

## Вопросы
Порядок слов прямой, без do/did, знака вопроса нет:
*"Where do you live?" → She asked where I lived.*
Вопросы без вопросительного слова: **if / whether**: *He asked if I liked jazz.*

## Просьбы и команды
tell / ask + дополнение + **to** + глагол: *She told me to wait.* Отрицание — **not to**: *He told me not to touch it.*

Если сказанное всё ещё верно, сдвиг можно не делать, но на экзамене лучше делать.`,
      examples: [
        ['She told me that she was leaving.', 'Она сказала мне, что уходит.'],
        ['He asked me where I had been.', 'Он спросил меня, где я был.'],
        ['He asked me if I liked jazz.', 'Он спросил меня, нравится ли мне джаз.'],
        ['He told me not to touch the screen.', 'Он велел мне не трогать экран.'],
      ],
      bank: [
        ['She {told} me that she was leaving.', 'She said me that she was leaving.', ['said', 'spoke', 'talked'], 'Tell всегда требует объекта (told me), а say — нет.', 'Она сказала мне, что уходит.'],
        ['He asked me where I {had been}.', 'He asked me where had I been.', ['am', 'will be', 'been'], 'В косвенном вопросе прямой порядок слов, а Present Perfect сдвигается в Past Perfect.', 'Он спросил меня, где я был.'],
        ['He asked me {if|whether} I liked jazz.', 'He asked me did I like jazz.', ['that', 'what', 'which'], 'Вопрос без вопросительного слова вводится через if или whether.', 'Он спросил меня, нравится ли мне джаз.'],
        ['Yesterday she said she {would} call me the next day.', 'Yesterday she said she will call me the next day.', ['will', 'shall', 'is'], 'Will сдвигается в would; the next day подтверждает косвенную речь в прошлом.', 'Вчера она сказала, что позвонит мне на следующий день.'],
        ['She said she was going to the dentist {the next day|the following day}.', 'She said she was going to the dentist tomorrow.', ['the day before', 'yesterday', 'the previous day'], 'В косвенной речи tomorrow меняется на the next day / the following day.', 'Она сказала, что на следующий день идёт к стоматологу.'],
        ['He told me {not to} touch the screen.', 'He told me not touch the screen.', ['don\'t', 'that not', 'not'], 'В косвенных просьбах используем инфинитив: told + дополнение + not to + глагол.', 'Он велел мне не трогать экран.'],
      ],
    },
  ],
  vocab: {
    title: 'Upper-Intermediate: слова B2',
    summary: '30 слов для уверенной речи: абстрактные понятия, работа, общество.',
    theory: `## Как учить слова B2
- Запоминайте слово вместе с типичными сочетаниями: *make a decision, raise awareness, meet a deadline*.
- Обращайте внимание на часть речи: *decide — decision — decisive*.
- Составьте по два своих предложения с каждым новым словом.
- Повторяйте через 1 день, 3 дня и неделю.

Полный словарь уровня — в разделе **Vocabulary**.`,
    words: [
      ['reliable', 'надёжный', '/rɪˈlaɪəbl/', 'adjective', 'This car is cheap and reliable.'],
      ['achieve', 'достигать', '/əˈtʃiːv/', 'verb', 'She worked hard to achieve her goals.'],
      ['increase', 'увеличиваться', '/ɪnˈkriːs/', 'verb', 'Prices continue to increase every year.'],
      ['environment', 'окружающая среда', '/ɪnˈvaɪrənmənt/', 'noun', 'We must protect the environment.'],
      ['opportunity', 'возможность', '/ˌɒpəˈtjuːnəti/', 'noun', 'This job is a great opportunity.'],
      ['challenge', 'сложная задача, вызов', '/ˈtʃælɪndʒ/', 'noun', 'Learning Chinese is a real challenge.'],
      ['responsible', 'ответственный', '/rɪˈspɒnsəbl/', 'adjective', 'Parents are responsible for their children.'],
      ['experience', 'опыт', '/ɪkˈspɪəriəns/', 'noun', 'She has ten years of experience in marketing.'],
      ['suggest', 'предлагать', '/səˈdʒest/', 'verb', 'I suggest that we leave early.'],
      ['require', 'требовать', '/rɪˈkwaɪə/', 'verb', 'Most jobs require a degree.'],
      ['improve', 'улучшать', '/ɪmˈpruːv/', 'verb', 'You can improve your English by reading.'],
      ['decision', 'решение', '/dɪˈsɪʒn/', 'noun', 'It was a difficult decision.'],
      ['advantage', 'преимущество', '/ədˈvɑːntɪdʒ/', 'noun', 'Speaking two languages is a big advantage.'],
      ['effort', 'усилие', '/ˈefət/', 'noun', 'He made a huge effort to finish on time.'],
      ['valuable', 'ценный', '/ˈvæljuəbl/', 'adjective', 'Her advice was very valuable.'],
      ['significant', 'значительный', '/sɪɡˈnɪfɪkənt/', 'adjective', 'There was a significant change in temperature.'],
      ['consider', 'обдумывать, рассматривать', '/kənˈsɪdə/', 'verb', 'You should consider all the options.'],
      ['confident', 'уверенный', '/ˈkɒnfɪdənt/', 'adjective', 'I feel confident about the interview.'],
      ['emphasis', 'акцент, особое внимание', '/ˈemfəsɪs/', 'noun', 'The school places great emphasis on discipline.'],
      ['approach', 'подход', '/əˈprəʊtʃ/', 'noun', 'We need a new approach to this problem.'],
      ['attitude', 'отношение, позиция', '/ˈætɪtjuːd/', 'noun', 'A positive attitude helps in life.'],
      ['reduce', 'сокращать', '/rɪˈdjuːs/', 'verb', 'We want to reduce waste in the office.'],
      ['appreciate', 'ценить, быть благодарным', '/əˈpriːʃieɪt/', 'verb', 'I really appreciate your help.'],
      ['reluctant', 'неохотный', '/rɪˈlʌktənt/', 'adjective', 'He was reluctant to share his plans.'],
      ['awareness', 'осведомлённость', '/əˈweənəs/', 'noun', 'The campaign raised awareness of the problem.'],
      ['maintain', 'поддерживать', '/meɪnˈteɪn/', 'verb', 'It is hard to maintain a healthy lifestyle.'],
      ['deadline', 'крайний срок', '/ˈdedlaɪn/', 'noun', 'The deadline for the project is Friday.'],
      ['complain', 'жаловаться', '/kəmˈpleɪn/', 'verb', 'Customers often complain about the noise.'],
      ['unfortunately', 'к сожалению', '/ʌnˈfɔːtʃənətli/', 'adverb', 'Unfortunately, the flight was cancelled.'],
      ['reasonable', 'разумный, приемлемый', '/ˈriːznəbl/', 'adjective', 'The hotel offers reasonable prices.'],
    ],
  },
  reading: {
    title: 'Reading: The Four-Day Week',
    summary: 'Статья о четырёхдневной рабочей неделе и вопросы на понимание деталей.',
    theory: `## Стратегия чтения B2
- Сначала определите **главную мысль** каждого абзаца (обычно она в первом предложении).
- Слова *however, but, although* сигнализируют о противопоставлении — именно там часто прячется ответ.
- В вопросах True / False ищите в тексте точное место и сравнивайте детали: числа, отрицания, слова *all, most, some*.
- Не опирайтесь на личное мнение — только на текст.`,
    examples: [
      ['However, the system does not suit every business.', 'Однако эта система подходит не каждой компании.'],
      ['Supporters argue that people are more productive when they are well rested.', 'Сторонники утверждают, что отдохнувшие люди работают продуктивнее.'],
    ],
    passage: `In recent years, a growing number of companies have experimented with a four-day working week. The idea is simple: employees work for four days instead of five, but they receive the same salary. Supporters argue that people are more productive when they are well rested. In a large trial in Britain in 2022, more than sixty firms tested the new schedule for six months. At the end of the trial, most of them decided to keep it.

The results were surprising. Workers reported lower stress levels and fewer sick days, and many said they felt healthier. Managers noticed that meetings became shorter, because staff wanted to finish their tasks before the long weekend. Revenue stayed roughly the same in most companies, and a few even saw it rise slightly.

However, the system does not suit every business. Hospitals, restaurants and shops need people to be available every day, so they find it difficult to reduce hours without hiring extra staff. Some critics also worry that employees may simply work longer hours on the four days they are at the office, which could lead to exhaustion rather than relaxation.

Experts say that the success of the model depends on careful planning. Companies must decide which tasks are really important and remove unnecessary ones. If they simply squeeze five days of work into four, the benefits quickly disappear. For this reason, many researchers recommend starting with a short trial before making a permanent change.`,
    questions: [
      { t: 'mc', q: 'How long did the firms in the British trial test the new schedule?', o: ['Three months', 'Six months', 'One year', 'Two years'], a: 1, e: 'В тексте: «tested the new schedule for six months».' },
      { t: 'mc', q: 'What did most companies do after the trial?', o: ['They went back to a five-day week', 'They kept the four-day week', 'They reduced salaries', 'They closed some offices'], a: 1, e: '«Most of them decided to keep it».' },
      { t: 'tf', q: 'Employees received a lower salary under the four-day week.', a: 1, e: 'Они работают четыре дня, но получают ту же зарплату (the same salary).' },
      { t: 'mc', q: 'Why did meetings become shorter?', o: ['Managers banned long meetings', 'Staff wanted to finish tasks before the long weekend', 'There were fewer employees', 'Meetings moved online'], a: 1, e: '«Because staff wanted to finish their tasks before the long weekend».' },
      { t: 'tf', q: 'Revenue fell sharply in most of the companies.', a: 1, e: 'Выручка осталась примерно прежней (roughly the same).' },
      { t: 'mc', q: 'Why is the system difficult for hospitals and restaurants?', o: ['They earn too little money', 'They need staff to be available every day', 'They have no managers', 'Their workers refuse to change'], a: 1, e: '«Need people to be available every day».' },
      { t: 'tf', q: 'Some critics fear that people may work longer hours on the days they are at work.', a: 0, e: 'Критики опасаются, что сотрудники будут работать дольше в оставшиеся четыре дня.' },
      { t: 'mc', q: 'What do many researchers recommend?', o: ['Starting with a short trial', 'Introducing the change immediately', 'Avoiding the idea completely', 'Working six days a week'], a: 0, e: '«Recommend starting with a short trial before making a permanent change».' },
    ],
  },
  logic: {
    title: 'Logic: дедукция и анализ аргументов',
    summary: 'Выводы из условий, ошибки в рассуждениях и задачи на порядок.',
    theory: `## Как решать
- Выпишите факты и отметьте слова *all, some, no, if*.
- Из «If A, then B» и «not B» следует «not A». Но из «B» **не следует** «A».
- В аргументе ищите скрытое **допущение (assumption)** — то, что автор считает само собой разумеющимся.
- Чтобы ослабить аргумент, найдите другое объяснение тех же фактов.`,
    examples: [['If the road is blocked, the bus is late. The bus is not late.', 'Значит, дорога не заблокирована.']],
    items: [
      { q: 'All the managers attended the meeting. Sara did not attend the meeting. Which conclusion must be true?', o: ['Sara is not a manager', 'Sara is a manager', 'Sara was ill', 'Sara disliked the meeting'], a: 0, e: 'Если бы Сара была менеджером, она бы пришла. Раз не пришла — она не менеджер.' },
      { q: 'Some of the students are athletes. All athletes are early risers. Which statement must be true?', o: ['Some students are early risers', 'All students are early risers', 'No students are early risers', 'All early risers are students'], a: 0, e: 'Некоторые студенты — спортсмены, а все спортсмены встают рано, значит, некоторые студенты встают рано.' },
      { q: 'A company claims: "Our app is the most popular because it has the most downloads." Which assumption does the claim rely on?', o: ['Number of downloads shows popularity', 'The app is free', 'The app is new', 'Users like the company'], a: 0, e: 'Вывод о популярности опирается на допущение, что скачивания = популярность.' },
      { q: 'If the road is blocked, the bus is late. The bus is not late. What can we conclude?', o: ['The road is not blocked', 'The road is blocked', 'The driver drove fast', 'The bus is broken'], a: 0, e: 'Если бы дорога была заблокирована, автобус опоздал бы. Он не опоздал, значит, дорога свободна.' },
      { q: 'If it rains, the match is cancelled. The match was cancelled. Which conclusion is logically valid?', o: ['It rained', 'It did not rain', 'We cannot be sure that it rained', 'It was sunny'], a: 2, e: 'Матч могли отменить и по другой причине, поэтому вывод «шёл дождь» не обязателен.' },
      { q: 'Argument: "Ben must be rich because he drives an expensive car." Which fact most weakens it?', o: ['The car belongs to his employer', 'Ben likes cars', 'The car is red', 'Ben drives every day'], a: 0, e: 'Если машина не принадлежит Бену, то она не доказывает его богатство.' },
      { q: 'Anna finished before Ben. Ben finished before Carla. Dan finished before Anna. Who finished last?', o: ['Anna', 'Ben', 'Carla', 'Dan'], a: 2, e: 'Порядок: Dan, Anna, Ben, Carla — последняя Carla.' },
      { q: 'A train leaves at 9:40 and the journey takes 2 hours 35 minutes. When does it arrive?', o: ['12:05', '12:15', '12:25', '12:35'], a: 1, e: '9:40 + 2:35 = 12:15.' },
    ],
  },
};
