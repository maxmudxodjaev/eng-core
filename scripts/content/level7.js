// Уровень 7 — IELTS (академический английский)
export default {
  grammar: [
    {
      slug: 'relative-clauses',
      title: 'Relative clauses',
      summary: 'Придаточные определительные: who, which, whose, where, that.',
      theory: `## Зачем это в IELTS
Relative clauses делают предложения в Writing сложнее и точнее — за это дают баллы в критерии *Grammatical Range*.

## Defining (без запятых)
Нужны, чтобы понять, о ком речь: *The student **who** won the prize is my cousin.* Здесь можно использовать **that**.

## Non-defining (с запятыми)
Дополнительная информация: *London, **which** is the capital of the UK, is very expensive.* Здесь **that** не используется.

## Выбор слова
- **who** — люди, **which** — предметы, **whose** — принадлежность, **where** — место, **when** — время.
- Сокращённо: *The book written by Orwell...* (= which was written).`,
      examples: [
        ['The woman who lives next door is a doctor.', 'Женщина, которая живёт по соседству, — врач.'],
        ['The city where I was born is small.', 'Город, где я родился, небольшой.'],
        ['Her book, which was published in 2020, is a bestseller.', 'Её книга, изданная в 2020 году, — бестселлер.'],
        ['He is a writer whose novels are famous.', 'Он писатель, чьи романы известны.'],
      ],
      bank: [
        ['The researcher {who} wrote this article works at Oxford.', 'The researcher which wrote this article works at Oxford.', ['which', 'whose'], 'Для людей используем who (или that).', 'Исследователь, написавший эту статью, работает в Оксфорде.'],
        ['The report, {which} was published last year, shows a decline.', 'The report, that was published last year, shows a decline.', ['that', 'who'], 'В non-defining clause (с запятыми) that не используется.', 'Отчёт, опубликованный в прошлом году, показывает спад.'],
        ['She is an author {whose} books are translated worldwide.', 'She is an author who books are translated worldwide.', ['who', 'which'], 'Whose выражает принадлежность: «чьи книги».', 'Она автор, чьи книги переводят по всему миру.'],
        ['This is the town {where} I grew up.', 'This is the town which I grew up.', ['which', 'who'], 'Для места используем where: «город, в котором».', 'Это город, в котором я вырос.'],
        ['The students {who|that} passed the exam were delighted.', 'The students whose passed the exam were delighted.', ['whose', 'whom'], 'Who или that подходят для людей; whose нужен только для принадлежности.', 'Студенты, сдавшие экзамен, были в восторге.'],
        ['The study, {which} involved 500 participants, was criticised.', 'The study which, involved 500 participants, was criticised.', ['who', 'whose'], 'Для предмета — which, запятые ставятся вокруг всего придаточного.', 'Исследование с 500 участниками было раскритиковано.'],
      ],
    },
    {
      slug: 'linking-words',
      title: 'Linking words & cohesion',
      summary: 'However, although, despite, whereas — связки для Writing.',
      theory: `## Зачем нужны связки
Экзаменатор оценивает *Coherence and Cohesion*: логично ли связаны мысли. Связки — главный инструмент.

## Основные группы
- Контраст: **however**, **nevertheless**, **whereas**, **although**, **despite / in spite of**.
- Добавление: **moreover**, **furthermore**, **in addition**.
- Причина и следствие: **because of**, **therefore**, **consequently**, **as a result**.

## Важные нюансы
- **Although** + подлежащее и глагол: *Although it rained, we left.*
- **Despite** + существительное / -ing: *Despite the rain, we left.*
- **However** ставится в начале нового предложения: *... However, prices rose.*`,
      examples: [
        ['Although it was expensive, they bought it.', 'Хотя это было дорого, они купили.'],
        ['Despite the delay, the flight was pleasant.', 'Несмотря на задержку, полёт был приятным.'],
        ['Prices rose; consequently, demand fell.', 'Цены выросли, следовательно, спрос упал.'],
        ['Some prefer cities, whereas others like villages.', 'Одни любят города, а другие — деревни.'],
      ],
      bank: [
        ['{Although} it was raining, we went for a walk.', 'Despite it was raining, we went for a walk.', ['Despite', 'However'], 'После although идёт полное предложение; despite требует существительного или -ing.', 'Хотя шёл дождь, мы пошли гулять.'],
        ['{Despite} the high cost, many people buy electric cars.', 'Despite of the high cost, many people buy electric cars.', ['Although', 'However'], 'Despite не употребляется с of (in spite of — с of).', 'Несмотря на высокую цену, многие покупают электромобили.'],
        ['The economy grew; {however|nevertheless}, unemployment stayed high.', 'The economy grew; because, unemployment stayed high.', ['therefore', 'moreover'], 'Нужна связка противопоставления: however.', 'Экономика росла, однако безработица осталась высокой.'],
        ['Young people prefer apps, {whereas} older people often use the phone.', 'Young people prefer apps, because older people often use the phone.', ['because', 'so that'], 'Whereas противопоставляет две группы.', 'Молодёжь предпочитает приложения, тогда как старшее поколение чаще звонит.'],
        ['Many factories closed. {As a result}, thousands lost their jobs.', 'Many factories closed. In contrast, thousands lost their jobs.', ['In contrast', 'Although'], 'As a result выражает следствие.', 'Многие заводы закрылись. В результате тысячи людей потеряли работу.'],
        ['Exercise improves health. {Moreover}, it reduces stress.', 'Exercise improves health. However, it reduces stress also.', ['However', 'Whereas'], 'Moreover добавляет ещё один довод.', 'Спорт улучшает здоровье. Более того, он снижает стресс.'],
      ],
    },
  ],
  vocab: {
    title: 'IELTS: академический словарь',
    summary: '30 слов из академического словаря для Reading и Writing.',
    theory: `## Как учить академические слова
- Учите слово вместе с типичными сочетаниями: *conduct research*, *significant increase*.
- Используйте слова в собственных предложениях для Writing.
- Не перегружайте эссе «умными» словами — важна точность.`,
    words: [
      ['analyse', 'анализировать', '/ˈænəlaɪz/', 'verb', 'Scientists analyse the data carefully.'],
      ['approach', 'подход', '/əˈprəʊtʃ/', 'noun', 'We need a new approach to this problem.'],
      ['assume', 'предполагать', '/əˈsjuːm/', 'verb', 'Many people assume that technology is always helpful.'],
      ['benefit', 'польза', '/ˈbenɪfɪt/', 'noun', 'The main benefit of cycling is better health.'],
      ['concept', 'концепция', '/ˈkɒnsept/', 'noun', 'The concept of time is complex.'],
      ['consume', 'потреблять', '/kənˈsjuːm/', 'verb', 'Cars consume a lot of fuel.'],
      ['contribute', 'вносить вклад', '/kənˈtrɪbjuːt/', 'verb', 'Exercise can contribute to better sleep.'],
      ['crucial', 'решающий', '/ˈkruːʃl/', 'adjective', 'Education is crucial for development.'],
      ['decline', 'снижение', '/dɪˈklaɪn/', 'noun', 'There was a sharp decline in sales.'],
      ['derive', 'происходить', '/dɪˈraɪv/', 'verb', 'Many English words derive from Latin.'],
      ['distribute', 'распределять', '/dɪˈstrɪbjuːt/', 'verb', 'The charity will distribute food to families.'],
      ['emphasise', 'подчёркивать', '/ˈemfəsaɪz/', 'verb', 'The report will emphasise the need for change.'],
      ['environment', 'окружающая среда', '/ɪnˈvaɪrənmənt/', 'noun', 'We must protect the environment.'],
      ['establish', 'создавать', '/ɪˈstæblɪʃ/', 'verb', 'They want to establish a new school.'],
      ['evidence', 'доказательство', '/ˈevɪdəns/', 'noun', 'There is little evidence to support this claim.'],
      ['factor', 'фактор', '/ˈfæktə/', 'noun', 'Price is an important factor.'],
      ['function', 'функция', '/ˈfʌŋkʃn/', 'noun', 'The main function of the heart is to pump blood.'],
      ['impact', 'влияние', '/ˈɪmpækt/', 'noun', 'Social media has a strong impact on teenagers.'],
      ['indicate', 'указывать', '/ˈɪndɪkeɪt/', 'verb', 'The results indicate a clear trend.'],
      ['investigate', 'исследовать', '/ɪnˈvestɪɡeɪt/', 'verb', 'Police will investigate the accident.'],
      ['issue', 'проблема, вопрос', '/ˈɪʃuː/', 'noun', 'Climate change is a global issue.'],
      ['maintain', 'поддерживать', '/meɪnˈteɪn/', 'verb', 'It is hard to maintain a healthy diet.'],
      ['majority', 'большинство', '/məˈdʒɒrəti/', 'noun', 'The majority of students passed the test.'],
      ['obtain', 'получать', '/əbˈteɪn/', 'verb', 'You can obtain a visa online.'],
      ['potential', 'потенциал', '/pəˈtenʃl/', 'noun', 'The project has great potential.'],
      ['significant', 'значительный', '/sɪɡˈnɪfɪkənt/', 'adjective', 'There was a significant rise in prices.'],
      ['sufficient', 'достаточный', '/səˈfɪʃnt/', 'adjective', 'We do not have sufficient time.'],
      ['sustainable', 'устойчивый', '/səˈsteɪnəbl/', 'adjective', 'We need sustainable sources of energy.'],
      ['trend', 'тенденция', '/trend/', 'noun', 'There is a growing trend towards remote work.'],
      ['vary', 'различаться', '/ˈveəri/', 'verb', 'Prices vary from shop to shop.'],
    ],
  },
  reading: {
    title: 'Academic Reading: Urban Green Spaces',
    summary: 'Академический текст в формате IELTS: True / False / Not Given.',
    theory: `## Стратегия True / False / Not Given
- **True** — текст прямо подтверждает утверждение.
- **False** — текст прямо противоречит.
- **Not Given** — в тексте нет такой информации. Не додумывайте!
- Ищите в тексте синонимы к словам вопроса, а не точные слова.`,
    examples: [],
    tfng: true,
    passage: `Over the past two decades, urban planners have increasingly recognised the value of green spaces in cities. Parks, community gardens and tree-lined streets are no longer seen as luxuries; rather, they are considered essential infrastructure. Research conducted in several European cities indicates that residents who live within 300 metres of a park exercise more frequently than those who do not.

The benefits extend beyond physical health. A study carried out in Copenhagen found that people with access to green areas during childhood were significantly less likely to develop mental health problems in adulthood. Furthermore, trees help to reduce urban temperatures: in some districts, shaded streets are up to five degrees cooler than those without trees. This effect is particularly important as heatwaves become more common.

However, creating green space is not always straightforward. Land in city centres is extremely expensive, and developers often prefer to build offices or apartments. Some cities have therefore adopted creative solutions, such as green roofs and vertical gardens. Critics argue that these alternatives cannot fully replace traditional parks, because they are rarely open to the public.`,
    questions: [
      { t: 'tf', q: 'Urban planners once regarded parks as luxuries.', a: 0, e: 'Текст: «no longer seen as luxuries» — раньше парки считались роскошью.' },
      { t: 'tf', q: 'Residents living near parks exercise more often.', a: 0, e: '«residents who live within 300 metres of a park exercise more frequently».' },
      { t: 'tf', q: 'The Copenhagen study involved more than 1,000 children.', a: 2, e: 'Число участников в тексте не указано — Not Given.' },
      { t: 'tf', q: 'Shaded streets are always cooler by exactly five degrees.', a: 1, e: 'Текст говорит «up to five degrees» в некоторых районах — это противоречит слову «always, exactly».' },
      { t: 'tf', q: 'Green roofs are open to the public in most cities.', a: 1, e: 'Критики говорят, что такие решения «rarely open to the public».' },
      { t: 'mc', q: 'What is the main reason developers avoid building parks?', o: ['Parks are unpopular', 'City land is very expensive', 'Trees are difficult to plant', 'Residents prefer offices'], a: 1, e: '«Land in city centres is extremely expensive».' },
      { t: 'mc', q: 'According to the text, trees are important because they', o: ['reduce temperatures', 'increase rent', 'attract tourists', 'stop traffic'], a: 0, e: '«trees help to reduce urban temperatures».' },
      { t: 'mc', q: 'What do critics say about vertical gardens?', o: ['They are too cheap', 'They cannot fully replace parks', 'They harm health', 'They are illegal'], a: 1, e: '«cannot fully replace traditional parks».' },
    ],
  },
  logic: {
    title: 'Critical thinking',
    summary: 'Логика в стиле IELTS: выводы, допущения, чтение данных.',
    theory: `## Как рассуждать
- **Inference** — вывод, который следует из фактов, а не из ваших догадок.
- **Assumption** — скрытое допущение, на котором держится аргумент.
- Следите за словами *all, some, never, only* — они меняют смысл.`,
    examples: [],
    items: [
      { q: 'Sales rose from 200 to 300 units. What was the percentage increase?', o: ['25%', '33%', '50%', '100%'], a: 2, e: '(300 − 200) / 200 = 50%.' },
      { q: 'All the researchers attended the conference. Maria is a researcher. What follows?', o: ['Maria attended the conference', 'Maria presented a paper', 'Maria is the youngest', 'Maria did not attend'], a: 0, e: 'Из «все» и «Maria — researcher» следует, что она была на конференции.' },
      { q: 'Most students who study daily pass. Ali passed. What can we conclude?', o: ['Ali studied daily', 'Ali might have studied daily', 'Ali did not study', 'Ali is the best student'], a: 1, e: '«Most» не означает «все», поэтому наверняка сказать нельзя — только возможно.' },
      { q: 'A town has 40% more cars than ten years ago, but fewer accidents. Which explanation is most logical?', o: ['Roads became safer', 'Drivers are older', 'Fuel is cheaper', 'There are fewer roads'], a: 0, e: 'Меньше аварий при росте числа машин — наиболее логично объясняется улучшением безопасности дорог.' },
      { q: 'If it rains, the match is cancelled. The match was not cancelled. What follows?', o: ['It did not rain', 'It rained', 'The match was early', 'We cannot know'], a: 0, e: 'Отрицание следствия отрицает причину: если матч не отменён, дождя не было.' },
      { q: 'The sequence 2, 6, 18, 54 continues with', o: ['108', '162', '72', '216'], a: 1, e: 'Каждое число умножается на 3: 54 × 3 = 162.' },
      { q: 'Claim: "Cities with more libraries have better-educated residents, so libraries cause education." Which flaw is present?', o: ['Correlation is treated as causation', 'The sample is too large', 'The claim is too short', 'No flaw'], a: 0, e: 'Связь не доказывает причину — это классическая ошибка.' },
      { q: 'A chart shows exports of 50 in 2010, 70 in 2015 and 65 in 2020. Which statement is true?', o: ['Exports rose every period', 'Exports peaked in 2015', 'Exports peaked in 2020', 'Exports halved'], a: 1, e: 'Максимум — 70 в 2015 году, затем небольшое снижение.' },
    ],
  },
};
