// Уровень 6 — Advanced (C1)
export default {
  grammar: [
    {
      slug: 'inversion',
      title: 'Inversion (инверсия)',
      summary: 'Эмоциональный и формальный порядок слов после отрицательных наречий.',
      theory: `## Что это
В обычном предложении порядок прямой: подлежащее + глагол. Но если в начало мы выносим **отрицательное или ограничительное выражение**, то после него идёт **вспомогательный глагол + подлежащее**, как в вопросе. Это звучит формально, литературно и усиливает мысль.

## Основные модели
- **Never / Rarely / Seldom / Little** + aux + подлежащее: *Never have I seen such a view. Rarely do you see this.*
- **Not only** + aux + подлежащее ..., **but also**: *Not only did she win, but she also broke the record.*
- **Hardly / Scarcely / No sooner** + **had** + подлежащее + V3 ... **when / than**: *Hardly had we left when it started to rain.*
- **Only when / Only after / Only then**: *Only when I got home did I realise the problem.*
- **Under no circumstances / On no account / At no time** + should / must / can: *Under no circumstances should you open this door.*

## Важно
- Если вспомогательного глагола нет, добавляем **do / does / did**: *Rarely do you see this.*
- Инверсия касается только главной части: в *Only when I got home did I realise...* после **when** идёт обычный порядок (I got home).
- После *Hardly... when* и *No sooner... than* используем Past Perfect.
- Не путайте: *Not only* в начале — инверсия, в середине — нет: *She not only won, but also...*`,
      examples: [
        ['Never have I seen such a beautiful sunset.', 'Никогда я не видел такого красивого заката.'],
        ['Not only did she win the race, but she also broke the record.', 'Она не только выиграла гонку, но и побила рекорд.'],
        ['Hardly had we left the house when it started to rain.', 'Едва мы вышли из дома, как начался дождь.'],
        ['Only when I got home did I realise I had lost my keys.', 'Только вернувшись домой, я понял, что потерял ключи.'],
      ],
      bank: [
        ['{Never have} I seen such a beautiful sunset.', 'Never I have seen such a beautiful sunset.', ['Never did', 'Never do', 'Never was'], 'После Never в начале предложения нужна инверсия: Never have I seen.', 'Никогда я не видел такого красивого заката.'],
        ['Not only {did} she win the race, but she also broke the record.', 'Not only she won the race, but she also broke the record.', ['do', 'had', 'was'], 'После Not only в начале предложения вспомогательный глагол идёт перед подлежащим; Past Simple требует did.', 'Она не только выиграла гонку, но и побила рекорд.'],
        ['Hardly {had} we left the house when it started to rain.', 'Hardly we had left the house when it started to rain.', ['did', 'have', 'were'], 'После Hardly используем инверсию с Past Perfect: Hardly had we left ... when.', 'Едва мы вышли из дома, как начался дождь.'],
        ['Rarely {do} you see such talent in a young player.', 'Rarely you see such talent in a young player.', ['are', 'have', 'does'], 'После Rarely нужна инверсия; в Present Simple добавляем do.', 'Редко увидишь такой талант у молодого игрока.'],
        ['Only when I got home {did I realise} I had lost my keys.', 'Only when I got home did I realised I had lost my keys.', ['I realised', 'I did realise', 'realised I'], 'После Only when + придаточная в главной части инверсия: did I realise (глагол в начальной форме).', 'Только вернувшись домой, я понял, что потерял ключи.'],
        ['Under no circumstances {should you} open this door.', 'Under no circumstances you should open this door.', ['you must', 'you can', 'you will'], 'После Under no circumstances модальный глагол идёт перед подлежащим: should you.', 'Ни при каких обстоятельствах не открывайте эту дверь.'],
      ],
    },
    {
      slug: 'mixed-conditionals-wish',
      title: 'Mixed Conditionals и Wish / If only',
      summary: 'Смешанные условные предложения и сожаления о настоящем и прошлом.',
      theory: `## Mixed conditionals
В смешанных условных условие и результат относятся к **разным периодам времени**.

**Прошлое → настоящее** (If + Past Perfect, would + V):
*If I had taken that job in 2015, I would be living in Berlin now.*

**Настоящее → прошлое** (If + Past Simple, would have + V3):
*If she were more careful, she wouldn't have broken the vase.*

После *if* нельзя ставить would: ~~If I would take~~.

## Wish / If only
Эти конструкции выражают сожаление или недовольство. Время «сдвигается» назад:
- **О настоящем**: wish + Past Simple: *I wish I had more free time.* (в формальной речи *I wish I were...*)
- **О прошлом**: wish + Past Perfect: *I wish I hadn't eaten so much cake.*
- **О поведении других / желание изменить ситуацию**: wish + would: *I wish you would stop talking!*
- **If only** — то же, но эмоциональнее: *If only they would stop making that noise!*

## Запомните
- Would не используется, если подлежащее то же, что и у wish: ~~I wish I would~~.
- Would выражает раздражение или просьбу о чужом действии, но не о фактах: ~~I wish it would be Friday~~.
- Wish про прошлое всегда Past Perfect, даже если есть слово *yesterday*.`,
      examples: [
        ['If I had taken that job in 2015, I would be living in Berlin now.', 'Если бы я принял ту работу в 2015 году, я бы сейчас жил в Берлине.'],
        ['I wish I had more free time.', 'Жаль, что у меня мало свободного времени.'],
        ['I wish I hadn\'t eaten so much cake yesterday.', 'Жаль, что я вчера съел так много торта.'],
        ['If only they would stop making that noise!', 'Если бы они только перестали шуметь!'],
      ],
      bank: [
        ['If I {had taken} that job in 2015, I would be living in Berlin now.', 'If I would take that job in 2015, I would be living in Berlin now.', ['took', 'have taken', 'was taking'], 'Условие относится к прошлому (2015), значит, в части с if нужен Past Perfect; would после if не ставится.', 'Если бы я принял ту работу в 2015 году, я бы сейчас жил в Берлине.'],
        ['If she {were|was} more careful, she wouldn\'t have broken the vase.', 'If she would be more careful, she wouldn\'t have broken the vase.', ['will be', 'has been', 'is'], 'Смешанное условное: условие о настоящем (If + Past Simple), результат в прошлом (would have + V3).', 'Если бы она была аккуратнее, она бы не разбила вазу.'],
        ['I wish I {had} more free time.', 'I wish I have more free time.', ['will have', 'am having', 'having'], 'Wish о настоящем требует Past Simple: I wish I had.', 'Жаль, что у меня так мало свободного времени.'],
        ['I wish I {hadn\'t eaten|had not eaten} so much cake yesterday.', 'I wish I didn\'t eat so much cake yesterday.', ['don\'t eat', 'wouldn\'t eat', 'haven\'t eaten'], 'Сожаление о прошлом выражается через wish + Past Perfect.', 'Жаль, что я вчера съел так много торта.'],
        ['If only they {would stop} making that noise!', 'If only they will stop making that noise!', ['are stopping', 'stops', 'stopping'], 'Для раздражения чужим поведением используем If only + would + V.', 'Если бы они только перестали шуметь!'],
        ['If we {hadn\'t missed|had not missed} the train, we would be at the hotel by now.', 'If we wouldn\'t have missed the train, we would be at the hotel by now.', ['won\'t miss', 'don\'t miss', 'haven\'t missed'], 'Условие в прошлом (Past Perfect), результат в настоящем (would + V): by now.', 'Если бы мы не опоздали на поезд, мы бы уже были в отеле.'],
      ],
    },
  ],
  vocab: {
    title: 'Advanced: слова C1',
    summary: '30 слов продвинутого уровня для письма, дискуссий и чтения.',
    theory: `## Как учить слова C1
- Многие слова C1 имеют **оттенок значения** (nuance): *conspicuous* — не просто «заметный», а «слишком бросающийся в глаза».
- Учите **коллокации**: *meticulous attention to detail, mitigate the risk, tangible benefits*.
- Читайте оригинальные тексты — газеты, эссе, и выписывайте слова вместе с предложением.
- Используйте новое слово в речи или письме в течение 48 часов.

Полный словарь уровня — в разделе **Vocabulary**.`,
    words: [
      ['meticulous', 'дотошный, скрупулёзный', '/məˈtɪkjələs/', 'adjective', 'She is meticulous about checking every detail.'],
      ['ambiguous', 'неоднозначный', '/æmˈbɪɡjuəs/', 'adjective', 'The contract was ambiguous, so both sides interpreted it differently.'],
      ['inevitable', 'неизбежный', '/ɪnˈevɪtəbl/', 'adjective', 'Change is inevitable in any growing company.'],
      ['mitigate', 'смягчать, уменьшать', '/ˈmɪtɪɡeɪt/', 'verb', 'New barriers should mitigate the risk of flooding.'],
      ['scrutiny', 'тщательная проверка', '/ˈskruːtəni/', 'noun', 'The decision came under intense scrutiny.'],
      ['pragmatic', 'прагматичный', '/præɡˈmætɪk/', 'adjective', 'We need a pragmatic solution, not a perfect one.'],
      ['undermine', 'подрывать', '/ˌʌndəˈmaɪn/', 'verb', 'Constant criticism can undermine a child\'s confidence.'],
      ['substantial', 'существенный', '/səbˈstænʃl/', 'adjective', 'He received a substantial amount of money.'],
      ['prevalent', 'распространённый', '/ˈprevələnt/', 'adjective', 'This belief is still prevalent in rural areas.'],
      ['contentious', 'спорный, вызывающий разногласия', '/kənˈtenʃəs/', 'adjective', 'Immigration remains a contentious issue.'],
      ['resilient', 'устойчивый, жизнестойкий', '/rɪˈzɪliənt/', 'adjective', 'Children are often more resilient than adults expect.'],
      ['exacerbate', 'усугублять', '/ɪɡˈzæsəbeɪt/', 'verb', 'Stress can exacerbate existing health problems.'],
      ['elaborate', 'сложный, детально проработанный', '/ɪˈlæbərət/', 'adjective', 'They made an elaborate plan to surprise her.'],
      ['coherent', 'связный, логичный', '/kəʊˈhɪərənt/', 'adjective', 'His argument was clear and coherent.'],
      ['notion', 'понятие, представление', '/ˈnəʊʃn/', 'noun', 'The notion that money brings happiness is debatable.'],
      ['compelling', 'убедительный, захватывающий', '/kəmˈpelɪŋ/', 'adjective', 'She presented a compelling case for change.'],
      ['oversight', 'недосмотр, упущение', '/ˈəʊvəsaɪt/', 'noun', 'The error was due to an oversight in the accounts.'],
      ['tangible', 'осязаемый, реальный', '/ˈtændʒəbl/', 'adjective', 'There are no tangible benefits yet.'],
      ['alleviate', 'облегчать (боль, проблему)', '/əˈliːvieɪt/', 'verb', 'This medicine will alleviate the pain.'],
      ['obsolete', 'устаревший', '/ˈɒbsəliːt/', 'adjective', 'Many old phones are now obsolete.'],
      ['foster', 'способствовать развитию, взращивать', '/ˈfɒstə/', 'verb', 'Good teachers foster creativity in their students.'],
      ['discrepancy', 'расхождение', '/dɪˈskrepənsi/', 'noun', 'There is a discrepancy between the two reports.'],
      ['scarce', 'дефицитный, редкий', '/skeəs/', 'adjective', 'Fresh water is scarce in this region.'],
      ['endeavour', 'стремление, усилие', '/ɪnˈdevə/', 'noun', 'It was a worthwhile endeavour despite the difficulties.'],
      ['gullible', 'доверчивый, легковерный', '/ˈɡʌləbl/', 'adjective', 'Scammers target gullible people.'],
      ['hinder', 'препятствовать', '/ˈhɪndə/', 'verb', 'Bad weather may hinder the rescue work.'],
      ['conspicuous', 'бросающийся в глаза', '/kənˈspɪkjuəs/', 'adjective', 'His red coat made him conspicuous in the crowd.'],
      ['rigorous', 'строгий, тщательный', '/ˈrɪɡərəs/', 'adjective', 'The drug went through rigorous testing.'],
      ['nuance', 'нюанс, тонкое различие', '/ˈnjuːɑːns/', 'noun', 'Translators must capture every nuance of the original.'],
      ['wary', 'осторожный, настороженный', '/ˈweəri/', 'adjective', 'Be wary of offers that sound too good to be true.'],
    ],
  },
  reading: {
    title: 'Reading: The Paradox of Choice',
    summary: 'Текст о том, почему большой выбор не делает нас счастливее.',
    theory: `## Стратегия чтения C1
- Следите за **структурой аргумента**: тезис, доказательство, возражения.
- Слова *yet, whereas, by contrast, nevertheless* показывают, что автор меняет направление мысли.
- Для вопросов на детали сверяйте **числа и их порядок**: сравните, к чему относится каждый процент.
- В вопросах на вывод выбирайте ответ, который **прямо поддерживается** текстом, а не просто правдоподобен.`,
    examples: [
      ['Maximisers report lower satisfaction, by contrast with satisficers.', 'Максималисты менее довольны жизнью, в отличие от «удовлетворяющихся».'],
      ['The original study has proved difficult to replicate.', 'Результаты исходного исследования трудно воспроизвести.'],
    ],
    passage: `Psychologists have long known that more choice does not necessarily make people happier. In a well-known experiment, shoppers in a supermarket were offered a display of jam. When the display offered twenty-four varieties, sixty per cent of passers-by stopped to look, but only three per cent of them bought a jar. When it was cut to six varieties, only forty per cent stopped, yet thirty per cent of those who stopped made a purchase.

The explanation lies in what researchers call decision fatigue. Each additional option demands comparison, and the effort of weighing so many alternatives can leave us exhausted, so that we postpone the decision altogether or simply choose the default. Even when we do choose, we are more likely to regret it, since we cannot shake the suspicion that a better option was available among the ones we rejected.

Not everyone responds in the same way. The psychologist Barry Schwartz distinguishes between "maximisers", who feel compelled to examine every alternative before deciding, and "satisficers", who accept the first option that meets their basic requirements. Maximisers tend to obtain slightly better outcomes, such as higher salaries, but they report lower satisfaction and higher levels of anxiety. Satisficers, by contrast, are generally content with their choices.

Critics point out that the original jam study has proved difficult to replicate, and that choice overload appears to depend on factors such as expertise and the clarity of one's preferences. Nevertheless, the idea has influenced designers, who now routinely limit the number of options on menus, websites and forms.`,
    questions: [
      { t: 'mc', q: 'When twenty-four varieties of jam were offered, what proportion of the people who stopped bought a jar?', o: ['Three per cent', 'Thirty per cent', 'Sixty per cent', 'Forty per cent'], a: 0, e: '«Sixty per cent stopped, but only three per cent of them bought a jar».' },
      { t: 'mc', q: 'What happened when the display was reduced to six varieties?', o: ['Nobody bought any jam', 'Fewer people stopped, but a larger share of them bought jam', 'More people stopped, and more of them bought jam', 'The same number of people bought jam'], a: 1, e: 'Остановились 40% вместо 60%, но купили 30% остановившихся вместо 3%.' },
      { t: 'tf', q: 'Decision fatigue can lead people to put off making a decision altogether.', a: 0, e: '«We postpone the decision altogether» — верно.' },
      { t: 'mc', q: 'According to the passage, why might people regret a choice made from many options?', o: ['They usually pay too much', 'They suspect that a better option existed among those they rejected', 'Sellers force them to decide quickly', 'They never have enough time'], a: 1, e: '«We cannot shake the suspicion that a better option was available».' },
      { t: 'mc', q: 'What distinguishes satisficers from maximisers?', o: ['Satisficers accept the first option that meets their basic requirements', 'Satisficers earn higher salaries', 'Satisficers examine every alternative', 'Satisficers avoid making decisions'], a: 0, e: '«Satisficers, who accept the first option that meets their basic requirements».' },
      { t: 'tf', q: 'Maximisers report higher satisfaction than satisficers.', a: 1, e: 'Максималисты сообщают о более низкой удовлетворённости (lower satisfaction).' },
      { t: 'mc', q: 'What criticism of the jam study is mentioned?', o: ['It used too few types of jam', 'Its results have been hard to repeat', 'It was never published', 'It included only experts'], a: 1, e: '«Has proved difficult to replicate» — результаты трудно воспроизвести.' },
      { t: 'tf', q: 'Designers have ignored the idea of choice overload.', a: 1, e: 'Дизайнеры, наоборот, ограничивают число вариантов (limit the number of options).' },
    ],
  },
  logic: {
    title: 'Logic: силлогизмы и задачи',
    summary: 'Силлогизмы, рыцари и лжецы, задачи со словесным условием.',
    theory: `## Как решать
- **Силлогизмы**: рисуйте круги (диаграммы Эйлера). *No A are B* — круги не пересекаются.
- **Рыцари и лжецы**: рассмотрите оба варианта и найдите противоречие. Рыцарь всегда говорит правду, лжец всегда лжёт.
- **Задачи со словами**: переведите условие в уравнение и проверьте ответ подстановкой.
- Остерегайтесь «интуитивных» ответов: многие задачи построены на ловушке.`,
    examples: [['A bat and a ball cost £1.10. The bat costs £1 more than the ball.', 'Мяч стоит 5 пенсов, а не 10.']],
    items: [
      { q: 'No reptiles are mammals. All snakes are reptiles. Which statement must be true?', o: ['No snakes are mammals', 'Some snakes are mammals', 'All mammals are snakes', 'All mammals are reptiles'], a: 0, e: 'Змеи входят в рептилий, а рептилии не пересекаются с млекопитающими, значит, ни одна змея не млекопитающее.' },
      { q: 'On an island, knights always tell the truth and knaves always lie. A says: "We are both knaves." What are A and B?', o: ['A is a knight and B is a knave', 'A is a knave and B is a knight', 'Both are knaves', 'Both are knights'], a: 1, e: 'Рыцарь не мог бы сказать, что он лжец. Значит, A — лжец, его слова ложны, и не оба лжецы, поэтому B — рыцарь.' },
      { q: 'A shirt costs 20% more than a hat. Together they cost £66. How much does the hat cost?', o: ['£27.50', '£30', '£33', '£36'], a: 1, e: 'h + 1.2h = 66, значит h = 30. Рубашка стоит £36.' },
      { q: 'Three boxes are labelled "apples", "oranges" and "mixed", but every label is wrong. You take one fruit from the box labelled "mixed" and it is an apple. What is in the box labelled "oranges"?', o: ['Only apples', 'Only oranges', 'Mixed fruit', 'It cannot be determined'], a: 2, e: 'Ящик «mixed» содержит только яблоки. Ящик «oranges» не может содержать апельсины и яблоки (они уже в другом), значит, там смесь.' },
      { q: 'Five people stand in a queue. Eva is ahead of Fay but behind Gus. Hal is directly behind Fay. Ian is at the very front. Who is third in the queue?', o: ['Gus', 'Eva', 'Fay', 'Hal'], a: 1, e: 'Порядок: Ian, Gus, Eva, Fay, Hal. Третья — Eva.' },
      { q: 'A bat and a ball cost £1.10 in total. The bat costs £1 more than the ball. How much does the ball cost?', o: ['10p', '5p', '1p', '15p'], a: 1, e: 'Мяч x, бита x + £1: 2x + £1 = £1.10, значит x = 5p.' },
      { q: 'To enter the club, you must be over 18 and have a membership card. Tom is 25. Which statement is true?', o: ['He can certainly enter', 'He cannot enter without a membership card', 'He cannot enter because he is too old', 'He does not need a card'], a: 1, e: 'Возраст — только одно из двух условий; карта тоже обязательна.' },
      { q: 'A clock shows 3:15. What is the angle between the hour hand and the minute hand?', o: ['0 degrees', '7.5 degrees', '15 degrees', '22.5 degrees'], a: 1, e: 'Минутная стрелка — на 90°, часовая — на 97,5° (90° + четверть от 30°). Разница 7,5°.' },
    ],
  },
};
