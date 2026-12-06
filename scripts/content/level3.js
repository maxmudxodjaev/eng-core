// Уровень 3 — Pre-Intermediate (A2+/B1).
export default {
  grammar: [
    {
      slug: 'present-perfect',
      title: 'Present Perfect',
      summary: 'Опыт и результат: связь прошлого с настоящим.',
      theory: `## Форма
**have / has + V3** (третья форма глагола): *I have seen*, *she has finished*. У правильных глаголов V3 = V + -ed, у неправильных её надо учить: eat → eaten, go → gone, write → written.

## Когда использовать
- Опыт в жизни: *Have you ever been to Paris?*
- Результат, важный сейчас: *I have lost my keys.*
- Действие, которое длится до сих пор: *We have lived here for five years.*

## For и since
- **for** + период: for two years, for a long time
- **since** + момент начала: since 2020, since Monday

## Слова-маркеры
ever, never, already, yet, just.

## Present Perfect или Past Simple?
Если указано конкретное время в прошлом (yesterday, in 2019, last week), используем **Past Simple**: *I saw him yesterday.* Present Perfect с такими словами не употребляется.`,
      examples: [
        ['I have never been to Japan.', 'Я никогда не был в Японии.'],
        ['She has worked here since 2018.', 'Она работает здесь с 2018 года.'],
        ['Have you finished your report yet?', 'Ты уже закончил свой отчёт?'],
        ['We bought this car in 2020.', 'Мы купили эту машину в 2020 году.'],
      ],
      bank: [
        ['I {have} never been to Japan.', 'I am never been to Japan.', ['has', 'am', 'did'], 'Present Perfect строится с have / has; с I используем have.', 'Я никогда не был в Японии.'],
        ['She {has lived|\'s lived} in Berlin since 2019.', 'She lives in Berlin since 2019.', ['lives', 'lived', 'is living'], 'С since (с какого момента) действие продолжается до сих пор: has lived.', 'Она живёт в Берлине с 2019 года.'],
        ['We have known each other {for} ten years.', 'We have known each other since ten years.', ['since', 'from', 'ago'], 'Для периода времени (ten years) используем for; since — для момента начала.', 'Мы знакомы десять лет.'],
        ['Have you ever {eaten} sushi?', 'Have you ever ate sushi?', ['ate', 'eat', 'eating'], 'После have нужна третья форма глагола: eaten, а не ate.', 'Ты когда-нибудь ел суши?'],
        ['We {bought} this car in 2020.', 'We have bought this car in 2020.', ['have bought', 'buy', 'are buying'], 'Если названо конкретное время (in 2020), используем Past Simple.', 'Мы купили эту машину в 2020 году.'],
        ['He {hasn\'t|has not} finished his homework yet.', 'He not has finished his homework yet.', ['didn\'t', 'doesn\'t', 'isn\'t'], 'Отрицание в Present Perfect: has not (hasn\'t) + V3.', 'Он ещё не закончил домашнее задание.'],
      ],
    },
    {
      slug: 'will-vs-going-to',
      title: 'Will vs Going to',
      summary: 'Два способа говорить о будущем: планы и решения на месте.',
      theory: `## Going to
Конструкция **am / is / are + going to + глагол** нужна в двух случаях:
- **План или намерение**, которое мы приняли заранее: *We are going to travel to Italy in June.*
- **Прогноз по очевидным признакам**: *Look at those clouds! It is going to rain.*

## Will
**will + глагол** (без to!) используем, когда:
- решаем **в момент речи**: *The phone is ringing. I'll answer it.*
- даём **обещание** или предложение помощи: *I'll call you tomorrow.*
- делаем **предположение** о будущем: *I think it will be sunny.*

## Отрицание и вопрос
- will not = **won't**: *I won't be late.*
- *Will you help me?* / *Are you going to buy it?*

## Типичные ошибки
После will глагол стоит без to: ошибка *will to go*. В going to нужна форма to be: ошибка *I going to read*.`,
      examples: [
        ['I\'m going to study medicine.', 'Я собираюсь изучать медицину.'],
        ['Look out! The cup is going to fall.', 'Осторожно! Чашка сейчас упадёт.'],
        ['OK, I\'ll take the blue one.', 'Хорошо, я возьму синий.'],
        ['I think she will pass the exam.', 'Думаю, она сдаст экзамен.'],
      ],
      bank: [
        ['Look at the black clouds! It {is going to} rain.', 'Look at the black clouds! It is going rain.', ['is going', 'goes to', 'will to'], 'Прогноз по признакам: is going to + глагол; слово to пропускать нельзя.', 'Посмотри на чёрные тучи! Сейчас пойдёт дождь.'],
        ['"The phone is ringing!" "OK, I {will|\'ll} answer it."', '"The phone is ringing!" "OK, I will to answer it."', ['am going', 'is going', 'answering'], 'Решение в момент речи выражаем с помощью will; после will глагол стоит без to.', '«Телефон звонит!» — «Хорошо, я отвечу».'],
        ['Next summer we {are going to|\'re going to} travel to Italy. We have already booked the hotel.', 'Next summer we are going travel to Italy. We have already booked the hotel.', ['are go to', 'will going to', 'going to'], 'У нас уже есть план (отель забронирован), поэтому нужна конструкция are going to.', 'Следующим летом мы поедем в Италию. Мы уже забронировали гостиницу.'],
        ['What {are you going to} do tonight?', 'What you are going to do tonight?', ['you going to', 'do you going to', 'will you to'], 'В вопросе am / is / are идёт перед подлежащим: are you going to.', 'Что ты собираешься делать сегодня вечером?'],
        ['I promise I {will|\'ll} call you tomorrow.', 'I promise I will to call you tomorrow.', ['am going', 'calling', 'did'], 'Обещание выражаем с will, а после него глагол без to.', 'Обещаю, что позвоню тебе завтра.'],
        ['I think it {won\'t|will not} rain tomorrow.', 'I think it not will rain tomorrow.', ['isn\'t', 'not', 'don\'t'], 'Отрицание от will — will not (won\'t) перед основным глаголом.', 'Думаю, завтра дождя не будет.'],
      ],
    },
  ],
  vocab: {
    title: 'Pre-Intermediate: работа, технологии, мнения',
    summary: '30 слов для разговора о карьере, окружающей среде и общении.',
    theory: `## Как учить слова
- Выписывайте слова с предлогами и примерами: *an opinion about*, *advice on*.
- Старайтесь использовать новое слово в своём предложении в течение дня.
- Обращайте внимание на ударение: оно указано в транскрипции знаком ˈ.

Полный словарь уровня — в разделе **Vocabulary**.`,
    words: [
      ['experience', 'опыт', '/ɪkˈspɪəriəns/', 'noun', 'She has a lot of experience in teaching.'],
      ['journey', 'путешествие, поездка', '/ˈdʒɜːni/', 'noun', 'The journey took six hours.'],
      ['adventure', 'приключение', '/ədˈventʃə/', 'noun', 'Our trip to the jungle was a real adventure.'],
      ['decision', 'решение', '/dɪˈsɪʒn/', 'noun', 'It was a difficult decision.'],
      ['plan', 'план', '/plæn/', 'noun', 'We made a plan for the weekend.'],
      ['schedule', 'расписание, график', '/ˈʃedjuːl/', 'noun', 'My schedule is full this week.'],
      ['deadline', 'крайний срок', '/ˈdedlaɪn/', 'noun', 'The deadline for the project is Friday.'],
      ['colleague', 'коллега', '/ˈkɒliːɡ/', 'noun', 'My colleague helped me with the report.'],
      ['salary', 'зарплата', '/ˈsæləri/', 'noun', 'He gets a good salary.'],
      ['career', 'карьера', '/kəˈrɪə/', 'noun', 'She started her career as a nurse.'],
      ['customer', 'клиент, покупатель', '/ˈkʌstəmə/', 'noun', 'The customer asked for a refund.'],
      ['advice', 'совет', '/ədˈvaɪs/', 'noun', 'Thank you for your advice.'],
      ['opinion', 'мнение', '/əˈpɪnjən/', 'noun', 'In my opinion, the film is too long.'],
      ['environment', 'окружающая среда', '/ɪnˈvaɪrənmənt/', 'noun', 'We must protect the environment.'],
      ['pollution', 'загрязнение', '/pəˈluːʃn/', 'noun', 'Air pollution is a problem in big cities.'],
      ['recycle', 'перерабатывать (отходы)', '/ˌriːˈsaɪkl/', 'verb', 'We recycle paper and glass.'],
      ['electricity', 'электричество', '/ɪˌlekˈtrɪsəti/', 'noun', 'The electricity went off last night.'],
      ['technology', 'технологии', '/tekˈnɒlədʒi/', 'noun', 'New technology changes our lives.'],
      ['internet', 'интернет', '/ˈɪntənet/', 'noun', 'The internet is very slow today.'],
      ['download', 'скачивать', '/ˌdaʊnˈləʊd/', 'verb', 'You can download the app for free.'],
      ['borrow', 'брать взаймы', '/ˈbɒrəʊ/', 'verb', 'Can I borrow your pen?'],
      ['lend', 'одалживать (кому-то)', '/lend/', 'verb', 'Could you lend me some money?'],
      ['improve', 'улучшать', '/ɪmˈpruːv/', 'verb', 'I want to improve my English.'],
      ['suggest', 'предлагать (идею)', '/səˈdʒest/', 'verb', 'I suggest taking a taxi.'],
      ['explain', 'объяснять', '/ɪkˈspleɪn/', 'verb', 'Can you explain this rule to me?'],
      ['manage', 'справляться; управлять', '/ˈmænɪdʒ/', 'verb', 'She manages a small team.'],
      ['nervous', 'нервничающий', '/ˈnɜːvəs/', 'adjective', 'I feel nervous before exams.'],
      ['confident', 'уверенный', '/ˈkɒnfɪdənt/', 'adjective', 'He is confident that he will win.'],
      ['polite', 'вежливый', '/pəˈlaɪt/', 'adjective', 'The waiter was very polite.'],
      ['reliable', 'надёжный', '/rɪˈlaɪəbl/', 'adjective', 'This car is cheap and reliable.'],
    ],
  },
  reading: {
    title: 'Reading: A New Life in Dublin',
    summary: 'Текст о человеке, переехавшем в другую страну, и вопросы к нему.',
    theory: `## Как читать
- Прочитайте текст один раз без остановок, чтобы понять общую идею.
- Обращайте внимание на Present Perfect: он показывает опыт и то, что длится до сих пор.
- Слова for и since подсказывают, как долго что-то происходит.
- Для True/False сверяйте каждое слово утверждения с текстом: числа, время, имена.`,
    examples: [['He has lived in Dublin for three years.', 'Он живёт в Дублине три года.']],
    passage: `Daniel is a 28-year-old software developer from Poland. He has lived in Dublin for three years, and he works for a small technology company in the city centre. When he arrived, his English wasn't very good, and he felt nervous in meetings. Since then he has attended an evening English course twice a week, and now he is much more confident. Daniel has made many friends in Ireland, but he hasn't seen his family for a long time. He misses them a lot, so he has already bought a plane ticket to Poland for next month. He has never been to the west of Ireland, but he has planned a trip there with his colleagues in spring. They are going to hire a car and drive along the coast for four days. Daniel has heard that the views are amazing. He hopes the weather will be good, because he wants to take a lot of photos. His mother has asked him to bring some Irish chocolate to Poland!`,
    questions: [
      { t: 'mc', q: 'What does Daniel do?', o: ['He is a teacher', 'He is a software developer', 'He is a driver', 'He is a student'], a: 1, e: '«Daniel is a 28-year-old software developer».' },
      { t: 'mc', q: 'How long has Daniel lived in Dublin?', o: ['For one year', 'For two years', 'For three years', 'For five years'], a: 2, e: '«He has lived in Dublin for three years».' },
      { t: 'tf', q: 'Daniel felt nervous in meetings when he arrived.', a: 0, e: '«he felt nervous in meetings» — верно.' },
      { t: 'mc', q: 'How often does Daniel go to his English course?', o: ['Every day', 'Once a week', 'Twice a week', 'Three times a week'], a: 2, e: '«an evening English course twice a week».' },
      { t: 'tf', q: 'Daniel has already bought a ticket to Poland.', a: 0, e: '«he has already bought a plane ticket to Poland» — верно.' },
      { t: 'mc', q: 'Who is Daniel going to travel with in spring?', o: ['His mother', 'His colleagues', 'His classmates', 'Nobody, he is going alone'], a: 1, e: '«a trip there with his colleagues in spring».' },
      { t: 'tf', q: 'Daniel has been to the west of Ireland many times.', a: 1, e: '«He has never been to the west of Ireland» — он там ни разу не был.' },
      { t: 'mc', q: 'What does Daniel\'s mother want him to bring?', o: ['Photos', 'A plane ticket', 'Irish chocolate', 'A new phone'], a: 2, e: '«bring some Irish chocolate to Poland».' },
    ],
  },
  logic: {
    title: 'Logic: рассуждения и задачи',
    summary: 'Последовательности, дедукция, время, возраст и проценты.',
    theory: `## Как решать
- Если в задаче несколько людей и признаков, выписывайте таблицу и вычёркивайте невозможное.
- В задачах на возраст вводите шаги: сначала самый младший, потом остальные.
- Для процентов: 25% — это одна четвёртая часть.
- Для времени прибавляйте часы и минуты по отдельности: 2:45 + 1 час = 3:45.`,
    examples: [['Ann has a cat or a dog. She is allergic to fur. Which pet does she have?', 'У Анны не может быть ни кошки, ни собаки (аллергия на шерсть).']],
    items: [
      { q: 'What comes next? 3, 6, 12, 24, ___', o: ['30', '36', '48', '27'], a: 2, e: 'Каждое число умножается на 2: 24 × 2 = 48.' },
      { q: 'Odd one out: manager, colleague, customer, schedule', o: ['manager', 'colleague', 'customer', 'schedule'], a: 3, e: 'Schedule — это предмет, остальные слова обозначают людей.' },
      { q: 'Anna, Ben and Cara each have a different pet: a cat, a dog and a fish. Anna is allergic to fur. Ben does not have a dog. Who has the dog?', o: ['Anna', 'Ben', 'Cara', 'We cannot tell'], a: 2, e: 'Anna — рыба (аллергия на шерсть). Ben — не собака, значит кошка. Собака у Cara.' },
      { q: 'A meeting starts at 2:45 p.m. and lasts 90 minutes. When does it finish?', o: ['3:45 p.m.', '4:15 p.m.', '4:30 p.m.', '4:45 p.m.'], a: 1, e: '90 минут = 1 час 30 минут. 2:45 + 1:30 = 4:15.' },
      { q: 'Mark is 3 years older than Lisa. Lisa is twice as old as Ben. Ben is 6. How old is Mark?', o: ['12', '15', '18', '9'], a: 1, e: 'Ben = 6, Lisa = 12, Mark = 12 + 3 = 15.' },
      { q: 'A shirt costs 40 euros. In a sale it is 25% cheaper. What is the new price?', o: ['25 euros', '30 euros', '32 euros', '35 euros'], a: 1, e: '25% от 40 = 10, значит 40 − 10 = 30.' },
      { q: 'All pilots are brave. John is a pilot. What is true?', o: ['John is brave.', 'John is not brave.', 'Some pilots are not brave.', 'John is a doctor.'], a: 0, e: 'Все пилоты смелые, Джон пилот — значит, он смелый.' },
      { q: 'Sam finished before Jack. Jack finished before Lily. Mia finished before Sam. Who finished second?', o: ['Mia', 'Sam', 'Jack', 'Lily'], a: 1, e: 'Порядок: Mia, Sam, Jack, Lily. Вторым был Sam.' },
    ],
  },
};
