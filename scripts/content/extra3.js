// Дополнительные темы уровня 3 (Pre-Intermediate)
export default {
  grammar: [
    {
      slug: 'past-continuous',
      title: 'Past Continuous',
      summary: 'Что происходило в определённый момент в прошлом.',
      theory: `## Когда использовать
- Процесс в конкретный момент прошлого: *At 8 p.m. I was watching TV.*
- Фон для другого действия: *I was walking home when it started to rain.*

## Как строится
**was / were + глагол с -ing**
- I / he / she / it **was** working
- we / you / they **were** working

## Отрицание и вопрос
- *She wasn't sleeping. / Were you working?*

## Past Simple или Continuous?
- Длинное действие (фон) — **Continuous**, короткое (событие) — **Simple**: *While he was cooking, the phone rang.*`,
      examples: [['I was watching TV at eight.', 'В восемь я смотрел телевизор.'], ['They were playing chess.', 'Они играли в шахматы.'], ['She wasn\'t sleeping.', 'Она не спала.'], ['What were you doing?', 'Что ты делал?']],
      bank: [
        ['I {was watching} TV when you called.', 'I was watch TV when you called.', ['am watching', 'were watching'], 'С I используем was + глагол с -ing.', 'Я смотрел телевизор, когда ты позвонил.'],
        ['They {were playing} chess at eight o\'clock.', 'They was playing chess at eight o\'clock.', ['was playing', 'are playing'], 'С they используем were.', 'Они играли в шахматы в восемь часов.'],
        ['She {wasn\'t|was not} sleeping when I arrived.', 'She not was sleeping when I arrived.', ['weren\'t', 'didn\'t'], 'Отрицание: wasn\'t + -ing.', 'Она не спала, когда я пришёл.'],
        ['{Were} you working yesterday evening?', 'Was you working yesterday evening?', ['Was', 'Did'], 'С you в прошлом всегда were.', 'Ты работал вчера вечером?'],
        ['When I arrived, they {were having} dinner.', 'When I arrived, they have dinner.', ['have', 'are having'], 'Фон в прошлом — Past Continuous: were having.', 'Когда я пришёл, они ужинали.'],
        ['What {were} you doing at nine p.m.?', 'What was you doing at nine p.m.?', ['was', 'did'], 'С you используем were.', 'Что ты делал в девять вечера?'],
      ],
    },
    {
      slug: 'gerund-infinitive',
      title: 'Gerund or infinitive',
      summary: 'После каких глаголов нужен -ing, а после каких — to.',
      theory: `## Два пути
После многих глаголов следующий глагол идёт либо в форме **-ing** (gerund), либо с **to** (infinitive).

## Только -ing
enjoy, avoid, finish, mind, keep, suggest — *I enjoy swimming.*
Также после **предлогов**: *good at singing, interested in learning*.

## Только to + глагол
want, decide, hope, plan, need, learn, promise — *She decided to leave.*

## Запомните
Не говорите *enjoy to swim* или *want learning* — такие сочетания неверны.`,
      examples: [['I enjoy swimming.', 'Мне нравится плавать.'], ['She decided to leave.', 'Она решила уйти.'], ['He avoids driving at night.', 'Он избегает вождения ночью.'], ['We hope to see you.', 'Мы надеемся тебя увидеть.']],
      bank: [
        ['I enjoy {swimming}.', 'I enjoy to swim.', ['to swim', 'swim'], 'После enjoy — глагол с -ing.', 'Мне нравится плавать.'],
        ['She decided {to leave}.', 'She decided leaving.', ['leaving', 'leave'], 'После decide — to + инфинитив.', 'Она решила уйти.'],
        ['He avoids {driving} at night.', 'He avoids to drive at night.', ['to drive', 'drive'], 'После avoid — глагол с -ing.', 'Он избегает вождения ночью.'],
        ['We hope {to see} you soon.', 'We hope seeing you soon.', ['seeing', 'see'], 'После hope — to + инфинитив.', 'Мы надеемся скоро тебя увидеть.'],
        ['She is good at {singing}.', 'She is good at to sing.', ['to sing', 'sing'], 'После предлога — глагол с -ing.', 'Она хорошо поёт.'],
        ['I want {to learn} French.', 'I want learning French.', ['learning', 'learn'], 'После want — to + инфинитив.', 'Я хочу выучить французский.'],
      ],
    },
  ],
  vocab: [{
    slug: 'vocabulary-2',
    title: 'Pre-Intermediate: эмоции, здоровье и учёба',
    summary: '30 слов об отношениях, самочувствии и образовании.',
    theory: `## Тема: люди и учёба
Группируйте слова: **эмоции** (excited, jealous), **общение** (apologise, promise), **здоровье** (symptom, recover), **учёба** (lecture, degree).`,
    words: [
      ['embarrassed', 'смущённый', '/ɪmˈbærəst/', 'adjective', 'She felt embarrassed when she forgot his name.'],
      ['disappointed', 'разочарованный', '/ˌdɪsəˈpɔɪntɪd/', 'adjective', 'He was disappointed with the result.'],
      ['excited', 'взволнованный, радостный', '/ɪkˈsaɪtɪd/', 'adjective', 'The kids are excited about the trip.'],
      ['curious', 'любопытный', '/ˈkjʊəriəs/', 'adjective', 'Children are curious about everything.'],
      ['jealous', 'ревнивый, завидующий', '/ˈdʒeləs/', 'adjective', 'He is jealous of his brother.'],
      ['argue', 'спорить, ссориться', '/ˈɑːɡjuː/', 'verb', 'They often argue about money.'],
      ['apologise', 'извиняться', '/əˈpɒlədʒaɪz/', 'verb', 'I want to apologise for being late.'],
      ['invite', 'приглашать', '/ɪnˈvaɪt/', 'verb', 'We invite friends to dinner.'],
      ['refuse', 'отказываться', '/rɪˈfjuːz/', 'verb', 'She refused to help us.'],
      ['promise', 'обещать', '/ˈprɒmɪs/', 'verb', 'I promise to call you tomorrow.'],
      ['respect', 'уважение; уважать', '/rɪˈspekt/', 'noun', 'Students should show respect to teachers.'],
      ['trust', 'доверие; доверять', '/trʌst/', 'noun', 'Trust is important in friendship.'],
      ['habit', 'привычка', '/ˈhæbɪt/', 'noun', 'Reading before bed is a good habit.'],
      ['routine', 'распорядок, рутина', '/ruːˈtiːn/', 'noun', 'My morning routine is simple.'],
      ['fitness', 'физическая форма', '/ˈfɪtnəs/', 'noun', 'Fitness is important for health.'],
      ['injury', 'травма', '/ˈɪndʒəri/', 'noun', 'He had a serious knee injury.'],
      ['recover', 'выздоравливать', '/rɪˈkʌvə/', 'verb', 'It takes a week to recover from flu.'],
      ['symptom', 'симптом', '/ˈsɪmptəm/', 'noun', 'A cough is a common symptom of a cold.'],
      ['medicine', 'лекарство', '/ˈmedsn/', 'noun', 'Take this medicine twice a day.'],
      ['diet', 'диета, рацион', '/ˈdaɪət/', 'noun', 'A healthy diet includes vegetables.'],
      ['lecture', 'лекция', '/ˈlektʃə/', 'noun', 'The lecture starts at nine.'],
      ['exam', 'экзамен', '/ɪɡˈzæm/', 'noun', 'I have an exam on Monday.'],
      ['degree', 'степень, диплом', '/dɪˈɡriː/', 'noun', 'She has a degree in biology.'],
      ['subject', 'предмет', '/ˈsʌbdʒɪkt/', 'noun', 'My favourite subject is history.'],
      ['knowledge', 'знания', '/ˈnɒlɪdʒ/', 'noun', 'Reading increases your knowledge.'],
      ['skill', 'навык', '/skɪl/', 'noun', 'Speaking is an important skill.'],
      ['research', 'исследование', '/rɪˈsɜːtʃ/', 'noun', 'She does research at the university.'],
      ['scholarship', 'стипендия', '/ˈskɒləʃɪp/', 'noun', 'He won a scholarship to study abroad.'],
      ['tutor', 'репетитор', '/ˈtjuːtə/', 'noun', 'I have a maths tutor.'],
      ['assignment', 'задание', '/əˈsaɪnmənt/', 'noun', 'The assignment is due on Friday.'],
    ],
  }],
  reading: [{
    slug: 'reading-2',
    title: 'Reading: Learning Online',
    summary: 'Текст об онлайн-обучении: плюсы и минусы.',
    theory: `## Совет
В текстах-рассуждениях ищите слова **but, however, although** — они показывают, где автор меняет мнение.`,
    examples: [],
    passage: `More and more people are learning online. Last year I started an English course on the internet, and I have already learned a lot. The main advantage is flexibility: I can study at any time, for example early in the morning or late at night. Online courses are also cheaper than classes at a language school, and you do not need to travel anywhere. However, there are some problems. It is easy to lose motivation when nobody checks your work, and sometimes the internet connection is bad. My teacher says that students should make a plan and study for at least thirty minutes every day. I am following this advice, and my speaking has improved. I think online learning is great, but it works best together with real conversation practice.`,
    questions: [
      { t: 'mc', q: 'When did the writer start the course?', o: ['This month', 'Last year', 'Two years ago', 'Last week'], a: 1, e: '«Last year I started an English course».' },
      { t: 'mc', q: 'What is the main advantage of online courses?', o: ['They are free', 'Flexibility', 'Famous teachers', 'Short lessons'], a: 1, e: '«The main advantage is flexibility».' },
      { t: 'tf', q: 'Online courses are more expensive than language schools.', a: 1, e: 'В тексте сказано, что они «cheaper».' },
      { t: 'mc', q: 'What is one problem of online learning?', o: ['No homework', 'It is easy to lose motivation', 'Too many students', 'Lessons are too long'], a: 1, e: '«It is easy to lose motivation when nobody checks your work».' },
      { t: 'mc', q: 'How long should students study every day, according to the teacher?', o: ['10 minutes', 'At least 30 minutes', 'Two hours', 'One hour'], a: 1, e: '«at least thirty minutes every day».' },
      { t: 'tf', q: 'The writer\'s speaking has improved.', a: 0, e: '«my speaking has improved» — верно.' },
      { t: 'tf', q: 'The writer thinks online learning is useless.', a: 1, e: 'Автор считает его «great».' },
      { t: 'mc', q: 'What works best, in the writer\'s opinion?', o: ['Only books', 'Online learning with real conversation practice', 'Only school classes', 'Only videos'], a: 1, e: '«it works best together with real conversation practice».' },
    ],
  }],
  logic: [{
    slug: 'logic-2',
    title: 'Logic: условия и выводы',
    summary: 'Логические выводы из простых условий.',
    theory: `## Подсказки
- Сначала выпишите, что **точно известно**.
- «If A, then B» не значит «if B, then A».`,
    examples: [],
    items: [
      { q: 'All birds have wings. A penguin is a bird. What follows?', o: ['A penguin has wings', 'A penguin can fly', 'A penguin is big', 'A penguin lives in Africa'], a: 0, e: 'Все птицы имеют крылья, пингвин — птица, значит у него есть крылья.' },
      { q: 'What comes next? 1, 4, 9, 16, ___', o: ['20', '24', '25', '36'], a: 2, e: 'Это квадраты чисел: 5² = 25.' },
      { q: 'Anna arrived before Ben. Ben arrived before Carl. Who arrived last?', o: ['Anna', 'Ben', 'Carl', 'We don\'t know'], a: 2, e: 'Порядок: Anna, Ben, Carl — последний Carl.' },
      { q: 'If it rains, I take an umbrella. I did not take an umbrella. What can we say?', o: ['It rained', 'It probably did not rain', 'I lost it', 'I was late'], a: 1, e: 'Если бы был дождь, зонт был бы взят — значит, дождя, скорее всего, не было.' },
      { q: 'A train leaves at 10:45 and the journey takes 2 hours 30 minutes. When does it arrive?', o: ['12:15', '13:15', '13:30', '12:45'], a: 1, e: '10:45 + 2:30 = 13:15.' },
      { q: 'Tom is twice as old as Kate. Kate is 8. How old is Tom?', o: ['10', '12', '16', '4'], a: 2, e: '8 × 2 = 16.' },
      { q: 'Odd one out: lecture, exam, assignment, hospital', o: ['lecture', 'exam', 'assignment', 'hospital'], a: 3, e: 'Hospital — место, остальные слова связаны с учёбой.' },
      { q: 'Three friends share 21 euros equally for pizza. How much does each person pay?', o: ['5', '6', '7', '8'], a: 2, e: '21 ÷ 3 = 7.' },
    ],
  }],
};
