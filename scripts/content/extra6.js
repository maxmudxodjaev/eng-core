// Дополнительные темы уровня 6 (Advanced)
export default {
  grammar: [
    {
      slug: 'cleft-sentences',
      title: 'Cleft sentences',
      summary: 'Расщеплённые предложения для акцента: «Это именно…»',
      theory: `## Зачем нужны
Cleft sentences помогают **выделить** главную информацию и звучат естественно в речи и эссе.

## Основные модели
- **It-cleft:** *It was Maria who called me.* / *It was in Paris that we met.*
- **Wh-cleft:** *What I need is a holiday.* / *What surprised me was her answer.*
- **All-cleft:** *All I want is a quiet evening.*

## Нюансы
- После **It is/was + акцент** используем **that / who** (для людей).
- В wh-cleft после *What I did* идёт **was** + глагол: *What I did was call the police.*
- Не используйте *what* вместо *that*: ❌ *It was Maria what called.*`,
      examples: [['What I need is a holiday.', 'Мне нужен именно отпуск.'], ['It was Maria who called me.', 'Это именно Мария позвонила мне.'], ['All I want is peace.', 'Всё, что я хочу, — покой.'], ['It was in Paris that we met.', 'Мы познакомились именно в Париже.']],
      bank: [
        ['{What} I need is a holiday.', 'That I need is a holiday.', ['That', 'Which'], 'Wh-cleft начинается с What: «то, что мне нужно».', 'Мне нужен отпуск.'],
        ['It was Maria {who|that} called me.', 'It was Maria what called me.', ['what', 'whose'], 'После акцентируемого человека — who или that.', 'Это Мария мне позвонила.'],
        ['{All} I want is a quiet evening.', 'All what I want is a quiet evening.', ['Each', 'Whole'], 'All-cleft: All + подлежащее + глагол + is.', 'Всё, что я хочу, — это тихий вечер.'],
        ['It was in Paris {that} we met.', 'It was in Paris what we met.', ['what', 'which'], 'It-cleft с обстоятельством места: that.', 'Мы познакомились именно в Париже.'],
        ['What I did {was} call the police.', 'What I did were call the police.', ['were', 'been'], 'В wh-cleft глагол be согласуется с «What I did» — was.', 'Я позвонил в полицию.'],
        ['It is the quality {that} matters, not the price.', 'It is the quality what matters, not the price.', ['what', 'who'], 'Для предметов в it-cleft — that.', 'Важно именно качество, а не цена.'],
      ],
    },
    {
      slug: 'participle-clauses',
      title: 'Participle clauses',
      summary: 'Причастные обороты: компактные и элегантные предложения.',
      theory: `## Что это
Participle clauses заменяют придаточные предложения и делают речь компактнее.

## Три формы
- **V-ing** (действие одновременно/активное): *Walking down the street, I met a friend.*
- **Having + V3** (действие раньше): *Having finished his work, he went home.*
- **V3** (пассивное значение): *The book written by Orwell is famous.*

## Отрицание
**Not** + причастие: *Not knowing the answer, she stayed silent.*

## Правило
Подлежащее главного предложения должно совпадать с «делателем» причастия: ❌ *Walking down the street, the sun was bright.*`,
      examples: [['Having finished, he left.', 'Закончив, он ушёл.'], ['The man standing there is my uncle.', 'Мужчина, стоящий там, — мой дядя.'], ['Not knowing the answer, she stayed silent.', 'Не зная ответа, она молчала.'], ['Tired, they went to bed.', 'Уставшие, они легли спать.']],
      bank: [
        ['{Having finished} his work, he went home.', 'Having finish his work, he went home.', ['Having finishing', 'Had finishing'], 'Having + V3 показывает действие, завершённое раньше.', 'Закончив работу, он пошёл домой.'],
        ['{Walking} down the street, I met an old friend.', 'Walked down the street, I met an old friend.', ['Walked', 'To walk'], 'Одновременное активное действие — V-ing.', 'Идя по улице, я встретил старого друга.'],
        ['The man {standing} at the door is my uncle.', 'The man stand at the door is my uncle.', ['stand', 'stood'], 'Определительный оборот с активным значением — V-ing.', 'Мужчина, стоящий у двери, — мой дядя.'],
        ['The book {written} by Orwell is famous.', 'The book writing by Orwell is famous.', ['writing', 'wrote'], 'Пассивное значение — причастие V3.', 'Книга, написанная Оруэллом, известна.'],
        ['{Not knowing} the answer, she stayed silent.', 'Knowing not the answer, she stayed silent.', ['No knowing', 'Don\'t knowing'], 'Отрицание в причастном обороте: Not + V-ing.', 'Не зная ответа, она молчала.'],
        ['{Tired} after the trip, they went to bed early.', 'Tiring after the trip, they went to bed early.', ['Tiring', 'Tire'], 'Состояние людей описывает причастие V3 (tired).', 'Уставшие после поездки, они рано легли спать.'],
      ],
    },
  ],
  vocab: [{
    slug: 'vocabulary-2',
    title: 'Advanced: стиль и оттенки смысла',
    summary: '30 слов C1 для точной и выразительной речи.',
    theory: `## Тема: точность выражения
Эти слова делают речь **выразительной**. Учите их с типичными партнёрами: *a tenuous link, a plausible explanation, an intrinsic value, a precarious situation*.`,
    words: [
      ['ephemeral', 'мимолётный', '/ɪˈfemərəl/', 'adjective', 'Fame can be ephemeral.'],
      ['ubiquitous', 'вездесущий', '/juːˈbɪkwɪtəs/', 'adjective', 'Smartphones are ubiquitous today.'],
      ['pervasive', 'всепроникающий', '/pəˈveɪsɪv/', 'adjective', 'There is a pervasive sense of fear.'],
      ['arbitrary', 'произвольный', '/ˈɑːbɪtrəri/', 'adjective', 'The decision seemed arbitrary.'],
      ['fallacy', 'заблуждение, ошибка в рассуждении', '/ˈfæləsi/', 'noun', 'It is a fallacy that money brings happiness.'],
      ['paradigm', 'парадигма', '/ˈpærədaɪm/', 'noun', 'The discovery changed the scientific paradigm.'],
      ['dichotomy', 'дихотомия, разделение', '/daɪˈkɒtəmi/', 'noun', 'There is a dichotomy between theory and practice.'],
      ['plausible', 'правдоподобный', '/ˈplɔːzəbl/', 'adjective', 'His explanation sounds plausible.'],
      ['tenuous', 'слабый, шаткий', '/ˈtenjuəs/', 'adjective', 'The link between the two events is tenuous.'],
      ['impetus', 'импульс, стимул', '/ˈɪmpɪtəs/', 'noun', 'The crisis gave new impetus to reform.'],
      ['nostalgia', 'ностальгия', '/nɒˈstældʒə/', 'noun', 'He felt nostalgia for his childhood.'],
      ['candid', 'откровенный', '/ˈkændɪd/', 'adjective', 'She gave a candid interview.'],
      ['lucid', 'ясный, понятный', '/ˈluːsɪd/', 'adjective', 'The professor gave a lucid explanation.'],
      ['austere', 'суровый, строгий', '/ɒˈstɪə/', 'adjective', 'The room was austere and bare.'],
      ['benevolent', 'доброжелательный', '/bəˈnevələnt/', 'adjective', 'He was a benevolent ruler.'],
      ['cynical', 'циничный', '/ˈsɪnɪkl/', 'adjective', 'She is cynical about politics.'],
      ['eloquent', 'красноречивый', '/ˈeləkwənt/', 'adjective', 'He made an eloquent speech.'],
      ['frugal', 'бережливый', '/ˈfruːɡl/', 'adjective', 'They live a frugal life.'],
      ['impartial', 'беспристрастный', '/ɪmˈpɑːʃl/', 'adjective', 'A judge must be impartial.'],
      ['intrinsic', 'присущий, внутренний', '/ɪnˈtrɪnzɪk/', 'adjective', 'Art has intrinsic value.'],
      ['jeopardise', 'ставить под угрозу', '/ˈdʒepədaɪz/', 'verb', 'Late payments could jeopardise the deal.'],
      ['manifest', 'проявляться', '/ˈmænɪfest/', 'verb', 'The illness can manifest in different ways.'],
      ['negligible', 'незначительный', '/ˈneɡlɪdʒəbl/', 'adjective', 'The risk is negligible.'],
      ['ostensible', 'мнимый, видимый', '/ɒˈstensəbl/', 'adjective', 'The ostensible reason was a lack of money.'],
      ['precarious', 'ненадёжный, шаткий', '/prɪˈkeəriəs/', 'adjective', 'His financial situation is precarious.'],
      ['reconcile', 'примирять, согласовывать', '/ˈrekənsaɪl/', 'verb', 'It is hard to reconcile work and family life.'],
      ['subtle', 'тонкий, едва уловимый', '/ˈsʌtl/', 'adjective', 'There is a subtle difference in meaning.'],
      ['tedious', 'скучный, утомительный', '/ˈtiːdiəs/', 'adjective', 'The task was long and tedious.'],
      ['verbose', 'многословный', '/vɜːˈbəʊs/', 'adjective', 'His report was verbose and confusing.'],
      ['whimsical', 'причудливый', '/ˈwɪmzɪkl/', 'adjective', 'She has a whimsical sense of humour.'],
    ],
  }],
  reading: [{
    slug: 'reading-2',
    title: 'Reading: The Value of Boredom',
    summary: 'Почему скука может быть полезной.',
    theory: `## Совет
В аналитическом тексте следите за **структурой аргумента**: тезис → довод → контраргумент → вывод. Слова *yet, nevertheless, by contrast* сигнализируют о повороте мысли.`,
    examples: [],
    passage: `In an age of constant stimulation, boredom has acquired a bad reputation. We reach for our phones at the slightest hint of a pause, as though empty time were something to be eliminated. Yet a growing body of research suggests that this reflex may be costly. When the mind is not occupied by external demands, it begins to wander, and this seemingly unproductive state appears to foster creativity. In one experiment, participants who had first performed a tedious task, such as copying numbers from a telephone directory, subsequently generated more original uses for a plastic cup than those who had not. Psychologists argue that boredom acts as a signal: it tells us that our present activity lacks meaning and prompts us to seek something more fulfilling. Nevertheless, not all boredom is beneficial. Chronic boredom, which is experienced by people who feel permanently disengaged from their work or surroundings, has been linked to anxiety and risky behaviour. The distinction, therefore, lies in how we respond. Those who use idle moments for reflection, daydreaming or simply observing the world around them tend to benefit, whereas those who endlessly seek distraction may deprive themselves of the very mental space in which new ideas arise.`,
    questions: [
      { t: 'mc', q: 'What does the writer say about modern attitudes to boredom?', o: ['People enjoy it', 'It has a bad reputation', 'It is ignored', 'It is a new problem'], a: 1, e: '«boredom has acquired a bad reputation».' },
      { t: 'tf', q: 'A wandering mind may encourage creativity.', a: 0, e: '«this seemingly unproductive state appears to foster creativity».' },
      { t: 'mc', q: 'What did participants do before the creativity test?', o: ['Went for a walk', 'Performed a tedious task', 'Slept', 'Used a phone'], a: 1, e: '«had first performed a tedious task».' },
      { t: 'mc', q: 'According to psychologists, boredom acts as…', o: ['A punishment', 'A signal', 'A disease', 'A habit'], a: 1, e: '«boredom acts as a signal».' },
      { t: 'tf', q: 'All kinds of boredom are beneficial.', a: 1, e: '«not all boredom is beneficial».' },
      { t: 'mc', q: 'What has chronic boredom been linked to?', o: ['Better memory', 'Anxiety and risky behaviour', 'Higher income', 'Creativity'], a: 1, e: '«linked to anxiety and risky behaviour».' },
      { t: 'tf', q: 'The writer says the key factor is how people respond to boredom.', a: 0, e: '«The distinction, therefore, lies in how we respond».' },
      { t: 'mc', q: 'Who is likely to benefit, according to the writer?', o: ['Those who constantly seek distraction', 'Those who use idle time for reflection', 'Those who work longer', 'Those who avoid being alone'], a: 1, e: '«Those who use idle moments for reflection... tend to benefit».' },
    ],
  }],
  logic: [{
    slug: 'logic-2',
    title: 'Logic: силлогизмы и парадоксы',
    summary: 'Строгие выводы, вероятность и «ловушки» рассуждений.',
    theory: `## Подсказки
- **Necessary** (необходимое) ≠ **sufficient** (достаточное) условие.
- В задачах с рыцарями и лжецами проверяйте каждое допущение до конца.`,
    examples: [],
    items: [
      { q: 'No reptiles are warm-blooded. All snakes are reptiles. Which conclusion is valid?', o: ['Some snakes are warm-blooded', 'No snakes are warm-blooded', 'All reptiles are snakes', 'Snakes are mammals'], a: 1, e: 'Если ни одна рептилия не теплокровна, а змеи — рептилии, то ни одна змея не теплокровна.' },
      { q: 'A bat and a ball cost 1.10 in total. The bat costs 1.00 more than the ball. How much does the ball cost?', o: ['0.10', '0.05', '0.15', '0.01'], a: 1, e: 'Мяч 0.05, бита 1.05: разница 1.00, сумма 1.10.' },
      { q: 'What comes next? 2, 3, 5, 7, 11, ___', o: ['12', '13', '15', '17'], a: 1, e: 'Это простые числа: после 11 идёт 13.' },
      { q: 'A says: "B is lying." B says: "C is lying." C says: "A and B are both lying." Exactly one of them tells the truth. Who?', o: ['A', 'B', 'C', 'Nobody'], a: 1, e: 'Если правдив A, то B лжёт, значит C правдив — уже двое. Если правдив C, то B лжёт, но тогда C не лжёт и A лжёт — а A говорит, что B лжёт: противоречие. Если правдив B, то C и A лгут, и условие выполняется. Правдив только B.' },
      { q: 'If a study of 20 people shows a drug works, which statement is the MOST cautious?', o: ['The drug works for everyone', 'The drug may be effective, but a larger study is needed', 'The drug is useless', 'The drug is dangerous'], a: 1, e: 'Малая выборка позволяет делать только осторожные выводы.' },
      { q: 'It takes 5 workers 5 days to build 5 walls. How long will 10 workers take to build 10 walls?', o: ['5 days', '10 days', '2 days', '25 days'], a: 0, e: 'Один рабочий строит стену за 5 дней; 10 рабочих построят 10 стен за те же 5 дней.' },
      { q: '"If you study, you will pass." Tom passed. What can we conclude?', o: ['Tom studied', 'Tom did not study', 'Nothing for certain', 'Tom is clever'], a: 2, e: 'Тот, кто сдал, мог и не учиться — вывод невозможен (ошибка «утверждения следствия»).' },
      { q: 'Odd one out: candid, lucid, eloquent, tedious', o: ['candid', 'lucid', 'eloquent', 'tedious'], a: 3, e: 'Tedious — негативное слово, остальные описывают ясную и выразительную речь.' },
    ],
  }],
};
