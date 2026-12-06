// Дополнительные темы уровня 2 (Elementary)
export default {
  grammar: [
    {
      slug: 'present-continuous',
      title: 'Present Continuous',
      summary: 'Действие, которое происходит прямо сейчас.',
      theory: `## Когда использовать
- Действие **в момент речи**: *She is reading now.*
- Временные ситуации: *I am working from home this week.*

## Как строится
**am / is / are + глагол с -ing**
- I **am** working
- he / she / it **is** working
- we / you / they **are** working

## Правила написания -ing
- run → **running** (удваиваем согласную), make → **making** (убираем e).

## Отрицание и вопрос
- *I am not working. / Are you listening?*

Маркеры: now, at the moment, today, this week.`,
      examples: [['She is reading a book now.', 'Она сейчас читает книгу.'], ['They are playing football.', 'Они играют в футбол.'], ['I am not sleeping.', 'Я не сплю.'], ['Are you listening?', 'Ты слушаешь?']],
      bank: [
        ['She {is reading} a book now.', 'She reading a book now.', ['reads', 'is read'], 'Действие сейчас: am/is/are + глагол с -ing.', 'Она сейчас читает книгу.'],
        ['They {are playing} football at the moment.', 'They is playing football at the moment.', ['plays', 'are play'], 'С they используем are + -ing.', 'Они сейчас играют в футбол.'],
        ['I {am not|\'m not} working today.', 'I not am working today.', ['don\'t', 'isn\'t'], 'Отрицание: am not + -ing.', 'Я сегодня не работаю.'],
        ['{Are} you listening to me?', 'Do you listening to me?', ['Do', 'Is'], 'Вопрос: Are you + -ing.', 'Ты меня слушаешь?'],
        ['He is {running} in the park.', 'He is runing in the park.', ['runing', 'runs'], 'Run → running: согласная удваивается.', 'Он бегает в парке.'],
        ['It is {raining} now.', 'It is rain now.', ['rains', 'rain'], 'После is нужна форма с -ing: raining.', 'Сейчас идёт дождь.'],
      ],
    },
    {
      slug: 'some-any-much-many',
      title: 'Some, any, much, many',
      summary: 'Исчисляемые и неисчисляемые существительные.',
      theory: `## Исчисляемые и неисчисляемые
- Исчисляемые можно посчитать: *apple, book, friend* → **many**.
- Неисчисляемые нельзя посчитать: *water, milk, money* → **much**.

## some / any
- **some** — в утверждениях: *I have some water.*
- **any** — в вопросах и отрицаниях: *Do you have any brothers? There isn't any bread.*

## How much / How many
- *How much milk do you want?*
- *How many apples are there?*

## A lot of
Подходит и для исчисляемых, и для неисчисляемых: *a lot of friends, a lot of money*.`,
      examples: [['I have some water.', 'У меня есть вода.'], ['Do you have any brothers?', 'У тебя есть братья?'], ['How much money do you need?', 'Сколько денег тебе нужно?'], ['She has a lot of friends.', 'У неё много друзей.']],
      bank: [
        ['I have {some} water.', 'I have any water.', ['any', 'many'], 'В утверждении используем some.', 'У меня есть вода.'],
        ['Do you have {any} brothers?', 'Do you have some brothers?', ['some', 'a'], 'В вопросах и отрицаниях обычно any.', 'У тебя есть братья?'],
        ['There isn\'t {any} bread.', 'There isn\'t some bread.', ['some', 'many'], 'В отрицании используем any.', 'Хлеба нет.'],
        ['How {much} milk do you want?', 'How many milk do you want?', ['many', 'few'], 'Milk неисчисляемое — how much.', 'Сколько молока ты хочешь?'],
        ['How {many} apples are there?', 'How much apples are there?', ['much', 'little'], 'Apples исчисляемое — how many.', 'Сколько там яблок?'],
        ['She has {a lot of} friends.', 'She has much of friends.', ['much', 'many of'], 'A lot of подходит и для исчисляемых существительных.', 'У неё много друзей.'],
      ],
    },
  ],
  vocab: [{
    slug: 'vocabulary-2',
    title: 'Elementary: город и дом',
    summary: '30 слов о городе, еде, одежде и повседневных вещах.',
    theory: `## Тема: город и дом
Учите слова с предлогами и глаголами: *wait for the bus, wash your hands, carry a bag*.`,
    words: [
      ['street', 'улица', '/striːt/', 'noun', 'Our street is very quiet.'],
      ['bridge', 'мост', '/brɪdʒ/', 'noun', 'We cross the bridge every day.'],
      ['station', 'вокзал, станция', '/ˈsteɪʃn/', 'noun', 'The station is near the hotel.'],
      ['bank', 'банк', '/bæŋk/', 'noun', 'The bank closes at five.'],
      ['library', 'библиотека', '/ˈlaɪbrəri/', 'noun', 'I read in the library.'],
      ['hospital', 'больница', '/ˈhɒspɪtl/', 'noun', 'My aunt works in a hospital.'],
      ['restaurant', 'ресторан', '/ˈrestrɒnt/', 'noun', 'We had dinner in a restaurant.'],
      ['kitchen', 'кухня', '/ˈkɪtʃɪn/', 'noun', 'Mum is in the kitchen.'],
      ['bedroom', 'спальня', '/ˈbedruːm/', 'noun', 'My bedroom is on the second floor.'],
      ['garden', 'сад', '/ˈɡɑːdn/', 'noun', 'There are flowers in the garden.'],
      ['vegetable', 'овощ', '/ˈvedʒtəbl/', 'noun', 'Eat more vegetable soup.'],
      ['fruit', 'фрукты', '/fruːt/', 'noun', 'I eat fruit every day.'],
      ['chicken', 'курица', '/ˈtʃɪkɪn/', 'noun', 'We have chicken for lunch.'],
      ['soup', 'суп', '/suːp/', 'noun', 'The soup is hot.'],
      ['sandwich', 'сэндвич', '/ˈsænwɪtʃ/', 'noun', 'He ate a cheese sandwich.'],
      ['breakfast', 'завтрак', '/ˈbrekfəst/', 'noun', 'Breakfast is at eight.'],
      ['dinner', 'ужин, обед', '/ˈdɪnə/', 'noun', 'What is for dinner?'],
      ['jacket', 'куртка', '/ˈdʒækɪt/', 'noun', 'Take your jacket, it is cold.'],
      ['umbrella', 'зонт', '/ʌmˈbrelə/', 'noun', 'Take an umbrella, it may rain.'],
      ['wallet', 'кошелёк', '/ˈwɒlɪt/', 'noun', 'I lost my wallet.'],
      ['key', 'ключ', '/kiː/', 'noun', 'Where is my key?'],
      ['bag', 'сумка', '/bæɡ/', 'noun', 'Her bag is very heavy.'],
      ['clock', 'часы (настенные)', '/klɒk/', 'noun', 'The clock is on the wall.'],
      ['noisy', 'шумный', '/ˈnɔɪzi/', 'adjective', 'The city is noisy at night.'],
      ['quiet', 'тихий', '/ˈkwaɪət/', 'adjective', 'It is a quiet village.'],
      ['crowded', 'многолюдный', '/ˈkraʊdɪd/', 'adjective', 'The metro is crowded in the morning.'],
      ['wash', 'мыть, стирать', '/wɒʃ/', 'verb', 'I wash my hands before dinner.'],
      ['wait', 'ждать', '/weɪt/', 'verb', 'We wait for the bus here.'],
      ['carry', 'нести', '/ˈkæri/', 'verb', 'Can you carry this box?'],
      ['arrive', 'прибывать', '/əˈraɪv/', 'verb', 'The train will arrive at six.'],
    ],
  }],
  reading: [{
    slug: 'reading-2',
    title: 'Reading: A Weekend in the Countryside',
    summary: 'Рассказ о выходных за городом.',
    theory: `## Совет
Обращайте внимание на глаголы в **Past Simple** — они подсказывают, что произошло и в каком порядке.`,
    examples: [],
    passage: `Last weekend my family went to the countryside. We left home early on Saturday morning and drove for two hours. My grandparents live in a small village near a lake. The weather was sunny and warm, so we had lunch in the garden. My grandmother cooked chicken soup and baked an apple pie. After lunch my brother and I walked to the lake. We saw ducks and took many photos. In the evening we played cards and watched a film. On Sunday it rained, so we stayed at home and read books. We came back to the city in the evening. It was a wonderful weekend.`,
    questions: [
      { t: 'mc', q: 'How long did the drive take?', o: ['One hour', 'Two hours', 'Three hours', 'Four hours'], a: 1, e: '«drove for two hours».' },
      { t: 'mc', q: 'Where do the grandparents live?', o: ['In a big city', 'In a small village near a lake', 'By the sea', 'In the mountains'], a: 1, e: '«a small village near a lake».' },
      { t: 'tf', q: 'It rained on Saturday.', a: 1, e: 'В субботу было солнечно, дождь шёл в воскресенье.' },
      { t: 'mc', q: 'What did the grandmother bake?', o: ['A cake', 'Bread', 'An apple pie', 'Cookies'], a: 2, e: '«baked an apple pie».' },
      { t: 'mc', q: 'What did the children see at the lake?', o: ['Fish', 'Ducks', 'Boats', 'Swans'], a: 1, e: '«We saw ducks».' },
      { t: 'tf', q: 'They played cards on Saturday evening.', a: 0, e: '«In the evening we played cards» — верно.' },
      { t: 'mc', q: 'What did they do on Sunday?', o: ['Went swimming', 'Stayed at home and read', 'Visited friends', 'Went shopping'], a: 1, e: '«we stayed at home and read books».' },
      { t: 'tf', q: 'They came back to the city on Monday.', a: 1, e: 'Они вернулись в воскресенье вечером.' },
    ],
  }],
  logic: [{
    slug: 'logic-2',
    title: 'Logic: расписания и сравнения',
    summary: 'Задачи на время, возраст и последовательности.',
    theory: `## Подсказки
- В задачах на время считайте часы по шагам.
- «Than» — сравнение, выстраивайте людей в ряд от большего к меньшему.`,
    examples: [],
    items: [
      { q: 'The film starts at 7:30 and lasts two hours. When does it finish?', o: ['8:30', '9:00', '9:30', '10:30'], a: 2, e: '7:30 + 2 часа = 9:30.' },
      { q: 'What comes next? Monday, Wednesday, Friday, ___', o: ['Saturday', 'Sunday', 'Tuesday', 'Thursday'], a: 1, e: 'Идём через день: Friday → Sunday.' },
      { q: 'Ben is taller than Sam. Sam is taller than Jack. Who is the shortest?', o: ['Ben', 'Sam', 'Jack', 'We don\'t know'], a: 2, e: 'Ben > Sam > Jack, значит самый низкий — Jack.' },
      { q: 'Odd one out: bridge, station, library, tomato', o: ['bridge', 'station', 'library', 'tomato'], a: 3, e: 'Tomato — овощ, остальное — места в городе.' },
      { q: 'Tom has 12 apples. He gives 5 to Anna and 3 to Kate. How many apples does he have?', o: ['2', '3', '4', '5'], a: 2, e: '12 − 5 − 3 = 4.' },
      { q: 'What comes next? 5, 10, 15, 20, ___', o: ['22', '25', '30', '35'], a: 1, e: 'Прибавляем по 5.' },
      { q: 'A bus leaves every 15 minutes. It left at 9:00 and 9:15. When does the next bus leave?', o: ['9:20', '9:25', '9:30', '9:45'], a: 2, e: '9:15 + 15 минут = 9:30.' },
      { q: 'Lucy is Mark\'s sister. Mark is Peter\'s son. What is Lucy to Peter?', o: ['His wife', 'His daughter', 'His mother', 'His aunt'], a: 1, e: 'Lucy — сестра сына Питера, значит его дочь.' },
    ],
  }],
};
