// Уровень 2 — Elementary (A2).
export default {
  grammar: [
    {
      slug: 'past-simple',
      title: 'Past Simple',
      summary: 'Рассказываем о завершённых действиях в прошлом.',
      theory: `## Когда использовать
Past Simple описывает действия, которые закончились в прошлом: *I visited my aunt yesterday.* Частые маркеры: yesterday, last week, in 2019, two days ago.

## Правильные глаголы
Добавляем **-ed**: work → worked, watch → watched. Если глагол оканчивается на -e, добавляем только **-d**: live → lived. Согласная + y меняется на **-ied**: study → studied.

## Неправильные глаголы
Их нужно выучить: go → **went**, see → **saw**, eat → **ate**, buy → **bought**, have → **had**. Глагол to be: **was** (I, he, she, it) и **were** (we, you, they).

## Отрицание и вопрос
- Отрицание: **didn't** + начальная форма: *She didn't go.*
- Вопрос: **Did** + подлежащее + начальная форма: *Did you see him?*
- После did / didn't глагол **не меняется**. Ошибка: *didn't went*, *Did you saw?*`,
      examples: [
        ['We visited Rome last year.', 'Мы были в Риме в прошлом году.'],
        ['He bought a new phone yesterday.', 'Вчера он купил новый телефон.'],
        ['I didn\'t sleep well last night.', 'Прошлой ночью я плохо спал.'],
        ['Did she call you?', 'Она тебе звонила?'],
      ],
      bank: [
        ['I {watched} a film last night.', 'I watch a film last night.', ['watch', 'watching', 'watches'], 'Last night указывает на прошлое, значит, глагол принимает окончание -ed.', 'Вчера вечером я смотрел фильм.'],
        ['We {went} to the sea last summer.', 'We goed to the sea last summer.', ['go', 'gone', 'going'], 'Go — неправильный глагол, его форма в прошлом — went.', 'Прошлым летом мы ездили на море.'],
        ['She {didn\'t|did not} call me yesterday.', 'She didn\'t called me yesterday.', ['doesn\'t', 'wasn\'t', 'don\'t'], 'В отрицании Past Simple используем didn\'t + начальную форму глагола.', 'Вчера она мне не звонила.'],
        ['Where {did} you buy this bag last week?', 'Where you bought this bag last week?', ['do', 'does', 'are'], 'В вопросе о прошлом нужен вспомогательный глагол did.', 'Где ты купил эту сумку на прошлой неделе?'],
        ['Did you {see} Tom yesterday?', 'Did you saw Tom yesterday?', ['saw', 'seen', 'seeing'], 'После did глагол стоит в начальной форме: see, а не saw.', 'Ты видел Тома вчера?'],
        ['They {studied} English for two years.', 'They studyed English for two years.', ['study', 'studing', 'studies'], 'Согласная + y: меняем y на i и добавляем -ed (studied).', 'Они учили английский два года.'],
      ],
    },
    {
      slug: 'comparatives-superlatives',
      title: 'Comparatives & Superlatives',
      summary: 'Сравниваем людей и предметы: выше, быстрее, самый лучший.',
      theory: `## Сравнительная степень
Сравниваем два предмета и используем **than** («чем»).
- Короткие прилагательные + **-er**: tall → *taller*, fast → *faster*.
- Оканчивается на -e: добавляем -r: nice → *nicer*.
- Согласная + y → **-ier**: easy → *easier*.
- Длинные (2+ слога) — слово **more**: *more interesting*.

## Превосходная степень
Говорим о самом-самом в группе, перед словом стоит **the**.
- Короткие: **the** + -est: *the tallest*.
- Длинные: **the most** + прилагательное: *the most beautiful*.

## Исключения
- good → **better** → **the best**
- bad → **worse** → **the worst**
- far → farther → the farthest

Нельзя ставить вместе more и -er: ошибка *more taller*.`,
      examples: [
        ['My bag is heavier than yours.', 'Моя сумка тяжелее твоей.'],
        ['This film is more interesting than the book.', 'Этот фильм интереснее книги.'],
        ['Lake Baikal is the deepest lake in the world.', 'Байкал — самое глубокое озеро в мире.'],
        ['She is the best player in our team.', 'Она лучшая игрок в нашей команде.'],
      ],
      bank: [
        ['Anna is {younger} than her sister.', 'Anna is more young than her sister.', ['youngest', 'young', 'as young'], 'Короткое прилагательное + -er и than: younger than.', 'Анна младше своей сестры.'],
        ['This book is {more interesting} than that one.', 'This book is interesting than that one.', ['interestinger', 'most interesting', 'more interested'], 'Длинное прилагательное: more + прилагательное + than.', 'Эта книга интереснее той.'],
        ['Mount Everest is the {highest} mountain in the world.', 'Mount Everest is the higher mountain in the world.', ['higher', 'most high', 'high'], 'Превосходная степень короткого прилагательного: the + -est.', 'Эверест — самая высокая гора в мире.'],
        ['Today is sunny and warm, so the weather is {better} than yesterday.', 'Today is sunny and warm, so the weather is gooder than yesterday.', ['gooder', 'best', 'more good'], 'Good — исключение: сравнительная степень better.', 'Сегодня солнечно и тепло, так что погода лучше, чем вчера.'],
        ['She is the {most} intelligent student in our class.', 'She is the more intelligent student in our class.', ['more', 'much', 'best'], 'Превосходная степень длинного прилагательного: the most + прилагательное.', 'Она самая умная ученица в нашем классе.'],
        ['Travelling by plane is {faster} than going by train.', 'Travelling by plane is more fast than going by train.', ['fastest', 'fast', 'as fast'], 'Fast — короткое слово, поэтому fast + -er; more с ним не нужно.', 'Путешествовать на самолёте быстрее, чем ехать на поезде.'],
      ],
    },
  ],
  vocab: {
    title: 'Elementary: путешествия, работа, здоровье',
    summary: '30 слов для поездок, покупок, работы и самочувствия.',
    theory: `## Как учить слова
- Учите слова тематическими группами: путешествия, магазин, работа, здоровье.
- Запоминайте слово вместе с примером, а не отдельно.
- Повторяйте через день, потом через неделю — так слова остаются надолго.

Полный словарь уровня — в разделе **Vocabulary**.`,
    words: [
      ['ticket', 'билет', '/ˈtɪkɪt/', 'noun', 'I bought a ticket for the train.'],
      ['airport', 'аэропорт', '/ˈeəpɔːt/', 'noun', 'The airport is far from the city.'],
      ['hotel', 'гостиница, отель', '/həʊˈtel/', 'noun', 'We stayed in a small hotel.'],
      ['holiday', 'отпуск, праздник', '/ˈhɒlədeɪ/', 'noun', 'Our holiday starts on Friday.'],
      ['weather', 'погода', '/ˈweðə/', 'noun', 'The weather is cold today.'],
      ['shop', 'магазин', '/ʃɒp/', 'noun', 'The shop closes at nine.'],
      ['market', 'рынок', '/ˈmɑːkɪt/', 'noun', 'She buys fruit at the market.'],
      ['price', 'цена', '/praɪs/', 'noun', 'The price of this coat is too high.'],
      ['money', 'деньги', '/ˈmʌni/', 'noun', 'I have no money with me.'],
      ['cheap', 'дешёвый', '/tʃiːp/', 'adjective', 'This café is cheap and good.'],
      ['expensive', 'дорогой', '/ɪkˈspensɪv/', 'adjective', 'Their flat is very expensive.'],
      ['doctor', 'врач', '/ˈdɒktə/', 'noun', 'You should see a doctor.'],
      ['headache', 'головная боль', '/ˈhedeɪk/', 'noun', 'I have a bad headache.'],
      ['healthy', 'здоровый, полезный', '/ˈhelθi/', 'adjective', 'Fruit is healthy food.'],
      ['job', 'работа, должность', '/dʒɒb/', 'noun', 'He is looking for a new job.'],
      ['office', 'офис', '/ˈɒfɪs/', 'noun', 'My office is on the second floor.'],
      ['meeting', 'встреча, совещание', '/ˈmiːtɪŋ/', 'noun', 'We have a meeting at ten.'],
      ['busy', 'занятой', '/ˈbɪzi/', 'adjective', 'I am busy on Monday.'],
      ['tired', 'уставший', '/ˈtaɪəd/', 'adjective', 'The children were tired after the walk.'],
      ['dangerous', 'опасный', '/ˈdeɪndʒərəs/', 'adjective', 'It is dangerous to swim here.'],
      ['beautiful', 'красивый', '/ˈbjuːtɪfl/', 'adjective', 'What a beautiful garden!'],
      ['travel', 'путешествовать', '/ˈtrævl/', 'verb', 'They like to travel in summer.'],
      ['visit', 'посещать', '/ˈvɪzɪt/', 'verb', 'We visit our grandparents every month.'],
      ['buy', 'покупать', '/baɪ/', 'verb', 'I want to buy some bread.'],
      ['cook', 'готовить', '/kʊk/', 'verb', 'My father likes to cook on Sundays.'],
      ['forget', 'забывать', '/fəˈɡet/', 'verb', 'Don\'t forget your keys.'],
      ['remember', 'помнить', '/rɪˈmembə/', 'verb', 'Do you remember her name?'],
      ['clean', 'чистый', '/kliːn/', 'adjective', 'The hotel room was clean.'],
      ['early', 'рано', '/ˈɜːli/', 'adverb', 'He gets up early on weekdays.'],
      ['beach', 'пляж', '/biːtʃ/', 'noun', 'The children play on the beach.'],
    ],
  },
  reading: {
    title: 'Reading: A Week in Lisbon',
    summary: 'Рассказ о поездке в прошлом и вопросы к нему.',
    theory: `## Как читать
- Сначала прочитайте текст целиком и поймите, о чём он.
- Обращайте внимание на глаголы в прошедшем времени: они показывают, что произошло.
- Для ответа найдите в тексте нужное предложение и сверьте детали: дни, места, числа.
- В заданиях True/False ответ «False» часто означает, что в тексте указан другой факт.`,
    examples: [['They stayed in a small hotel.', 'Они остановились в маленькой гостинице.']],
    passage: `Last summer, Maria and her brother Pavel visited Lisbon. They took a plane from Moscow on Saturday morning. The flight was long, but the weather in Portugal was wonderful. They stayed in a small hotel near the beach. On the first day they walked around the old streets and ate fresh fish for lunch. Pavel wanted to swim, but the water was too cold. On Monday it rained, so they went to a museum. Maria bought a blue bag at a market, and it was very cheap. On Thursday they took a yellow tram to a castle on a hill. The view was beautiful. They didn't have much money, so they cooked dinner in the hotel kitchen. After one week they flew home. They were tired, but very happy.`,
    questions: [
      { t: 'mc', q: 'Where did Maria and Pavel go?', o: ['To Madrid', 'To Lisbon', 'To Rome', 'To Paris'], a: 1, e: '«Maria and her brother Pavel visited Lisbon».' },
      { t: 'mc', q: 'How did they travel to Portugal?', o: ['By train', 'By car', 'By plane', 'By bus'], a: 2, e: '«They took a plane from Moscow».' },
      { t: 'tf', q: 'They stayed in a big hotel.', a: 1, e: 'В тексте: «a small hotel» — гостиница маленькая.' },
      { t: 'mc', q: 'Why did Pavel not swim?', o: ['He was tired', 'The water was too cold', 'It rained', 'He had no money'], a: 1, e: '«Pavel wanted to swim, but the water was too cold».' },
      { t: 'mc', q: 'What did they do on Monday?', o: ['They went to a museum', 'They visited a castle', 'They swam in the sea', 'They visited a friend'], a: 0, e: '«On Monday it rained, so they went to a museum».' },
      { t: 'tf', q: 'Maria\'s bag was expensive.', a: 1, e: 'Сумка была «very cheap» — очень дешёвая.' },
      { t: 'mc', q: 'How did they get to the castle?', o: ['By tram', 'By bus', 'On foot', 'By taxi'], a: 0, e: '«They took a yellow tram to a castle».' },
      { t: 'tf', q: 'They stayed in Lisbon for one week.', a: 0, e: '«After one week they flew home» — верно.' },
    ],
  },
  logic: {
    title: 'Logic: числа, дни и порядок',
    summary: 'Последовательности, возраст, время и деньги на английском.',
    theory: `## Как решать
- Выписывайте факты по порядку и расставляйте людей «от большего к меньшему».
- В последовательностях ищите правило: прибавляем число или умножаем.
- В задачах на время считайте по шагам: часы отдельно, минуты отдельно.
- В «odd one out» ищите общую категорию для трёх слов.`,
    examples: [['Today is Wednesday. What day was it yesterday?', 'Вчера был вторник (Tuesday).']],
    items: [
      { q: 'Odd one out: Paris, London, Italy, Madrid', o: ['Paris', 'London', 'Italy', 'Madrid'], a: 2, e: 'Italy — страна, остальные — города.' },
      { q: 'What comes next? 2, 4, 8, 16, ___', o: ['18', '24', '32', '20'], a: 2, e: 'Каждое число умножается на 2: 16 × 2 = 32.' },
      { q: 'Anna is older than Ben. Ben is older than Carl. Dan is older than Anna. Who is the youngest?', o: ['Anna', 'Ben', 'Carl', 'Dan'], a: 2, e: 'Порядок: Dan > Anna > Ben > Carl. Самый младший — Carl.' },
      { q: 'Today is Wednesday. What day was it two days ago?', o: ['Monday', 'Tuesday', 'Friday', 'Sunday'], a: 0, e: 'Два дня назад: Wednesday → Tuesday → Monday.' },
      { q: 'A train leaves at 9:15. The trip takes 2 hours. When does the train arrive?', o: ['10:15', '11:15', '11:45', '12:15'], a: 1, e: '9:15 + 2 часа = 11:15.' },
      { q: 'Tom has 12 euros. He buys a sandwich for 3 euros and a coffee for 2 euros. How much money does he have now?', o: ['5 euros', '7 euros', '8 euros', '10 euros'], a: 1, e: '3 + 2 = 5, потом 12 − 5 = 7.' },
      { q: 'Odd one out: Monday, Friday, July, Sunday', o: ['Monday', 'Friday', 'July', 'Sunday'], a: 2, e: 'July — месяц, остальные — дни недели.' },
      { q: 'Kate is taller than Sara. Sara is taller than Lena. Which sentence is true?', o: ['Lena is taller than Kate.', 'Kate is shorter than Lena.', 'Sara is the shortest.', 'Kate is the tallest.'], a: 3, e: 'Kate > Sara > Lena, значит Kate — самая высокая.' },
    ],
  },
};
