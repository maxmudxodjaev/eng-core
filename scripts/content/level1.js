// Уровень 1 — Beginner. ЭТО ЭТАЛОН ФОРМАТА для остальных уровней.
// bank-элемент: [шаблон с {ответом}, неверное предложение, [неверные варианты для пропуска], объяснение (рус.), перевод предложения (рус.)]
// {a|b} — несколько допустимых ответов (первый — основной).
export default {
  grammar: [
    {
      slug: 'to-be',
      title: 'To be: am / is / are',
      summary: 'Самый важный глагол английского: «быть».',
      theory: `## Что это
Глагол **to be** означает «быть, являться». В английском предложении он нужен почти всегда — даже там, где в русском его нет: «Я студент» = *I am a student*.

## Формы
- I **am**
- He / She / It **is**
- We / You / They **are**

## Короткие формы
I'm, he's, she's, it's, we're, you're, they're.

## Отрицание и вопрос
- Отрицание: добавляем **not** — *She is not (isn't) here.*
- Вопрос: ставим глагол на первое место — *Are you ready?*`,
      examples: [
        ['I am a student.', 'Я студент.'],
        ['She is from Spain.', 'Она из Испании.'],
        ['They are at home.', 'Они дома.'],
        ['Is he your brother?', 'Он твой брат?'],
      ],
      bank: [
        ['I {am} a teacher.', 'I is a teacher.', ['is', 'are'], 'С местоимением I всегда используется am.', 'Я учитель.'],
        ['She {is} from Italy.', 'She are from Italy.', ['are', 'am'], 'С he / she / it используем is.', 'Она из Италии.'],
        ['We {are} good friends.', 'We is good friends.', ['is', 'am'], 'С we / you / they используем are.', 'Мы хорошие друзья.'],
        ['{Is} he your brother?', 'Are he your brother?', ['Are', 'Am'], 'В вопросе is ставим перед he / she / it.', 'Он твой брат?'],
        ['They {are not|aren\'t} at school.', 'They not are at school.', ['is not', 'am not'], 'Отрицание: be + not (aren\'t).', 'Их нет в школе.'],
        ['My name {is} Anna.', 'My name am Anna.', ['are', 'am'], 'Name — это «оно» (it), поэтому is.', 'Меня зовут Анна.'],
      ],
    },
    {
      slug: 'present-simple',
      title: 'Present Simple',
      summary: 'Привычки, факты и расписание: что мы делаем обычно.',
      theory: `## Когда использовать
- Привычки: *I drink tea every morning.*
- Факты: *The sun rises in the east.*
- Расписание: *The bus leaves at 8.*

## Как строится
- I / you / we / they + глагол: *I work*
- he / she / it + глагол с **-s**: *She works*

## Отрицание и вопрос
- **do / does + not**: *He doesn't like coffee.*
- **Do / Does** + подлежащее + глагол: *Does she live here?*
- После does глагол **без -s**!

## Слова-маркеры
always, usually, often, sometimes, never, every day.`,
      examples: [
        ['I get up at seven.', 'Я встаю в семь.'],
        ['She works in a bank.', 'Она работает в банке.'],
        ['He doesn\'t like coffee.', 'Он не любит кофе.'],
        ['Do you speak English?', 'Ты говоришь по-английски?'],
      ],
      bank: [
        ['She {works} every day.', 'She work every day.', ['work', 'working'], 'С she / he / it в Present Simple добавляем -s.', 'Она работает каждый день.'],
        ['They {play} football on Sunday.', 'They plays football on Sunday.', ['plays', 'playing'], 'С they глагол остаётся без -s.', 'Они играют в футбол по воскресеньям.'],
        ['He {doesn\'t|does not} like fish.', 'He don\'t like fish.', ['don\'t', 'isn\'t'], 'С he / she / it в отрицании используем doesn\'t.', 'Он не любит рыбу.'],
        ['{Do} you live in London?', 'Does you live in London?', ['Does', 'Are'], 'С you в вопросе используем Do.', 'Ты живёшь в Лондоне?'],
        ['My mother {goes} to work by bus.', 'My mother go to work by bus.', ['go', 'going'], 'Глагол go с she / he / it принимает окончание -es.', 'Моя мама ездит на работу на автобусе.'],
        ['{Does} she speak French?', 'Do she speak French?', ['Do', 'Is'], 'С she в вопросе используем Does.', 'Она говорит по-французски?'],
      ],
    },
  ],
  vocab: {
    title: 'Beginner: базовый словарь',
    summary: '30 слов о семье, еде, доме и повседневной жизни.',
    theory: `## Как учить слова
- Смотрите на карточку, пробуйте вспомнить перевод, затем переворачивайте.
- Читайте вслух пример — так слово запоминается вместе с контекстом.
- Отмечайте выученные слова, а сложные добавляйте в избранное.

Полный словарь уровня — в разделе **Vocabulary**.`,
    words: [
      ['family', 'семья', '/ˈfæməli/', 'noun', 'I love my family.'],
      ['mother', 'мама', '/ˈmʌðə/', 'noun', 'My mother is a doctor.'],
      ['father', 'папа', '/ˈfɑːðə/', 'noun', 'My father works in a bank.'],
      ['brother', 'брат', '/ˈbrʌðə/', 'noun', 'I have one brother.'],
      ['sister', 'сестра', '/ˈsɪstə/', 'noun', 'My sister is ten years old.'],
      ['friend', 'друг', '/frend/', 'noun', 'She is my best friend.'],
      ['house', 'дом', '/haʊs/', 'noun', 'We have a big house.'],
      ['room', 'комната', '/ruːm/', 'noun', 'My room is small.'],
      ['water', 'вода', '/ˈwɔːtə/', 'noun', 'I drink water every day.'],
      ['bread', 'хлеб', '/bred/', 'noun', 'We eat bread for breakfast.'],
      ['milk', 'молоко', '/mɪlk/', 'noun', 'He likes milk.'],
      ['apple', 'яблоко', '/ˈæpl/', 'noun', 'An apple is red.'],
      ['dog', 'собака', '/dɒɡ/', 'noun', 'The dog is in the garden.'],
      ['cat', 'кошка', '/kæt/', 'noun', 'My cat sleeps a lot.'],
      ['book', 'книга', '/bʊk/', 'noun', 'This book is interesting.'],
      ['school', 'школа', '/skuːl/', 'noun', 'I go to school by bus.'],
      ['teacher', 'учитель', '/ˈtiːtʃə/', 'noun', 'The teacher is kind.'],
      ['city', 'город', '/ˈsɪti/', 'noun', 'London is a big city.'],
      ['day', 'день', '/deɪ/', 'noun', 'It is a nice day.'],
      ['morning', 'утро', '/ˈmɔːnɪŋ/', 'noun', 'I run in the morning.'],
      ['big', 'большой', '/bɪɡ/', 'adjective', 'They live in a big city.'],
      ['small', 'маленький', '/smɔːl/', 'adjective', 'It is a small table.'],
      ['happy', 'счастливый', '/ˈhæpi/', 'adjective', 'The children are happy.'],
      ['good', 'хороший', '/ɡʊd/', 'adjective', 'This is a good idea.'],
      ['new', 'новый', '/njuː/', 'adjective', 'I have a new phone.'],
      ['eat', 'есть, кушать', '/iːt/', 'verb', 'We eat dinner at six.'],
      ['drink', 'пить', '/drɪŋk/', 'verb', 'I drink tea in the evening.'],
      ['read', 'читать', '/riːd/', 'verb', 'She likes to read books.'],
      ['write', 'писать', '/raɪt/', 'verb', 'Please write your name.'],
      ['live', 'жить', '/lɪv/', 'verb', 'They live near the park.'],
    ],
  },
  reading: {
    title: 'Reading: My Family',
    summary: 'Короткий текст о семье и простые вопросы к нему.',
    theory: `## Как читать
- Сначала прочитайте весь текст целиком, не переводя каждое слово.
- Потом читайте вопрос и ищите ответ в тексте.
- Незнакомое слово часто понятно из контекста.`,
    examples: [['My family is big.', 'Моя семья большая.']],
    passage: `Hello! My name is Tom. I am ten years old. I live in a small house in London with my family. I have a mother, a father and a sister. My mother is a teacher. She works at a school. My father is a doctor. My sister Kate is six. She likes cats. We have a dog, too. Its name is Max. Every Sunday we eat lunch together.`,
    questions: [
      { t: 'mc', q: 'How old is Tom?', o: ['Six', 'Ten', 'Twelve', 'Eight'], a: 1, e: 'В тексте: «I am ten years old».' },
      { t: 'mc', q: 'Where does Tom live?', o: ['In Paris', 'In a big flat', 'In a small house in London', 'At school'], a: 2, e: '«I live in a small house in London».' },
      { t: 'mc', q: 'What is Tom\'s mother?', o: ['A doctor', 'A teacher', 'A student', 'A driver'], a: 1, e: '«My mother is a teacher».' },
      { t: 'tf', q: 'Tom\'s father is a doctor.', a: 0, e: '«My father is a doctor» — верно.' },
      { t: 'tf', q: 'Kate is ten years old.', a: 1, e: 'Кейт шесть лет, а десять — Тому.' },
      { t: 'mc', q: 'What is the dog\'s name?', o: ['Max', 'Tom', 'Kate', 'Sunday'], a: 0, e: '«Its name is Max».' },
      { t: 'mc', q: 'What does Kate like?', o: ['Dogs', 'Books', 'Cats', 'School'], a: 2, e: '«She likes cats».' },
      { t: 'tf', q: 'The family eats lunch together every Sunday.', a: 0, e: '«Every Sunday we eat lunch together» — верно.' },
    ],
  },
  logic: {
    title: 'Logic: простые задачи',
    summary: 'Последовательности, «кто выше» и лишнее слово — на простом английском.',
    theory: `## Как решать
- Читайте условие медленно и выписывайте факты.
- Сравнения: если A выше B, а B выше C — значит A выше C.
- «Odd one out» — ищем слово, которое не подходит по смыслу.`,
    examples: [['Tom is taller than Ben. Ben is taller than Sam. Who is the tallest?', 'Том — самый высокий.']],
    items: [
      { q: 'Odd one out: apple, bread, dog, milk', o: ['apple', 'bread', 'dog', 'milk'], a: 2, e: 'Dog — животное, остальные — еда.' },
      { q: 'What comes next? one, two, three, ___', o: ['five', 'four', 'six', 'ten'], a: 1, e: 'Считаем по порядку: four.' },
      { q: 'Tom is taller than Ben. Ben is taller than Sam. Who is the tallest?', o: ['Tom', 'Ben', 'Sam', 'We don\'t know'], a: 0, e: 'Tom > Ben > Sam, значит Tom самый высокий.' },
      { q: 'Odd one out: mother, father, teacher, sister', o: ['mother', 'father', 'teacher', 'sister'], a: 2, e: 'Teacher — профессия, остальные — члены семьи.' },
      { q: 'Monday, Tuesday, ___, Thursday', o: ['Friday', 'Wednesday', 'Sunday', 'Saturday'], a: 1, e: 'Между Tuesday и Thursday — Wednesday.' },
      { q: 'Anna has 2 apples. She gets 3 more. How many apples does she have?', o: ['4', '6', '5', '3'], a: 2, e: '2 + 3 = 5 (five).' },
      { q: 'A cat is small. An elephant is big. Which animal is bigger?', o: ['The cat', 'The elephant', 'They are the same', 'We don\'t know'], a: 1, e: 'Elephant — big, cat — small.' },
      { q: 'It is 9 a.m. School starts at 8 a.m. Is the student late?', o: ['Yes', 'No', 'We don\'t know', 'It is early'], a: 0, e: 'Школа уже началась в 8, а сейчас 9 — он опоздал.' },
    ],
  },
};
