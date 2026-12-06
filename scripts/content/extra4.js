// Дополнительные темы уровня 4 (Intermediate)
export default {
  grammar: [
    {
      slug: 'past-perfect',
      title: 'Past Perfect',
      summary: 'Действие, которое произошло раньше другого действия в прошлом.',
      theory: `## Когда использовать
Past Perfect показывает, что одно действие в прошлом случилось **раньше** другого: *When I arrived, the film had already started.*

## Как строится
**had + V3** (причастие прошедшего времени): *had finished, had seen, had gone*.

## Отрицание и вопрос
- *I hadn't seen him before.*
- *Had you finished before she came?*

## Маркеры
already, before, by the time, after, until, never … before.

## Совет
Если порядок событий и так ясен из слов *after / before*, часто можно использовать и Past Simple, но Past Perfect делает последовательность однозначной.`,
      examples: [['The film had started when we arrived.', 'Фильм уже начался, когда мы пришли.'], ['She had left before I called.', 'Она ушла до моего звонка.'], ['I hadn\'t seen him before.', 'Я не видел его раньше.'], ['Had you eaten?', 'Ты уже поел?']],
      bank: [
        ['When I arrived, the film {had started}.', 'When I arrived, the film has started.', ['has started', 'have started'], 'Фильм начался раньше моего прихода — Past Perfect: had + V3.', 'Когда я пришёл, фильм уже начался.'],
        ['She {had} already left when I called.', 'She has already left when I called.', ['has', 'have'], 'Для прошлого «до прошлого» используем had.', 'Она уже ушла, когда я позвонил.'],
        ['I {hadn\'t|had not} seen him before that day.', 'I hadn\'t saw him before that day.', ['haven\'t', 'didn\'t had'], 'Отрицание: hadn\'t + V3 (seen).', 'Я не видел его до того дня.'],
        ['{Had} you finished before she came?', 'Did you finished before she came?', ['Did', 'Have'], 'Вопрос в Past Perfect: Had + подлежащее + V3.', 'Ты закончил до того, как она пришла?'],
        ['He was tired because he {had worked} all night.', 'He was tired because he has worked all night.', ['has worked', 'works'], 'Причина произошла раньше — had worked.', 'Он устал, потому что работал всю ночь.'],
        ['After they {had eaten}, they went out.', 'After they have eaten, they went out.', ['have eaten', 'eat'], 'Сначала поели, потом вышли — Past Perfect для первого действия.', 'После того как они поели, они вышли.'],
      ],
    },
    {
      slug: 'question-tags',
      title: 'Question tags',
      summary: 'Короткие вопросы в конце фразы: «…, правда?»',
      theory: `## Что это
Question tag — короткий вопрос в конце утверждения, чтобы проверить информацию или поддержать разговор: *You like coffee, don't you?*

## Правило противоположности
- Утверждение → **отрицательный** tag: *She is a doctor, isn't she?*
- Отрицание → **положительный** tag: *They didn't come, did they?*

## Какой вспомогательный глагол
Берём тот же, что в предложении: is → isn't, can → can't, have (perfect) → haven't. В Present Simple — **do/does**, в Past Simple — **did**.

## Особые случаи
- *I am* → **aren't I?**
- *Let's* → **shall we?**`,
      examples: [['You like tea, don\'t you?', 'Ты любишь чай, да?'], ['He can swim, can\'t he?', 'Он умеет плавать, да?'], ['They didn\'t come, did they?', 'Они не пришли, да?'], ['Let\'s go, shall we?', 'Пойдём, хорошо?']],
      bank: [
        ['You like coffee, {don\'t} you?', 'You like coffee, aren\'t you?', ['aren\'t', 'do'], 'Present Simple в утверждении → don\'t you.', 'Ты любишь кофе, не так ли?'],
        ['She is a doctor, {isn\'t} she?', 'She is a doctor, doesn\'t she?', ['doesn\'t', 'is'], 'С to be повторяем is, добавляя not: isn\'t she.', 'Она врач, да?'],
        ['They didn\'t come, {did} they?', 'They didn\'t come, didn\'t they?', ['didn\'t', 'do'], 'После отрицания — положительный tag: did they.', 'Они не пришли, да?'],
        ['He can swim, {can\'t} he?', 'He can swim, doesn\'t he?', ['doesn\'t', 'isn\'t'], 'Модальный глагол повторяется: can → can\'t he.', 'Он умеет плавать, да?'],
        ['Let\'s go, {shall} we?', 'Let\'s go, don\'t we?', ['don\'t', 'will'], 'После Let\'s используем shall we.', 'Пойдём, хорошо?'],
        ['You have finished, {haven\'t} you?', 'You have finished, don\'t you?', ['don\'t', 'didn\'t'], 'Present Perfect → haven\'t you.', 'Ты закончил, да?'],
      ],
    },
  ],
  vocab: [{
    slug: 'vocabulary-2',
    title: 'Intermediate: медиа, технологии и работа',
    summary: '30 слов о СМИ, технологиях и карьере.',
    theory: `## Тема: медиа и работа
Запоминайте словосочетания: *launch a campaign, cancel a meeting, invest in shares, receive an income*.`,
    words: [
      ['headline', 'заголовок', '/ˈhedlaɪn/', 'noun', 'The headline caught my attention.'],
      ['journalist', 'журналист', '/ˈdʒɜːnəlɪst/', 'noun', 'The journalist interviewed the mayor.'],
      ['broadcast', 'транслировать', '/ˈbrɔːdkɑːst/', 'verb', 'They broadcast the match live.'],
      ['advertisement', 'реклама', '/ədˈvɜːtɪsmənt/', 'noun', 'I saw an advertisement for the new phone.'],
      ['audience', 'аудитория, зрители', '/ˈɔːdiəns/', 'noun', 'The audience applauded loudly.'],
      ['campaign', 'кампания', '/kæmˈpeɪn/', 'noun', 'They launched a campaign against waste.'],
      ['privacy', 'конфиденциальность', '/ˈprɪvəsi/', 'noun', 'Online privacy is very important.'],
      ['software', 'программное обеспечение', '/ˈsɒftweə/', 'noun', 'You need to update the software.'],
      ['device', 'устройство', '/dɪˈvaɪs/', 'noun', 'This device saves energy.'],
      ['network', 'сеть', '/ˈnetwɜːk/', 'noun', 'The network is down again.'],
      ['digital', 'цифровой', '/ˈdɪdʒɪtl/', 'adjective', 'She bought a digital camera.'],
      ['virtual', 'виртуальный', '/ˈvɜːtʃuəl/', 'adjective', 'We had a virtual meeting.'],
      ['invent', 'изобретать', '/ɪnˈvent/', 'verb', 'Scientists invent new materials.'],
      ['invention', 'изобретение', '/ɪnˈvenʃn/', 'noun', 'The wheel was a great invention.'],
      ['develop', 'развивать, разрабатывать', '/dɪˈveləp/', 'verb', 'The company will develop a new app.'],
      ['cancel', 'отменять', '/ˈkænsl/', 'verb', 'They had to cancel the concert.'],
      ['postpone', 'откладывать', '/pəˈspəʊn/', 'verb', 'Let\'s postpone the meeting until Monday.'],
      ['arrange', 'организовывать, договариваться', '/əˈreɪndʒ/', 'verb', 'I will arrange a taxi for you.'],
      ['negotiate', 'вести переговоры', '/nɪˈɡəʊʃieɪt/', 'verb', 'They negotiate the price for hours.'],
      ['recruit', 'нанимать', '/rɪˈkruːt/', 'verb', 'The firm wants to recruit young graduates.'],
      ['promote', 'продвигать, повышать', '/prəˈməʊt/', 'verb', 'She was promoted to manager.'],
      ['resign', 'уходить в отставку', '/rɪˈzaɪn/', 'verb', 'He decided to resign from his job.'],
      ['employee', 'сотрудник', '/ɪmˈplɔɪiː/', 'noun', 'Every employee gets a bonus.'],
      ['employer', 'работодатель', '/ɪmˈplɔɪə/', 'noun', 'My employer offers flexible hours.'],
      ['profit', 'прибыль', '/ˈprɒfɪt/', 'noun', 'The company made a big profit.'],
      ['budget', 'бюджет', '/ˈbʌdʒɪt/', 'noun', 'We have a small budget for travel.'],
      ['invest', 'инвестировать', '/ɪnˈvest/', 'verb', 'He wants to invest in education.'],
      ['income', 'доход', '/ˈɪnkʌm/', 'noun', 'Her income is quite high.'],
      ['artificial', 'искусственный', '/ˌɑːtɪˈfɪʃl/', 'adjective', 'Artificial light is bad for sleep.'],
      ['surveillance', 'наблюдение', '/səˈveɪləns/', 'noun', 'Cameras are used for surveillance.'],
    ],
  }],
  reading: [{
    slug: 'reading-2',
    title: 'Reading: The Rise of Electric Cars',
    summary: 'Почему электромобили становятся всё популярнее.',
    theory: `## Совет
В текстах о тенденциях ищите **цифры и сравнения** (more than, twice as many) — на них часто строятся вопросы.`,
    examples: [],
    passage: `Ten years ago, electric cars were rare. Today they are everywhere. Governments in many countries offer money to people who buy them, and some cities plan to ban petrol cars completely by 2035. The main advantage of electric cars is that they do not produce exhaust fumes, so the air in cities becomes cleaner. They are also quiet and cheaper to run, because electricity costs less than petrol. However, there are still problems. Electric cars are expensive to buy, and in many places there are not enough charging stations. A long journey can be difficult to plan, because charging takes much longer than filling a tank. Engineers are working hard to solve these problems: new batteries can already travel more than 600 kilometres on one charge. Experts believe that in the next decade electric cars will become cheaper than traditional cars, and most people will drive them.`,
    questions: [
      { t: 'mc', q: 'What do some governments give to people who buy electric cars?', o: ['Free petrol', 'Money', 'Free parking only', 'Free repairs'], a: 1, e: '«offer money to people who buy them».' },
      { t: 'mc', q: 'What is the main advantage mentioned?', o: ['They are fast', 'They do not produce exhaust fumes', 'They are big', 'They are easy to park'], a: 1, e: '«they do not produce exhaust fumes».' },
      { t: 'tf', q: 'Electricity costs more than petrol.', a: 1, e: 'Электричество стоит «less than petrol».' },
      { t: 'mc', q: 'What is one problem of electric cars?', o: ['They are noisy', 'There are not enough charging stations', 'They pollute the air', 'They are slow to start'], a: 1, e: '«not enough charging stations».' },
      { t: 'tf', q: 'Charging takes less time than filling a tank.', a: 1, e: 'Зарядка занимает «much longer».' },
      { t: 'mc', q: 'How far can new batteries travel on one charge?', o: ['300 km', '450 km', 'More than 600 km', '1,000 km'], a: 2, e: '«more than 600 kilometres on one charge».' },
      { t: 'tf', q: 'Some cities plan to ban petrol cars.', a: 0, e: '«plan to ban petrol cars completely by 2035» — верно.' },
      { t: 'mc', q: 'What do experts expect in the next decade?', o: ['Electric cars will disappear', 'Electric cars will become cheaper than traditional ones', 'Petrol will be free', 'Charging will be banned'], a: 1, e: '«electric cars will become cheaper than traditional cars».' },
    ],
  }],
  logic: [{
    slug: 'logic-2',
    title: 'Logic: условия и последовательности',
    summary: 'Логические выводы, проценты и закономерности.',
    theory: `## Подсказки
- Проверяйте, **что именно** сказано в условии, а не то, что кажется очевидным.
- Для процентов: 10% от числа = число ÷ 10.`,
    examples: [],
    items: [
      { q: 'All managers attend the weekly meeting. Sarah attends the weekly meeting. Is Sarah definitely a manager?', o: ['Yes', 'No, not necessarily', 'Only on Fridays', 'She is the boss'], a: 1, e: 'На встречу ходят все менеджеры, но не только они — Sarah может быть и не менеджером.' },
      { q: 'What comes next? 3, 6, 12, 24, ___', o: ['30', '36', '48', '60'], a: 2, e: 'Каждое число умножается на 2: 24 × 2 = 48.' },
      { q: 'A shirt costs 40 euros. It is reduced by 25%. What is the new price?', o: ['10', '25', '30', '35'], a: 2, e: '25% от 40 = 10; 40 − 10 = 30.' },
      { q: 'Mia is faster than Jon. Jon is faster than Lee. Kate is slower than Lee. Who is the fastest?', o: ['Mia', 'Jon', 'Lee', 'Kate'], a: 0, e: 'Порядок: Mia > Jon > Lee > Kate.' },
      { q: 'If the alarm rings, everybody leaves the building. Everybody left the building. Did the alarm definitely ring?', o: ['Yes', 'No, not necessarily', 'Yes, twice', 'Only at night'], a: 1, e: 'Из «если А, то Б» не следует «если Б, то А» — люди могли выйти по другой причине.' },
      { q: 'A meeting begins at 14:20 and ends at 16:05. How long is it?', o: ['1 h 35 min', '1 h 45 min', '2 h 5 min', '2 h 15 min'], a: 1, e: 'С 14:20 до 16:05 — 1 час 45 минут.' },
      { q: 'Odd one out: invent, develop, cancel, create', o: ['invent', 'develop', 'cancel', 'create'], a: 2, e: 'Cancel — «отменять», остальные глаголы про создание.' },
      { q: 'Three machines make 3 toys in 3 minutes. How many toys do 6 machines make in 6 minutes?', o: ['6', '12', '18', '36'], a: 1, e: 'Одна машина делает 1 игрушку за 3 минуты; за 6 минут — 2 игрушки; 6 машин → 12.' },
    ],
  }],
};
