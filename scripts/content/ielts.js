// IELTS — практика Reading / Listening / Writing / Speaking.
export default {
  reading: [
    {
      slug: 'urban-beekeeping',
      title: 'Reading: The Rise of Urban Beekeeping',
      summary: 'Академический текст и задания True / False / Not Given и Multiple Choice.',
      theory: `## Стратегия: True / False / Not Given
- Сначала прочитайте вопросы, потом текст: так вы знаете, что искать.
- **True** — текст говорит то же самое другими словами (синонимы!).
- **False** — текст прямо противоречит утверждению.
- **Not Given** — в тексте нет информации, даже если вы «знаете» ответ из жизни.
- Следите за словами-ограничителями: *all, only, always, never, most*.
- Вопросы идут в том же порядке, что и информация в тексте.
- Не тратьте больше 20 минут на один текст.`,
      examples: [],
      tfng: true,
      passage: `In the past two decades, beekeeping has moved from the countryside into the heart of the world's major cities. London, Paris and New York now host thousands of rooftop hives, many of them on the roofs of hotels, offices and department stores. The trend began in the early 2000s, when alarming reports of collapsing honeybee colonies on farmland prompted environmental groups to encourage city dwellers to keep bees. Supporters argued that urban areas, with their parks, gardens and street trees, could offer a safe refuge from the pesticides used in intensive agriculture.

Research appears to support this view, at least in part. A study carried out in several British cities found that bees living in towns often had access to a wider variety of flowering plants than those in arable regions, where huge fields of a single crop dominate the landscape. Because gardeners tend to plant different species that bloom at different times, urban bees can find food from early spring until late autumn. As a result, some city hives produce more honey per colony than rural ones.

However, the boom has not been welcomed by everyone. In 2019, a team of ecologists warned that the sheer number of honeybees in some cities was beginning to threaten wild pollinators such as bumblebees and solitary bees. Honeybees and wild species compete for the same nectar and pollen, and when thousands of managed colonies are introduced into a limited area, the wild insects can lose out. The researchers did not suggest that beekeeping should be banned, but they argued that city councils should monitor the number of hives and encourage the planting of more flowers.

Beekeepers themselves point out that their hobby has benefits that go beyond honey. Many schools now run beekeeping clubs, which, according to teachers, help children to understand how food is produced and why insects matter. Meanwhile, some companies have begun to install hives as part of their sustainability programmes, although critics describe such schemes as little more than public relations exercises. The debate is likely to continue, and scientists agree that more long-term data is needed before firm conclusions can be drawn.`,
      questions: [
        { t: 'tf', q: 'Rooftop beekeeping in cities became popular from the early 2000s.', a: 0, e: 'В тексте: «The trend began in the early 2000s». Утверждение верно.' },
        { t: 'tf', q: 'Reports about problems with bees on farms encouraged people in cities to keep bees.', a: 0, e: '«alarming reports of collapsing honeybee colonies on farmland prompted environmental groups to encourage city dwellers to keep bees» — это True.' },
        { t: 'tf', q: 'Urban bees can only find enough food during the summer months.', a: 1, e: 'Текст говорит: «urban bees can find food from early spring until late autumn» — то есть не только летом. False.' },
        { t: 'tf', q: 'Honey produced in cities is usually sold at a higher price than rural honey.', a: 2, e: 'О цене мёда в тексте ничего нет. Not Given.' },
        { t: 'tf', q: 'The ecologists in 2019 recommended a ban on beekeeping in cities.', a: 1, e: '«The researchers did not suggest that beekeeping should be banned» — прямое противоречие. False.' },
        { t: 'tf', q: 'There are more wild bumblebees in London than in Paris.', a: 2, e: 'Сравнения численности шмелей в Лондоне и Париже в тексте нет. Not Given.' },
        { t: 'mc', q: 'According to the study of British cities, town bees benefit from', o: ['a wider choice of flowering plants', 'fewer wild insects nearby', 'warmer weather all year', 'less competition from other bees'], a: 0, e: '«had access to a wider variety of flowering plants than those in arable regions».' },
        { t: 'mc', q: 'What was the main concern of the ecologists?', o: ['Honey from cities might be unsafe to eat.', 'Managed honeybees might harm wild pollinators.', 'Beekeepers were not trained well enough.', 'Flowers in cities were disappearing.'], a: 1, e: '«the sheer number of honeybees ... was beginning to threaten wild pollinators».' },
        { t: 'mc', q: 'Some critics describe company hive schemes as', o: ['a serious scientific project', 'an effective way to save bees', 'mainly a form of public relations', 'too expensive for most businesses'], a: 2, e: '«little more than public relations exercises» — то есть в основном PR.' },
        { t: 'mc', q: 'What do scientists agree on in the final paragraph?', o: ['Urban beekeeping should continue unchanged.', 'Companies should stop installing hives.', 'Schools should teach more about insects.', 'More long-term data is required.'], a: 3, e: '«scientists agree that more long-term data is needed before firm conclusions can be drawn».' },
      ],
    },
    {
      slug: 'teenage-sleep',
      title: 'Reading: Sleep and the Teenage Brain',
      summary: 'Текст о биологических часах подростков: True / False / Not Given и Multiple Choice.',
      theory: `## Стратегия: Multiple Choice и поиск ключевых слов
- Подчеркните в вопросе **ключевые слова** (имена, числа, даты) и найдите их в тексте.
- Правильный ответ почти всегда **перефразирует** текст, а не копирует его.
- Неверные варианты часто содержат слова из текста, но меняют смысл — будьте внимательны.
- Читайте предложение до и после найденного места: ответ может быть рядом.
- Не опирайтесь на личное мнение — только на текст.
- Если не уверены, исключите явно неверные варианты и выберите лучший из оставшихся.`,
      examples: [],
      tfng: true,
      passage: `For decades, parents and teachers have complained that teenagers are lazy because they struggle to get out of bed in the morning. Sleep researchers now suggest that the explanation is largely biological. During puberty, the body's internal clock shifts, so that adolescents begin to produce the hormone melatonin, which makes us feel sleepy, around two hours later than children or adults do. A fifteen-year-old who is asked to fall asleep at ten o'clock may simply not feel tired yet.

This shift would matter less if schools started later. In many countries, however, lessons begin at around eight o'clock or even earlier, which means that teenagers must wake up at a time when their bodies still expect to be asleep. Studies suggest that most adolescents need between eight and ten hours of sleep each night, yet surveys in several nations show that the majority get considerably less. Chronic sleep shortage has been linked to poor concentration, low mood and an increased risk of accidents among young drivers.

Some schools have responded by changing their timetables. In 2016, a group of schools in Seattle in the United States moved the start of the school day from 7.50 am to 8.45 am. Researchers from a local university compared students' results before and after the change and found that they slept, on average, 34 minutes longer each night. Their grades improved, and fewer students arrived late. A larger experiment in the United Kingdom reported smaller benefits, but the organisers admitted that not all participating schools had followed the new schedule strictly.

Not everyone is persuaded. Critics argue that later finishing times would interfere with sports training and part-time jobs, and that working parents would struggle to organise childcare for younger siblings. Others believe that teenagers should simply learn to go to bed earlier and limit the use of phones in the evening. Sleep scientists respond that while good habits are useful, they cannot override the biology of the adolescent brain.`,
      questions: [
        { t: 'tf', q: 'Changes in the body during puberty affect when teenagers feel sleepy.', a: 0, e: '«During puberty, the body\'s internal clock shifts» — мелатонин вырабатывается позже. True.' },
        { t: 'tf', q: 'Teenagers start producing melatonin earlier in the evening than adults do.', a: 1, e: 'Текст: «around two hours later than children or adults» — позже, а не раньше. False.' },
        { t: 'tf', q: 'Teenagers who use their phones at night sleep less than those who do not.', a: 2, e: 'Телефоны упоминаются только как мнение критиков; данных об их влиянии на длительность сна нет. Not Given.' },
        { t: 'tf', q: 'Fewer students were late for school after the Seattle schools changed their start time.', a: 0, e: '«Their grades improved, and fewer students arrived late». True.' },
        { t: 'tf', q: 'The experiment in the United Kingdom showed bigger benefits than the one in Seattle.', a: 1, e: '«reported smaller benefits» — меньше, а не больше. False.' },
        { t: 'tf', q: 'Teenage boys need more sleep than teenage girls.', a: 2, e: 'Сравнения потребности в сне у мальчиков и девочек в тексте нет. Not Given.' },
        { t: 'mc', q: 'According to the passage, why do many teenagers get too little sleep?', o: ['They spend too much time studying.', 'Their lessons start when their bodies still expect sleep.', 'They are lazier than previous generations.', 'Their parents do not enforce a bedtime.'], a: 1, e: '«teenagers must wake up at a time when their bodies still expect to be asleep».' },
        { t: 'mc', q: 'What did the Seattle researchers find?', o: ['Students slept about half an hour more each night.', 'Students lost interest in sport.', 'Students needed fewer hours of sleep.', 'Students\' exam results became worse.'], a: 0, e: '«slept, on average, 34 minutes longer each night» — около получаса.' },
        { t: 'mc', q: 'What is the main objection raised by critics of later school hours?', o: ['Teachers would earn less money.', 'Students would sleep too much.', 'Evening activities and family arrangements would be disrupted.', 'Younger children would start school earlier.'], a: 2, e: '«would interfere with sports training and part-time jobs» и проблемы с присмотром за младшими детьми.' },
        { t: 'mc', q: 'How do sleep scientists respond to the idea that teenagers should go to bed earlier?', o: ['They say it is the only solution.', 'They say good habits help but cannot change biology.', 'They say phones are the main problem.', 'They say it works better for younger children.'], a: 1, e: '«while good habits are useful, they cannot override the biology of the adolescent brain».' },
      ],
    },
  ],

  listening: [
    {
      slug: 'leisure-centre-enquiry',
      title: 'Listening: Swimming Course Enquiry',
      summary: 'Телефонный разговор: детали, цены, время и даты.',
      theory: `## Стратегия: Listening, Section 1
- Перед записью **прочитайте вопросы** и подумайте, какой тип информации нужен: число, время, место.
- Говорящие часто **исправляют себя**: «seven... no, sorry, seven fifteen». Верен последний вариант.
- Следите за словами-сигналами: *however, actually, but, instead*.
- Числа и даты слышатся похоже (*thirteen / thirty*) — слушайте ударение.
- Ответы идут по порядку записи.
- Если пропустили ответ, не зависайте на нём — переходите к следующему вопросу.
- Проверьте формат ответа: единицы измерения, валюту, день недели и месяц.`,
      examples: [],
      script: `Receptionist: Good morning, Riverside Leisure Centre, Maria speaking. How can I help?
Caller: Hi, I'm calling about the swimming lessons for adults. I saw an advert in the local paper.
Receptionist: Of course. We run beginner courses on Tuesday and Thursday evenings, but I think you'd prefer a weekend class, wouldn't you?
Caller: Yes, I'd much rather learn at the weekend, if that's possible.
Receptionist: Let me check. Yes, there's a Saturday class at ten thirty, and it runs for eight weeks. The next course starts on the fourteenth of March.
Caller: And how much does it cost?
Receptionist: It's ninety-six pounds for the whole course, but if you're a member of the centre, you get a twenty per cent discount.
Caller: I'm not a member. How much is membership?
Receptionist: Thirty-five pounds a month, or three hundred and fifty pounds for a year. Honestly, if you're planning to use the gym as well, the yearly option is better value.
Caller: I think I'll just do the course for now. Do I need to bring anything?
Receptionist: Just a swimming costume, a towel and a padlock for the locker. Goggles are optional, but we sell them in the shop for six pounds.
Caller: Great. And where do I park? I'll be coming by car.
Receptionist: The main car park is behind the building, and it's free at weekends. If it's full, there's another one opposite the library on Mill Lane.
Caller: Perfect. Can I book over the phone?
Receptionist: Yes, I just need your name and a contact number. You'll get an email to confirm, and you pay at reception on your first day.
Caller: That's fine. My name's Daniel Foster.
Receptionist: Lovely, Daniel. We'll see you on the fourteenth.`,
      questions: [
        { q: 'What time does the Saturday swimming class start?', o: ['9.30', '10.00', '10.30', '11.30'], a: 2, e: 'В записи: «a Saturday class at ten thirty» — 10.30.' },
        { q: 'When does the next course begin?', o: ['4 March', '14 March', '24 March', '14 April'], a: 1, e: '«starts on the fourteenth of March».' },
        { q: 'How much does the course cost for a non-member?', o: ['£76', '£86', '£96', '£106'], a: 2, e: '«ninety-six pounds for the whole course».' },
        { q: 'What discount do members receive on the course?', o: ['10 per cent', '15 per cent', '20 per cent', '25 per cent'], a: 2, e: '«you get a twenty per cent discount».' },
        { q: 'How much is a year of membership?', o: ['£35', '£96', '£305', '£350'], a: 3, e: '«three hundred and fifty pounds for a year» — £350. £35 — это месяц.' },
        { q: 'How much do goggles cost in the shop?', o: ['£4', '£6', '£16', '£60'], a: 1, e: '«we sell them in the shop for six pounds».' },
        { q: 'If the main car park is full, where can the caller park?', o: ['Behind the gym', 'Outside the shop', 'Opposite the library', 'On the main road'], a: 2, e: '«another one opposite the library on Mill Lane».' },
        { q: 'When does the caller pay for the course?', o: ['By phone when booking', 'By email confirmation', 'At reception on the first day', 'Online before the course'], a: 2, e: '«you pay at reception on your first day».' },
      ],
    },
    {
      slug: 'maritime-museum-tour',
      title: 'Listening: Maritime Museum Tour',
      summary: 'Монолог гида: факты, маршрут, время и цены.',
      theory: `## Стратегия: Listening, Section 2 (монолог)
- Запись — это обычно описание места или мероприятия. Следите за **маршрутом**: *first, then, after that, finally*.
- Варианты ответов в вопросах часто упоминаются все, но только один подходит — слушайте до конца фразы.
- Обращайте внимание на предупреждения и изменения: *unfortunately, today, instead*.
- Числа: цены, годы, количество — записывайте сразу цифрами.
- Парафраз: в записи *warehouse for tea and spices*, в вопросе может быть *a storage building*.
- Не переживайте, если не поняли слово: смысл фразы обычно ясен из контекста.`,
      examples: [],
      script: `Guide: Good afternoon, everyone, and welcome to the Harbour Maritime Museum. My name's Helen, and I'll be your guide for the next ninety minutes. Before we start, a few practical points. The museum was founded in 1962 in what used to be a warehouse for tea and spices, and it now holds over twelve thousand objects. Please don't use flash photography in any of the galleries, although you're welcome to take pictures without it.
We'll begin on the ground floor in the Navigation Gallery, where you can see old compasses, maps and a replica of the ship's wheel from the Katherine, a trading vessel that sailed between Liverpool and Boston in the 1840s. Then we'll go up to the first floor to see the exhibition on shipwrecks, which is our most popular display. Children usually love the diving bell, so if you've brought younger ones, let them have a go.
Unfortunately, the main lift is out of order today, but there's a smaller lift in the Atlantic Wing, so if anyone can't manage the stairs, just let me know and I'll show you the way.
At half past three, we'll take a short break in the café on the second floor. It has a lovely view of the harbour, and a pot of tea costs three pounds fifty. After that, we'll visit the final room, which is the restoration workshop. Volunteers work there on Wednesdays and Fridays, so you might see them repairing a small wooden boat.
Finally, the gift shop closes at five, so if you want souvenirs, you should go straight there after the tour. Right, the tour starts in two minutes, so please follow me.`,
      questions: [
        { q: 'When was the museum founded?', o: ['1926', '1962', '1972', '1840'], a: 1, e: '«The museum was founded in 1962».' },
        { q: 'What was the museum building originally used for?', o: ['Storing tea and spices', 'Building ships', 'Repairing boats', 'Selling fish'], a: 0, e: '«a warehouse for tea and spices».' },
        { q: 'Which route did the ship Katherine sail?', o: ['London to New York', 'Liverpool to Boston', 'Bristol to Boston', 'Liverpool to New York'], a: 1, e: '«sailed between Liverpool and Boston in the 1840s».' },
        { q: 'Which exhibition is the most popular?', o: ['Navigation', 'The restoration workshop', 'Shipwrecks', 'The Atlantic Wing'], a: 2, e: '«the exhibition on shipwrecks, which is our most popular display».' },
        { q: 'Where is the lift that visitors can use today?', o: ['Ground floor café', 'Navigation Gallery', 'Gift shop', 'Atlantic Wing'], a: 3, e: '«the main lift is out of order today, but there\'s a smaller lift in the Atlantic Wing».' },
        { q: 'What time is the break in the café?', o: ['2.30', '3.00', '3.30', '4.30'], a: 2, e: '«At half past three» — 3.30.' },
        { q: 'How much does a pot of tea cost?', o: ['£2.50', '£3.15', '£3.50', '£5.30'], a: 2, e: '«three pounds fifty» — £3.50.' },
        { q: 'On which days do volunteers work in the restoration workshop?', o: ['Mondays and Thursdays', 'Tuesdays and Fridays', 'Wednesdays and Fridays', 'Wednesdays and Saturdays'], a: 2, e: '«Volunteers work there on Wednesdays and Fridays».' },
      ],
    },
  ],

  writing: [
    {
      title: 'Task 1: Household Internet Use',
      part: 'Task 1',
      prompt: `The table below shows the percentage of households with internet access in four countries in 2000, 2010 and 2020.

Country | 2000 | 2010 | 2020
Norway | 52% | 90% | 98%
Brazil | 5% | 40% | 83%
India | 1% | 8% | 50%
Japan | 35% | 78% | 93%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.`,
      min_words: 150,
      tips: `- Начните с общего вывода: во всех странах доля домохозяйств выросла.
- Выделите самый высокий и самый резкий рост (Индия и Бразилия).
- Не описывайте каждую цифру — группируйте данные и сравнивайте.
- Используйте разные глаголы: *rose, increased, climbed, surged*.
- Не давайте личных мнений и причин — только данные.`,
    },
    {
      title: 'Task 1: Transport to Work',
      part: 'Task 1',
      prompt: `The table below shows how employees in one city travelled to work in 1990, 2005 and 2020.

Method | 1990 | 2005 | 2020
Car | 62% | 55% | 38%
Bus | 20% | 22% | 18%
Bicycle | 6% | 9% | 21%
Walking | 12% | 14% | 23%

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.`,
      min_words: 150,
      tips: `- В первом абзаце перефразируйте задание, не копируя его дословно.
- Во втором абзаце — общий обзор: машина потеряла лидерство, велосипед и ходьба выросли.
- Сравните начальную и конечную точки для каждой категории.
- Следите за временем глаголов: даты в прошлом — Past Simple.
- Оставьте 2-3 минуты на проверку цифр и грамматики.`,
    },
    {
      title: 'Task 2: Working from Home',
      part: 'Task 2',
      prompt: `Some people believe that working from home is better for both employees and companies than working in an office. To what extent do you agree or disagree?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.`,
      min_words: 250,
      tips: `- Чётко выразите позицию во введении и держите её до конца.
- Структура: введение, 2 абзаца аргументов, заключение.
- Каждый аргумент подкрепляйте примером или объяснением.
- Используйте связки: *Moreover, However, As a result*.
- Оставьте 3-5 минут на проверку ошибок.`,
    },
    {
      title: 'Task 2: Children and Technology',
      part: 'Task 2',
      prompt: `Some people think that children should start using computers and tablets at school from a very young age. Others believe that young children should spend more time on traditional activities such as reading and playing outdoors.

Discuss both views and give your own opinion.`,
      min_words: 250,
      tips: `- Раскройте оба мнения в отдельных абзацах — по 1-2 аргумента на каждое.
- Своё мнение чётко обозначьте во введении и заключении.
- Избегайте общих фраз: приводите конкретные примеры.
- Используйте разнообразные структуры: *While some argue that..., others claim...*
- Следите за объёмом: не меньше 250 слов.`,
    },
  ],

  speaking: [
    {
      title: 'Part 1: Hometown',
      part: 'Part 1',
      prompt: `Where is your hometown?
What do you like most about it?
Has your hometown changed much in recent years?
Would you like to live there in the future?`,
      tips: `- Отвечайте развёрнуто: 2-3 предложения, а не «Yes / No».
- Добавляйте причину или пример: *because..., for example...*
- Говорите естественно, без заученных фраз.
- Если не поняли вопрос, вежливо переспросите.`,
    },
    {
      title: 'Part 1: Free Time',
      part: 'Part 1',
      prompt: `What do you usually do in your free time?
Do you prefer spending time alone or with others?
Has the way you spend your free time changed since you were a child?
Is there a hobby you would like to try?`,
      tips: `- Используйте разные времена: *I usually..., when I was a child I used to...*
- Не бойтесь паузы на размышление: *Well, let me think...*
- Расширяйте ответ деталями.
- Следите за произношением и интонацией.`,
    },
    {
      title: 'Part 2: A Teacher Who Influenced You',
      part: 'Part 2',
      prompt: `Describe a teacher who has influenced you.
You should say:
who this teacher was
what subject he or she taught
what he or she was like as a person
and explain how this teacher influenced you.`,
      tips: `- У вас 1 минута на подготовку: запишите ключевые слова, а не целые предложения.
- Говорите 1-2 минуты, пройдитесь по всем пунктам карточки.
- Используйте рассказ в прошедшем времени и яркие детали.
- Закончите итоговой фразой, чтобы не обрываться на полуслове.`,
    },
    {
      title: 'Part 2: A Memorable Journey',
      part: 'Part 2',
      prompt: `Describe a journey that you remember well.
You should say:
where you went
who you went with
what happened during the journey
and explain why you remember it so well.`,
      tips: `- Структура: когда и куда, с кем, события, итог и эмоции.
- Используйте Past Simple и Past Continuous: *we were driving when...*
- Добавьте чувства и впечатления: *I was thrilled / exhausted*.
- Если забыли слово, перефразируйте и продолжайте говорить.`,
    },
    {
      title: 'Part 3: Education and Teachers',
      part: 'Part 3',
      prompt: `What qualities make a good teacher?
Do you think teachers are as respected today as they were in the past?
How might technology change the role of teachers in the future?
Should students have a say in what they learn at school?`,
      tips: `- Здесь нужны абстрактные рассуждения: давайте мнение и аргументы.
- Используйте фразы: *In my opinion..., It depends on..., On the other hand...*
- Сравнивайте прошлое и настоящее.
- Отвечайте на 4-6 предложений, не ограничиваясь одной мыслью.`,
    },
    {
      title: 'Part 3: Travel and Tourism',
      part: 'Part 3',
      prompt: `Why do so many people enjoy travelling abroad?
What are the negative effects of mass tourism?
Do you think people will travel more or less in the future?
How can travelling help people to understand other cultures?`,
      tips: `- Оценивайте плюсы и минусы: *On the one hand..., on the other hand...*
- Для прогнозов используйте *will, might, are likely to*.
- Приводите примеры из жизни или новостей.
- Если вопрос сложный, начните с *That's an interesting question...* и подумайте.`,
    },
  ],
};
