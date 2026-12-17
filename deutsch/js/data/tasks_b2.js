/* =====================================================================
   KLAR — B2: задания в формате экзаменов и Redemittel.
   Goethe-Zertifikat B2: Lesen 1–5, Hören 1–4, Schreiben 1 (Forumsbeitrag) и 2 (formelle Nachricht), Sprechen 1 (Vortrag) и 2 (Diskussion).
   telc Deutsch B2: Leseverstehen, Sprachbausteine 1–2, halbformelle E-Mail, Sprechen 1–3 (Erfahrungen, Diskussion, Planen).
   TestDaF (TDN 3–4): Grafik beschreiben, Stellung nehmen, Rat geben, Hypothesen.
   ===================================================================== */

_T('b2-1', {
  rm: [
    { de: 'Ich würde dir raten, dich so früh wie möglich für die Prüfungen anzumelden.', ru: 'Я бы советовал тебе как можно раньше записаться на экзамены.', f: 'дать совет (TestDaF Sprechen)' },
    { de: 'An deiner Stelle würde ich in die Sprechstunde gehen.', ru: 'На твоём месте я бы сходил на консультацию.', f: 'совет' },
    { de: 'Die Mensa ist samstags geschlossen.', ru: 'Столовая по субботам закрыта.', f: 'пассив состояния' },
    { de: 'Hier wird nicht gegessen und nicht getrunken.', ru: 'Здесь не едят и не пьют.', f: 'безличный пассив в правилах' },
  ],
  tasks: [
    { k: 'lesen', title: 'Benutzungsordnung der Universitätsbibliothek', ts: 'Goethe B2 Lesen, Teil 5 (Regeln, Ordnung)',
      task: 'Прочитайте правила библиотеки. Правильно или неправильно?',
      text: [
        { t: '§ 1 Die Nutzung der Bibliothek ist für alle Angehörigen der Universität gebührenfrei. Externe Nutzerinnen und Nutzer entrichten eine Jahresgebühr von 20 Euro.', ru: '§ 1 Пользование библиотекой для всех членов университета бесплатно. Внешние пользователи вносят годовую плату 20 евро.' },
        { t: '§ 2 Taschen, Jacken und Mäntel sind in den dafür vorgesehenen Schließfächern aufzubewahren. Getränke in verschlossenen Flaschen sind erlaubt.', ru: '§ 2 Сумки, куртки и пальто следует оставлять в предназначенных для этого шкафчиках. Напитки в закрытых бутылках разрешены.' },
        { t: '§ 3 Die Leihfrist beträgt vier Wochen. Sie kann zweimal online verlängert werden, wenn keine Vormerkung durch andere Nutzer vorliegt.', ru: '§ 3 Срок выдачи — четыре недели. Его можно дважды продлить онлайн, если книгу не зарезервировали другие пользователи.' },
        { t: '§ 4 Bei Überschreitung der Leihfrist wird eine Säumnisgebühr von 50 Cent pro Tag und Medium erhoben. Wiederholte Verstöße können zum befristeten Ausschluss von der Ausleihe führen.', ru: '§ 4 При превышении срока взимается пеня 50 центов в день за каждую единицу. Повторные нарушения могут повлечь временное лишение права брать книги.' },
      ],
      q: [
        { q: 'Студенты университета платят за библиотеку 20 евро.', o: ['Richtig', 'Falsch'], a: 1, why: '§ 1: для членов университета бесплатно, 20 евро платят внешние.' },
        { q: 'Воду в закрытой бутылке можно брать с собой.', o: ['Richtig', 'Falsch'], a: 0, why: '§ 2: «Getränke in verschlossenen Flaschen sind erlaubt».' },
        { q: 'Срок продлевается всегда.', o: ['Richtig', 'Falsch'], a: 1, why: '§ 3: только если книгу не зарезервировали другие («wenn keine Vormerkung durch andere Nutzer vorliegt»).' },
      ] },
    { k: 'sprechen', title: 'Einem Studienanfänger einen Rat geben', ts: 'TestDaF Sprechen: Rat geben / Goethe B2 Sprechen',
      task: 'Ваш знакомый начинает учиться в Германии и не знает, как организовать первый семестр. Дайте совет: опишите ситуацию, предложите 2–3 решения и обоснуйте лучшее.',
      cards: ['Situation verstehen', 'Möglichkeiten nennen', 'beste Lösung begründen', 'Mut machen'],
      model: [
        { t: 'Ich kann gut verstehen, dass du am Anfang unsicher bist – das ging mir genauso.', ru: 'Я хорошо понимаю, что ты сначала не уверен — у меня было так же.' },
        { t: 'Du hast mehrere Möglichkeiten: Du könntest eine Einführungswoche besuchen oder dich an die Studienberatung wenden.', ru: 'У тебя несколько вариантов: ты мог бы пойти на вводную неделю или обратиться в консультацию по учёбе.' },
        { t: 'An deiner Stelle würde ich außerdem eine Lerngruppe suchen, weil man zusammen motivierter ist.', ru: 'На твоём месте я бы ещё нашёл учебную группу, потому что вместе больше мотивации.' },
        { t: 'Am wichtigsten finde ich aber, dass du dich rechtzeitig für die Prüfungen anmeldest. Sonst verlierst du ein Semester.', ru: 'Но самым важным я считаю вовремя записаться на экзамены. Иначе потеряешь семестр.' },
      ], why: 'Совет в TestDaF оценивается по структуре: понимание ситуации → варианты (Konjunktiv II) → обоснованный выбор.' },
  ],
});

_T('b2-2', {
  rm: [
    { de: 'Die Studie kommt zu dem Ergebnis, dass …', ru: 'Исследование приходит к выводу, что…', f: 'передать результат' },
    { de: 'Den Forschern zufolge spielt der Schlaf eine entscheidende Rolle.', ru: 'По данным исследователей, сон играет решающую роль.', f: 'ссылка на источник' },
    { de: 'Allerdings ist die Aussagekraft der Studie begrenzt.', ru: 'Однако доказательная сила исследования ограничена.', f: 'критика исследования' },
    { de: 'Die Ergebnisse müssten in weiteren Experimenten überprüft werden.', ru: 'Результаты следовало бы проверить в других экспериментах.', f: 'вывод' },
  ],
  tasks: [
    { k: 'lesen', title: 'Forschung kompakt: Musik und Konzentration', ts: 'TestDaF Lesen: richtig / falsch / Text sagt dazu nichts',
      task: 'Прочитайте научно-популярный текст. Отметьте: верно, неверно или в тексте этого нет.',
      text: [
        { t: 'Hilft Musik beim Lernen? Ein an der Universität Wien entwickeltes Experiment liefert eine differenzierte Antwort.', ru: 'Помогает ли музыка учиться? Эксперимент, разработанный в Венском университете, даёт неоднозначный ответ.' },
        { t: 'Die 120 untersuchten Personen lösten Matheaufgaben – entweder in Stille oder mit Musik im Hintergrund.', ru: '120 исследуемых решали задачи по математике — либо в тишине, либо с музыкой на фоне.' },
        { t: 'Ruhige Instrumentalmusik hatte keinen messbaren Einfluss. Musik mit deutschem Gesang verschlechterte die Ergebnisse dagegen deutlich.', ru: 'Спокойная инструментальная музыка не оказала измеримого влияния. А музыка с немецким вокалом заметно ухудшила результаты.' },
        { t: 'Die Forscher vermuten, dass das Gehirn verständliche Wörter automatisch verarbeitet und dadurch abgelenkt wird.', ru: 'Исследователи предполагают, что мозг автоматически обрабатывает понятные слова и поэтому отвлекается.' },
      ],
      q: [
        { q: 'В эксперименте участвовали 120 человек.', o: ['richtig', 'falsch', 'нет в тексте'], a: 0, why: '«Die 120 untersuchten Personen».' },
        { q: 'Инструментальная музыка улучшила результаты.', o: ['richtig', 'falsch', 'нет в тексте'], a: 1, why: '«keinen messbaren Einfluss» — не улучшила и не ухудшила.' },
        { q: 'Участники были студентами.', o: ['richtig', 'falsch', 'нет в тексте'], a: 2, why: 'О том, кто были участники, текст ничего не говорит.' },
      ] },
    { k: 'hoeren', title: 'Vortrag: Wie entsteht eine Studie?', ts: 'Goethe B2 Hören, Teil 4 (Vortrag)',
      task: 'Прослушайте фрагмент доклада и выберите правильный ответ.',
      text: [
        { t: 'Meine Damen und Herren, heute möchte ich Ihnen zeigen, wie eine wissenschaftliche Studie entsteht.', ru: 'Дамы и господа, сегодня я хочу показать вам, как появляется научное исследование.' },
        { t: 'Am Anfang steht immer eine Frage, aus der eine Hypothese abgeleitet wird.', ru: 'В начале всегда стоит вопрос, из которого выводится гипотеза.' },
        { t: 'Danach wird geplant, wie man die Hypothese überprüfen kann – das ist oft der schwierigste Teil.', ru: 'Потом планируют, как проверить гипотезу, — часто это самая трудная часть.' },
        { t: 'Bevor eine Arbeit veröffentlicht wird, lesen andere Wissenschaftler sie kritisch. Man nennt das Peer-Review.', ru: 'Прежде чем работу опубликуют, её критически читают другие учёные. Это называется рецензированием.' },
      ],
      q: [
        { q: 'Что стоит в начале исследования?', o: ['Вопрос', 'Эксперимент', 'Публикация'], a: 0, why: '«Am Anfang steht immer eine Frage».' },
        { q: 'Что докладчик называет самой трудной частью?', o: ['Планирование проверки гипотезы', 'Поиск денег', 'Написание статьи'], a: 0, why: '«wie man die Hypothese überprüfen kann – das ist oft der schwierigste Teil».' },
        { q: 'Что такое Peer-Review?', o: ['Проверка работы другими учёными', 'Опрос участников', 'Пресс-релиз'], a: 0, why: '«lesen andere Wissenschaftler sie kritisch».' },
      ] },
  ],
});

_T('b2-3', {
  rm: [
    { de: 'Meiner Ansicht nach überwiegen die Vorteile.', ru: 'На мой взгляд, преимущества перевешивают.', f: 'мнение' },
    { de: 'Ein wichtiges Argument dafür ist, dass …', ru: 'Важный аргумент в пользу этого — то, что…', f: 'аргумент за' },
    { de: 'Dagegen spricht allerdings, dass …', ru: 'Против этого, однако, говорит то, что…', f: 'аргумент против' },
    { de: 'Aus eigener Erfahrung kann ich sagen, dass …', ru: 'По собственному опыту могу сказать, что…', f: 'личный пример' },
    { de: 'Abschließend möchte ich betonen, dass …', ru: 'В заключение хочу подчеркнуть, что…', f: 'вывод' },
  ],
  tasks: [
    { k: 'lesen', title: 'Blogbeiträge: Vier-Tage-Woche', ts: 'Goethe B2 Lesen, Teil 1 (Meinungen zuordnen)',
      task: 'Прочитайте мнения. Кто это говорит?',
      text: [
        { t: 'Anna (Grafikerin): Seit wir nur vier Tage arbeiten, bin ich viel kreativer. Am Freitag erledige ich Arzttermine und Einkäufe.', ru: 'Анна (графический дизайнер): С тех пор как мы работаем четыре дня, я гораздо креативнее. В пятницу я хожу к врачу и за покупками.' },
        { t: 'Bernd (Handwerker): In meinem Betrieb geht das nicht. Die Kunden wollen fünf Tage die Woche bedient werden.', ru: 'Бернд (ремесленник): На моём предприятии так не выйдет. Клиенты хотят, чтобы их обслуживали пять дней в неделю.' },
        { t: 'Carla (Personalchefin): Wir haben dadurch mehr Bewerbungen bekommen. Für die Anwerbung von Fachkräften ist das ein echtes Argument.', ru: 'Карла (начальник отдела кадров): Благодаря этому у нас стало больше заявлений. Для привлечения специалистов это настоящий аргумент.' },
      ],
      q: [
        { q: 'Кто считает, что для его профессии это невозможно?', o: ['Anna', 'Bernd', 'Carla'], a: 1, why: '«In meinem Betrieb geht das nicht».' },
        { q: 'Кто говорит о преимуществе при найме?', o: ['Anna', 'Bernd', 'Carla'], a: 2, why: '«mehr Bewerbungen … Anwerbung von Fachkräften».' },
        { q: 'Кто пользуется свободным днём для дел?', o: ['Anna', 'Bernd', 'Carla'], a: 0, why: '«Am Freitag erledige ich Arzttermine und Einkäufe».' },
      ] },
    { k: 'schreiben', title: 'Forumsbeitrag: Homeoffice für alle?', ts: 'Goethe B2 Schreiben, Teil 1 (Forumsbeitrag, ca. 150 Wörter)', words: 150,
      task: 'В онлайн-форуме обсуждают: должна ли удалёнка стать правом каждого сотрудника? Напишите своё мнение (около 150 слов).',
      points: ['ваше мнение', 'аргументы за и против', 'пример из своего опыта', 'альтернатива или вывод'],
      model: [
        { t: 'Ich habe die Diskussion mit großem Interesse verfolgt und möchte meine Meinung dazu äußern.', ru: 'Я с большим интересом следила за дискуссией и хочу высказать своё мнение.' },
        { t: 'Ein wichtiges Argument für das Homeoffice ist der Wegfall langer Arbeitswege, wodurch man Zeit und Geld spart.', ru: 'Важный аргумент за удалёнку — отпадение долгой дороги, благодаря чему экономишь время и деньги.' },
        { t: 'Dagegen spricht allerdings, dass der Kontakt zu den Kollegen leidet und Beruf und Privatleben verschwimmen.', ru: 'Против говорит то, что страдает контакт с коллегами, а работа и личная жизнь смешиваются.' },
        { t: 'Aus eigener Erfahrung kann ich sagen, dass ich zu Hause konzentrierter arbeite, mich aber manchmal einsam fühle.', ru: 'По своему опыту могу сказать, что дома работаю сосредоточеннее, но иногда чувствую себя одиноко.' },
        { t: 'Ein Recht auf Homeoffice halte ich trotzdem für sinnvoll, wenn es feste Bürotage für das Team gibt.', ru: 'Право на удалёнку я всё же считаю разумным при условии, что у команды есть постоянные офисные дни.' },
      ], why: 'Teil 1 оценивает: все пункты, связность (allerdings, dagegen, wodurch), именной стиль и словарь темы.' },
  ],
});

_T('b2-4', {
  rm: [
    { de: 'Ich bin grundsätzlich dafür, aber man muss bedenken, dass …', ru: 'Я в принципе за, но нужно учитывать, что…', f: 'взвешенная позиция' },
    { de: 'Da muss ich Ihnen widersprechen.', ru: 'Тут я должен вам возразить.', f: 'возражение' },
    { de: 'Das sehe ich ähnlich, allerdings …', ru: 'Я вижу это похоже, однако…', f: 'частичное согласие' },
    { de: 'Wie wäre es mit einem Kompromiss: …', ru: 'Как насчёт компромисса: …', f: 'предложить решение' },
    { de: 'Das Problem lässt sich nur gemeinsam lösen.', ru: 'Эту проблему можно решить только вместе.', f: 'sich lassen' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Radiodiskussion: Windräder vor der Haustür?', ts: 'Goethe B2 Hören, Teil 3 (Gesprächsrunde)',
      task: 'Прослушайте дискуссию. Кто что говорит?',
      text: [
        { t: 'Moderatorin: Herr Krause, seit zwei Jahren drehen sich in unmittelbarer Nähe Ihres Hauses zwölf Windräder. Wie hat sich Ihr Alltag dadurch verändert?', ru: 'Ведущая: Господин Краузе, уже два года в непосредственной близости от вашего дома вращаются двенадцать ветряков. Как изменилась из-за этого ваша повседневная жизнь?' },
        { t: 'Herr Krause: Ehrlich gesagt hatte ich anfangs große Bedenken wegen des Lärms und des Schattenwurfs. Inzwischen höre ich die Windräder kaum noch, man gewöhnt sich erstaunlich schnell daran.', ru: 'Господин Краузе: Честно говоря, поначалу я сильно опасался шума и мелькающей тени от лопастей. Теперь я почти не слышу ветряки — привыкаешь на удивление быстро.' },
        { t: 'Frau Neumann: Mich stört vor allem, dass die Landschaft zerstört wird, die für unsere Region und den Tourismus prägend war. Ein solcher Eingriff lässt sich nicht mehr rückgängig machen.', ru: 'Госпожа Нойман: Меня прежде всего беспокоит, что разрушается ландшафт, определявший облик нашего региона и туризм. Такое вмешательство уже не обратить вспять.' },
        { t: 'Herr Krause: Das verstehe ich, aber wir verdienen als Gemeinde jetzt mit: Aus den Pachteinnahmen wurde zum Beispiel der Kindergarten renoviert, und der Strompreis für die Anwohner ist gesunken.', ru: 'Господин Краузе: Понимаю, но теперь мы как община тоже зарабатываем: на арендные доходы, например, отремонтировали детский сад, а цена электричества для жителей снизилась.' },
      ],
      q: [
        { q: 'Господина Краузе сейчас сильно беспокоит шум.', o: ['Richtig', 'Falsch'], a: 1, why: '«Inzwischen höre ich die Windräder kaum noch».' },
        { q: 'Госпожу Нойман беспокоит разрушение ландшафта.', o: ['Richtig', 'Falsch'], a: 0, why: '«dass die Landschaft zerstört wird».' },
        { q: 'Община получает выгоду от ветропарка.', o: ['Richtig', 'Falsch'], a: 0, why: '«wir verdienen als Gemeinde jetzt mit».' },
      ] },
    { k: 'sprechen', title: 'Diskussion: Sollen Solaranlagen auf allen Neubauten Pflicht sein?', ts: 'Goethe B2 Sprechen, Teil 2 (Diskussion) / telc B2 Teil 2',
      task: 'Обсудите с партнёром: должны ли солнечные панели быть обязательными на всех новых домах? Выскажите мнение, приведите аргументы, ответьте на возражения, найдите решение.',
      cards: ['Meinung äußern', 'begründen', 'auf Gegenargumente reagieren', 'Lösung finden'],
      model: [
        { t: 'Ich bin grundsätzlich dafür, weil Sonnenenergie kostenlos und überall verfügbar ist.', ru: 'Я в принципе за, потому что солнечная энергия бесплатна и доступна везде.' },
        { t: 'Da muss ich dir widersprechen: Für junge Familien ist ein Haus ohnehin schon kaum zu bezahlen.', ru: 'Тут я должен возразить: для молодых семей дом и так почти не по карману.' },
        { t: 'Das sehe ich ähnlich, allerdings spart man langfristig Stromkosten.', ru: 'Я вижу это похоже, однако в долгосрочной перспективе экономишь на электричестве.' },
        { t: 'Wie wäre es mit einem Kompromiss: eine Pflicht, aber mit staatlicher Förderung?', ru: 'Как насчёт компромисса: обязанность, но с государственной поддержкой?' },
      ], why: 'Teil 2 оценивает взаимодействие: реакция на партнёра, аргументы, поиск решения. Passiversatz («ist kaum zu bezahlen») звучит естественно.' },
  ],
});

_T('b2-5', {
  rm: [
    { de: 'Ich wende mich an Sie, weil …', ru: 'Я обращаюсь к вам, потому что…', f: 'начало официального письма' },
    { de: 'Ich wäre Ihnen dankbar, wenn Sie mir mitteilen könnten, …', ru: 'Я была бы вам благодарна, если бы вы могли сообщить мне…', f: 'вежливая просьба' },
    { de: 'Er tut so, als ob nichts passiert wäre.', ru: 'Он делает вид, будто ничего не случилось.', f: 'als ob' },
    { de: 'Ich fühle mich, als hätte ich Fieber.', ru: 'Я чувствую себя так, будто у меня температура.', f: 'als + Konjunktiv II' },
  ],
  tasks: [
    { k: 'lesen', title: 'Zeitungsartikel: Gesund durch Bewegung am Arbeitsplatz', ts: 'Goethe B2 Lesen, Teil 2 (Zeitungsartikel)',
      task: 'Прочитайте статью и выберите правильный ответ.',
      text: [
        { t: 'Immer mehr Unternehmen bieten ihren Mitarbeitern Sportkurse während der Arbeitszeit an.', ru: 'Всё больше компаний предлагают сотрудникам спортивные курсы в рабочее время.' },
        { t: 'Bei einem Versicherungskonzern in Köln sank die Zahl der Krankheitstage dadurch innerhalb von zwei Jahren um ein Fünftel.', ru: 'В страховом концерне в Кёльне число больничных дней благодаря этому за два года снизилось на пятую часть.' },
        { t: 'Die Kosten trägt zum Teil die Krankenkasse, denn Prävention ist gesetzlich vorgesehen.', ru: 'Расходы частично несёт больничная касса, ведь профилактика предусмотрена законом.' },
        { t: 'Kritiker bemängeln, dass vor allem ohnehin sportliche Mitarbeiter teilnehmen.', ru: 'Критики указывают, что участвуют в основном и так спортивные сотрудники.' },
      ],
      q: [
        { q: 'Как изменилось число больничных дней в Кёльне?', o: ['Снизилось на пятую часть', 'Выросло', 'Не изменилось'], a: 0, why: '«sank … um ein Fünftel».' },
        { q: 'Кто частично платит за курсы?', o: ['Больничная касса', 'Сотрудники', 'Город'], a: 0, why: '«Die Kosten trägt zum Teil die Krankenkasse».' },
        { q: 'Что критикуют?', o: ['Участвуют в основном спортивные люди', 'Курсы слишком дорогие', 'Курсы проходят после работы'], a: 0, why: '«vor allem ohnehin sportliche Mitarbeiter teilnehmen».' },
      ] },
    { k: 'schreiben', title: 'Formelle Nachricht an die Krankenkasse', ts: 'Goethe B2 Schreiben, Teil 2 (formelle Nachricht, ca. 100 Wörter)', words: 100,
      task: 'Вы хотите пройти курс против стресса. Напишите в свою больничную кассу (около 100 слов).',
      points: ['почему вам нужен курс', 'спросите об оплате', 'спросите о документах', 'вежливое завершение'],
      model: [
        { t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа,' },
        { t: 'ich wende mich an Sie, weil ich seit einigen Monaten unter Schlafstörungen leide und einen Kurs zur Stressbewältigung besuchen möchte.', ru: 'я обращаюсь к вам, потому что уже несколько месяцев страдаю нарушениями сна и хочу пройти курс по преодолению стресса.' },
        { t: 'Ich wäre Ihnen dankbar, wenn Sie mir mitteilen könnten, ob und in welcher Höhe Sie die Kosten übernehmen.', ru: 'Я была бы вам благодарна, если бы вы сообщили, берёте ли вы на себя расходы и в каком размере.' },
        { t: 'Außerdem würde ich gern wissen, welche Unterlagen ich nach dem Kurs einreichen muss.', ru: 'Кроме того, я хотела бы знать, какие документы нужно подать после курса.' },
        { t: 'Für Ihre Antwort bedanke ich mich im Voraus. Mit freundlichen Grüßen, Daria Petrova', ru: 'Заранее благодарю за ответ. С уважением, Дарья Петрова' },
      ], why: 'Teil 2: формальный регистр, все пункты, вежливые формулы с Konjunktiv II и косвенные вопросы (ob, welche).' },
  ],
});

_T('b2-6', {
  rm: [
    { de: 'Laut dem Bericht sei die Zahl der Nutzer gestiegen.', ru: 'Согласно отчёту, число пользователей якобы выросло.', f: 'косвенная речь' },
    { de: 'Der Experte betonte, man müsse die Quellen prüfen.', ru: 'Эксперт подчеркнул, что источники нужно проверять.', f: 'Konjunktiv I' },
    { de: 'Wie die Zeitung berichtet, …', ru: 'Как сообщает газета, …', f: 'ссылка на источник' },
    { de: 'Es ist umstritten, ob …', ru: 'Спорно, …ли', f: 'выразить спорность' },
  ],
  tasks: [
    { k: 'lesen', title: 'Sprachbausteine: Leserbrief zum Datenschutz', ts: 'telc Deutsch B2, Sprachbausteine Teil 1 (Grammatik)',
      task: 'Выберите слово, которое подходит в пропуск.',
      text: [
        { t: 'Sehr geehrte Redaktion, Ihr Artikel über den Datenschutz hat mich sehr interessiert.', ru: 'Уважаемая редакция, ваша статья о защите данных меня очень заинтересовала.' },
        { t: 'Sie schreiben, viele Nutzer ___(1) nicht, welche Daten gespeichert werden.', ru: 'Вы пишете, что многие пользователи не знают, какие данные сохраняются.' },
        { t: 'Ich habe deshalb geprüft, ___(2) Daten meine Lieblings-App sammelt – und war schockiert.', ru: 'Поэтому я проверил, какие данные собирает моё любимое приложение, — и был в шоке.' },
        { t: '___(3) ich die App gelöscht habe, bekomme ich trotzdem noch Werbung.', ru: 'Хотя я удалил приложение, я всё равно получаю рекламу.' },
      ],
      q: [
        { q: '(1) Sie schreiben, viele Nutzer ___ nicht …', o: ['wüssten', 'wissen sie', 'gewusst'], a: 0, why: 'Косвенная речь: K I «wissen» = индикатив → замена на K II «wüssten».' },
        { q: '(2) … geprüft, ___ Daten meine App sammelt.', o: ['welche', 'was', 'wie'], a: 0, why: 'Косвенный вопрос «какие данные» → welche.' },
        { q: '(3) ___ ich die App gelöscht habe, bekomme ich trotzdem Werbung.', o: ['Obwohl', 'Weil', 'Damit'], a: 0, why: 'Уступка → obwohl.' },
      ] },
    { k: 'hoeren', title: 'Interview: Leben ohne Smartphone', ts: 'Goethe B2 Hören, Teil 2 (Interview)',
      task: 'Прослушайте интервью и выберите правильный ответ.',
      text: [
        { t: 'Reporterin: Herr Weber, Sie haben ein ganzes Jahr lang bewusst auf Ihr Smartphone verzichtet. Was hat Sie zu diesem Experiment bewogen?', ru: 'Репортёр: Господин Вебер, вы целый год сознательно обходились без смартфона. Что подтолкнуло вас к этому эксперименту?' },
        { t: 'Herr Weber: Ich habe irgendwann gemerkt, dass ich ständig auf das Display schaue, selbst beim Abendessen mit meiner Familie, und dass meine Konzentration darunter erheblich gelitten hat.', ru: 'Господин Вебер: В какой-то момент я заметил, что постоянно смотрю на экран, даже за ужином с семьёй, и что моя концентрация от этого сильно пострадала.' },
        { t: 'Am Anfang war die Umstellung schwieriger als erwartet, weil ich keine Bahntickets mehr kaufen konnte und für jede Kleinigkeit wieder zum Schalter gehen musste.', ru: 'Поначалу перестроиться было труднее, чем я ожидал: я не мог больше покупать билеты на поезд, и из-за каждой мелочи приходилось снова идти в кассу.' },
        { t: 'Inzwischen schlafe ich besser und lese wieder regelmäßig Bücher. Ganz zurück will ich nicht – heute nutze ich ein einfaches Handy, mit dem man nur telefonieren und Nachrichten schreiben kann.', ru: 'Теперь я лучше сплю и снова регулярно читаю книги. Полностью возвращаться не хочу — сегодня я пользуюсь простым телефоном, по которому можно только звонить и писать сообщения.' },
      ],
      q: [
        { q: 'Почему господин Вебер отказался от смартфона?', o: ['Он постоянно смотрел на экран', 'Телефон сломался', 'Из-за защиты данных'], a: 0, why: '«dass ich ständig auf das Display schaue».' },
        { q: 'Что было трудным вначале?', o: ['Покупать билеты', 'Звонить семье', 'Работать'], a: 0, why: '«weil ich keine Bahntickets mehr kaufen konnte».' },
        { q: 'Что он делает сейчас?', o: ['Пользуется простым телефоном', 'Снова пользуется смартфоном', 'Живёт совсем без телефона'], a: 0, why: '«heute nutze ich ein einfaches Handy».' },
      ] },
  ],
});

_T('b2-7', {
  rm: [
    { de: 'In meinem Vortrag geht es um das Thema …', ru: 'В моём докладе речь пойдёт о теме…', f: 'начать доклад (Goethe B2 Sprechen 1)' },
    { de: 'Zunächst möchte ich …, anschließend …, zum Schluss …', ru: 'Сначала я хотел бы…, затем…, в конце…', f: 'структура доклада' },
    { de: 'In meinem Heimatland ist die Situation ganz anders: …', ru: 'В моей стране ситуация совсем другая: …', f: 'сравнение со своей страной' },
    { de: 'Zwar …, dennoch …', ru: 'Хотя…, тем не менее…', f: 'уступка' },
    { de: 'Damit komme ich zum Schluss.', ru: 'На этом я перехожу к заключению.', f: 'завершить' },
  ],
  tasks: [
    { k: 'lesen', title: 'Leserbriefe: Brauchen wir mehr Zuwanderung?', ts: 'Goethe B2 Lesen, Teil 4 (Leserbriefe)',
      task: 'Прочитайте письма читателей. Автор за увеличение иммиграции?',
      text: [
        { t: 'Ingrid S.: Ohne die Pflegekräfte aus dem Ausland wäre unser Altenheim längst geschlossen. Wir brauchen dringend mehr davon.', ru: 'Ингрид С.: Без сиделок из-за рубежа наш дом престарелых давно бы закрылся. Нам срочно нужно больше таких работников.' },
        { t: 'Thomas K.: Zwar fehlen Fachkräfte, dennoch sollten wir zuerst die Arbeitslosen im eigenen Land besser ausbilden.', ru: 'Томас К.: Специалистов, конечно, не хватает, но сначала нам стоит лучше обучать безработных в своей стране.' },
        { t: 'Leyla A.: Ich bin selbst mit zwölf nach Deutschland gekommen. Zuwanderung ist eine Chance, wenn man in Sprache und Bildung investiert.', ru: 'Лейла А.: Я сама приехала в Германию в двенадцать лет. Иммиграция — это шанс, если вкладываться в язык и образование.' },
      ],
      q: [
        { q: 'Ингрид — за?', o: ['Ja', 'Nein'], a: 0, why: '«Wir brauchen dringend mehr davon».' },
        { q: 'Томас — за?', o: ['Ja', 'Nein'], a: 1, why: '«zuerst die Arbeitslosen … besser ausbilden» — сначала другие меры.' },
        { q: 'Лейла — за?', o: ['Ja', 'Nein'], a: 0, why: '«Zuwanderung ist eine Chance».' },
      ] },
    { k: 'sprechen', title: 'Vortrag: Leben in der Stadt oder auf dem Land?', ts: 'Goethe B2 Sprechen, Teil 1 (Vortrag halten, ca. 4 Minuten)',
      task: 'Сделайте доклад: представьте тему, опишите ситуацию в вашей стране, назовите плюсы и минусы, выскажите мнение и подведите итог.',
      cards: ['Einleitung', 'Situation im Heimatland', 'Vor- und Nachteile', 'eigene Meinung', 'Schluss'],
      model: [
        { t: 'In meinem Vortrag geht es um die Frage, ob man besser in der Stadt oder auf dem Land lebt.', ru: 'В моём докладе речь о том, где лучше жить — в городе или в деревне.' },
        { t: 'In meinem Heimatland ziehen viele junge Menschen in die Großstädte, während die Dörfer zunehmend veröden.', ru: 'В моей стране многие молодые люди переезжают в большие города, тогда как деревни всё больше пустеют.' },
        { t: 'Die Stadt bietet Arbeitsplätze, Bildungsangebote und ein vielfältiges kulturelles Leben, wohingegen das Land ruhiger, naturnäher und deutlich günstiger ist.', ru: 'Город даёт рабочие места, образование и разнообразную культурную жизнь, тогда как сельская местность спокойнее, ближе к природе и значительно дешевле.' },
        { t: 'Zwar ist das Leben auf dem Land gesünder, dennoch würde ich im Moment die Stadt wählen.', ru: 'Хотя жизнь в деревне здоровее, сейчас я бы выбрала город.' },
        { t: 'Damit komme ich zum Schluss: Welche Wahl die richtige ist, hängt maßgeblich von der jeweiligen Lebensphase ab. Vielen Dank für Ihre Aufmerksamkeit!', ru: 'На этом перехожу к заключению: какой выбор правильный, во многом зависит от конкретного этапа жизни. Спасибо за внимание!' },
      ], why: 'Teil 1 оценивает структуру доклада и связки: während, wohingegen, zwar … dennoch.' },
  ],
});

_T('b2-8', {
  rm: [
    { de: 'Aufgrund der hohen Kosten …', ru: 'Из-за высоких расходов…', f: 'причина (именной стиль)' },
    { de: 'Infolgedessen stiegen die Preise.', ru: 'Вследствие этого цены выросли.', f: 'следствие' },
    { de: 'Im Hinblick auf die Umwelt …', ru: 'С точки зрения экологии…', f: 'аспект' },
    { de: 'Zur Verbesserung der Lage schlage ich vor, …', ru: 'Для улучшения ситуации я предлагаю…', f: 'предложение' },
  ],
  tasks: [
    { k: 'lesen', title: 'Lückentext: Regionale Produkte', ts: 'Goethe B2 Lesen, Teil 3 (Sätze einsetzen)',
      task: 'Какое предложение подходит в пропуск?',
      text: [
        { t: 'Immer mehr Verbraucher kaufen Lebensmittel aus ihrer Region. ___(1)', ru: 'Всё больше потребителей покупают продукты своего региона. ___(1)' },
        { t: 'Ein Apfel vom Bauern aus der Nähe legt nur wenige Kilometer zurück. ___(2)', ru: 'Яблоко от фермера поблизости проезжает лишь несколько километров. ___(2)' },
        { t: 'Allerdings sind regionale Produkte nicht automatisch umweltfreundlicher. ___(3)', ru: 'Однако региональные продукты не обязательно экологичнее. ___(3)' },
      ],
      q: [
        { q: 'Пропуск (1)', o: ['Sie wollen wissen, woher ihr Essen kommt.', 'Im Winter ist es oft kalt.', 'Deshalb fahren sie selten Auto.'], a: 0, why: 'Объясняет причину тренда из первого предложения.' },
        { q: 'Пропуск (2)', o: ['Ein Apfel aus Neuseeland dagegen reist um die halbe Welt.', 'Äpfel sind sehr gesund.', 'Der Bauer hat drei Kinder.'], a: 0, why: 'Противопоставление расстояний — логическое продолжение.' },
        { q: 'Пропуск (3)', o: ['Ein im Winter beheiztes Gewächshaus verbraucht zum Beispiel viel Energie.', 'Deshalb kaufen alle nur noch regional.', 'Der Preis spielt keine Rolle.'], a: 0, why: 'Пример, подтверждающий «allerdings … nicht automatisch».' },
      ] },
    { k: 'schreiben', title: 'Forumsbeitrag: Billig oder fair?', ts: 'Goethe B2 Schreiben, Teil 1 (Forumsbeitrag, ca. 150 Wörter)', words: 150,
      task: 'В форуме спрашивают: стоит ли платить больше за товары, произведённые в честных условиях? Напишите своё мнение (около 150 слов).',
      points: ['ваше мнение', 'причины низких цен', 'последствия для производителей', 'ваше предложение'],
      model: [
        { t: 'Zu dieser Frage habe ich eine klare Meinung: Ja, faire Produkte sind ihren Preis wert.', ru: 'У меня по этому вопросу чёткое мнение: да, честные товары стоят своих денег.' },
        { t: 'Aufgrund niedriger Löhne in Asien können Firmen T-Shirts für fünf Euro verkaufen.', ru: 'Из-за низких зарплат в Азии фирмы могут продавать футболки за пять евро.' },
        { t: 'Infolgedessen arbeiten dort viele Menschen unter gefährlichen Bedingungen.', ru: 'Вследствие этого многие люди там работают в опасных условиях.' },
        { t: 'Zur Verbesserung der Lage schlage ich vor, weniger, aber dafür bessere Kleidung zu kaufen.', ru: 'Для улучшения ситуации предлагаю покупать меньше одежды, но лучшего качества.' },
      ], why: 'Именной стиль с предлогами Genitiv (aufgrund, infolgedessen) делает текст плотным и «B2-шным».' },
  ],
});

_T('b2-9', {
  rm: [
    { de: 'Wenn es keine Autos mehr gäbe, würden die Städte ganz anders aussehen.', ru: 'Если бы машин больше не было, города выглядели бы совсем иначе.', f: 'гипотеза (TestDaF)' },
    { de: 'Das dürfte zur Folge haben, dass …', ru: 'Это, вероятно, приведёт к тому, что…', f: 'предположить последствия' },
    { de: 'Er wird wohl im Stau gestanden haben.', ru: 'Он, наверное, стоял в пробке.', f: 'предположение о прошлом' },
    { de: 'Das kann nicht stimmen.', ru: 'Этого не может быть.', f: 'субъективное können' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Kurznachrichten aus Wissenschaft und Technik', ts: 'Goethe B2 Hören, Teil 1 (kurze Texte)',
      task: 'Прослушайте короткие новости. Правильно или неправильно?',
      text: [
        { t: 'Erstmals hat ein Roboter in einer Münchner Klinik selbstständig eine einfache Operation durchgeführt. Ein Arzt überwachte den Eingriff.', ru: 'Впервые робот в мюнхенской клинике самостоятельно провёл простую операцию. Врач наблюдал за вмешательством.' },
        { t: 'Ein Start-up aus Hamburg hat eine App entwickelt, die Lebensmittelreste erkennt und Rezepte vorschlägt.', ru: 'Стартап из Гамбурга разработал приложение, которое распознаёт остатки продуктов и предлагает рецепты.' },
        { t: 'Laut einer Umfrage nutzt bereits jeder dritte Studierende KI-Programme für Hausarbeiten.', ru: 'Согласно опросу, уже каждый третий студент пользуется программами ИИ для курсовых.' },
      ],
      q: [
        { q: 'Робот оперировал совсем без контроля врача.', o: ['Richtig', 'Falsch'], a: 1, why: '«Ein Arzt überwachte den Eingriff».' },
        { q: 'Приложение из Гамбурга предлагает рецепты.', o: ['Richtig', 'Falsch'], a: 0, why: '«erkennt … und Rezepte vorschlägt».' },
        { q: 'Половина студентов использует ИИ для курсовых.', o: ['Richtig', 'Falsch'], a: 1, why: '«jeder dritte Studierende» — треть.' },
      ] },
    { k: 'sprechen', title: 'Hypothese: Was wäre, wenn KI alle Texte schreiben würde?', ts: 'TestDaF Sprechen: Hypothesen formulieren',
      task: 'Ответьте на вопрос: что изменилось бы в учёбе и работе, если бы все тексты писал искусственный интеллект? Назовите последствия и оцените их.',
      cards: ['Situation annehmen', 'Folgen für Studium', 'Folgen für Beruf', 'Bewertung'],
      model: [
        { t: 'Wenn KI alle Texte schreiben würde, müssten Universitäten ihre Prüfungen völlig neu gestalten.', ru: 'Если бы ИИ писал все тексты, университетам пришлось бы полностью изменить экзамены.' },
        { t: 'Mündliche Prüfungen dürften dann wieder wichtiger werden.', ru: 'Устные экзамены тогда, вероятно, снова стали бы важнее.' },
        { t: 'In vielen Berufen würde man Zeit sparen, allerdings könnten Journalisten und Übersetzer ihre Arbeit verlieren.', ru: 'Во многих профессиях сэкономили бы время, однако журналисты и переводчики могли бы потерять работу.' },
        { t: 'Insgesamt hätte das sowohl Vor- als auch Nachteile, aber kritisches Denken wäre wichtiger als je zuvor.', ru: 'В целом это имело бы и плюсы, и минусы, но критическое мышление стало бы важнее, чем когда-либо.' },
      ], why: 'Гипотеза = Konjunktiv II (würde, müssten, könnten) + субъективные модальные (dürften).' },
  ],
});

_T('b2-10', {
  rm: [
    { de: 'Ich schreibe Ihnen, weil ich mit dem Kurs leider nicht zufrieden bin.', ru: 'Я пишу вам, потому что, к сожалению, недовольна курсом.', f: 'жалоба (telc Schreiben)' },
    { de: 'In Ihrer Anzeige stand, dass …, tatsächlich aber …', ru: 'В вашем объявлении было написано, что…, а на самом деле…', f: 'указать на несоответствие' },
    { de: 'Ich erwarte, dass Sie mir einen Teil der Kursgebühr erstatten.', ru: 'Я ожидаю, что вы вернёте мне часть платы за курс.', f: 'требование' },
    { de: 'Sofern Sie keine Lösung anbieten, werde ich den Vertrag kündigen.', ru: 'Если вы не предложите решения, я расторгну договор.', f: 'условие' },
  ],
  tasks: [
    { k: 'lesen', title: 'Überschriften zuordnen: Sprachen in Europa', ts: 'telc Deutsch B2, Leseverstehen Teil 1 (Globalverstehen)',
      task: 'Какой заголовок подходит к тексту?',
      text: [
        { t: 'Text 1: In der Schweiz lernen Kinder neben ihrer Muttersprache früh eine zweite Landessprache und Englisch.', ru: 'Текст 1: В Швейцарии дети рано учат, кроме родного, второй государственный язык и английский.' },
        { t: 'Text 2: Im Norden Deutschlands bieten einige Grundschulen wieder Plattdeutsch an, damit die Sprache nicht ausstirbt.', ru: 'Текст 2: На севере Германии некоторые начальные школы снова предлагают нижненемецкий, чтобы язык не вымер.' },
        { t: 'Text 3: Eine neue App übersetzt Gespräche in Echtzeit. Sprachlehrer fürchten um ihre Arbeitsplätze.', ru: 'Текст 3: Новое приложение переводит разговоры в реальном времени. Учителя языков опасаются за свои места.' },
      ],
      q: [
        { q: 'Текст 1', o: ['Drei Sprachen schon in der Schule', 'Ein Dialekt kehrt zurück', 'Maschine statt Mensch?'], a: 0, why: 'Родной + второй государственный + английский.' },
        { q: 'Текст 2', o: ['Drei Sprachen schon in der Schule', 'Ein Dialekt kehrt zurück', 'Maschine statt Mensch?'], a: 1, why: 'Нижненемецкий возвращается в школы.' },
        { q: 'Текст 3', o: ['Drei Sprachen schon in der Schule', 'Ein Dialekt kehrt zurück', 'Maschine statt Mensch?'], a: 2, why: 'Приложение-переводчик против учителей.' },
      ] },
    { k: 'schreiben', title: 'Halbformelle E-Mail: Beschwerde über einen Sprachkurs', ts: 'telc Deutsch B2, Schriftlicher Ausdruck (halbformelle E-Mail)', words: 150,
      task: 'Вы записались на интенсивный курс немецкого, но курс не соответствует объявлению. Напишите письмо в языковую школу.',
      points: ['что было обещано', 'что на самом деле', 'последствия для вас', 'ваше требование'],
      model: [
        { t: 'Sehr geehrte Frau Schmitt,', ru: 'Уважаемая госпожа Шмитт,' },
        { t: 'ich wende mich an Sie, weil ich mit dem Intensivkurs B2 leider ganz und gar nicht zufrieden bin.', ru: 'я обращаюсь к вам, потому что, к сожалению, совершенно не довольна интенсивным курсом B2.' },
        { t: 'In Ihrer Anzeige stand, dass höchstens zwölf Personen teilnehmen. Tatsächlich sitzen wir zu zwanzigst im Raum, sodass kaum jemand sprechen kann.', ru: 'В объявлении было написано, что участвуют максимум двенадцать человек. На самом деле нас двадцать в классе, так что почти никто не может говорить.' },
        { t: 'Da ich mich gezielt auf die Goethe-Prüfung vorbereite, ist dieser Zustand für mich nicht hinnehmbar.', ru: 'Поскольку я целенаправленно готовлюсь к экзамену Гёте-института, такое положение для меня неприемлемо.' },
        { t: 'Ich erwarte daher, dass Sie die Gruppe umgehend teilen oder mir einen angemessenen Teil der Kursgebühr erstatten. Mit freundlichen Grüßen, Daria Petrova', ru: 'Поэтому я ожидаю, что вы незамедлительно разделите группу или вернёте мне соответствующую часть платы за курс. С уважением, Дарья Петрова' },
      ], why: 'telc оценивает выполнение всех пунктов, связность (sodass, da) и уместный регистр жалобы.' },
  ],
});

_T('b2-11', {
  rm: [
    { de: 'Was hältst du davon, wenn wir …?', ru: 'Как ты смотришь на то, чтобы мы…?', f: 'предложить (telc Teil 3)' },
    { de: 'Das ist eine gute Idee, aber wir sollten auch bedenken, dass …', ru: 'Хорошая идея, но нам стоит учесть, что…', f: 'дополнить' },
    { de: 'Wer kümmert sich um …? – Das kann ich übernehmen.', ru: 'Кто займётся…? — Это могу взять на себя я.', f: 'распределить задачи' },
    { de: 'Dann halten wir fest: …', ru: 'Тогда фиксируем: …', f: 'подвести итог' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Gesprächsrunde: Wohnen im Alter', ts: 'Goethe B2 Hören, Teil 3 (Radiosendung)',
      task: 'Прослушайте передачу. Правильно или неправильно?',
      text: [
        { t: 'Moderator: Frau Roth, Sie leben mit 78 Jahren in einer Wohngemeinschaft – für viele Ihrer Generation eher ungewöhnlich. Wie kam es dazu?', ru: 'Ведущий: Госпожа Рот, в 78 лет вы живёте в общей квартире — для многих людей вашего поколения это довольно необычно. Как так вышло?' },
        { t: 'Frau Roth: Nach dem Tod meines Mannes war mir die große Wohnung zu leer, und ins Pflegeheim wollte ich auf keinen Fall. Jetzt teile ich sie mit einer Studentin.', ru: 'Госпожа Рот: После смерти мужа большая квартира стала для меня слишком пустой, а в дом престарелых я ни в коем случае не хотела. Теперь я делю её со студенткой.' },
        { t: 'Sie zahlt kaum Miete, hilft mir dafür aber beim Einkaufen und am Computer – ein Modell, das sich „Wohnen für Hilfe“ nennt und inzwischen in vielen Universitätsstädten vermittelt wird.', ru: 'Она почти не платит за аренду, зато помогает мне с покупками и с компьютером — эта модель называется «жильё за помощь», и её сейчас предлагают во многих университетских городах.' },
        { t: 'Moderator: Und gibt es keine Konflikte, etwa wegen unterschiedlicher Lebensgewohnheiten? – Frau Roth: Natürlich! Aber man lernt, Kompromisse zu schließen.', ru: 'Ведущий: И конфликтов не бывает, например из-за разных привычек? — Госпожа Рот: Конечно, бывают! Но учишься находить компромиссы.' },
      ],
      q: [
        { q: 'Госпожа Рот живёт со студенткой.', o: ['Richtig', 'Falsch'], a: 0, why: '«Jetzt teile ich sie mit einer Studentin».' },
        { q: 'Студентка платит полную аренду.', o: ['Richtig', 'Falsch'], a: 1, why: '«Sie zahlt kaum Miete».' },
        { q: 'Конфликтов никогда не бывает.', o: ['Richtig', 'Falsch'], a: 1, why: '«Natürlich! Aber man lernt, Kompromisse zu schließen».' },
      ] },
    { k: 'sprechen', title: 'Gemeinsam planen: ein Hoffest für die Nachbarschaft', ts: 'telc Deutsch B2, Mündlicher Ausdruck Teil 3 (gemeinsam etwas planen)',
      task: 'Вы с соседом организуете праздник во дворе для всех жильцов. Обсудите: когда, еда и напитки, программа для детей, кто что делает.',
      cards: ['Termin', 'Essen und Getränke', 'Programm für Kinder', 'Aufgaben verteilen'],
      model: [
        { t: 'Was hältst du davon, wenn wir das Nachbarschaftsfest am letzten Samstag im Juni veranstalten?', ru: 'Что ты думаешь о том, чтобы провести соседский праздник в последнюю субботу июня?' },
        { t: 'Gute Idee, allerdings sollten wir bedenken, dass dann viele Familien schon in den Urlaub gefahren sind.', ru: 'Хорошая идея, однако надо учесть, что к тому времени многие семьи уже уедут в отпуск.' },
        { t: 'Jeder könnte eine Kleinigkeit zu essen beisteuern, dann brauchen wir nur noch Getränke zu besorgen.', ru: 'Каждый мог бы принести что-нибудь из еды, тогда нам останется только купить напитки.' },
        { t: 'Und wer kümmert sich um die Kinder? – Das kann ich gern übernehmen, ich organisiere ein kleines Spielprogramm.', ru: 'А кто займётся детьми? — Это я с удовольствием возьму на себя, организую небольшую игровую программу.' },
        { t: 'Dann halten wir fest: 21. Juni, Essen bringt jeder mit, ich mache das Kinderprogramm, du die Einladungen.', ru: 'Тогда фиксируем: 21 июня, еду приносит каждый, я делаю детскую программу, ты — приглашения.' },
      ], why: 'Teil 3 оценивает умение предлагать, реагировать, распределять задачи и подводить итог.' },
  ],
});

_T('b2-12', {
  rm: [
    { de: 'Die Grafik gibt Auskunft über …', ru: 'График даёт сведения о…', f: 'введение' },
    { de: 'Den größten Anteil haben / hat …', ru: 'Наибольшую долю имеет…', f: 'главное' },
    { de: 'Im Vergleich zu … ist … deutlich gestiegen / leicht gesunken / gleich geblieben.', ru: 'По сравнению с… значительно вырос / немного снизился / остался прежним.', f: 'тенденции' },
    { de: 'Ein möglicher Grund dafür könnte sein, dass …', ru: 'Возможной причиной может быть то, что…', f: 'объяснение' },
    { de: 'Zusammenfassend lässt sich sagen, dass …', ru: 'Подводя итог, можно сказать, что…', f: 'вывод' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Grafik beschreiben: Verkehrsmittel auf dem Weg zur Uni', ts: 'TestDaF Schreiben: Grafik beschreiben', words: 200,
      task: 'Опишите график: как студенты добираются до университета (2015 → 2025): велосипед 30 % → 38 %, автобус и трамвай 35 % → 34 %, машина 25 % → 15 %, пешком 10 % → 13 %. Назовите главное, тенденции и возможную причину.',
      points: ['введение: тема, источник, период', 'главные доли', 'изменения', 'возможная причина', 'вывод'],
      model: [
        { t: 'Die Grafik gibt Auskunft darüber, mit welchen Verkehrsmitteln Studierende zur Universität kommen. Sie vergleicht die Jahre 2015 und 2025.', ru: 'График даёт сведения о том, на каком транспорте студенты добираются до университета. Он сравнивает 2015 и 2025 годы.' },
        { t: 'Im Jahr 2025 hat das Fahrrad mit 38 Prozent den größten Anteil, gefolgt von Bus und Straßenbahn mit 34 Prozent.', ru: 'В 2025 году наибольшую долю имеет велосипед — 38 процентов, за ним автобус и трамвай — 34 процента.' },
        { t: 'Im Vergleich zu 2015 ist der Anteil des Fahrrads um acht Prozentpunkte gestiegen, während der Anteil des Autos von 25 auf 15 Prozent gesunken ist.', ru: 'По сравнению с 2015 годом доля велосипеда выросла на восемь пунктов, тогда как доля машины снизилась с 25 до 15 процентов.' },
        { t: 'Ein möglicher Grund dafür könnte sein, dass viele Städte neue Radwege gebaut haben.', ru: 'Возможной причиной может быть то, что многие города построили новые велодорожки.' },
        { t: 'Zusammenfassend lässt sich sagen, dass umweltfreundliche Verkehrsmittel immer beliebter werden.', ru: 'Подводя итог, можно сказать, что экологичный транспорт становится всё популярнее.' },
      ], why: 'TestDaF: точные цифры с правильными предлогами (um / von … auf), сравнение (während), гипотеза о причине, вывод.' },
    { k: 'sprechen', title: 'Grafik mündlich beschreiben', ts: 'TestDaF Sprechen: Grafik beschreiben',
      task: 'Опишите устно график «Как студенты финансируют учёбу» из текста урока за 90 секунд.',
      cards: ['Thema und Quelle', 'größter Anteil', 'Entwicklung', 'Fazit'],
      model: [
        { t: 'Die Grafik zeigt, wie Studierende in Deutschland ihr Studium finanzieren. Die Daten stammen vom Studierendenwerk.', ru: 'График показывает, как студенты в Германии финансируют учёбу. Данные — от студенческого союза.' },
        { t: 'Am wichtigsten sind die Eltern: Ihr Anteil ist von 48 auf 52 Prozent gestiegen.', ru: 'Важнее всего родители: их доля выросла с 48 до 52 процентов.' },
        { t: 'Das BAföG hat dagegen an Bedeutung verloren.', ru: 'BAföG, напротив, потерял значение.' },
        { t: 'Insgesamt hängt das Studium also immer stärker vom Elternhaus ab.', ru: 'В целом учёба всё сильнее зависит от родительского дома.' },
      ], why: 'Устно — те же Redemittel, но короче: тема → главное → изменение → вывод.' },
  ],
});

_T('b2-13', {
  rm: [
    { de: 'Mit großem Interesse habe ich Ihre Anzeige gelesen.', ru: 'С большим интересом я прочитала ваше объявление.', f: 'начало сопроводительного письма' },
    { de: 'Es würde mich freuen, Sie persönlich kennenzulernen.', ru: 'Я была бы рада познакомиться с вами лично.', f: 'завершение' },
    { de: 'Ich freue mich, zum Gespräch eingeladen worden zu sein.', ru: 'Я рада, что меня пригласили на собеседование.', f: 'инфинитив прошедшего пассива' },
    { de: 'Darf ich nach den Arbeitszeiten fragen?', ru: 'Можно спросить о рабочем времени?', f: 'вопрос на собеседовании' },
    { de: 'Es handelt sich um eine befristete Stelle.', ru: 'Речь идёт о временной должности.', f: 'es handelt sich um' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Formelle Nachricht: Rückfrage zum Arbeitsvertrag', ts: 'Goethe B2 Schreiben, Teil 2 (formelle Nachricht, ca. 100 Wörter)', words: 100,
      task: 'Вы получили трудовой договор, но некоторые пункты непонятны. Напишите в отдел кадров (около 100 слов).',
      points: ['поблагодарите за договор', 'спросите об испытательном сроке', 'спросите о сверхурочных', 'предложите время для звонка'],
      model: [
        { t: 'Sehr geehrte Frau Hartmann,', ru: 'Уважаемая госпожа Хартман,' },
        { t: 'vielen Dank für die Zusendung des Arbeitsvertrags. Ich freue mich sehr, ausgewählt worden zu sein.', ru: 'большое спасибо за присланный трудовой договор. Я очень рада, что выбрали меня.' },
        { t: 'Bevor ich unterschreibe, hätte ich noch zwei Fragen: Wie lange dauert die Probezeit, und wie werden Überstunden ausgeglichen?', ru: 'Прежде чем подписать, у меня два вопроса: сколько длится испытательный срок и как компенсируются сверхурочные?' },
        { t: 'Gern können wir das auch telefonisch klären. Am besten erreichen Sie mich vormittags.', ru: 'Можно уточнить это и по телефону. Лучше всего со мной связаться до обеда.' },
        { t: 'Mit freundlichen Grüßen, Lena Kovač', ru: 'С уважением, Лена Ковач' },
      ], why: 'Формальное письмо B2: вежливые вопросы, инфинитив прошедшего пассива, точные термины (Probezeit, Überstunden).' },
    { k: 'lesen', title: 'Sprachbausteine: Absage an einen Bewerber', ts: 'telc Deutsch B2, Sprachbausteine Teil 2 (Lexik)',
      task: 'Какое слово подходит в пропуск?',
      text: [
        { t: 'Sehr geehrter Herr Ivanov, vielen Dank für Ihre ___(1) und das freundliche Gespräch.', ru: 'Уважаемый господин Иванов, спасибо за вашу заявку и приятную беседу.' },
        { t: 'Leider müssen wir Ihnen mitteilen, dass wir uns für eine andere Person ___(2) haben.', ru: 'К сожалению, вынуждены сообщить, что мы выбрали другого человека.' },
        { t: 'Wir wünschen Ihnen für Ihren weiteren ___(3) alles Gute.', ru: 'Желаем вам всего хорошего на дальнейшем пути.' },
      ],
      q: [
        { q: '(1)', o: ['Bewerbung', 'Bestellung', 'Beschwerde'], a: 0, why: 'Кандидат подал Bewerbung.' },
        { q: '(2)', o: ['entschieden', 'getroffen', 'gewählt'], a: 0, why: 'sich entscheiden für — «выбрать, решить в пользу».' },
        { q: '(3)', o: ['Berufsweg', 'Arbeitsweg', 'Rückweg'], a: 0, why: 'Устойчивая формула: für Ihren weiteren Berufsweg alles Gute.' },
      ] },
  ],
});

_T('b2-14', {
  rm: [
    { de: 'Ich möchte euch von einem Buch erzählen, das mich sehr beeindruckt hat.', ru: 'Я хочу рассказать вам о книге, которая меня очень впечатлила.', f: 'telc Sprechen Teil 1' },
    { de: 'Es geht um eine Frau, die …', ru: 'Речь идёт о женщине, которая…', f: 'пересказать сюжет' },
    { de: 'Besonders gut gefallen hat mir, dass …', ru: 'Особенно мне понравилось, что…', f: 'оценка' },
    { de: 'Hast du das Buch auch gelesen? Wie fandest du das Ende?', ru: 'Ты тоже читал эту книгу? Как тебе конец?', f: 'вопросы партнёру' },
    { de: 'Das ist ja interessant! Erzähl doch mal mehr.', ru: 'Как интересно! Расскажи же подробнее.', f: 'модальные частицы в реакции' },
  ],
  tasks: [
    { k: 'sprechen', title: 'Über Erfahrungen sprechen: Ein Film, den ich gesehen habe', ts: 'telc Deutsch B2, Mündlicher Ausdruck Teil 1',
      task: 'Расскажите партнёру (около 1,5 минуты) о фильме, книге или поездке: о чём, кто, ваше мнение. Затем задайте партнёру вопросы о его рассказе.',
      cards: ['Thema und Handlung', 'Personen', 'eigene Meinung', 'Fragen an den Partner'],
      model: [
        { t: 'Ich möchte euch von einem Film erzählen, den ich letzten Monat im Kino gesehen habe.', ru: 'Хочу рассказать вам о фильме, который видела в кино в прошлом месяце.' },
        { t: 'Es geht um eine alte Frau, die nach fünfzig Jahren in ihr Heimatdorf zurückkehrt und sich dort mit ihrer verdrängten Vergangenheit auseinandersetzen muss.', ru: 'Речь идёт о пожилой женщине, которая через пятьдесят лет возвращается в родную деревню и вынуждена разбираться там со своим вытесненным прошлым.' },
        { t: 'Die Hauptdarstellerin spielt wirklich großartig, man glaubt ihr jedes Wort.', ru: 'Исполнительница главной роли играет великолепно, веришь каждому её слову.' },
        { t: 'Besonders gut gefallen hat mir, dass der Film mit erstaunlich wenigen Worten auskommt und vieles nur andeutet.', ru: 'Особенно мне понравилось, что фильм обходится удивительно малым количеством слов и многое лишь намечает.' },
        { t: 'Und du? Hast du in letzter Zeit einen guten Film gesehen?', ru: 'А ты? Ты видел в последнее время хороший фильм?' },
      ], why: 'Teil 1 оценивает связный рассказ (относительные придаточные), оценку и умение задавать вопросы.' },
    { k: 'hoeren', title: 'Kulturtipps im Radio', ts: 'Goethe B2 Hören, Teil 1 (kurze Texte)',
      task: 'Прослушайте культурные советы по радио. Правильно или неправильно?',
      text: [
        { t: 'Das Literaturhaus lädt am Donnerstag zu einer Lesung mit der Autorin Jenny Erpenbeck ein. Der Eintritt ist für Studierende frei.', ru: 'Литературный дом приглашает в четверг на чтения с писательницей Дженни Эрпенбек. Для студентов вход свободный.' },
        { t: 'Im Stadtmuseum ist noch bis Ende März eine Ausstellung über die Geschichte des Kinos zu sehen.', ru: 'В городском музее до конца марта можно увидеть выставку об истории кино.' },
        { t: 'Das Open-Air-Konzert am Samstag fällt wegen des schlechten Wetters leider aus.', ru: 'Концерт под открытым небом в субботу, к сожалению, отменяется из-за плохой погоды.' },
      ],
      q: [
        { q: 'Студенты платят за чтения.', o: ['Richtig', 'Falsch'], a: 1, why: '«Der Eintritt ist für Studierende frei».' },
        { q: 'Выставку можно посмотреть до конца марта.', o: ['Richtig', 'Falsch'], a: 0, why: '«noch bis Ende März … zu sehen».' },
        { q: 'Концерт в субботу состоится.', o: ['Richtig', 'Falsch'], a: 1, why: '«fällt … leider aus».' },
      ] },
  ],
});

/* ---------------------------------------------------------------------
   Профессиональный блок B2 (темы DVV «Themen und Grammatik B2», Berufssprachkurs):
   Weiterbildung, Anerkennung, Teambesprechung/Protokoll, Mitarbeitergespräch, Konflikte,
   Existenzgründung, Reklamation, Störungen melden, Arbeitsagentur, Gehaltsabrechnung,
   Sozialversicherung, Arbeitsschutz/Unfallbericht, Urlaubsantrag, Smalltalk.
   --------------------------------------------------------------------- */
const _TP = (id, ...t) => (LESSONS[id].tasks = LESSONS[id].tasks || []).push(...t);

_TP('b2-1', { k: 'hoeren', title: 'Beratungsgespräch: Anerkennung und Weiterbildung', ts: 'telc Deutsch B2, Hörverstehen (Beratungsgespräch) / DVV B2: Fort- und Weiterbildung',
  task: 'Прослушайте консультацию. Правильно или неправильно?',
  text: [
    { t: 'Beraterin: Guten Tag, Frau Rahimi. Sie haben in Syrien Pharmazie studiert und möchten hier als Apothekerin arbeiten?', ru: 'Консультант: Добрый день, госпожа Рахими. Вы изучали фармацию в Сирии и хотите работать здесь фармацевтом?' },
    { t: 'Frau Rahimi: Genau. Mein Abschluss ist aber noch nicht anerkannt. Was muss ich tun?', ru: 'Госпожа Рахими: Именно. Но мой диплом ещё не признан. Что мне делать?' },
    { t: 'Beraterin: Zuerst stellen Sie einen Antrag auf Anerkennung. Dafür brauchen Sie Ihr Zeugnis, eine beglaubigte Übersetzung und Ihren Lebenslauf.', ru: 'Консультант: Сначала подайте заявление о признании. Для этого нужны диплом, заверенный перевод и резюме.' },
    { t: 'Falls Ihnen Kenntnisse fehlen, können Sie eine Weiterbildung machen. Unter Umständen werden die Kosten von der Agentur für Arbeit übernommen.', ru: 'Если вам не хватает знаний, можно пройти повышение квалификации. При определённых условиях расходы берёт на себя агентство по труду.' },
  ],
  q: [
    { q: 'Диплом госпожи Рахими уже признан.', o: ['Richtig', 'Falsch'], a: 1, why: '«Mein Abschluss ist aber noch nicht anerkannt».' },
    { q: 'Для заявления нужен заверенный перевод.', o: ['Richtig', 'Falsch'], a: 0, why: '«eine beglaubigte Übersetzung».' },
    { q: 'Повышение квалификации всегда нужно оплачивать самой.', o: ['Richtig', 'Falsch'], a: 1, why: '«Unter Umständen werden die Kosten von der Agentur für Arbeit übernommen».' },
  ] });
_RMP('b2-1',
  { de: 'Ich möchte einen Antrag auf Anerkennung meines Berufsabschlusses stellen.', ru: 'Я хочу подать заявление о признании моего профессионального диплома.', f: 'Anerkennung' },
  { de: 'Ich würde gern eine Weiterbildung machen, um mich beruflich weiterzuentwickeln.', ru: 'Я хотела бы пройти повышение квалификации, чтобы развиваться профессионально.', f: 'Weiterbildung' });

_TP('b2-3',
  { k: 'hoeren', title: 'Teambesprechung und Protokoll', ts: 'DVV B2: Teambesprechung, Protokoll, Arbeitsaufträge / Goethe B2 Hören Teil 3',
    task: 'Прослушайте планёрку. Что записать в протокол?',
    text: [
      { t: 'Frau Berger: Guten Morgen zusammen. Erster Punkt: Das neue Computersystem wird ab Montag eingeführt.', ru: 'Госпожа Бергер: Доброе утро всем. Первый пункт: новая компьютерная система вводится с понедельника.' },
      { t: 'Herr Yilmaz: Bis dahin ist die Schulung aber noch nicht abgeschlossen. Wir sollten den Start um eine Woche verschieben.', ru: 'Господин Йылмаз: Но к тому времени обучение ещё не закончится. Нам стоит перенести старт на неделю.' },
      { t: 'Frau Berger: Einverstanden. Zweiter Punkt: die Urlaubsplanung. Bitte tragen Sie Ihre Wünsche bis Freitag in die Liste ein.', ru: 'Госпожа Бергер: Согласна. Второй пункт: планирование отпусков. Пожалуйста, впишите пожелания в список до пятницы.' },
      { t: 'Wer schreibt heute das Protokoll? – Herr Yilmaz: Das übernehme ich.', ru: 'Кто сегодня пишет протокол? — Господин Йылмаз: Это беру на себя я.' },
    ],
    q: [
      { q: 'Когда стартует новая система?', o: ['На неделю позже, чем планировали', 'В понедельник', 'В пятницу'], a: 0, why: 'Решили перенести старт на неделю: «Einverstanden».' },
      { q: 'До когда нужно вписать пожелания по отпуску?', o: ['До пятницы', 'До понедельника', 'До конца месяца'], a: 0, why: '«bis Freitag in die Liste».' },
      { q: 'Кто пишет протокол?', o: ['Господин Йылмаз', 'Госпожа Бергер', 'Никто'], a: 0, why: '«Das übernehme ich».' },
    ] },
  { k: 'sprechen', title: 'Mitarbeitergespräch: einen Konflikt ansprechen', ts: 'DVV B2: Mitarbeitergespräch, Konflikte am Arbeitsplatz, Ich-Botschaften',
    task: 'На ежегодной беседе с начальницей вы хотите обсудить конфликт: коллега часто перекладывает на вас свою работу. Используйте Ich-Botschaften, предложите решение и договоритесь о цели до следующей беседы.',
    cards: ['Problem sachlich beschreiben', 'Ich-Botschaften', 'Lösung vorschlagen', 'Vereinbarung treffen'],
    model: [
      { t: 'Ich möchte ein Thema ansprechen, das mich schon länger beschäftigt.', ru: 'Я хочу затронуть тему, которая меня уже давно беспокоит.' },
      { t: 'Ich habe das Gefühl, dass ich oft zusätzliche Aufgaben von meinem Kollegen übernehme. Das setzt mich unter Druck.', ru: 'У меня ощущение, что я часто беру дополнительные задачи коллеги. Это создаёт на меня давление.' },
      { t: 'Mir wäre wichtig, dass die Zuständigkeiten klar verteilt werden.', ru: 'Мне было бы важно, чтобы зоны ответственности были чётко распределены.' },
      { t: 'Ich schlage vor, dass wir in der Teambesprechung einen Aufgabenplan erstellen.', ru: 'Я предлагаю составить на планёрке план задач.' },
      { t: 'Bis zum nächsten Mitarbeitergespräch möchte ich außerdem eine Weiterbildung im Projektmanagement abschließen. Lassen sich Arbeit und Familie dabei gut vereinbaren?', ru: 'До следующей беседы я также хочу закончить курс по управлению проектами. Получится ли совмещать это с семьёй?' },
    ], why: 'Ich-Botschaft («Ich habe das Gefühl …») описывает своё ощущение, а не обвиняет — так конфликт решается спокойнее.' });
_RMP('b2-3',
  { de: 'Ich habe das Gefühl, dass … – Mir wäre wichtig, dass …', ru: 'У меня ощущение, что… — Мне было бы важно, чтобы…', f: 'Ich-Botschaften в конфликте' },
  { de: 'Wir halten im Protokoll fest, dass …', ru: 'Фиксируем в протоколе, что…', f: 'протокол' },
  { de: 'Bis zum nächsten Gespräch vereinbaren wir, dass …', ru: 'До следующей беседы договариваемся, что…', f: 'договорённость' });

_TP('b2-8',
  { k: 'lesen', title: 'Existenzgründung: Welche Unternehmensform passt?', ts: 'DVV B2: Existenzgründung, Unternehmensformen, Industrie- und Handelskammer / Goethe B2 Lesen Teil 2',
    task: 'Прочитайте информацию для основателей бизнеса и выберите правильный ответ.',
    text: [
      { t: 'Wer sich selbstständig machen will, sollte sich zuerst bei der Industrie- und Handelskammer oder der Handwerkskammer beraten lassen.', ru: 'Кто хочет открыть своё дело, должен сначала проконсультироваться в Торгово-промышленной или Ремесленной палате.' },
      { t: 'Als Einzelunternehmer haftet man mit dem gesamten Privatvermögen. Dafür ist die Gründung einfach und billig.', ru: 'Индивидуальный предприниматель отвечает всем личным имуществом. Зато регистрация проста и дешева.' },
      { t: 'Bei einer GmbH haftet die Firma nur mit dem Geschäftsvermögen. Für die Gründung sind allerdings mindestens 25.000 Euro Stammkapital nötig.', ru: 'У ООО (GmbH) фирма отвечает только своим имуществом. Однако для учреждения нужно минимум 25 000 евро уставного капитала.' },
      { t: 'In jedem Fall braucht man einen Businessplan, der zeigt, wie sich das Unternehmen finanzieren soll.', ru: 'В любом случае нужен бизнес-план, который показывает, как предприятие будет финансироваться.' },
    ],
    q: [
      { q: 'Чем отвечает индивидуальный предприниматель?', o: ['Всем личным имуществом', 'Только капиталом фирмы', 'Ничем'], a: 0, why: '«haftet man mit dem gesamten Privatvermögen».' },
      { q: 'Что нужно для GmbH?', o: ['Не менее 25 000 евро уставного капитала', 'Диплом мастера', 'Ничего особенного'], a: 0, why: '«mindestens 25.000 Euro Stammkapital».' },
      { q: 'Что нужно всегда?', o: ['Бизнес-план', 'Офис в центре', 'Партнёр'], a: 0, why: '«In jedem Fall braucht man einen Businessplan».' },
    ] },
  { k: 'schreiben', title: 'Reklamation: falsche Lieferung', ts: 'DVV B2: Bestellung, Lieferung, Reklamation / telc B2 Schreiben', words: 120,
    task: 'Ваша фирма заказала 50 офисных стульев, но пришли 30, и часть повреждена. Напишите рекламацию поставщику.',
    points: ['ссылка на заказ', 'что не так', 'чего вы требуете и до какого срока', 'вежливое завершение'],
    model: [
      { t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа,' },
      { t: 'am 3. März haben wir bei Ihnen 50 Bürostühle bestellt (Bestellnummer 4471).', ru: '3 марта мы заказали у вас 50 офисных стульев (номер заказа 4471).' },
      { t: 'Gestern wurden jedoch nur 30 Stühle geliefert, von denen fünf beschädigt sind.', ru: 'Однако вчера доставили лишь 30 стульев, из которых пять повреждены.' },
      { t: 'Wir bitten Sie, die fehlenden und die beschädigten Stühle bis spätestens 20. März zu ersetzen. Andernfalls sehen wir uns gezwungen, vom Vertrag zurückzutreten.', ru: 'Просим заменить недостающие и повреждённые стулья не позднее 20 марта. В противном случае мы будем вынуждены отказаться от договора.' },
      { t: 'Mit freundlichen Grüßen, Anna Wolf, Einkauf', ru: 'С уважением, Анна Вольф, отдел закупок' },
    ], why: 'Рекламация: факты (дата, номер) → проблема (Passiv: wurden geliefert) → требование со сроком → последствия.' });
_RMP('b2-8',
  { de: 'Leider müssen wir die Lieferung vom 3. März reklamieren.', ru: 'К сожалению, мы вынуждены предъявить претензию к поставке от 3 марта.', f: 'рекламация' },
  { de: 'Als Entschädigung bieten wir Ihnen einen Rabatt von zehn Prozent an.', ru: 'В качестве компенсации предлагаем вам скидку десять процентов.', f: 'ответ на жалобу клиента' });

_TP('b2-9', { k: 'sprechen', title: 'Eine Störung melden und um Hilfe bitten', ts: 'DVV B2: Störung der Arbeitsabläufe, Probleme beschreiben, um Hilfe bitten',
  task: 'Принтер-сканер в отделе не работает, а через час нужно отправить документы клиенту. Позвоните в IT-службу: опишите проблему, что вы уже попробовали, срочность, договоритесь о решении.',
  cards: ['Problem beschreiben', 'bisherige Versuche', 'Dringlichkeit', 'Lösung vereinbaren'],
  model: [
    { t: 'Hallo, hier ist Petrova aus der Buchhaltung. Bei uns gibt es eine Störung am Drucker im zweiten Stock.', ru: 'Здравствуйте, это Петрова из бухгалтерии. У нас неисправность принтера на втором этаже.' },
    { t: 'Er zeigt eine Fehlermeldung an und druckt gar nichts mehr.', ru: 'Он выдаёт сообщение об ошибке и вообще ничего не печатает.' },
    { t: 'Ich habe ihn schon aus- und wieder eingeschaltet, wie es in der Betriebsanleitung steht – leider ohne Erfolg.', ru: 'Я уже выключала и снова включала его, как написано в инструкции, — к сожалению, без результата.' },
    { t: 'Es ist ziemlich dringend, weil wir in einer Stunde Unterlagen an einen Kunden schicken müssen. Könnten Sie bitte gleich vorbeikommen?', ru: 'Это довольно срочно, потому что через час нам нужно отправить документы клиенту. Не могли бы вы сразу зайти?' },
  ], why: 'Сообщить о сбое = что, где, что уже сделано, почему срочно, вежливая просьба (Konjunktiv II).' });
_RMP('b2-9', { de: 'Das Gerät funktioniert nicht mehr. Könnten Sie mir bitte helfen?', ru: 'Устройство больше не работает. Не могли бы вы мне помочь?', f: 'сообщить о сбое' });

_TP('b2-13',
  { k: 'lesen', title: 'Die Gehaltsabrechnung verstehen', ts: 'DVV B2: Gehaltsabrechnung, Steuern und Finanzamt, Sozialversicherungssystem',
    task: 'Прочитайте объяснение расчётного листка. Правильно или неправильно?',
    text: [
      { t: 'Auf der Gehaltsabrechnung steht zuerst das Bruttogehalt, also der Lohn vor allen Abzügen.', ru: 'В расчётном листке сначала стоит зарплата брутто, то есть до всех вычетов.' },
      { t: 'Davon werden die Lohnsteuer und die Beiträge zur Sozialversicherung abgezogen.', ru: 'Из неё вычитаются подоходный налог и взносы на социальное страхование.' },
      { t: 'Zur Sozialversicherung gehören die Kranken-, Pflege-, Renten- und Arbeitslosenversicherung. Die Beiträge zahlen Arbeitgeber und Arbeitnehmer etwa zur Hälfte.', ru: 'Соцстрахование включает медицинское страхование, страхование по уходу, пенсионное и по безработице. Взносы работодатель и работник платят примерно пополам.' },
      { t: 'Was übrig bleibt, ist das Nettogehalt. Wer zu viel Steuern bezahlt hat, bekommt nach der Steuererklärung Geld vom Finanzamt zurück.', ru: 'Что остаётся — это зарплата нетто. Кто заплатил слишком много налогов, получает после налоговой декларации деньги из налоговой.' },
    ],
    q: [
      { q: 'Брутто — это сумма после вычетов.', o: ['Richtig', 'Falsch'], a: 1, why: '«der Lohn vor allen Abzügen» — до вычетов.' },
      { q: 'Пенсионное страхование — часть соцстрахования.', o: ['Richtig', 'Falsch'], a: 0, why: '«Kranken-, Pflege-, Renten- und Arbeitslosenversicherung».' },
      { q: 'Взносы платит только работник.', o: ['Richtig', 'Falsch'], a: 1, why: '«Arbeitgeber und Arbeitnehmer etwa zur Hälfte».' },
    ] },
  { k: 'hoeren', title: 'Bei der Agentur für Arbeit', ts: 'DVV B2: Arbeitsagentur und Jobcenter, sich arbeitslos melden, Rechte und Pflichten',
    task: 'Прослушайте разговор в агентстве по труду и выберите правильный ответ.',
    text: [
      { t: 'Sachbearbeiter: Ihr befristeter Vertrag endet am 30. Juni. Wann haben Sie davon erfahren?', ru: 'Сотрудник: Ваш срочный договор заканчивается 30 июня. Когда вы об этом узнали?' },
      { t: 'Herr Nowak: Vor zwei Wochen. – Sachbearbeiter: Gut, dann haben Sie sich rechtzeitig arbeitssuchend gemeldet. Das muss man spätestens drei Monate vorher oder innerhalb von drei Tagen tun.', ru: 'Господин Новак: Две недели назад. — Сотрудник: Хорошо, значит, вы вовремя встали на учёт как ищущий работу. Это нужно сделать не позже чем за три месяца или в течение трёх дней.' },
      { t: 'Am 1. Juli melden Sie sich dann arbeitslos, damit Sie Arbeitslosengeld bekommen.', ru: '1 июля вы регистрируетесь как безработный, чтобы получать пособие.' },
      { t: 'Wir schließen außerdem eine Eingliederungsvereinbarung ab: Sie verpflichten sich, jeden Monat mindestens fünf Bewerbungen zu schreiben.', ru: 'Мы также заключаем соглашение об интеграции: вы обязуетесь каждый месяц писать минимум пять заявлений.' },
    ],
    q: [
      { q: 'Когда надо встать на учёт как ищущий работу?', o: ['Не позже чем за три месяца или в течение трёх дней', 'Только после окончания договора', 'Через месяц после увольнения'], a: 0, why: '«spätestens drei Monate vorher oder innerhalb von drei Tagen».' },
      { q: 'Когда господин Новак регистрируется как безработный?', o: ['1 июля', '30 июня', 'Сегодня'], a: 0, why: '«Am 1. Juli melden Sie sich dann arbeitslos».' },
      { q: 'Что он обязуется делать?', o: ['Писать минимум пять заявлений в месяц', 'Ходить на курс', 'Звонить каждую неделю'], a: 0, why: '«mindestens fünf Bewerbungen zu schreiben».' },
    ] },
  { k: 'schreiben', title: 'Unfallbericht und Urlaubsantrag', ts: 'DVV B2: Arbeitsschutz, Unfälle am Arbeitsplatz, Unfallbericht; Urlaubsantrag', words: 100,
    task: 'Ваш коллега поскользнулся на складе. Напишите краткий отчёт о несчастном случае (когда, где, что произошло, первая помощь, как избежать в будущем).',
    points: ['время и место', 'ход событий (Präteritum, Passiv)', 'принятые меры', 'предложение по технике безопасности'],
    model: [
      { t: 'Unfallbericht: Am 12. Mai gegen 10:30 Uhr rutschte Herr Klein im Lager auf dem nassen Boden aus.', ru: 'Отчёт о несчастном случае: 12 мая около 10:30 господин Кляйн поскользнулся на складе на мокром полу.' },
      { t: 'Der Boden war kurz zuvor gereinigt worden, ein entsprechendes Warnschild war jedoch nicht aufgestellt.', ru: 'Пол незадолго до этого вымыли, однако соответствующая предупреждающая табличка не была установлена.' },
      { t: 'Herr Klein verletzte sich am Knie. Ihm wurde von einer Kollegin erste Hilfe geleistet, anschließend brachte man ihn zum Arzt.', ru: 'Господин Кляйн повредил колено. Коллега оказала ему первую помощь, затем его отвезли к врачу.' },
      { t: 'Um derartige Unfälle künftig zu vermeiden, schlage ich vor, dass nach jeder Nassreinigung unverzüglich ein Warnschild aufgestellt wird.', ru: 'Чтобы в будущем избежать подобных несчастных случаев, предлагаю сразу после каждой влажной уборки ставить предупреждающую табличку.' },
    ], why: 'Отчёт пишется в Präteritum и пассиве: объективно, по порядку, без оценок.' });
_RMP('b2-13',
  { de: 'Hiermit beantrage ich Urlaub vom 4. bis 15. August.', ru: 'Настоящим прошу предоставить отпуск с 4 по 15 августа.', f: 'Urlaubsantrag' },
  { de: 'Die Lücke im Lebenslauf erklärt sich dadurch, dass ich Elternzeit genommen habe.', ru: 'Пробел в резюме объясняется тем, что я была в отпуске по уходу за ребёнком.', f: 'Lücken im Lebenslauf' },
  { de: 'Man unterscheidet die ordentliche und die fristlose Kündigung.', ru: 'Различают обычное увольнение и увольнение без предупреждения.', f: 'Kündigungsarten' });

_TP('b2-14', { k: 'hoeren', title: 'Smalltalk bei der Betriebsfeier', ts: 'DVV B2: Smalltalk und Betriebsfeiern, Duzen und Siezen, Tabuthemen',
  task: 'Прослушайте разговор на корпоративе. Правильно или неправильно?',
  text: [
    { t: 'Herr Lang: Na, Frau Sato, wie gefällt Ihnen unsere alljährliche Betriebsfeier? Sie sind doch erst seit einem Monat bei uns in der Abteilung, oder?', ru: 'Господин Ланг: Ну что, госпожа Сато, как вам наш ежегодный корпоратив? Вы ведь у нас в отделе всего месяц, верно?' },
    { t: 'Frau Sato: Genau, und ich bin ehrlich gesagt positiv überrascht, wie herzlich ich hier aufgenommen worden bin. Das Buffet ist übrigens hervorragend!', ru: 'Госпожа Сато: Да, и, честно говоря, я приятно удивлена, как тепло меня здесь приняли. Кстати, фуршет великолепный!' },
    { t: 'Herr Lang: Das freut mich wirklich zu hören, denn die Einarbeitung neuer Kolleginnen liegt mir besonders am Herzen. Übrigens, bei uns duzen sich eigentlich alle. Ich bin Michael – das gilt vom Praktikanten bis zur Geschäftsführung.', ru: 'Господин Ланг: Очень рад это слышать — адаптация новых коллег для меня особенно важна. Кстати, у нас вообще-то все на «ты». Я Михаэль — это касается всех, от стажёра до руководства.' },
    { t: 'Frau Sato: Gern, ich heiße Yuki. Bei meiner alten Firma hat man sich immer gesiezt, selbst nach Jahren – das war ganz schön förmlich und hat manches unnötig erschwert. Hätte ich gewusst, wie unkompliziert es hier zugeht, hätte ich mich schon viel früher beworben.', ru: 'Госпожа Сато: С удовольствием, меня зовут Юки. На прежней фирме все всегда были на «вы», даже спустя годы, — это было довольно официально и кое-что без нужды усложняло. Знай я, как здесь всё просто, я бы подала заявку гораздо раньше.' },
  ],
  q: [
    { q: 'Госпожа Сато работает в фирме уже год.', o: ['Richtig', 'Falsch'], a: 1, why: '«erst seit einem Monat».' },
    { q: 'Господин Ланг предлагает перейти на «ты».', o: ['Richtig', 'Falsch'], a: 0, why: '«bei uns duzen sich eigentlich alle. Ich bin Michael».' },
    { q: 'На прежней работе Юки все были на «ты».', o: ['Richtig', 'Falsch'], a: 1, why: '«hat man sich immer gesiezt».' },
  ] });
_RMP('b2-14', { de: 'Über Gehalt, Politik und Religion spricht man beim Smalltalk eher nicht.', ru: 'О зарплате, политике и религии в светской беседе обычно не говорят.', f: 'Tabuthemen im Smalltalk' });
