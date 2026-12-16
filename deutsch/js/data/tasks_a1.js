/* =====================================================================
   KLAR — A1: задания в формате экзамена (Start Deutsch 1) и Redemittel.
   Каждый блок закрывает пункты реестра standards.js (навыки, типы текстов, речевые действия).
   ===================================================================== */
const _T = (id, o) => Object.assign(LESSONS[id], o);
const _RMP = (id, ...a) => (LESSONS[id].rm = LESSONS[id].rm || []).push(...a);

_T('a1-1', {
  rm: [
    { de: 'Ich heiße Anna. Ich komme aus Russland.', ru: 'Меня зовут Анна. Я из России.', f: 'представиться' },
    { de: 'Das ist mein Bruder. Er heißt Max.', ru: 'Это мой брат. Его зовут Макс.', f: 'представить другого' },
    { de: 'Wie alt sind Sie? — Ich bin zweiundzwanzig.', ru: 'Сколько вам лет? — Двадцать два.', f: 'вопросы о человеке' },
    { de: 'Freut mich!', ru: 'Очень приятно!', f: 'знакомство' },
  ],
  tasks: [
    { k: 'sprechen', title: 'Sich vorstellen', ts: 'Prüfung Sprechen, Teil 1',
      task: 'Представьтесь по карточкам: скажите по одному предложению на каждое слово. Потом продиктуйте по буквам своё имя и назовите номер телефона.',
      cards: ['Name?', 'Alter?', 'Land?', 'Wohnort?', 'Sprachen?', 'Beruf?', 'Hobby?'],
      model: [
        { t: 'Ich heiße Daria Petrova.', ru: 'Меня зовут Дарья Петрова.' },
        { t: 'Ich bin dreißig Jahre alt.', ru: 'Мне тридцать лет.' },
        { t: 'Ich komme aus Russland, aus Moskau.', ru: 'Я из России, из Москвы.' },
        { t: 'Ich wohne jetzt in Berlin.', ru: 'Сейчас я живу в Берлине.' },
        { t: 'Ich spreche Russisch, Englisch und ein bisschen Deutsch.', ru: 'Я говорю по-русски, по-английски и немного по-немецки.' },
        { t: 'Ich bin Ärztin von Beruf.', ru: 'По профессии я врач.' },
        { t: 'Mein Hobby ist Lesen.', ru: 'Моё хобби — чтение.' },
      ] },
    { k: 'sprechen', title: 'Fragen zur Person', ts: 'Prüfung Sprechen, Teil 2',
      task: 'Тема «Семья». Задайте партнёру вопрос по каждой карточке и ответьте на его вопросы.',
      cards: ['Geschwister?', 'Eltern?', 'Kinder?', 'Wohnort?'],
      model: [
        { t: 'Hast du Geschwister? — Ja, ich habe eine Schwester.', ru: 'У тебя есть братья или сёстры? — Да, у меня есть сестра.' },
        { t: 'Wo wohnen deine Eltern? — Meine Eltern wohnen in Leipzig.', ru: 'Где живут твои родители? — Мои родители живут в Лейпциге.' },
        { t: 'Hast du Kinder? — Nein, ich habe keine Kinder.', ru: 'У тебя есть дети? — Нет, детей у меня нет.' },
      ] },
    { k: 'schreiben', title: 'Über mich', ts: 'kurzer Text über sich', words: 40,
      task: 'Напишите короткий текст о себе для языковой школы (около 40 слов).',
      points: ['имя и возраст', 'откуда вы и где живёте', 'семья', 'работа или учёба', 'языки'],
      model: [
        { t: 'Ich heiße Daria und ich bin dreißig Jahre alt.', ru: 'Меня зовут Дарья, мне тридцать лет.' },
        { t: 'Ich komme aus Russland und wohne jetzt in Berlin.', ru: 'Я из России и сейчас живу в Берлине.' },
        { t: 'Ich bin verheiratet und habe eine Tochter.', ru: 'Я замужем, у меня есть дочь.' },
        { t: 'Ich bin Ärztin, aber jetzt lerne ich Deutsch.', ru: 'Я врач, но сейчас учу немецкий.' },
        { t: 'Ich spreche Russisch und Englisch.', ru: 'Я говорю по-русски и по-английски.' },
      ], why: 'Короткие предложения, глагол на втором месте, о себе — ich + глагол на -e.' },
  ],
});

_T('a1-3', {
  tasks: [
    { k: 'lesen', title: 'Eine Notiz in der WG', ts: 'Mitteilung, Notiz',
      task: 'Прочитайте записку соседа по квартире и ответьте: правильно или неправильно?',
      text: [
        { t: 'Hallo Lena,', ru: 'Привет, Лена,' },
        { t: 'ich bin heute bis acht Uhr im Büro.', ru: 'я сегодня до восьми в офисе.' },
        { t: 'Bitte kauf Milch und Brot ein, der Kühlschrank ist leer.', ru: 'Купи, пожалуйста, молоко и хлеб, холодильник пустой.' },
        { t: 'Das Geld liegt auf dem Tisch in der Küche.', ru: 'Деньги лежат на столе на кухне.' },
        { t: 'Um neun kochen wir zusammen, okay? Jonas', ru: 'В девять готовим вместе, хорошо? Йонас' },
      ],
      q: [
        { q: 'Йонас вернётся домой после восьми.', o: ['Правильно', 'Неправильно'], a: 0, why: '«bis acht Uhr im Büro» — до восьми он на работе.' },
        { q: 'Лена должна купить сыр.', o: ['Правильно', 'Неправильно'], a: 1, why: 'Нужно купить Milch und Brot — молоко и хлеб.' },
        { q: 'Деньги лежат на кухне.', o: ['Правильно', 'Неправильно'], a: 0, why: '«auf dem Tisch in der Küche».' },
      ] },
    { k: 'schreiben', title: 'Eine Notiz schreiben', ts: 'kurze Notiz', words: 25,
      task: 'Вы уходите на курс. Напишите соседу записку: когда вернётесь, что ему нужно сделать и когда вы встречаетесь.',
      points: ['где вы и до скольки', 'просьба', 'время встречи'],
      model: [
        { t: 'Hallo Jonas, ich bin bis sechs Uhr im Deutschkurs.', ru: 'Привет, Йонас, я до шести на курсе немецкого.' },
        { t: 'Kannst du bitte das Bad putzen?', ru: 'Можешь, пожалуйста, убрать ванную?' },
        { t: 'Um sieben essen wir zusammen. Bis später, Lena', ru: 'В семь ужинаем вместе. До встречи, Лена' },
      ], why: 'Записка: обращение, 2–3 коротких предложения, подпись. Просьба — Kannst du bitte …? или императив.' },
  ],
});

_T('a1-4', {
  rm: [
    { de: 'Ich möchte ein Wasser, bitte.', ru: 'Мне, пожалуйста, воду.', f: 'заказать' },
    { de: 'Kann ich bitte die Speisekarte haben?', ru: 'Можно мне меню?', f: 'просьба' },
    { de: 'Die Rechnung, bitte!', ru: 'Счёт, пожалуйста!', f: 'просьба' },
    { de: 'Hier, bitte. — Danke!', ru: 'Вот, пожалуйста. — Спасибо!', f: 'дать / поблагодарить' },
  ],
  tasks: [
    { k: 'sprechen', title: 'Bitten formulieren', ts: 'Prüfung Sprechen, Teil 3',
      task: 'Сформулируйте вежливую просьбу к каждой карточке. Партнёр реагирует: «Ja, gern» или «Nein, leider nicht».',
      cards: ['Wasser', 'Fenster', 'Kuli', 'Rechnung', 'Zucker'],
      model: [
        { t: 'Kann ich bitte ein Glas Wasser haben? — Ja, gern.', ru: 'Можно мне стакан воды? — Да, конечно.' },
        { t: 'Mach bitte das Fenster auf! — Ja, sofort.', ru: 'Открой, пожалуйста, окно! — Да, сейчас.' },
        { t: 'Hast du einen Kuli für mich? — Nein, leider nicht.', ru: 'У тебя есть для меня ручка? — Нет, к сожалению.' },
        { t: 'Die Rechnung, bitte! — Gern, das macht zwölf Euro.', ru: 'Счёт, пожалуйста! — Конечно, двенадцать евро.' },
        { t: 'Gibst du mir bitte den Zucker? — Hier, bitte.', ru: 'Дашь мне сахар? — Вот, пожалуйста.' },
      ] },
  ],
});

_T('a1-5', {
  rm: [
    { de: 'Die Jacke steht dir gut!', ru: 'Тебе идёт эта куртка!', f: 'комплимент' },
    { de: 'Wie viel kostet das? — Das kostet neunzehn Euro.', ru: 'Сколько это стоит? — Девятнадцать евро.', f: 'цена' },
    { de: 'Das ist zu teuer. Gibt es das auch billiger?', ru: 'Это слишком дорого. Есть что-нибудь дешевле?', f: 'жалоба' },
  ],
  tasks: [
    { k: 'sprechen', title: 'Zahlen, Preise, Uhrzeiten', ts: 'Gespräch im Geschäft',
      task: 'Разыграйте покупку: спросите цену трёх вещей, скажите, сколько вам нужно, и спросите, до скольки открыт магазин.',
      cards: ['Äpfel', 'Milch', 'Jacke', 'Öffnungszeiten'],
      model: [
        { t: 'Was kosten die Äpfel? — Ein Kilo kostet zwei Euro fünfzig.', ru: 'Сколько стоят яблоки? — Килограмм стоит два пятьдесят.' },
        { t: 'Ich nehme zwei Kilo und eine Flasche Milch.', ru: 'Я возьму два килограмма и бутылку молока.' },
        { t: 'Wie viel kostet die Jacke? — Neunundachtzig Euro.', ru: 'Сколько стоит куртка? — Восемьдесят девять евро.' },
        { t: 'Wie lange haben Sie heute geöffnet? — Bis zwanzig Uhr.', ru: 'До скольки вы сегодня открыты? — До восьми вечера.' },
      ] },
  ],
});

_T('a1-6', {
  rm: [
    { de: 'Entschuldigung, ich komme zu spät.', ru: 'Извини, я опаздываю.', f: 'извиниться' },
    { de: 'Das tut mir leid. — Kein Problem!', ru: 'Мне очень жаль. — Ничего страшного!', f: 'извинение и ответ' },
    { de: 'Hast du am Samstag Zeit? — Ja, gern!', ru: 'У тебя есть время в субботу? — Да, с удовольствием!', f: 'договориться' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Eine Nachricht auf dem Anrufbeantworter', ts: 'Nachricht auf dem Anrufbeantworter',
      task: 'Прослушайте сообщение на автоответчике и выберите правильный ответ.',
      text: [
        { t: 'Hallo Elif, hier ist Mia.', ru: 'Привет, Элиф, это Мия.' },
        { t: 'Ich habe am Freitag Geburtstag und mache eine Party.', ru: 'В пятницу у меня день рождения, я устраиваю вечеринку.' },
        { t: 'Die Party beginnt um acht Uhr bei mir zu Hause.', ru: 'Вечеринка начинается в восемь у меня дома.' },
        { t: 'Bring bitte deine Gitarre mit!', ru: 'Возьми, пожалуйста, гитару!' },
        { t: 'Ruf mich bitte an. Meine Nummer ist null eins fünf neun, zwei drei vier, sechs sieben.', ru: 'Перезвони мне. Мой номер 0159 234 67.' },
      ],
      q: [
        { q: 'Когда вечеринка?', o: ['В пятницу в 8', 'В субботу в 8', 'В пятницу в 18'], a: 0, why: '«am Freitag … um acht Uhr».' },
        { q: 'Что взять с собой?', o: ['Гитару', 'Торт', 'Напитки'], a: 0, why: '«Bring bitte deine Gitarre mit!»' },
        { q: 'Что нужно сделать Элиф?', o: ['Перезвонить', 'Написать письмо', 'Ничего'], a: 0, why: '«Ruf mich bitte an.»' },
      ] },
    { k: 'schreiben', title: 'Antwort auf eine Einladung', ts: 'kurze E-Mail, SMS', words: 30,
      task: 'Ответьте Мие: поблагодарите за приглашение, скажите, что придёте позже, и спросите, что принести.',
      points: ['благодарность', 'когда вы придёте и почему', 'вопрос'],
      model: [
        { t: 'Liebe Mia, vielen Dank für die Einladung!', ru: 'Дорогая Мия, большое спасибо за приглашение!' },
        { t: 'Ich komme gern, aber erst um neun Uhr, denn ich muss bis acht arbeiten.', ru: 'Я с удовольствием приду, но только в девять: я работаю до восьми.' },
        { t: 'Was kann ich mitbringen? Viele Grüße, Elif', ru: 'Принести ещё что-нибудь? Привет, Элиф' },
      ], why: 'Письмо: обращение (Liebe/Lieber), все три пункта, прощание (Viele Grüße) и подпись.' },
  ],
});

_T('a1-7', {
  rm: [
    { de: 'Weißt du, wo die Post ist? — Nein, das weiß ich nicht.', ru: 'Ты знаешь, где почта? — Нет, не знаю.', f: 'знаю / не знаю' },
    { de: 'Ja, das weiß ich: Die Post ist am Marktplatz.', ru: 'Да, знаю: почта на рыночной площади.', f: 'знаю' },
  ],
});

_T('a1-8', {
  rm: [
    { de: 'Kann ich hier parken? — Nein, hier ist Parken verboten.', ru: 'Можно здесь парковаться? — Нет, здесь парковка запрещена.', f: 'разрешение / запрет' },
  ],
});

_T('a1-9', {
  rm: [
    { de: 'Hoffentlich bist du bald wieder gesund!', ru: 'Надеюсь, ты скоро поправишься!', f: 'надежда' },
    { de: 'Ich habe Angst vor dem Arzt.', ru: 'Я боюсь врача.', f: 'беспокойство' },
  ],
});

_T('a1-11', {
  rm: [
    { de: 'Die Prüfung ist sehr wichtig für mich.', ru: 'Экзамен для меня очень важен.', f: 'важность' },
    { de: 'Das ist nicht so wichtig.', ru: 'Это не так важно.', f: 'важность' },
  ],
});

_T('a1-12', {
  tasks: [
    { k: 'schreiben', title: 'Ein Formular ausfüllen', ts: 'Formular',
      task: 'Вы записываетесь на курс немецкого. Заполните анкету о себе.',
      form: [['Familienname', 'Petrova'], ['Vorname', 'Daria'], ['Geburtsdatum', '12.05.1995'], ['Geburtsort', 'Moskau'], ['Staatsangehörigkeit', 'russisch'], ['Adresse', 'Bergstraße 10, Berlin'], ['Telefon', '0176 458291'], ['Kurs', 'A1, abends']],
      model: [
        { t: 'Familienname: Petrova. Vorname: Daria.', ru: 'Фамилия: Петрова. Имя: Дарья.' },
        { t: 'Geburtsdatum: 12.05.1995. Geburtsort: Moskau.', ru: 'Дата рождения: 12.05.1995. Место рождения: Москва.' },
        { t: 'Staatsangehörigkeit: russisch.', ru: 'Гражданство: российское.' },
      ], why: 'Familienname — фамилия, Vorname — имя. Дата пишется день.месяц.год. Гражданство — прилагательным: russisch, deutsch.' },
  ],
});

_T('a1-13', {
  tasks: [
    { k: 'lesen', title: 'Eine kurze Zeitungsmeldung', ts: 'kurze Zeitungsmeldung',
      task: 'Прочитайте короткую заметку из городской газеты и ответьте на вопросы.',
      text: [
        { t: 'Stadtfest am Wochenende', ru: 'Городской праздник на выходных' },
        { t: 'Am Samstag und Sonntag feiert Freiburg sein Stadtfest.', ru: 'В субботу и воскресенье Фрайбург празднует городской праздник.' },
        { t: 'Auf dem Marktplatz gibt es Musik, Essen und Spiele für Kinder.', ru: 'На рыночной площади — музыка, еда и игры для детей.' },
        { t: 'Das Fest beginnt am Samstag um elf Uhr. Der Eintritt ist frei.', ru: 'Праздник начинается в субботу в одиннадцать. Вход свободный.' },
        { t: 'Am Sonntag soll es regnen, aber das Fest findet auch bei Regen statt.', ru: 'В воскресенье обещают дождь, но праздник пройдёт и в дождь.' },
      ],
      q: [
        { q: 'Сколько стоит вход?', o: ['Бесплатно', '11 евро', 'Только для детей бесплатно'], a: 0, why: '«Der Eintritt ist frei.»' },
        { q: 'Когда начало?', o: ['В субботу в 11', 'В воскресенье в 11', 'В субботу в 10'], a: 0, why: '«am Samstag um elf Uhr».' },
        { q: 'Что будет, если пойдёт дождь?', o: ['Праздник всё равно будет', 'Его отменят', 'Его перенесут'], a: 0, why: '«auch bei Regen».' },
      ] },
    { k: 'schreiben', title: 'Eine Postkarte schreiben', ts: '(Post-)Karte', words: 30,
      task: 'Вы в отпуске. Напишите подруге открытку: где вы, какая погода и что вы делаете.',
      points: ['где вы', 'погода', 'что вы делаете', 'прощание'],
      model: [
        { t: 'Liebe Anna, viele Grüße aus Hamburg!', ru: 'Дорогая Анна, привет из Гамбурга!' },
        { t: 'Das Wetter ist nicht so gut, es ist kalt und windig.', ru: 'Погода не очень: холодно и ветрено.' },
        { t: 'Aber die Stadt ist toll. Ich gehe ins Museum und esse viel Fisch.', ru: 'Но город замечательный. Я хожу в музей и ем много рыбы.' },
        { t: 'Bis bald, deine Daria', ru: 'До скорого, твоя Дарья' },
      ], why: 'Открытка: Liebe/Lieber + имя, «viele Grüße aus …», 2–3 предложения, «Bis bald, dein(e) …».' },
  ],
});

/* --- дополнение по программе VHS-Lernportal A1 (Themen und Grammatik) --- */
_RMP('a1-3', 
  { de: 'Mittags esse ich in der Kantine.', ru: 'В обед я ем в столовой.', f: 'время суток: mittags' },
  { de: 'Vorgestern war ich krank, übermorgen habe ich frei.', ru: 'Позавчера я болела, послезавтра у меня выходной.', f: 'vorgestern, übermorgen' },
);
_RMP('a1-5', 
  { de: 'Welche Jacke ist größer? — Die blaue.', ru: 'Какая куртка больше? — Синяя.', f: 'welch-, сравнение' },
  { de: 'Der Mantel ist teurer, aber die Jacke gefällt mir am besten.', ru: 'Пальто дороже, но куртка нравится мне больше всего.', f: 'Komparativ, Superlativ' },
);
_RMP('a1-9', 
  { de: 'Kinder, wo sind eure Jacken? Zieht sie bitte an!', ru: 'Дети, где ваши куртки? Наденьте их, пожалуйста!', f: 'euer/eure, Imperativ ihr' },
);
_RMP('a1-10', 
  { de: 'Gestern habe ich lange gearbeitet. — Und was hast du am Wochenende gemacht?', ru: 'Вчера я долго работала. — А что ты делала на выходных?', f: 'первое знакомство с Perfekt' },
  { de: 'Wir sind nach Hamburg gefahren.', ru: 'Мы ездили в Гамбург.', f: 'Perfekt с sein' },
);
