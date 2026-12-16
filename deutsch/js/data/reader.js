/* =====================================================================
   KLAR — тексты для чтения (оригинальные, в стиле экзамена) и ссылки на
   настоящие источники. Официальные тренировочные материалы TestDaF —
   только по ссылке на testdaf.de (копировать их нельзя: авторское право).
   ===================================================================== */
const READER = [
  { id: 'wg-zimmer', level: 'A1', field: 'Alltag', themes: ['alltag', 'studium'], title: 'Zimmer frei!', ru: 'Объявление: комната свободна',
    note: 'Тип текста: объявление. Так выглядят тексты Lesen Teil 2–3 на экзамене A1.',
    text: [
      { t: 'Zimmer frei in Leipzig!', ru: 'Свободна комната в Лейпциге!' },
      { t: 'Das Zimmer ist klein, aber hell.', ru: 'Комната маленькая, но светлая.' },
      { t: 'Es gibt ein Bett, einen Tisch und einen Schrank.', ru: 'Есть кровать, стол и шкаф.' },
      { t: 'Die Küche und das Bad sind für alle.', ru: 'Кухня и ванная — общие.' },
      { t: 'Die Miete ist dreihundert Euro warm.', ru: 'Аренда — триста евро с коммунальными.' },
      { t: 'Die Uni ist nur zehn Minuten zu Fuß.', ru: 'До университета всего десять минут пешком.' },
      { t: 'Rufen Sie an: null eins sieben, vier fünf, sechs zwei.', ru: 'Звоните: 017-45-62.' },
    ],
    q: [
      { q: 'Какая комната?', o: ['Маленькая и светлая', 'Большая и тёмная', 'С балконом'], a: 0, why: '«Das Zimmer ist klein, aber hell.»' },
      { q: 'Кухня…', o: ['общая', 'только для комнаты', 'нет кухни'], a: 0, why: '«Die Küche und das Bad sind für alle.»' },
      { q: 'Как далеко до университета?', o: ['10 минут пешком', '10 минут на автобусе', '30 минут'], a: 0, why: '«nur zehn Minuten zu Fuß».' },
    ] },
  { id: 'kurs-info', level: 'A1', field: 'Studium', themes: ['studium'], title: 'Deutschkurs am Abend', ru: 'Вечерний курс немецкого',
    text: [
      { t: 'Der Deutschkurs beginnt am Montag um achtzehn Uhr.', ru: 'Курс немецкого начинается в понедельник в 18 часов.' },
      { t: 'Er ist von Montag bis Donnerstag.', ru: 'Он идёт с понедельника по четверг.' },
      { t: 'Am Freitag gibt es keinen Kurs.', ru: 'В пятницу курса нет.' },
      { t: 'Der Kurs kostet zweihundert Euro.', ru: 'Курс стоит двести евро.' },
      { t: 'Studenten bezahlen nur hundert Euro.', ru: 'Студенты платят только сто евро.' },
      { t: 'Bitte bringen Sie Ihren Pass mit.', ru: 'Пожалуйста, возьмите с собой паспорт.' },
    ],
    q: [
      { q: 'В какие дни курс?', o: ['Пн–Чт', 'Пн–Пт', 'Только в пятницу'], a: 0, why: '«von Montag bis Donnerstag».' },
      { q: 'Сколько платят студенты?', o: ['100 €', '200 €', 'бесплатно'], a: 0, why: '«Studenten bezahlen nur hundert Euro.»' },
    ] },
  { id: 'umzug-mail', level: 'A2', field: 'Alltag', themes: ['alltag'], title: 'Eine E-Mail nach dem Umzug', ru: 'Письмо после переезда',
    note: 'Тип текста: личное письмо (Goethe A2, Lesen / Schreiben). Обратите внимание на Perfekt.',
    text: [
      { t: 'Liebe Oma, wir sind letzte Woche nach Freiburg umgezogen.', ru: 'Дорогая бабушка, на прошлой неделе мы переехали во Фрайбург.' },
      { t: 'Die neue Wohnung ist größer als die alte und hat einen Balkon.', ru: 'Новая квартира больше старой, и в ней есть балкон.' },
      { t: 'Paul hat schon eine Stelle gefunden, er arbeitet in einer Apotheke.', ru: 'Пауль уже нашёл работу, он работает в аптеке.' },
      { t: 'Die Kinder haben am Anfang ihre Freunde vermisst.', ru: 'Дети сначала скучали по друзьям.' },
      { t: 'Aber jetzt gehen sie gern in die neue Schule, weil die Lehrer sehr nett sind.', ru: 'Но теперь они с удовольствием ходят в новую школу, потому что учителя очень милые.' },
      { t: 'Kannst du uns im Mai besuchen? Wir haben jetzt ein Gästezimmer!', ru: 'Можешь навестить нас в мае? Теперь у нас есть гостевая комната!' },
    ],
    q: [
      { q: 'Где работает Пауль?', o: ['В аптеке', 'В школе', 'Ещё ищет работу'], a: 0, why: '«er arbeitet in einer Apotheke».' },
      { q: 'Почему детям нравится школа?', o: ['Учителя милые', 'Школа рядом', 'Там их друзья'], a: 0, why: '«weil die Lehrer sehr nett sind».' },
      { q: 'Чем новая квартира лучше?', o: ['Больше, с балконом', 'Дешевле', 'В центре'], a: 0, why: '«größer als die alte und hat einen Balkon».' },
    ] },
  { id: 'fahrrad-stadt', level: 'A2', field: 'Umwelt', themes: ['umwelt', 'alltag'], title: 'Mit dem Fahrrad zur Arbeit', ru: 'На работу на велосипеде',
    text: [
      { t: 'In Münster fahren sehr viele Menschen mit dem Fahrrad.', ru: 'В Мюнстере очень многие ездят на велосипеде.' },
      { t: 'Es gibt breite Radwege und Parkplätze nur für Fahrräder.', ru: 'Есть широкие велодорожки и парковки только для велосипедов.' },
      { t: 'Viele finden das Fahrrad schneller als das Auto, weil es keinen Stau gibt.', ru: 'Многие считают велосипед быстрее машины, потому что нет пробок.' },
      { t: 'Außerdem ist es gesund und gut für die Umwelt.', ru: 'Кроме того, это полезно для здоровья и хорошо для окружающей среды.' },
      { t: 'Nur im Winter, wenn es schneit, nehmen manche lieber den Bus.', ru: 'Только зимой, когда идёт снег, некоторые предпочитают автобус.' },
    ],
    q: [
      { q: 'Почему велосипед быстрее?', o: ['Нет пробок', 'Он дешевле', 'Короче дорога'], a: 0, why: '«weil es keinen Stau gibt».' },
      { q: 'Когда некоторые выбирают автобус?', o: ['Зимой, когда идёт снег', 'Летом', 'Утром'], a: 0, why: '«im Winter, wenn es schneit».' },
    ] },
  { id: 'social-media', level: 'B1', field: 'Medien', themes: ['medien', 'gesellschaft'], title: 'Jugendliche und soziale Medien', ru: 'Подростки и соцсети',
    note: 'Тип текста: короткая статья с мнениями (Goethe B1, Lesen Teil 4).',
    text: [
      { t: 'Fast alle Jugendlichen in Deutschland besitzen ein Smartphone.', ru: 'Почти у всех подростков в Германии есть смартфон.' },
      { t: 'Im Durchschnitt verbringen sie täglich mehr als drei Stunden online.', ru: 'В среднем они проводят онлайн больше трёх часов в день.' },
      { t: 'Viele Eltern machen sich Sorgen, dass ihre Kinder zu wenig schlafen und sich schlechter konzentrieren.', ru: 'Многие родители беспокоятся, что дети слишком мало спят и хуже концентрируются.' },
      { t: 'Die 16-jährige Lena sieht das anders: „Ich lerne online viel, zum Beispiel mit Erklärvideos.“', ru: '16-летняя Лена думает иначе: «Я многому учусь онлайн, например по обучающим видео».' },
      { t: 'Experten empfehlen, feste Regeln zu vereinbaren, statt das Handy ganz zu verbieten.', ru: 'Эксперты советуют договориться о чётких правилах вместо полного запрета телефона.' },
    ],
    q: [
      { q: 'О чём беспокоятся родители?', o: ['Дети мало спят и хуже концентрируются', 'Телефоны дорогие', 'Дети не учатся онлайн'], a: 0, why: 'Третья фраза текста.' },
      { q: 'Что советуют эксперты?', o: ['Чёткие правила', 'Полный запрет', 'Ничего не делать'], a: 0, why: '«feste Regeln … statt das Handy ganz zu verbieten».' },
      { q: 'Мнение Лены:', o: ['Онлайн можно многому научиться', 'Соцсети вредны', 'Ей не нужен телефон'], a: 0, why: '«Ich lerne online viel».' },
    ] },
  { id: 'ehrenamt', level: 'B1', field: 'Gesellschaft', themes: ['gesellschaft'], title: 'Ehrenamt: Helfen in der Freizeit', ru: 'Волонтёрство: помогать в свободное время',
    text: [
      { t: 'Rund dreißig Millionen Menschen in Deutschland engagieren sich ehrenamtlich.', ru: 'Около тридцати миллионов человек в Германии занимаются волонтёрством.' },
      { t: 'Sie trainieren Kinder im Sportverein, helfen älteren Menschen oder arbeiten bei der Feuerwehr.', ru: 'Они тренируют детей в спортклубе, помогают пожилым или работают в пожарной охране.' },
      { t: 'Obwohl sie kein Geld dafür bekommen, sagen die meisten, dass sie viel zurückbekommen.', ru: 'Хотя денег им за это не платят, большинство говорит, что получают многое взамен.' },
      { t: 'Wer sich engagiert, lernt neue Leute kennen und sammelt Erfahrungen, die auch im Beruf nützlich sind.', ru: 'Кто участвует, знакомится с новыми людьми и набирается опыта, полезного и в работе.' },
    ],
    q: [
      { q: 'Получают ли волонтёры деньги?', o: ['Нет', 'Да, немного', 'Только пожарные'], a: 0, why: '«Obwohl sie kein Geld dafür bekommen».' },
      { q: 'Какую пользу называют?', o: ['Новые знакомства и опыт', 'Скидки', 'Бесплатное жильё'], a: 0, why: 'Последняя фраза.' },
    ] },
  { id: 'wohnungsnot', level: 'B2', field: 'Studium', themes: ['studium', 'gesellschaft'], title: 'Wohnungsnot in Universitätsstädten', ru: 'Нехватка жилья в университетских городах',
    note: 'Типичная тема TestDaF (Hochschule). Формат вопросов — как в Lesen: «да / нет / в тексте не сказано».',
    text: [
      { t: 'Zu Beginn des Wintersemesters suchen in vielen Universitätsstädten tausende Studierende ein Zimmer.', ru: 'В начале зимнего семестра во многих университетских городах тысячи студентов ищут комнату.' },
      { t: 'Besonders angespannt ist die Lage in München, Frankfurt und Hamburg, wo die Mieten in den letzten zehn Jahren deutlich gestiegen sind.', ru: 'Особенно напряжённая ситуация в Мюнхене, Франкфурте и Гамбурге, где аренда за последние десять лет заметно выросла.' },
      { t: 'Die Studierendenwerke bieten zwar günstige Wohnheimplätze an, doch die Wartelisten sind lang.', ru: 'Студенческие службы хотя и предлагают недорогие места в общежитиях, но очереди длинные.' },
      { t: 'Einige Hochschulen haben deshalb Notunterkünfte eingerichtet, etwa in Turnhallen.', ru: 'Поэтому некоторые вузы организовали временное жильё, например в спортзалах.' },
      { t: 'Kritiker fordern, dass Bund und Länder mehr in den Bau bezahlbarer Wohnungen investieren.', ru: 'Критики требуют, чтобы федерация и земли больше инвестировали в строительство доступного жилья.' },
    ],
    q: [
      { q: 'Аренда в Мюнхене за 10 лет выросла.', o: ['Да', 'Нет', 'В тексте не сказано'], a: 0, why: '«wo die Mieten … deutlich gestiegen sind».' },
      { q: 'В общежитиях места есть сразу.', o: ['Нет', 'Да', 'В тексте не сказано'], a: 0, why: '«doch die Wartelisten sind lang» — очереди длинные.' },
      { q: 'Студенты в спортзалах платят за жильё.', o: ['В тексте не сказано', 'Да', 'Нет'], a: 0, why: 'О плате за временное жильё в тексте ничего нет — классическая ловушка TestDaF.' },
    ] },
  { id: 'homeoffice', level: 'B2', field: 'Arbeit', themes: ['arbeit', 'wirtschaft'], title: 'Homeoffice: Fluch oder Segen?', ru: 'Удалёнка: проклятие или благо?',
    text: [
      { t: 'Seit der Pandemie arbeitet etwa ein Viertel der Beschäftigten zumindest teilweise von zu Hause.', ru: 'С пандемии примерно четверть работающих хотя бы частично работает из дома.' },
      { t: 'Befürworter betonen, dass lange Pendelwege wegfallen und Familie und Beruf sich besser vereinbaren lassen.', ru: 'Сторонники подчёркивают, что отпадают долгие поездки, а семью и работу легче совмещать.' },
      { t: 'Kritiker weisen dagegen darauf hin, dass die Grenze zwischen Arbeit und Freizeit verschwimmt.', ru: 'Критики, напротив, указывают, что граница между работой и отдыхом размывается.' },
      { t: 'Studien deuten außerdem darauf hin, dass vor allem jüngere Beschäftigte den persönlichen Austausch vermissen.', ru: 'Исследования также указывают, что прежде всего молодые сотрудники скучают по личному общению.' },
      { t: 'Viele Unternehmen setzen daher inzwischen auf hybride Modelle.', ru: 'Поэтому многие компании теперь делают ставку на гибридные модели.' },
    ],
    q: [
      { q: 'Что ставят в плюс удалёнке?', o: ['Нет поездок, легче совмещать семью и работу', 'Выше зарплата', 'Больше общения'], a: 0, why: '«dass lange Pendelwege wegfallen …».' },
      { q: 'Кто больше скучает по общению?', o: ['Молодые сотрудники', 'Руководители', 'Родители'], a: 0, why: '«vor allem jüngere Beschäftigte».' },
      { q: 'Вывод компаний:', o: ['Гибридные модели', 'Только офис', 'Только удалёнка'], a: 0, why: '«setzen … auf hybride Modelle».' },
    ] },
  { id: 'plastik', level: 'B2', field: 'Umwelt', themes: ['umwelt', 'wissenschaft'], title: 'Mikroplastik im Wasser', ru: 'Микропластик в воде',
    text: [
      { t: 'Mikroplastik wurde inzwischen in Flüssen, im Meer und sogar im Trinkwasser nachgewiesen.', ru: 'Микропластик уже обнаружен в реках, в море и даже в питьевой воде.' },
      { t: 'Ein großer Teil entsteht durch den Abrieb von Autoreifen und beim Waschen synthetischer Kleidung.', ru: 'Значительная часть возникает при истирании автомобильных шин и при стирке синтетической одежды.' },
      { t: 'Welche Folgen die Partikel für die menschliche Gesundheit haben, ist bislang nicht abschließend geklärt.', ru: 'Какие последствия частицы имеют для здоровья человека, пока окончательно не выяснено.' },
      { t: 'Forschende fordern daher, Filter in Waschmaschinen gesetzlich vorzuschreiben.', ru: 'Поэтому исследователи требуют законодательно обязать ставить фильтры в стиральные машины.' },
    ],
    q: [
      { q: 'Вред микропластика для человека доказан.', o: ['Нет', 'Да', 'В тексте не сказано'], a: 0, why: '«ist bislang nicht abschließend geklärt» — не выяснено окончательно.' },
      { q: 'Источник микропластика:', o: ['Шины и стирка синтетики', 'Только бутылки', 'Сельское хозяйство'], a: 0, why: 'Вторая фраза.' },
    ] },
  { id: 'ki-hochschule', level: 'C1', field: 'Wissenschaft', themes: ['medien', 'studium', 'wissenschaft'], title: 'Künstliche Intelligenz an Hochschulen', ru: 'Искусственный интеллект в вузах',
    text: [
      { t: 'Seit textgenerierende KI-Systeme frei verfügbar sind, stehen Hochschulen vor der Frage, wie Prüfungsleistungen künftig zu bewerten sind.', ru: 'С тех пор как генерирующие текст системы ИИ стали общедоступны, вузы стоят перед вопросом, как в будущем оценивать экзаменационные работы.' },
      { t: 'Während einige Universitäten den Einsatz zunächst untersagten, setzen inzwischen viele auf einen transparenten Umgang.', ru: 'Если одни университеты сначала запретили использование, то многие теперь делают ставку на прозрачное обращение с ИИ.' },
      { t: 'Studierende müssen offenlegen, in welchem Umfang sie die Programme genutzt haben.', ru: 'Студенты должны раскрывать, в каком объёме они использовали программы.' },
      { t: 'Lehrende betonen, dass mündliche Prüfungen und die Reflexion des Arbeitsprozesses an Bedeutung gewinnen dürften.', ru: 'Преподаватели подчёркивают, что устные экзамены и рефлексия над процессом работы, вероятно, станут важнее.' },
    ],
    q: [
      { q: 'Какой подход сейчас преобладает?', o: ['Прозрачное использование', 'Полный запрет', 'Отмена экзаменов'], a: 0, why: '«setzen inzwischen viele auf einen transparenten Umgang».' },
      { q: '«dürften an Bedeutung gewinnen» выражает…', o: ['Предположение', 'Факт', 'Запрет'], a: 0, why: 'dürfte — Konjunktiv II модального глагола = «вероятно».' },
    ] },
  { id: 'fachkraefte', level: 'C1', field: 'Wirtschaft', themes: ['arbeit', 'wirtschaft', 'gesellschaft'], title: 'Fachkräftemangel', ru: 'Нехватка специалистов',
    text: [
      { t: 'Angesichts des demografischen Wandels fehlen in Deutschland zunehmend qualifizierte Arbeitskräfte, insbesondere in der Pflege, im Handwerk und in der IT.', ru: 'Ввиду демографических изменений в Германии всё больше не хватает квалифицированных работников, особенно в уходе за больными, ремёслах и IT.' },
      { t: 'Das Fachkräfteeinwanderungsgesetz soll die Anerkennung ausländischer Abschlüsse erleichtern.', ru: 'Закон об иммиграции специалистов должен облегчить признание иностранных дипломов.' },
      { t: 'Arbeitgeberverbände bemängeln jedoch, dass die Verfahren nach wie vor zu lange dauern.', ru: 'Однако объединения работодателей жалуются, что процедуры по-прежнему длятся слишком долго.' },
    ],
    q: [
      { q: 'Что критикуют работодатели?', o: ['Долгие процедуры', 'Сам закон', 'Высокие зарплаты'], a: 0, why: '«dass die Verfahren … zu lange dauern».' },
    ] },
  { id: 'bilanz', level: 'C2', field: 'Wirtschaft', themes: ['wirtschaft'], title: 'Quartalsbilanz eines Mittelständlers', ru: 'Квартальный отчёт среднего предприятия',
    note: 'C2 · бизнес: деловые коллокации (Umsatz erzielen, Bilanz ziehen), Konjunktiv I в цитатах.',
    text: [
      { t: 'Der Maschinenbauer erzielte im dritten Quartal einen Umsatz von 412 Millionen Euro und übertraf damit die Erwartungen der Analysten.', ru: 'Машиностроительная компания достигла в третьем квартале выручки 412 млн евро и тем самым превзошла ожидания аналитиков.' },
      { t: 'Belastet wurde das Ergebnis allerdings durch gestiegene Energie- und Materialkosten.', ru: 'Однако результат был отягощён выросшими расходами на энергию и материалы.' },
      { t: 'Die Vorstandsvorsitzende erklärte, man habe die Abhängigkeit von einzelnen Zulieferern bewusst verringert.', ru: 'Председатель правления заявила, что компания сознательно снизила зависимость от отдельных поставщиков.' },
      { t: 'Für das Gesamtjahr hält das Unternehmen an seiner Prognose fest.', ru: 'На год в целом компания сохраняет свой прогноз.' },
    ],
    q: [
      { q: '«übertraf die Erwartungen» значит…', o: ['превзошла ожидания', 'не оправдала ожиданий', 'изменила прогноз'], a: 0, why: 'übertreffen — превосходить.' },
      { q: 'Почему в 3-й фразе «habe»?', o: ['Косвенная речь (Konjunktiv I)', 'Ошибка', 'Будущее время'], a: 0, why: 'Konjunktiv I передаёт слова председателя правления.' },
    ] },
  { id: 'schlaf-gedaechtnis', level: 'C2', field: 'Neurobiologie', themes: ['neuro', 'wissenschaft', 'gesundheit'], title: 'Warum wir im Schlaf lernen', ru: 'Почему мы учимся во сне',
    text: [
      { t: 'Während des Tiefschlafs werden Gedächtnisinhalte, die tagsüber im Hippocampus zwischengespeichert wurden, in die Großhirnrinde übertragen.', ru: 'Во время глубокого сна содержание памяти, которое днём временно сохранялось в гиппокампе, переносится в кору больших полушарий.' },
      { t: 'Dieser Prozess, die sogenannte Konsolidierung, geht mit charakteristischen langsamen Hirnwellen einher.', ru: 'Этот процесс, так называемая консолидация, сопровождается характерными медленными волнами мозга.' },
      { t: 'Versuchspersonen, die nach dem Lernen schliefen, konnten sich am nächsten Tag signifikant mehr Wortpaare merken als jene, die wach blieben.', ru: 'Испытуемые, которые спали после учёбы, на следующий день запоминали значительно больше пар слов, чем те, кто бодрствовал.' },
      { t: 'Ob sich dieser Effekt gezielt verstärken lässt, etwa durch akustische Reize, ist Gegenstand aktueller Forschung.', ru: 'Можно ли целенаправленно усилить этот эффект, например звуковыми стимулами, — предмет текущих исследований.' },
    ],
    q: [
      { q: 'Куда переносится информация во сне?', o: ['Из гиппокампа в кору', 'Из коры в гиппокамп', 'В мозжечок'], a: 0, why: '«im Hippocampus zwischengespeichert … in die Großhirnrinde übertragen».' },
      { q: 'Можно ли усилить эффект звуками?', o: ['Это пока исследуется', 'Да, доказано', 'Нет, доказано'], a: 0, why: '«ist Gegenstand aktueller Forschung».' },
    ] },
  { id: 'foederalismus', level: 'C2', field: 'Staat', themes: ['staat', 'gesellschaft'], title: 'Föderalismus in Deutschland', ru: 'Федерализм в Германии',
    text: [
      { t: 'Die Bundesrepublik besteht aus sechzehn Ländern, die über eigene Verfassungen, Parlamente und Regierungen verfügen.', ru: 'Федеративная Республика состоит из шестнадцати земель, у которых есть свои конституции, парламенты и правительства.' },
      { t: 'Gesetze, die die Interessen der Länder berühren, bedürfen der Zustimmung des Bundesrates.', ru: 'Законы, затрагивающие интересы земель, требуют одобрения Бундесрата.' },
      { t: 'Die Bildungspolitik fällt weitgehend in die Zuständigkeit der Länder, was immer wieder zu Debatten über einheitliche Standards führt.', ru: 'Образовательная политика в основном относится к компетенции земель, что раз за разом вызывает споры о единых стандартах.' },
      { t: 'Befürworter sehen darin einen Wettbewerb um die besten Lösungen, Kritiker einen Flickenteppich.', ru: 'Сторонники видят в этом конкуренцию за лучшие решения, критики — «лоскутное одеяло».' },
    ],
    q: [
      { q: 'Чьё одобрение нужно для законов, затрагивающих земли?', o: ['Бундесрата', 'Бундестага', 'Президента'], a: 0, why: '«bedürfen der Zustimmung des Bundesrates».' },
      { q: '«Flickenteppich» здесь значит…', o: ['разнородность правил', 'ковёр', 'бедность'], a: 0, why: 'Образ «лоскутного одеяла» — разные правила в каждой земле.' },
    ] },
  { id: 'one-health', level: 'C2', field: 'Tiermedizin', themes: ['vet', 'gesundheit', 'wissenschaft'], title: 'One Health: Tier, Mensch, Umwelt', ru: 'One Health: животное, человек, среда',
    text: [
      { t: 'Rund sechzig Prozent der bekannten Infektionskrankheiten des Menschen sind Zoonosen, also Krankheiten, die zwischen Tier und Mensch übertragen werden.', ru: 'Около шестидесяти процентов известных инфекционных болезней человека — зоонозы, то есть болезни, передающиеся между животными и человеком.' },
      { t: 'Der One-Health-Ansatz betrachtet die Gesundheit von Mensch, Tier und Umwelt daher als untrennbar miteinander verbunden.', ru: 'Поэтому подход One Health рассматривает здоровье человека, животных и окружающей среды как неразрывно связанные.' },
      { t: 'Tierärztinnen und Tierärzte spielen eine Schlüsselrolle, etwa bei der Überwachung von Tierseuchen und beim verantwortungsvollen Einsatz von Antibiotika.', ru: 'Ветеринары играют ключевую роль, например в надзоре за эпизоотиями и в ответственном применении антибиотиков.' },
      { t: 'Denn Resistenzen, die in der Nutztierhaltung entstehen, können auch die Humanmedizin gefährden.', ru: 'Ведь резистентность, возникающая в животноводстве, может угрожать и медицине человека.' },
    ],
    q: [
      { q: 'Что такое зоонозы?', o: ['Болезни, передающиеся между животными и людьми', 'Болезни растений', 'Наследственные болезни'], a: 0, why: 'Определение дано в первой фразе.' },
      { q: 'Почему важны антибиотики в ветеринарии?', o: ['Резистентность угрожает и людям', 'Они дорогие', 'Их запрещено применять'], a: 0, why: 'Последняя фраза.' },
    ] },
];

/* Настоящие источники: [название, ссылка, что там] */
const SOURCES = [
  ['TestDaF — официальный сайт', 'https://www.testdaf.de', 'бесплатные тренировочные материалы и пробный экзамен'],
  ['DW — Deutsch lernen', 'https://learngerman.dw.com/de/overview', 'курсы и новости по уровням A1–C1'],
  ['nachrichtenleicht.de', 'https://www.nachrichtenleicht.de', 'новости простым языком (A2–B1)'],
  ['tagesschau.de', 'https://www.tagesschau.de', 'новости (B2–C2)'],
  ['Spektrum.de', 'https://www.spektrum.de', 'наука и нейробиология (C1–C2)'],
  ['dasGehirn.info', 'https://www.dasgehirn.info', 'нейробиология популярно (C1–C2)'],
  ['Bundeszentrale für politische Bildung', 'https://www.bpb.de', 'государство, политика, общество (B2–C2)'],
  ['Handelsblatt', 'https://www.handelsblatt.com', 'экономика и бизнес (C1–C2)'],
  ['Bundestierärztekammer', 'https://www.bundestieraerztekammer.de', 'ветеринария: профессия, тиерзащита (C2)'],
  ['Friedrich-Loeffler-Institut', 'https://www.fli.de', 'здоровье животных, эпизоотии (C2)'],
];
