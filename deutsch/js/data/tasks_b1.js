/* =====================================================================
   KLAR — B1: задания в формате экзамена (Goethe-Zertifikat B1 / DTZ) и Redemittel.
   Lesen: Teil 1 Blog/E-Mail · Teil 2 Zeitungstexte · Teil 3 Anzeigen · Teil 4 Meinungen · Teil 5 Regeln/Hausordnung.
   Hören: Teil 1 Ansagen · Teil 2 Führung/Vortrag · Teil 3 Gespräch · Teil 4 Radiodiskussion.
   Schreiben: Teil 1 persönliche E-Mail · Teil 2 Forumsbeitrag (Meinung) · Teil 3 formelle E-Mail.
   Sprechen: Teil 1 gemeinsam planen · Teil 2 Präsentation · Teil 3 Fragen zur Präsentation.
   ===================================================================== */

_T('b1-1', {
  rm: [
    { de: 'Als ich Kind war, lebten wir auf dem Land.', ru: 'Когда я была ребёнком, мы жили в деревне.', f: 'вспоминать прошлое' },
    { de: 'Wir hatten gerade gegessen, als das Telefon klingelte.', ru: 'Мы как раз поели, когда зазвонил телефон.', f: 'последовательность в прошлом (Plusquamperfekt)' },
    { de: 'Meine Eltern kommen aus Kasachstan, aber ich bin in Omsk geboren.', ru: 'Мои родители из Казахстана, а я родилась в Омске.', f: 'рассказ о миграции' },
    { de: 'Das Leben hier gefällt mir, aber manchmal fühle ich mich unsicher.', ru: 'Жизнь здесь мне нравится, но иногда я чувствую себя неуверенно.', f: 'выразить чувства' },
    { de: 'Das ist alles, was ich noch von meiner Kindheit weiß.', ru: 'Это всё, что я ещё помню о своём детстве.', f: 'относительное was' },
  ],
  tasks: [
    { k: 'lesen', title: 'Ein Blogeintrag: Erinnerungen', ts: 'Prüfung Lesen, Teil 1 (Blog)',
      task: 'Прочитайте запись в блоге. Правильно или неправильно?',
      text: [
        { t: 'Letzte Woche war ich nach zwanzig Jahren wieder in dem Dorf, in dem ich aufgewachsen bin.', ru: 'На прошлой неделе я спустя двадцать лет снова была в деревне, где выросла.' },
        { t: 'Vieles hatte sich verändert: Wo früher unser Spielplatz war, steht jetzt ein Supermarkt.', ru: 'Многое изменилось: там, где раньше была наша площадка, теперь стоит супермаркет.' },
        { t: 'Die alte Schule wurde vor fünf Jahren renoviert und ist jetzt ein Museum.', ru: 'Старую школу отремонтировали пять лет назад, теперь это музей.' },
        { t: 'Nur die Bäckerei an der Ecke gibt es noch. Die Besitzerin hat mich sofort erkannt!', ru: 'Только булочная на углу ещё работает. Хозяйка сразу меня узнала!' },
      ],
      q: [
        { q: 'Детская площадка всё ещё на месте.', o: ['Richtig', 'Falsch'], a: 1, why: '«Wo früher unser Spielplatz war, steht jetzt ein Supermarkt.»' },
        { q: 'Школу отремонтировали.', o: ['Richtig', 'Falsch'], a: 0, why: '«wurde … renoviert» — Passiv Präteritum.' },
        { q: 'Хозяйка булочной её не узнала.', o: ['Richtig', 'Falsch'], a: 1, why: '«hat mich sofort erkannt».' },
      ] },
    { k: 'schreiben', title: 'E-Mail an einen Freund: Ein Wiedersehen', ts: 'Prüfung Schreiben, Teil 1 (persönliche E-Mail)', words: 80,
      task: 'Вы встретили школьную подругу спустя много лет. Напишите другу письмо (около 80 слов).',
      points: ['где и как вы встретились', 'что вы вспомнили', 'предложите встретиться втроём'],
      model: [
        { t: 'Lieber Paul, stell dir vor, wen ich gestern getroffen habe: Anna aus unserer alten Klasse!', ru: 'Дорогой Пауль, представь, кого я вчера встретила: Анну из нашего класса!' },
        { t: 'Ich stand gerade an der Kasse, als sie plötzlich hinter mir war.', ru: 'Я как раз стояла на кассе, когда она вдруг оказалась позади меня.' },
        { t: 'Wir haben über die Klassenfahrt nach Prag gelacht, nach der wir drei Tage krank waren.', ru: 'Мы смеялись, вспоминая поездку в Прагу, после которой мы три дня болели.' },
        { t: 'Hast du Lust, dass wir uns nächsten Samstag zu dritt treffen? Viele Grüße, Daria', ru: 'Хочешь встретиться втроём в следующую субботу? С приветом, Дарья' },
      ], why: 'Teil 1 оценивает: все три пункта, связность (als, nach der), уместное начало и конец письма.' },
  ],
});

_T('b1-2', {
  rm: [
    { de: 'Das sehe ich anders. / Da muss ich dir widersprechen.', ru: 'Я вижу это иначе. / Тут я вынужден тебе возразить.', f: 'несогласие' },
    { de: 'Lass uns in Ruhe darüber reden. Ich möchte keinen Streit.', ru: 'Давай спокойно об этом поговорим. Я не хочу ссоры.', f: 'урегулировать конфликт' },
    { de: 'Ich kann verstehen, dass du sauer bist, aber …', ru: 'Я понимаю, что ты злишься, но…', f: 'понимание + возражение' },
    { de: 'Wollen wir uns duzen? — Gern, ich bin Maria.', ru: 'Давай на «ты»? — С удовольствием, я Мария.', f: 'установить контакт' },
    { de: 'Hat irgendjemand meinen Schlüssel gesehen?', ru: 'Кто-нибудь видел мой ключ?', f: 'irgendjemand' },
  ],
  tasks: [
    { k: 'lesen', title: 'Meinungen: Freundschaft im Internet', ts: 'Prüfung Lesen, Teil 4 (Meinungsäußerungen)',
      task: 'Прочитайте мнения. Кто «за» дружбу через интернет — да или нет?',
      text: [
        { t: 'Jonas: Ich habe meine beste Freundin in einem Forum kennengelernt. Für mich ist das genauso echt wie jede andere Freundschaft.', ru: 'Йонас: Свою лучшую подругу я встретил на форуме. Для меня это такая же настоящая дружба, как любая другая.' },
        { t: 'Helga: Ein Freund ist jemand, der da ist, wenn man ihn braucht. Das kann man nicht per Chat und auch nicht per Video ersetzen.', ru: 'Хельга: Друг — это тот, кто рядом, когда он нужен. Это не заменишь ни чатом, ни видеозвонком.' },
        { t: 'Mehmet: Einerseits ist es praktisch, andererseits fehlt mir der persönliche Kontakt. Ich finde, man braucht beides.', ru: 'Мехмет: С одной стороны, это удобно, с другой — мне не хватает личного общения. Я считаю, нужно и то и другое.' },
      ],
      q: [
        { q: 'Йонас — за дружбу через интернет?', o: ['Ja', 'Nein'], a: 0, why: '«genauso echt wie jede andere Freundschaft».' },
        { q: 'Хельга — за?', o: ['Ja', 'Nein'], a: 1, why: '«Das kann man nicht per Chat und auch nicht per Video ersetzen» — она считает, что онлайн-дружба не заменяет настоящую.' },
        { q: 'Мехмет полностью против?', o: ['Ja', 'Nein'], a: 1, why: '«Einerseits … andererseits … man braucht beides» — взвешенная позиция.' },
      ] },
    { k: 'sprechen', title: 'Einen Konflikt lösen', ts: 'DTZ Sprechen: Umgang mit Dissens',
      task: 'Ваш сосед каждый вечер громко слушает музыку. Поговорите с ним вежливо и найдите решение.',
      cards: ['Problem beschreiben', 'Verständnis zeigen', 'Lösung vorschlagen', 'sich einigen'],
      model: [
        { t: 'Entschuldigen Sie, haben Sie kurz Zeit? Ich wohne direkt unter Ihnen.', ru: 'Извините, у вас есть минутка? Я живу прямо под вами.' },
        { t: 'Abends ist die Musik leider so laut, dass ich nicht schlafen kann.', ru: 'Вечером музыка, к сожалению, такая громкая, что я не могу заснуть.' },
        { t: 'Ich verstehe, dass Sie nach der Arbeit entspannen wollen.', ru: 'Я понимаю, что вы хотите отдохнуть после работы.' },
        { t: 'Könnten Sie die Musik nach zehn Uhr etwas leiser machen? — Gut, das machen wir so.', ru: 'Не могли бы вы после десяти делать музыку потише? — Хорошо, договорились.' },
      ], why: 'so … dass выражает следствие; Könnten Sie …? — вежливая просьба (Konjunktiv II).' },
  ],
});

_T('b1-3', {
  rm: [
    { de: 'Ich habe als Krankenschwester gearbeitet und die Prüfung zur Pflegefachkraft bestanden.', ru: 'Я работала медсестрой и сдала экзамен на специалиста по уходу.', f: 'представить свои компетенции' },
    { de: 'Habe ich Sie richtig verstanden, dass ich am Montag anfangen kann?', ru: 'Я правильно вас поняла, что могу начать в понедельник?', f: 'переспросить, уточнить' },
    { de: 'Der Bericht muss bis Freitag geschrieben werden.', ru: 'Отчёт должен быть написан до пятницы.', f: 'пассив с модальным глаголом' },
    { de: 'Ich gebe ihn ihr morgen.', ru: 'Я отдам его ей завтра.', f: 'порядок местоимений: Akk vor Dat' },
    { de: 'Da ich Erfahrung im Verkauf habe, passe ich gut zu Ihrem Team.', ru: 'Так как у меня есть опыт в продажах, я хорошо подхожу вашей команде.', f: 'обоснование (da)' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Formelle E-Mail: Urlaub beantragen', ts: 'Prüfung Schreiben, Teil 3 (formelle E-Mail)', words: 40,
      task: 'Напишите начальнице, фрау Беккер: вы хотите взять отпуск на неделю раньше запланированного (около 40 слов).',
      points: ['вежливое обращение', 'просьба и причина', 'предложение, кто вас заменит'],
      model: [
        { t: 'Sehr geehrte Frau Becker,', ru: 'Уважаемая фрау Беккер,' },
        { t: 'ich möchte Sie bitten, meinen Urlaub um eine Woche vorzuziehen, da meine Schwester im Juli heiratet.', ru: 'прошу вас перенести мой отпуск на неделю раньше, так как моя сестра в июле выходит замуж.' },
        { t: 'Herr Klein ist bereit, mich in dieser Zeit zu vertreten.', ru: 'Господин Кляйн готов меня в это время заменить.' },
        { t: 'Mit freundlichen Grüßen, Daria Petrova', ru: 'С уважением, Дарья Петрова' },
      ], why: 'Формальный регистр: Sie, «ich möchte Sie bitten, … zu …», da-предложение для причины.' },
    { k: 'hoeren', title: 'Ansage im Betrieb', ts: 'Prüfung Hören, Teil 1 (Ansage)',
      task: 'Прослушайте объявление на предприятии.',
      text: [
        { t: 'Liebe Kolleginnen und Kollegen, eine Information der Geschäftsleitung.', ru: 'Дорогие коллеги, информация от руководства.' },
        { t: 'Die Kantine wird nächste Woche renoviert und bleibt von Montag bis Mittwoch geschlossen.', ru: 'Столовую на следующей неделе ремонтируют, с понедельника по среду она закрыта.' },
        { t: 'In dieser Zeit können Sie mittags im Café gegenüber essen. Die Kosten werden von der Firma übernommen.', ru: 'В это время обедать можно в кафе напротив. Расходы берёт на себя фирма.' },
      ],
      q: [
        { q: 'Сколько дней закрыта столовая?', o: ['Три дня', 'Неделю', 'Один день'], a: 0, why: '«von Montag bis Mittwoch».' },
        { q: 'Кто платит за обед в кафе?', o: ['Фирма', 'Сотрудники', 'Кафе'], a: 0, why: '«Die Kosten werden von der Firma übernommen» — пассив + von.' },
      ] },
  ],
});

_T('b1-4', {
  rm: [
    { de: 'Wenn ich du wäre, würde ich zum Arzt gehen.', ru: 'Я бы на твоём месте пошла к врачу.', f: 'совет (Konjunktiv II)' },
    { de: 'Mir geht es schon viel besser, danke der Nachfrage.', ru: 'Мне уже гораздо лучше, спасибо, что спросили.', f: 'о самочувствии' },
    { de: 'Ich mache mir Sorgen, weil er seit Tagen nichts isst.', ru: 'Я волнуюсь, потому что он уже несколько дней ничего не ест.', f: 'беспокойство' },
    { de: 'Die Wunde muss jeden Tag sauber gemacht werden.', ru: 'Рану нужно каждый день обрабатывать.', f: 'пассив с модальным' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Ansage einer Arztpraxis', ts: 'Prüfung Hören, Teil 1 (Telefonansage)',
      task: 'Прослушайте автоответчик практики.',
      text: [
        { t: 'Praxis Dr. Yilmaz, guten Tag. Unsere Sprechstunden sind montags bis freitags von 8 bis 12 Uhr.', ru: 'Практика доктора Йылмаз, добрый день. Часы приёма с понедельника по пятницу с 8 до 12.' },
        { t: 'Rezepte können auch online bestellt werden.', ru: 'Рецепты можно заказать и онлайн.' },
        { t: 'Bei starken Schmerzen am Wochenende wenden Sie sich bitte an den ärztlichen Notdienst unter 116 117.', ru: 'При сильных болях в выходные обращайтесь в дежурную службу по номеру 116 117.' },
      ],
      q: [
        { q: 'Как можно получить рецепт?', o: ['Заказать онлайн', 'Только лично', 'По почте'], a: 0, why: '«können auch online bestellt werden» — пассив с модальным.' },
        { q: 'Куда звонить в выходные?', o: ['116 117', '112', 'В практику'], a: 0, why: '«am Wochenende … unter 116 117».' },
      ] },
    { k: 'sprechen', title: 'Präsentation: Gesund leben', ts: 'Prüfung Sprechen, Teil 2 (Präsentation)',
      task: 'Представьте тему «Сколько спорта нужно человеку?» по пяти слайдам: тема — опыт — ситуация в вашей стране — плюсы/минусы и мнение — завершение.',
      cards: ['1 Thema vorstellen', '2 Eigene Erfahrung', '3 Situation im Heimatland', '4 Vor- und Nachteile, Meinung', '5 Abschluss und Dank'],
      model: [
        { t: 'Ich möchte heute über das Thema „Wie viel Sport braucht der Mensch?“ sprechen.', ru: 'Сегодня я хочу поговорить на тему «Сколько спорта нужно человеку?».' },
        { t: 'Ich selbst jogge zweimal pro Woche, weil ich Probleme mit dem Rücken hatte.', ru: 'Сама я бегаю дважды в неделю, потому что у меня были проблемы со спиной.' },
        { t: 'In Russland gehen viele Menschen eher ins Fitnessstudio als in einen Verein.', ru: 'В России многие ходят скорее в фитнес-клуб, чем в спортивную секцию.' },
        { t: 'Sport ist gesund, aber wenn man zu viel trainiert, kann man sich verletzen.', ru: 'Спорт полезен, но если тренироваться слишком много, можно травмироваться.' },
        { t: 'Zum Schluss möchte ich sagen: Wer sich regelmäßig bewegt, fühlt sich einfach besser. Vielen Dank fürs Zuhören!', ru: 'В заключение скажу: кто регулярно двигается, тот просто лучше себя чувствует. Спасибо за внимание!' },
      ], why: 'Структура презентации B1 из пяти частей; связки: seitdem, eher … als, wenn, je … desto.' },
  ],
});

_T('b1-5', {
  rm: [
    { de: 'In der Wohnung, wo ich früher gewohnt habe, gab es keinen Balkon.', ru: 'В квартире, где я раньше жила, не было балкона.', f: 'относительное wo' },
    { de: 'Das Treppenhaus muss jede Woche geputzt werden.', ru: 'Лестничную клетку нужно мыть каждую неделю.', f: 'правила (пассив с модальным)' },
    { de: 'Kommen Sie doch herein! / Gehen Sie bitte um das Haus herum.', ru: 'Заходите же! / Обойдите, пожалуйста, дом.', f: 'направление (her-/hin-, um … herum)' },
    { de: 'Statt immer zu streiten, sollten wir einen Putzplan machen.', ru: 'Вместо того чтобы вечно ссориться, нам стоит составить график уборки.', f: 'предложение (statt … zu)' },
  ],
  tasks: [
    { k: 'lesen', title: 'Die Hausordnung', ts: 'Prüfung Lesen, Teil 5 (Hausordnung, Regeln)',
      task: 'Прочитайте правила дома и ответьте на вопросы.',
      text: [
        { t: 'Von 22 bis 6 Uhr und sonntags ist Ruhezeit. Laute Musik ist in dieser Zeit nicht erlaubt.', ru: 'С 22 до 6 и по воскресеньям — время тишины. Громкая музыка в это время запрещена.' },
        { t: 'Fahrräder dürfen nicht im Treppenhaus abgestellt werden. Bitte benutzen Sie den Fahrradkeller.', ru: 'Велосипеды нельзя оставлять на лестнице. Пользуйтесь подвалом для велосипедов.' },
        { t: 'Das Treppenhaus wird abwechselnd von allen Mietern geputzt. Der Plan hängt neben dem Eingang.', ru: 'Лестницу моют по очереди все жильцы. График висит у входа.' },
        { t: 'Der Müll muss getrennt werden. Sperrmüll wird nur nach Anmeldung abgeholt.', ru: 'Мусор нужно сортировать. Крупногабаритный мусор вывозят только по заявке.' },
      ],
      q: [
        { q: 'Можно ли в воскресенье днём громко слушать музыку?', o: ['Нет', 'Да', 'Только до 22'], a: 0, why: '«sonntags ist Ruhezeit».' },
        { q: 'Где ставить велосипед?', o: ['В подвале для велосипедов', 'На лестнице', 'Во дворе'], a: 0, why: '«dürfen nicht im Treppenhaus abgestellt werden … den Fahrradkeller».' },
        { q: 'Как вывезти старый шкаф?', o: ['Подать заявку', 'Поставить у мусорного бака', 'Выбросить в любой день'], a: 0, why: '«Sperrmüll wird nur nach Anmeldung abgeholt».' },
      ] },
    { k: 'schreiben', title: 'Formelle E-Mail an die Hausverwaltung', ts: 'Prüfung Schreiben, Teil 3 / DTZ Brief', words: 80,
      task: 'В вашей квартире уже неделю не работает отопление. Напишите в управляющую компанию (около 80 слов).',
      points: ['опишите проблему', 'что вы уже сделали', 'попросите о сроке ремонта', 'когда вы дома'],
      model: [
        { t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа,' },
        { t: 'seit einer Woche funktioniert die Heizung in meiner Wohnung (Lindenstraße 5, 2. Stock) nicht mehr.', ru: 'уже неделю в моей квартире (Линденштрассе, 5, 3-й этаж) не работает отопление.' },
        { t: 'Ich habe schon zweimal beim Hausmeister angerufen, aber leider ist bisher nichts passiert.', ru: 'Я уже дважды звонила управдому, но пока ничего не произошло.' },
        { t: 'Da es nachts sehr kalt ist, bitte ich Sie, die Heizung so schnell wie möglich reparieren zu lassen.', ru: 'Поскольку ночью очень холодно, прошу вас как можно скорее организовать ремонт.' },
        { t: 'Ich bin täglich ab 16 Uhr zu Hause. Mit freundlichen Grüßen, Daria Petrova', ru: 'Я дома ежедневно после 16 часов. С уважением, Дарья Петрова' },
      ], why: 'Жалоба в формальном письме: факты → что сделано → просьба (bitte ich Sie, … zu …) → контакт.' },
  ],
});

_T('b1-6', {
  rm: [
    { de: 'Ich möchte die Jacke umtauschen, da sie nach einer Woche kaputt war.', ru: 'Я хочу обменять куртку, так как через неделю она порвалась.', f: 'рекламация' },
    { de: 'Einige Kunden kaufen nur im Sonderangebot, manche vergleichen stundenlang.', ru: 'Некоторые покупатели берут только по акции, кое-кто часами сравнивает.', f: 'einige / manche' },
    { de: 'Das Buch ist wirklich lesenswert. Die Verpackung ist leider nicht recycelbar.', ru: 'Книгу правда стоит прочитать. Упаковка, к сожалению, не перерабатывается.', f: 'словообразование: -wert, -bar' },
    { de: 'Wegen des schlechten Wetters wurde der Markt abgesagt.', ru: 'Из-за плохой погоды рынок отменили.', f: 'причина (wegen + Gen.)' },
  ],
  tasks: [
    { k: 'lesen', title: 'Anzeigen: Das passende Angebot', ts: 'Prüfung Lesen, Teil 3 (Anzeigen)',
      task: 'Какое объявление подходит каждому человеку?',
      text: [
        { t: 'A: Second-Hand-Laden „Kleiderkreisel“: Kleidung für Erwachsene und Kinder, alles unter 10 Euro. Mo–Sa 10–18 Uhr.', ru: 'A: Секонд-хенд «Кляйдеркрайзель»: одежда для взрослых и детей, всё дешевле 10 евро. Пн–Сб 10–18.' },
        { t: 'B: Reparatur-Café: Bringen Sie Ihre kaputten Geräte mit – wir reparieren sie gemeinsam. Jeden 1. Samstag im Monat, kostenlos.', ru: 'B: Ремонт-кафе: приносите сломанные приборы — починим вместе. Каждую первую субботу месяца, бесплатно.' },
        { t: 'C: Elektro-Markt: Neue Fernseher bis zu 30 % reduziert! Lieferung inklusive.', ru: 'C: Магазин электроники: новые телевизоры со скидкой до 30 %! Доставка включена.' },
      ],
      q: [
        { q: 'Тим хочет починить старый тостер, а не покупать новый.', o: ['A', 'B', 'C'], a: 1, why: 'Reparatur-Café — «wir reparieren sie gemeinsam».' },
        { q: 'Семье нужна недорогая детская одежда.', o: ['A', 'B', 'C'], a: 0, why: '«Kleidung für … Kinder, alles unter 10 Euro».' },
        { q: 'Пожилой паре нужен новый телевизор с доставкой.', o: ['A', 'B', 'C'], a: 2, why: '«Neue Fernseher … Lieferung inklusive».' },
      ] },
    { k: 'schreiben', title: 'Forumsbeitrag: Online oder im Laden kaufen?', ts: 'Prüfung Schreiben, Teil 2 (Forumsbeitrag, Meinung)', words: 80,
      task: 'В форуме обсуждают: покупать в интернете или в магазине? Напишите своё мнение (около 80 слов).',
      points: ['ваше мнение с обоснованием', 'пример из своего опыта', 'вывод'],
      model: [
        { t: 'Ich kaufe online und im Laden ein, aber für Kleidung gehe ich lieber ins Geschäft.', ru: 'Я покупаю и онлайн, и в магазине, но одежду предпочитаю покупать в магазине.' },
        { t: 'Online ist es bequem, trotzdem muss man vieles zurückschicken, weil es nicht passt.', ru: 'Онлайн, конечно, удобно, но многое приходится возвращать, потому что не подходит.' },
        { t: 'Letztes Jahr habe ich drei Paar Schuhe bestellt und alle wieder zurückgeschickt.', ru: 'В прошлом году я заказала три пары обуви и все вернула.' },
        { t: 'Meiner Meinung nach ist der Laden für Kleidung besser, für Bücher und Technik dagegen das Internet.', ru: 'По-моему, одежду лучше покупать в магазине, а книги и технику — в интернете.' },
      ], why: 'Мнение: Meiner Meinung nach; уступка: trotzdem (тема урока); противопоставление: dagegen.' },
  ],
});

_T('b1-7', {
  rm: [
    { de: 'Gehen Sie um die Ecke, dann sehen Sie den Eingang.', ru: 'Зайдите за угол — и увидите вход.', f: 'объяснить дорогу' },
    { de: 'Der Flug wurde wegen eines Sturms gestrichen.', ru: 'Рейс отменили из-за бури.', f: 'пассив (Präteritum)' },
    { de: 'Wir sind entweder am Samstag oder am Sonntag zurück.', ru: 'Мы вернёмся либо в субботу, либо в воскресенье.', f: 'entweder … oder' },
    { de: 'Ich nehme den Zug, damit ich unterwegs arbeiten kann.', ru: 'Я еду поездом, чтобы в пути работать.', f: 'цель (damit)' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Durchsagen am Flughafen', ts: 'Prüfung Hören, Teil 1 (Durchsage)',
      task: 'Прослушайте объявления в аэропорту.',
      text: [
        { t: 'Achtung, eine Information zum Flug LH 1452 nach Wien: Der Flug ist um 40 Minuten verspätet.', ru: 'Внимание, информация о рейсе LH 1452 в Вену: рейс задерживается на 40 минут.' },
        { t: 'Das Boarding beginnt jetzt um 15.10 Uhr an Gate B 12 statt an Gate A 3.', ru: 'Посадка начнётся в 15:10 у выхода B 12, а не A 3.' },
        { t: 'Fluggäste, deren Anschlussflug gefährdet ist, melden sich bitte am Schalter.', ru: 'Пассажиров, чей стыковочный рейс под угрозой, просим подойти к стойке.' },
      ],
      q: [
        { q: 'Откуда начнётся посадка?', o: ['B 12', 'A 3', 'B 1'], a: 0, why: '«an Gate B 12 statt an Gate A 3».' },
        { q: 'Кому подойти к стойке?', o: ['Тем, кто может опоздать на пересадку', 'Всем пассажирам', 'Пассажирам до Вены с детьми'], a: 0, why: '«deren Anschlussflug gefährdet ist» — относительное deren.' },
      ] },
    { k: 'sprechen', title: 'Gemeinsam etwas planen: Ein Ausflug', ts: 'Prüfung Sprechen, Teil 1 (gemeinsam planen)',
      task: 'Вы с другом организуете поездку на выходные для вашего курса. Обсудите: куда, как добраться, где ночевать, что взять с собой.',
      cards: ['Wohin?', 'Verkehrsmittel?', 'Übernachtung?', 'Was mitnehmen?'],
      model: [
        { t: 'Wie wäre es mit einer Fahrt an die Ostsee? — Gute Idee, aber das ist ziemlich weit.', ru: 'Как насчёт поездки на Балтику? — Хорошая идея, но это довольно далеко.' },
        { t: 'Wir könnten den Zug nehmen, damit niemand fahren muss.', ru: 'Можно поехать поездом, чтобы никому не пришлось быть за рулём.' },
        { t: 'Was hältst du von einer Jugendherberge? Die ist günstig. — Einverstanden.', ru: 'Что ты думаешь о молодёжном хостеле? Это недорого. — Согласен.' },
        { t: 'Dann schreiben wir allen eine Liste, was sie mitnehmen sollen.', ru: 'Тогда напишем всем список, что взять с собой.' },
      ], why: 'Teil 1 оценивает умение предлагать, реагировать и договориться: Wie wäre es …? Was hältst du von …? Einverstanden.' },
  ],
});

_T('b1-8', {
  rm: [
    { de: 'Worauf achtest du, wenn du Nachrichten liest? — Darauf, wer sie geschrieben hat.', ru: 'На что ты обращаешь внимание, когда читаешь новости? — На то, кто их написал.', f: 'wo(r)- / da(r)-' },
    { de: 'Ich halte es für wichtig, Quellen zu vergleichen.', ru: 'Я считаю важным сравнивать источники.', f: 'мнение' },
    { de: 'Laut einer Umfrage nutzen 80 Prozent täglich das Internet.', ru: 'Согласно опросу, 80 процентов ежедневно пользуются интернетом.', f: 'ссылка на источник' },
    { de: 'Die Sendung wurde gestern zum ersten Mal ausgestrahlt.', ru: 'Передачу вчера показали впервые.', f: 'пассив (Präteritum)' },
  ],
  tasks: [
    { k: 'lesen', title: 'Zeitungstext: Kinder und Smartphones', ts: 'Prüfung Lesen, Teil 2 (Zeitungstext)',
      task: 'Прочитайте статью и выберите правильный ответ.',
      text: [
        { t: 'Immer mehr Kinder bekommen schon mit acht Jahren ein eigenes Smartphone.', ru: 'Всё больше детей уже в восемь лет получают собственный смартфон.' },
        { t: 'Eine Studie hat gezeigt, dass viele Eltern nicht wissen, welche Apps ihre Kinder nutzen.', ru: 'Исследование показало, что многие родители не знают, какими приложениями пользуются их дети.' },
        { t: 'Experten raten deshalb, gemeinsam Regeln festzulegen: zum Beispiel kein Handy beim Essen und nach 20 Uhr.', ru: 'Поэтому эксперты советуют вместе установить правила: например, без телефона за едой и после 20 часов.' },
        { t: 'Verbote allein helfen wenig. Wichtiger ist, dass Eltern selbst ein gutes Beispiel geben.', ru: 'Одни запреты мало помогают. Важнее, чтобы родители сами подавали хороший пример.' },
      ],
      q: [
        { q: 'Что показало исследование?', o: ['Родители часто не знают, какие приложения у детей', 'Дети слишком мало пользуются телефоном', 'Запреты хорошо работают'], a: 0, why: '«viele Eltern nicht wissen, welche Apps …» — косвенный вопрос.' },
        { q: 'Что советуют эксперты?', o: ['Вместе установить правила', 'Запретить смартфоны', 'Купить детям планшет'], a: 0, why: '«gemeinsam Regeln festzulegen».' },
        { q: 'Что важнее запретов?', o: ['Личный пример родителей', 'Дорогие приложения', 'Школьные правила'], a: 0, why: '«dass Eltern selbst ein gutes Beispiel geben».' },
      ] },
    { k: 'hoeren', title: 'Radiodiskussion: Soziale Medien', ts: 'Prüfung Hören, Teil 4 (Radiodiskussion)',
      task: 'Прослушайте дискуссию. Кто что говорит?',
      text: [
        { t: 'Moderator: Frau Lang, Sie sind Lehrerin. Sind soziale Medien ein Problem für Schüler?', ru: 'Ведущий: Фрау Ланг, вы учитель. Соцсети — проблема для школьников?' },
        { t: 'Frau Lang: Nicht nur ein Problem. Die Schüler lernen dort auch viel, aber sie brauchen Hilfe, um Falschmeldungen zu erkennen.', ru: 'Фрау Ланг: Не только проблема. Школьники там многому учатся, но им нужна помощь, чтобы распознавать фейки.' },
        { t: 'Herr Brandt: Ich sehe das kritischer. Wer viel Zeit online verbringt, bewegt sich meistens zu wenig.', ru: 'Господин Брандт: Я смотрю на это критичнее. Кто проводит много времени онлайн, тот обычно слишком мало двигается.' },
      ],
      q: [
        { q: 'Фрау Ланг считает, что соцсети — только вред.', o: ['Richtig', 'Falsch'], a: 1, why: '«Nicht nur ein Problem … lernen dort auch viel».' },
        { q: 'Господин Брандт видит связь между временем онлайн и движением.', o: ['Richtig', 'Falsch'], a: 0, why: '«Wer viel Zeit online verbringt, bewegt sich meistens zu wenig» — больше онлайн → меньше движения.' },
      ] },
  ],
});

_T('b1-9', {
  rm: [
    { de: 'Mein Diplom aus Russland muss erst anerkannt werden.', ru: 'Мой российский диплом сначала нужно признать.', f: 'пассив с модальным' },
    { de: 'Ich habe weder Zeit noch Geld für einen zweiten Kurs.', ru: 'У меня нет ни времени, ни денег на второй курс.', f: 'weder … noch' },
    { de: 'Habe ich das richtig verstanden? Können Sie mir das bitte noch einmal erklären?', ru: 'Я правильно поняла? Можете объяснить мне это ещё раз?', f: 'попросить объяснение' },
    { de: 'Die Teilnehmenden bekommen am Ende ein Zertifikat.', ru: 'Участники в конце получают сертификат.', f: 'причастие как существительное' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Führung durch die Volkshochschule', ts: 'Prüfung Hören, Teil 2 (Führung, Vortrag)',
      task: 'Прослушайте экскурсию по народному университету.',
      text: [
        { t: 'Herzlich willkommen in der Volkshochschule! Ich zeige Ihnen kurz das Haus.', ru: 'Добро пожаловать в народный университет! Я коротко покажу вам здание.' },
        { t: 'Im Erdgeschoss ist die Anmeldung. Dort können Sie sich für alle Kurse anmelden.', ru: 'На первом этаже регистрация. Там можно записаться на все курсы.' },
        { t: 'Die Sprachkurse finden im zweiten Stock statt, die Computerkurse im Keller.', ru: 'Языковые курсы проходят на третьем этаже, компьютерные — в подвале.' },
        { t: 'Die Bibliothek ist seit letztem Jahr größer. Sie können dort auch nach dem Kurs lernen.', ru: 'Библиотека с прошлого года стала больше. Там можно заниматься и после занятий.' },
      ],
      q: [
        { q: 'Где записываются на курсы?', o: ['На первом этаже', 'На третьем этаже', 'В подвале'], a: 0, why: '«Im Erdgeschoss ist die Anmeldung».' },
        { q: 'Где компьютерные курсы?', o: ['В подвале', 'В библиотеке', 'На третьем этаже'], a: 0, why: '«die Computerkurse im Keller».' },
      ] },
    { k: 'sprechen', title: 'Fragen zur Präsentation', ts: 'Prüfung Sprechen, Teil 3 (Rückmeldung und Fragen)',
      task: 'Партнёр рассказал о теме «Образование: университет или профобучение?». Дайте обратную связь и задайте вопрос, ответьте на вопрос к вашей презентации.',
      cards: ['Rückmeldung geben', 'eine Frage stellen', 'auf eine Frage antworten'],
      model: [
        { t: 'Vielen Dank für deine Präsentation. Besonders interessant fand ich das Beispiel aus deiner Familie.', ru: 'Спасибо за презентацию. Особенно интересным мне показался пример из твоей семьи.' },
        { t: 'Ich habe eine Frage: Warum hast du dich gegen ein Studium entschieden?', ru: 'У меня вопрос: почему ты решил не идти в университет?' },
        { t: 'Gute Frage! Ich wollte nicht nur lernen, sondern auch sofort Geld verdienen.', ru: 'Хороший вопрос! Я хотел не только учиться, но и сразу зарабатывать.' },
      ], why: 'Teil 3: короткая обратная связь, один вопрос, ответ; nicht nur … sondern auch.' },
  ],
});

_T('b1-10', {
  rm: [
    { de: 'Es wurde so heiß, dass die Ernte verbrannt ist.', ru: 'Стало так жарко, что урожай сгорел.', f: 'следствие (so … dass)' },
    { de: 'Plastikflaschen sollten vermieden werden.', ru: 'Пластиковых бутылок стоит избегать.', f: 'пассив с модальным' },
    { de: 'Ich bin genauso besorgt wie du. Trotzdem glaube ich, dass wir etwas ändern können.', ru: 'Я так же обеспокоена, как и ты. Но всё равно верю, что мы можем что-то изменить.', f: 'сравнение, уступка' },
    { de: 'In Zukunft wird es wahrscheinlich mehr Unwetter geben.', ru: 'В будущем, вероятно, будет больше непогоды.', f: 'прогноз (Futur I)' },
  ],
  tasks: [
    { k: 'lesen', title: 'Zeitungsmeldung: Weniger Müll in der Stadt', ts: 'Prüfung Lesen, Teil 2 (Zeitungsmeldung)',
      task: 'Прочитайте заметку и ответьте на вопросы.',
      text: [
        { t: 'Seit Januar gibt es in Freiburg einen Mehrwegbecher für Kaffee zum Mitnehmen.', ru: 'С января во Фрайбурге есть многоразовый стаканчик для кофе навынос.' },
        { t: 'Der Becher kann in über hundert Cafés zurückgegeben werden und wird dort gespült.', ru: 'Стаканчик можно вернуть более чем в ста кафе, там его моют.' },
        { t: 'Seitdem wurden nach Angaben der Stadt rund 500.000 Einwegbecher weniger verbraucht.', ru: 'С тех пор, по данным города, использовано примерно на 500 000 одноразовых стаканчиков меньше.' },
      ],
      q: [
        { q: 'Где можно вернуть стаканчик?', o: ['В одном из более чем ста кафе', 'Только в мэрии', 'В супермаркете'], a: 0, why: '«in über hundert Cafés zurückgegeben werden».' },
        { q: 'Каков результат?', o: ['Меньше одноразовых стаканчиков', 'Кофе подорожал', 'Кафе закрылись'], a: 0, why: '«500.000 Einwegbecher weniger verbraucht».' },
      ] },
    { k: 'schreiben', title: 'Forumsbeitrag: Autofreie Innenstadt?', ts: 'Prüfung Schreiben, Teil 2 (Meinung)', words: 80,
      task: 'Город хочет закрыть центр для машин. Напишите своё мнение в форум (около 80 слов).',
      points: ['ваше мнение', 'аргументы за и против', 'ваше предложение'],
      model: [
        { t: 'Ich bin für eine autofreie Innenstadt, weil die Luft besser und die Straßen ruhiger werden.', ru: 'Я за центр без машин, потому что воздух станет чище, а улицы — тише.' },
        { t: 'Andererseits müssen alte Menschen und Lieferanten weiterhin in die Stadt kommen können.', ru: 'С другой стороны, пожилые люди и поставщики должны по-прежнему иметь возможность въезжать в город.' },
        { t: 'Deshalb schlage ich vor, dass mehr Busse fahren und Ausnahmen für Lieferwagen gemacht werden.', ru: 'Поэтому я предлагаю, чтобы ходило больше автобусов и для грузовиков доставки делались исключения.' },
      ], why: 'Позиция → контраргумент (andererseits) → вывод (deshalb) → предложение (Ich schlage vor, dass …).' },
  ],
});

_T('b1-11', {
  rm: [
    { de: 'Hast du die Rede des Präsidenten gehört?', ru: 'Ты слышал речь президента?', f: 'n-склонение в родительном' },
    { de: 'Ich bin dafür, dass Ausländer auf kommunaler Ebene wählen dürfen.', ru: 'Я за то, чтобы иностранцы могли голосовать на местных выборах.', f: 'мнение (dafür, dass)' },
    { de: 'Bei uns macht man das so: Man wählt den Präsidenten direkt.', ru: 'У нас это делается так: президента выбирают напрямую.', f: 'межкультурное сравнение' },
    { de: 'Das Gesetz wurde letztes Jahr beschlossen und ist seit Januar gültig.', ru: 'Закон приняли в прошлом году, он действует с января.', f: 'пассив (Präteritum)' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Radiobericht: Wahlen', ts: 'Rundfunk: Bericht',
      task: 'Прослушайте сообщение по радио.',
      text: [
        { t: 'Am Sonntag wird in Bayern ein neuer Landtag gewählt.', ru: 'В воскресенье в Баварии выбирают новый ландтаг.' },
        { t: 'Wählen dürfen alle deutschen Staatsbürger ab 18 Jahren.', ru: 'Голосовать могут все граждане Германии с 18 лет.' },
        { t: 'Die Wahllokale sind von 8 bis 18 Uhr geöffnet. Wer am Sonntag keine Zeit hat, kann auch per Brief wählen.', ru: 'Участки открыты с 8 до 18. Кто занят в воскресенье, может проголосовать по почте.' },
      ],
      q: [
        { q: 'Кто может голосовать?', o: ['Граждане Германии с 18 лет', 'Все жители Баварии', 'Все с 16 лет'], a: 0, why: '«alle deutschen Staatsbürger ab 18 Jahren».' },
        { q: 'Что делать, если в воскресенье нет времени?', o: ['Голосовать по почте', 'Прийти в понедельник', 'Голосовать онлайн'], a: 0, why: '«per Brief wählen».' },
      ] },
    { k: 'sprechen', title: 'Diskutieren: Sollte das Wahlalter 16 sein?', ts: 'DTZ/Goethe: Meinung äußern und begründen',
      task: 'Обсудите с партнёром: стоит ли снизить возраст голосования до 16 лет? Выскажите мнение, приведите аргументы, ответьте на возражения.',
      cards: ['Meinung', 'Argument', 'Gegenargument', 'Kompromiss'],
      model: [
        { t: 'Ich bin der Meinung, dass Jugendliche mit 16 schon wählen sollten.', ru: 'Я считаю, что подростки в 16 уже должны голосовать.' },
        { t: 'Es geht ja um ihre Zukunft, zum Beispiel beim Klima.', ru: 'Ведь речь идёт об их будущем, например о климате.' },
        { t: 'Da bin ich anderer Meinung. Viele interessieren sich in diesem Alter noch nicht für Politik.', ru: 'Тут я не согласен. Многие в этом возрасте ещё не интересуются политикой.' },
        { t: 'Vielleicht könnte man zuerst bei Kommunalwahlen anfangen? — Das ist ein guter Kompromiss.', ru: 'Может, начать с местных выборов? — Это хороший компромисс.' },
      ], why: 'Мнение → аргумент → возражение (Da bin ich anderer Meinung) → компромисс (Konjunktiv II: könnte).' },
  ],
});

_T('b1-12', {
  rm: [
    { de: 'Wie heißt das Restaurant, in dem ihr gestern wart?', ru: 'Как называется ресторан, в котором вы были вчера?', f: 'относительное с предлогом' },
    { de: 'Das ist der Moment, auf den ich lange gewartet habe.', ru: 'Это момент, которого я долго ждала.', f: 'относительное с предлогом' },
    { de: 'Möchtest du ein Kännchen Kaffee oder ein Stück Kuchen?', ru: 'Хочешь кофейничек кофе или кусочек пирога?', f: 'словообразование: -chen' },
    { de: 'Ich wäre jetzt gern im Theater! Wir könnten doch heute Abend ins Kino gehen.', ru: 'Я бы сейчас с удовольствием была в театре! Мы могли бы сегодня вечером сходить в кино.', f: 'желание, предложение' },
  ],
  tasks: [
    { k: 'lesen', title: 'Veranstaltungsanzeigen', ts: 'Prüfung Lesen, Teil 3 (Anzeigen)',
      task: 'Какое мероприятие подходит?',
      text: [
        { t: 'A: Kinderkino am Sonntag, 11 Uhr: Zeichentrickfilme für Kinder ab 4 Jahren. Eintritt 3 Euro.', ru: 'A: Детское кино в воскресенье в 11: мультфильмы для детей от 4 лет. Вход 3 евро.' },
        { t: 'B: Lesung in der Stadtbibliothek: Die Autorin Mia Roth liest aus ihrem neuen Krimi. Freitag, 19 Uhr, Eintritt frei.', ru: 'B: Чтения в городской библиотеке: автор Мия Рот читает свой новый детектив. Пятница, 19:00, вход свободный.' },
        { t: 'C: Tanzkurs für Anfänger: Salsa in sechs Wochen! Paare und Singles willkommen. Mittwochs, 20 Uhr.', ru: 'C: Курс танцев для начинающих: сальса за шесть недель! Пары и одиночки — добро пожаловать. По средам в 20:00.' },
      ],
      q: [
        { q: 'Ольга любит детективы, но у неё мало денег.', o: ['A', 'B', 'C'], a: 1, why: 'Krimi + «Eintritt frei».' },
        { q: 'Папа ищет что-то для пятилетней дочки в воскресенье утром.', o: ['A', 'B', 'C'], a: 0, why: '«Sonntag, 11 Uhr … ab 4 Jahren».' },
        { q: 'Максим хочет познакомиться с людьми и подвигаться.', o: ['A', 'B', 'C'], a: 2, why: 'Tanzkurs, «Singles willkommen».' },
      ] },
    { k: 'schreiben', title: 'E-Mail: Einladung zum Konzert', ts: 'Prüfung Schreiben, Teil 1 (persönliche E-Mail)', words: 80,
      task: 'У вас два билета на концерт. Пригласите подругу (около 80 слов).',
      points: ['что за концерт и когда', 'почему вы думаете, что ей понравится', 'где встретиться'],
      model: [
        { t: 'Liebe Eva, ich habe zwei Karten für das Konzert von „Silbermond“ am Samstag gewonnen!', ru: 'Дорогая Ева, я выиграла два билета на концерт «Зильбермонд» в субботу!' },
        { t: 'Ich weiß, dass du die Band schon lange magst. Deshalb habe ich sofort an dich gedacht.', ru: 'Я знаю, что ты давно любишь эту группу. Поэтому сразу подумала о тебе.' },
        { t: 'Das Konzert beginnt um 20 Uhr. Wollen wir uns vorher um sieben im Café gegenüber der Halle treffen?', ru: 'Концерт начинается в 20:00. Встретимся заранее в семь в кафе напротив зала?' },
        { t: 'Schreib mir bald! Liebe Grüße, Daria', ru: 'Напиши мне скорее! Обнимаю, Дарья' },
      ], why: 'Неформальное письмо: Liebe …, все пункты, Liebe Grüße.' },
  ],
});

_T('b1-13', {
  rm: [
    { de: 'Könnten Sie mir sagen, bis wann ich mich einschreiben muss?', ru: 'Не могли бы вы сказать, до какого числа мне нужно зачислиться?', f: 'косвенный вопрос' },
    { de: 'Meine Unterlagen wurden schon geprüft, aber das Visum ist noch nicht genehmigt worden.', ru: 'Мои документы уже проверили, но визу ещё не одобрили.', f: 'пассив (Präteritum и Perfekt)' },
    { de: 'Ich habe die Hausarbeit nicht abgegeben, weil ich krank war. Das Attest bringe ich Ihnen morgen.', ru: 'Я не сдала курсовую, потому что болела. Справку принесу вам завтра.', f: 'оправдание, обоснование' },
    { de: 'Diese Übung brauchen Sie nicht zu machen.', ru: 'Это упражнение вам делать не нужно.', f: 'nicht brauchen zu' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Formelle E-Mail an das Studierendensekretariat', ts: 'Prüfung Schreiben, Teil 3 (formelle E-Mail)', words: 40,
      task: 'Вы не успеваете подать документы до срока. Напишите в секретариат (около 40 слов).',
      points: ['причина', 'просьба о продлении срока', 'когда пришлёте документы'],
      model: [
        { t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа,' },
        { t: 'leider kann ich meine Unterlagen nicht bis zum 15. Juli schicken, da mein Zeugnis noch übersetzt werden muss.', ru: 'к сожалению, я не могу отправить документы до 15 июля, так как мой аттестат ещё должен быть переведён.' },
        { t: 'Wäre es möglich, die Frist um eine Woche zu verlängern? Ich schicke alles bis zum 22. Juli.', ru: 'Можно ли продлить срок на неделю? Я пришлю всё до 22 июля.' },
        { t: 'Mit freundlichen Grüßen, Daria Petrova', ru: 'С уважением, Дарья Петрова' },
      ], why: 'Вежливая просьба: Wäre es möglich, … zu …? Причина через da + пассив с модальным.' },
  ],
});

_T('b1-14', {
  rm: [
    { de: 'Wie funktioniert das? — Zuerst drücken Sie hier, dann geht das Gerät an.', ru: 'Как это работает? — Сначала нажмите здесь, затем прибор включится.', f: 'объяснить порядок действий' },
    { de: 'Das Gerät muss repariert werden. Es wurde erst letzte Woche geliefert!', ru: 'Прибор нужно ремонтировать. Его доставили только на прошлой неделе!', f: 'жалоба (пассив)' },
    { de: 'Gib mir bitte das Ladekabel. — Hier, ich gebe es dir.', ru: 'Дай мне, пожалуйста, зарядный кабель. — Вот, держи.', f: 'местоимения Akk + Dat' },
    { de: 'Bring das alte Handy hinunter in den Keller und komm dann herauf!', ru: 'Отнеси старый телефон вниз в подвал и потом поднимайся!', f: 'направление: hin-/her-' },
  ],
  tasks: [
    { k: 'lesen', title: 'Bedienungsanleitung: Kaffeemaschine', ts: 'Gebrauchsanweisung',
      task: 'Прочитайте инструкцию. Правильно или неправильно?',
      text: [
        { t: 'Füllen Sie den Wassertank bis zur Markierung „max“.', ru: 'Наполните резервуар для воды до отметки «max».' },
        { t: 'Die Maschine darf nur mit kaltem Wasser benutzt werden.', ru: 'Машиной можно пользоваться только с холодной водой.' },
        { t: 'Nach 30 Minuten ohne Benutzung schaltet sich das Gerät automatisch aus.', ru: 'Через 30 минут без использования прибор выключается автоматически.' },
        { t: 'Einmal im Monat sollte die Maschine entkalkt werden.', ru: 'Раз в месяц машину следует очищать от накипи.' },
      ],
      q: [
        { q: 'Можно заливать горячую воду.', o: ['Richtig', 'Falsch'], a: 1, why: '«darf nur mit kaltem Wasser benutzt werden».' },
        { q: 'Машина выключается сама.', o: ['Richtig', 'Falsch'], a: 0, why: '«schaltet sich … automatisch aus».' },
        { q: 'Чистить от накипи нужно каждую неделю.', o: ['Richtig', 'Falsch'], a: 1, why: '«Einmal im Monat».' },
      ] },
    { k: 'hoeren', title: 'Gespräch beim Kundenservice', ts: 'Prüfung Hören, Teil 3 (Gespräch)',
      task: 'Прослушайте разговор со службой поддержки.',
      text: [
        { t: 'Kundin: Guten Tag, mein Laptop ist erst drei Monate alt und geht schon nicht mehr an.', ru: 'Клиентка: Добрый день, моему ноутбуку всего три месяца, а он уже не включается.' },
        { t: 'Mitarbeiter: Das tut mir leid. Das Gerät hat zwei Jahre Garantie. Sie können es kostenlos einschicken.', ru: 'Сотрудник: Мне жаль. У прибора гарантия два года. Вы можете бесплатно отправить его нам.' },
        { t: 'Kundin: Und wie lange dauert die Reparatur? Ich brauche ihn für die Arbeit.', ru: 'Клиентка: А сколько длится ремонт? Он нужен мне для работы.' },
        { t: 'Mitarbeiter: Etwa zehn Tage. Wenn Sie möchten, bekommen Sie in der Zeit ein Ersatzgerät.', ru: 'Сотрудник: Около десяти дней. Если хотите, на это время вы получите подменный прибор.' },
      ],
      q: [
        { q: 'Ремонт платный.', o: ['Richtig', 'Falsch'], a: 1, why: '«zwei Jahre Garantie … kostenlos einschicken».' },
        { q: 'Клиентка получит подменный ноутбук.', o: ['Richtig', 'Falsch'], a: 0, why: '«bekommen Sie in der Zeit ein Ersatzgerät» — если захочет.' },
      ] },
  ],
});

/* --- дополнительные Redemittel B1: чувства, контакты, службы, недостающие структуры DTZ 8.4 --- */
_RMP('b1-1', 
  { de: 'Ich wohne noch in derselben Stadt, in der ich geboren bin.', ru: 'Я живу всё в том же городе, где родилась.', f: 'derselbe' },
  { de: 'Ich bin nach Deutschland gekommen, weil mein Mann hier eine Stelle gefunden hat. Darum lerne ich Deutsch.', ru: 'Я приехала в Германию, потому что муж нашёл здесь работу. Поэтому я учу немецкий.', f: 'причины миграции (darum)' },
);
_RMP('b1-2', 
  { de: 'Herzlichen Glückwunsch zur Hochzeit! Ich freue mich sehr für euch.', ru: 'Поздравляю со свадьбой! Я очень за вас рада.', f: 'поздравить, радость' },
  { de: 'Das tut mir wirklich leid. Wenn ich dir helfen kann, sag es mir.', ru: 'Мне очень жаль. Если могу помочь — скажи.', f: 'сочувствие' },
  { de: 'Es ärgert mich, dass er nie pünktlich ist.', ru: 'Меня злит, что он никогда не приходит вовремя.', f: 'раздражение' },
  { de: 'Entschuldige bitte, das war nicht so gemeint.', ru: 'Извини, пожалуйста, я не это имела в виду.', f: 'извиниться' },
);
_RMP('b1-3', 
  { de: 'Ich war ein paar Monate arbeitslos, deswegen habe ich eine Weiterbildung gemacht.', ru: 'Я несколько месяцев была без работы, поэтому прошла повышение квалификации.', f: 'ein paar, -los, deswegen' },
  { de: 'Jeder Mitarbeiter bekommt einen eigenen Schlüssel.', ru: 'Каждый сотрудник получает свой ключ.', f: 'jeder' },
);
_RMP('b1-4', 
  { de: 'Zu viel Zucker ist ungesund, daher trinke ich lieber Wasser.', ru: 'Слишком много сахара вредно, поэтому я лучше пью воду.', f: 'un-, daher' },
);
_RMP('b1-5', 
  { de: 'Anstatt den Müll in den Keller zu stellen, bring ihn bitte hinaus.', ru: 'Вместо того чтобы ставить мусор в подвал, вынеси его, пожалуйста, на улицу.', f: 'anstatt … zu, hinaus' },
);
_RMP('b1-7', 
  { de: 'Das Hotel liegt außerhalb der Stadt, ist aber mit dem Bus gut erreichbar.', ru: 'Отель находится за городом, но до него легко добраться на автобусе.', f: 'außerhalb + Gen.' },
);
_RMP('b1-11', 
  { de: 'Ich möchte meinen Aufenthaltstitel verlängern. Welche Unterlagen brauche ich?', ru: 'Я хочу продлить вид на жительство. Какие документы мне нужны?', f: 'в ведомстве' },
  { de: 'Ich möchte einen Diebstahl bei der Polizei anzeigen.', ru: 'Я хочу заявить в полицию о краже.', f: 'в полиции' },
);
LESSONS['b1-11'].tasks.push(
  { k: 'hoeren', title: 'Gespräch bei der Bank', ts: 'Prüfung Hören, Teil 3 (Gespräch) / DTZ: Dienstleistungen',
    task: 'Прослушайте разговор в банке. Правильно или неправильно?',
    text: [
      { t: 'Kunde: Guten Tag, ich möchte ein Konto eröffnen. Ich bin neu in Deutschland.', ru: 'Клиент: Добрый день, я хотел бы открыть счёт. Я недавно в Германии.' },
      { t: 'Beraterin: Gern. Dafür brauche ich Ihren Pass und die Meldebescheinigung.', ru: 'Консультант: Конечно. Для этого мне нужен ваш паспорт и справка о регистрации.' },
      { t: 'Kunde: Kostet das Konto etwas? — Beraterin: Für Studierende ist es kostenlos, sonst fünf Euro im Monat.', ru: 'Клиент: Счёт платный? — Консультант: Для студентов бесплатно, иначе пять евро в месяц.' },
      { t: 'Beraterin: Die Karte wird Ihnen in etwa einer Woche zugeschickt.', ru: 'Консультант: Карту вам пришлют примерно через неделю.' },
    ],
    q: [
      { q: 'Для открытия счёта нужен паспорт и справка о регистрации.', o: ['Richtig', 'Falsch'], a: 0, why: '«Ihren Pass und die Meldebescheinigung».' },
      { q: 'Счёт для всех бесплатный.', o: ['Richtig', 'Falsch'], a: 1, why: '«Für Studierende … kostenlos, sonst fünf Euro».' },
      { q: 'Карту выдают сразу.', o: ['Richtig', 'Falsch'], a: 1, why: '«wird … in etwa einer Woche zugeschickt» — пассив.' },
    ] },
);

/* --- дополнение по программе VHS-Lernportal B1 (Themen und Grammatik) --- */
LESSONS['b1-4'].grammar.push('konj2-verg');
LESSONS['b1-4'].text.push(
  { t: 'Wenn ich früher Sport gemacht hätte, hätte ich jetzt keine Rückenprobleme.', ru: 'Если бы я раньше занималась спортом, сейчас у меня не было бы проблем со спиной.' },
  { t: 'Hätte ich doch mehr geschlafen!', ru: 'Ах, если бы я больше спала!' },
);
LESSONS['b1-4'].gap.push(
  { q: 'Wenn ich das gewusst ___ , wäre ich früher zum Arzt gegangen.', o: ['hätte', 'habe', 'wäre'], a: 0, g: 'konj2-verg', why: 'Нереальное прошлое: hätte + gewusst.' },
  { q: '___ ich doch mehr geschlafen!', o: ['Hätte', 'Wäre', 'Habe'], a: 0, g: 'konj2-verg', why: 'Сожаление без wenn: глагол на первом месте, schlafen → hätte.' },
);
_RMP('b1-4', 
  { de: 'Ich wüsste gern, wie lange die Therapie dauert. Sie müssten mehr trinken.', ru: 'Я бы хотела знать, сколько длится лечение. Вам стоило бы больше пить.', f: 'Konjunktiv II: wüsste, müsste' },
);
LESSONS['b1-13'].grammar = ['passiv-perfekt', 'relativ', 'zu-inf'];
LESSONS['b1-13'].text.push({ t: 'Die Frist für die Bewerbung ist letztes Jahr um zwei Wochen verlängert worden.', ru: 'В прошлом году срок подачи документов продлили на две недели.' });
LESSONS['b1-13'].gap.push(
  { q: 'Die Frist ist letztes Jahr verlängert ___ .', o: ['worden', 'geworden', 'werden'], a: 0, g: 'passiv-perfekt', why: 'Perfekt пассива: ist + Partizip II + worden.' },
  { q: 'Die Unterlagen müssen bis Juli geschickt ___ .', o: ['werden', 'worden', 'wird'], a: 0, g: 'passiv-perfekt', why: 'Модальный + Partizip II + werden.' },
);
LESSONS['b1-14'].grammar.unshift('indem');
LESSONS['b1-14'].text.push(
  { t: 'Man spart Energie, indem man Geräte ganz ausschaltet.', ru: 'Энергию экономят, полностью выключая приборы.' },
  { t: 'Viele laden Apps herunter, ohne die Bedingungen zu lesen.', ru: 'Многие скачивают приложения, не читая условий.' },
);
LESSONS['b1-14'].gap.push(
  { q: 'Man spart Energie, ___ man Geräte ganz ausschaltet.', o: ['indem', 'damit', 'ohne'], a: 0, g: 'indem', why: 'Способ → indem, глагол в конце.' },
  { q: 'Viele laden Apps herunter, ohne die Bedingungen ___ .', o: ['zu lesen', 'lesen', 'gelesen'], a: 0, g: 'indem', why: 'ohne … zu + инфинитив.' },
);
_RMP('b1-7', { de: 'Falls der Zug Verspätung hat, rufe ich dich an.', ru: 'Если поезд опоздает, я тебе позвоню.', f: 'условие: falls' });
_RMP('b1-12', { de: 'Das Konzert war ziemlich laut, aber ganz besonders schön.', ru: 'Концерт был довольно громким, но совершенно особенно красивым.', f: 'Gradpartikeln: ziemlich, ganz, besonders' });
_RMP('b1-3', { de: 'Sie ist sehr erfolgreich und arbeitet in einem kinderreichen Stadtteil.', ru: 'Она очень успешна и работает в районе, где много детей.', f: 'Wortbildung: -reich' });
_RMP('b1-10', { de: 'Der Bus ist umweltfreundlich, und für Kinder ist die Fahrt kostenlos.', ru: 'Автобус экологичен, а для детей проезд бесплатный.', f: 'Wortbildung: Nomen + Adjektiv' });
_RMP('b1-1', { de: 'Zwar war das Leben auf dem Land einfach, aber wir waren glücklich.', ru: 'Жизнь в деревне, правда, была простой, но мы были счастливы.', f: 'zwar … aber' });
LESSONS['b1-3'].tasks.push(
  { k: 'hoeren', title: 'Ein Vorstellungsgespräch', ts: 'Prüfung Hören, Teil 3 (Gespräch) / DTZ: Arbeit',
    task: 'Прослушайте фрагмент собеседования. Правильно или неправильно?',
    text: [
      { t: 'Personalchefin: Erzählen Sie doch kurz, warum Sie sich bei uns beworben haben.', ru: 'Начальница отдела кадров: Расскажите коротко, почему вы подали заявку к нам.' },
      { t: 'Bewerber: Ich habe fünf Jahre als Koch gearbeitet und möchte jetzt in einer größeren Küche Verantwortung übernehmen.', ru: 'Кандидат: Я пять лет работал поваром и теперь хочу взять на себя ответственность на большой кухне.' },
      { t: 'Personalchefin: Der Arbeitsvertrag ist zunächst auf ein Jahr befristet. Die Probezeit dauert sechs Monate.', ru: 'Начальница: Трудовой договор сначала заключается на год. Испытательный срок — шесть месяцев.' },
      { t: 'Bewerber: Und wie lange ist die Kündigungsfrist? — Während der Probezeit zwei Wochen, danach vier Wochen.', ru: 'Кандидат: А какой срок уведомления об увольнении? — Во время испытательного срока две недели, потом четыре.' },
    ],
    q: [
      { q: 'Кандидат уже работал поваром.', o: ['Richtig', 'Falsch'], a: 0, why: '«fünf Jahre als Koch gearbeitet».' },
      { q: 'Договор бессрочный.', o: ['Richtig', 'Falsch'], a: 1, why: '«zunächst auf ein Jahr befristet».' },
      { q: 'Во время испытательного срока срок уведомления — четыре недели.', o: ['Richtig', 'Falsch'], a: 1, why: '«Während der Probezeit zwei Wochen».' },
    ] },
);
LESSONS['b1-7'].tasks.push(
  { k: 'schreiben', title: 'Schadensmeldung an die Versicherung', ts: 'DTZ Schreiben / Goethe Schreiben, Teil 3 (formell)', words: 80,
    task: 'Вы попали в небольшую аварию на велосипеде: машина задела ваш велосипед. Напишите в свою страховую компанию (около 80 слов).',
    points: ['когда и где это случилось', 'что произошло', 'какой ущерб', 'что вы прикладываете'],
    model: [
      { t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа,' },
      { t: 'ich möchte einen Unfall melden. Am 3. Mai gegen 8 Uhr hat mich an der Kreuzung Hauptstraße/Parkweg ein Auto angefahren.', ru: 'я хочу сообщить об аварии. 3 мая около 8 часов на перекрёстке Хауптштрассе/Парквег меня задела машина.' },
      { t: 'Der Fahrer hatte mich beim Abbiegen nicht gesehen. Zum Glück habe ich mich nicht verletzt, aber mein Fahrrad ist so stark beschädigt, dass ich es nicht mehr benutzen kann.', ru: 'Водитель не заметил меня при повороте. К счастью, я не пострадал, но велосипед так сильно повреждён, что ездить на нём больше нельзя.' },
      { t: 'Die Polizei hat den Unfall aufgenommen. Eine Kopie des Polizeiberichts und Fotos von dem Schaden an meinem Fahrrad schicke ich Ihnen im Anhang.', ru: 'Полиция составила протокол. Копию полицейского протокола и фотографии повреждений велосипеда прилагаю.' },
      { t: 'Mit freundlichen Grüßen, Daria Petrova', ru: 'С уважением, Дарья Петрова' },
    ], why: 'Сообщение об ущербе: факты по порядку (когда, где, что), пассив Präteritum (wurde angefahren), Plusquamperfekt для предыстории, приложения.' },
);
_RMP('b1-12', { de: 'Ich arbeite ehrenamtlich im Sportverein und trainiere die Kinder.', ru: 'Я волонтёр в спортивном клубе и тренирую детей.', f: 'Ehrenamt' });
_RMP('b1-4', { de: 'Eine gesunde Ernährung mit viel Gemüse ist wichtiger als jede Diät.', ru: 'Здоровое питание с большим количеством овощей важнее любой диеты.', f: 'Ernährung' });
_RMP('b1-11', { de: 'Ich möchte mein Konto kündigen. Bis wann muss ich das schriftlich machen?', ru: 'Я хочу закрыть счёт. До какого срока нужно сделать это письменно?', f: 'Kündigung' });
