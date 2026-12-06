// Дополнительные темы уровня 1 (Beginner)
export default {
  grammar: [
    {
      slug: 'articles',
      title: 'Articles: a / an / the',
      summary: 'Артикли: когда нужны a, an и the.',
      theory: `## Зачем артикли
В русском языке артиклей нет, а в английском они стоят почти перед каждым существительным.

## a / an — «один из многих»
- **a** — перед согласным звуком: *a book, a dog, a university*.
- **an** — перед гласным звуком: *an apple, an egg, an hour*.
- Используем, когда говорим о предмете впервые или называем профессию: *She is a teacher.*

## the — «конкретный, известный»
- Когда собеседник знает, о чём речь: *Open the door.*
- Единственный в своём роде: *the sun, the moon*.

## Важно
Смотрите на **звук**, а не на букву: *an hour* (первый звук гласный), *a university* (звук /j/).`,
      examples: [['I have a cat.', 'У меня есть кошка.'], ['She eats an apple.', 'Она ест яблоко.'], ['The sun is hot.', 'Солнце горячее.'], ['He is an engineer.', 'Он инженер.']],
      bank: [
        ['I have {an} apple.', 'I have a apple.', ['a', 'the'], 'Перед гласным звуком используем an.', 'У меня есть яблоко.'],
        ['She is {a} teacher.', 'She is teacher.', ['an', 'many'], 'Перед названием профессии в единственном числе нужен артикль a.', 'Она учитель.'],
        ['{The} sun is hot.', 'A sun is hot.', ['A', 'An'], 'Солнце одно — используем the.', 'Солнце горячее.'],
        ['He is {an} engineer.', 'He is a engineer.', ['a', 'the'], 'Engineer начинается с гласного звука — an.', 'Он инженер.'],
        ['We have {an} hour for lunch.', 'We have a hour for lunch.', ['a', 'many'], 'Hour читается с гласного звука («ауэр») — an.', 'У нас есть час на обед.'],
        ['It is {a} university.', 'It is an university.', ['an', 'many'], 'University начинается со звука /j/ — это согласный, поэтому a.', 'Это университет.'],
      ],
    },
    {
      slug: 'there-is-are',
      title: 'There is / There are',
      summary: 'Как сказать «есть, находится» по-английски.',
      theory: `## Когда использовать
Конструкция **there is / there are** означает «есть, находится, имеется».

## Формы
- **There is** + единственное число: *There is a book on the table.*
- **There are** + множественное число: *There are two cats in the garden.*

## Отрицание и вопрос
- Отрицание: *There isn't any milk. / There aren't any apples.*
- Вопрос: *Is there a bank near here? / Are there any shops?*

## Типичная ошибка
Не говорите *have* вместо *there is*: «В комнате три стула» — *There are three chairs in the room.*`,
      examples: [['There is a park near my house.', 'Рядом с моим домом есть парк.'], ['There are three books on the desk.', 'На столе три книги.'], ['Is there a shop here?', 'Здесь есть магазин?'], ['There aren\'t any chairs.', 'Стульев нет.']],
      bank: [
        ['There {is} a book on the table.', 'There are a book on the table.', ['are', 'am'], 'Единственное число — there is.', 'На столе лежит книга.'],
        ['There {are} three chairs in the room.', 'There is three chairs in the room.', ['is', 'am'], 'Множественное число — there are.', 'В комнате три стула.'],
        ['{Is} there a bank near here?', 'Are there a bank near here?', ['Are', 'Do'], 'В вопросе с единственным числом — Is there.', 'Здесь рядом есть банк?'],
        ['There {isn\'t|is not} any milk.', 'There not is any milk.', ['aren\'t', 'don\'t'], 'Отрицание: there isn\'t (milk — неисчисляемое).', 'Молока нет.'],
        ['{Are} there any apples?', 'Is there any apples?', ['Is', 'Do'], 'Apples — множественное число, значит Are there.', 'Яблоки есть?'],
        ['There {are} two cats in the garden.', 'There have two cats in the garden.', ['is', 'have'], 'Для «есть, находится» используем there is/are, а не have.', 'В саду две кошки.'],
      ],
    },
  ],
  vocab: [{
    slug: 'vocabulary-2',
    title: 'Beginner: цвета, одежда и предметы',
    summary: '30 слов: цвета, части тела, одежда, дом и природа.',
    theory: `## Тема: мир вокруг нас
Эти слова помогут описать то, что вы видите каждый день. Учите их группами: **цвета**, **тело**, **одежда**, **предметы**, **природа**.`,
    words: [
      ['red', 'красный', '/red/', 'adjective', 'She has a red bag.'],
      ['blue', 'синий, голубой', '/bluː/', 'adjective', 'The sky is blue.'],
      ['green', 'зелёный', '/ɡriːn/', 'adjective', 'The grass is green.'],
      ['black', 'чёрный', '/blæk/', 'adjective', 'My cat is black.'],
      ['white', 'белый', '/waɪt/', 'adjective', 'Snow is white.'],
      ['head', 'голова', '/hed/', 'noun', 'My head hurts.'],
      ['hand', 'рука, кисть', '/hænd/', 'noun', 'Wash your hand, please.'],
      ['eye', 'глаз', '/aɪ/', 'noun', 'She has a blue eye.'],
      ['hat', 'шляпа, шапка', '/hæt/', 'noun', 'He wears a warm hat.'],
      ['shirt', 'рубашка', '/ʃɜːt/', 'noun', 'I like your shirt.'],
      ['shoes', 'туфли, обувь', '/ʃuːz/', 'noun', 'I wear black shoes.'],
      ['table', 'стол', '/ˈteɪbl/', 'noun', 'The book is on the table.'],
      ['chair', 'стул', '/tʃeə/', 'noun', 'Sit on the chair.'],
      ['door', 'дверь', '/dɔː/', 'noun', 'Please close the door.'],
      ['window', 'окно', '/ˈwɪndəʊ/', 'noun', 'Open the window, it is hot.'],
      ['car', 'машина', '/kɑː/', 'noun', 'My father has a car.'],
      ['bus', 'автобус', '/bʌs/', 'noun', 'The bus is late.'],
      ['street', 'улица', '/striːt/', 'noun', 'We live on a quiet street.'],
      ['shop', 'магазин', '/ʃɒp/', 'noun', 'The shop opens at nine.'],
      ['money', 'деньги', '/ˈmʌni/', 'noun', 'I have no money.'],
      ['rice', 'рис', '/raɪs/', 'noun', 'We eat rice for dinner.'],
      ['egg', 'яйцо', '/eɡ/', 'noun', 'I eat an egg for breakfast.'],
      ['tea', 'чай', '/tiː/', 'noun', 'She drinks tea with milk.'],
      ['coffee', 'кофе', '/ˈkɒfi/', 'noun', 'He likes strong coffee.'],
      ['sun', 'солнце', '/sʌn/', 'noun', 'The sun is bright today.'],
      ['rain', 'дождь', '/reɪn/', 'noun', 'I do not like rain.'],
      ['night', 'ночь', '/naɪt/', 'noun', 'The night is dark.'],
      ['week', 'неделя', '/wiːk/', 'noun', 'There are seven days in a week.'],
      ['year', 'год', '/jɪə/', 'noun', 'This year I learn English.'],
      ['open', 'открывать', '/ˈəʊpən/', 'verb', 'Please open the book.'],
    ],
  }],
  reading: [{
    slug: 'reading-2',
    title: 'Reading: A Day with Anna',
    summary: 'Текст о распорядке дня и вопросы к нему.',
    theory: `## Совет
Ищите в тексте **время** и **глаголы действия** — они подсказывают порядок событий. Отвечайте на вопросы, возвращаясь к нужной строке.`,
    examples: [],
    passage: `Hi! I am Anna. I get up at seven o'clock. For breakfast I eat bread and an egg, and I drink milk. Then I go to school by bus. School starts at eight. I like English and music. After school I play with my friends in the park. In the evening I read a book and help my mother in the kitchen. I go to bed at nine.`,
    questions: [
      { t: 'mc', q: 'What time does Anna get up?', o: ['At six', 'At seven', 'At eight', 'At nine'], a: 1, e: '«I get up at seven o\'clock».' },
      { t: 'mc', q: 'What does Anna drink for breakfast?', o: ['Tea', 'Coffee', 'Milk', 'Water'], a: 2, e: '«I drink milk».' },
      { t: 'mc', q: 'How does Anna go to school?', o: ['By car', 'By bus', 'On foot', 'By bike'], a: 1, e: '«I go to school by bus».' },
      { t: 'tf', q: 'School starts at nine.', a: 1, e: 'Школа начинается в восемь: «School starts at eight».' },
      { t: 'mc', q: 'What does Anna like at school?', o: ['Maths and art', 'English and music', 'Sport and history', 'Only lunch'], a: 1, e: '«I like English and music».' },
      { t: 'tf', q: 'After school Anna plays in the park.', a: 0, e: '«I play with my friends in the park» — верно.' },
      { t: 'mc', q: 'What does Anna do in the evening?', o: ['Plays football', 'Reads a book', 'Watches TV', 'Goes shopping'], a: 1, e: '«I read a book and help my mother».' },
      { t: 'tf', q: 'Anna goes to bed at ten.', a: 1, e: 'Она ложится в девять: «I go to bed at nine».' },
    ],
  }],
  logic: [{
    slug: 'logic-2',
    title: 'Logic: числа, дни и сравнения',
    summary: 'Простые задачи на счёт, дни недели и сравнение.',
    theory: `## Подсказки
- Выписывайте числа из условия.
- Дни недели идут по кругу: Monday → Tuesday → … → Sunday → Monday.
- «Older / younger / taller» — сравниваем по цепочке.`,
    examples: [],
    items: [
      { q: 'Odd one out: red, blue, green, hand', o: ['red', 'blue', 'green', 'hand'], a: 3, e: 'Hand — часть тела, остальные — цвета.' },
      { q: 'What comes next? 2, 4, 6, ___', o: ['7', '8', '9', '10'], a: 1, e: 'Прибавляем по 2: 6 + 2 = 8.' },
      { q: 'One person has two hands. How many hands do three people have?', o: ['3', '5', '6', '8'], a: 2, e: '3 × 2 = 6.' },
      { q: 'Today is Friday. What day is tomorrow?', o: ['Thursday', 'Saturday', 'Sunday', 'Monday'], a: 1, e: 'После Friday идёт Saturday.' },
      { q: 'Anna is older than Tom. Tom is older than Kate. Who is the youngest?', o: ['Anna', 'Tom', 'Kate', 'We don\'t know'], a: 2, e: 'Anna > Tom > Kate по возрасту, значит младшая — Kate.' },
      { q: 'Odd one out: car, bus, bike, egg', o: ['car', 'bus', 'bike', 'egg'], a: 3, e: 'Egg — еда, остальное — транспорт.' },
      { q: 'A week has seven days. How many days are in two weeks?', o: ['9', '12', '14', '21'], a: 2, e: '7 × 2 = 14.' },
      { q: 'It is cold and white. You can make a snowman from it. What is it?', o: ['snow', 'rain', 'sun', 'wind'], a: 0, e: 'Снеговика лепят из снега — snow.' },
    ],
  }],
};
