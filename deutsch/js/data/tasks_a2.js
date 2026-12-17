/* =====================================================================
   KLAR — A2: задания в формате экзамена (Goethe-Zertifikat A2 / Start Deutsch 2) и Redemittel.
   Lesen: Teil 1 Zeitungsmeldung · Teil 2 Wegweiser im Kaufhaus · Teil 3 E-Mail · Teil 4 Kleinanzeigen.
   Hören: Teil 1 Radio, Ansagen · Teil 2 Gespräch · Teil 3 kurze Gespräche · Teil 4 Interview.
   Schreiben: Teil 1 SMS / Notiz · Teil 2 E-Mail (halbformell / formell).
   Sprechen: Teil 1 Fragen zur Person · Teil 2 von sich erzählen · Teil 3 etwas gemeinsam planen.
   ===================================================================== */

_T('a2-1', {
  rm: [
    { de: 'Wir kamen 2015 nach Deutschland. Am Anfang hatten wir keine Wohnung.', ru: 'Мы приехали в Германию в 2015 году. Сначала у нас не было квартиры.', f: 'рассказ о прошлом (Präteritum)' },
    { de: 'Meine Mutter sagte: „Lern Deutsch, das ist wichtig!“', ru: 'Мама сказала: «Учи немецкий, это важно!»', f: 'передать слова' },
    { de: 'Er hat erzählt, dass er Lehrer werden möchte.', ru: 'Он рассказал, что хочет стать учителем.', f: 'передать слова (dass)' },
    { de: 'Wo wart ihr gestern? — Wir waren bei Oma.', ru: 'Где вы были вчера? — Мы были у бабушки.', f: 'спросить о прошлом' },
    { de: 'Erzähl doch mal! Was ist passiert?', ru: 'Ну расскажи! Что случилось?', f: 'попросить рассказать' },
  ],
  tasks: [
    { k: 'sprechen', title: 'Fragen zur Person', ts: 'Prüfung Sprechen, Teil 1',
      task: 'Задайте партнёру вопросы по карточкам и ответьте на его вопросы. Каждая карточка — один вопрос.',
      cards: ['Geburtstag?', 'Wohnort?', 'Beruf?', 'Sprachen?', 'Hobby?', 'Familie?', 'Reisen?', 'Lieblingsessen?'],
      model: [
        { t: 'Wann hast du Geburtstag? — Im August, am zwölften.', ru: 'Когда у тебя день рождения? — В августе, двенадцатого.' },
        { t: 'Was bist du von Beruf? — Ich bin Angestellte bei einer Versicherung.', ru: 'Кем ты работаешь? — Я служащая в страховой компании.' },
        { t: 'Welche Sprachen sprichst du? — Russisch, Englisch und ein bisschen Französisch.', ru: 'На каких языках ты говоришь? — По-русски, по-английски и немного по-французски.' },
        { t: 'Wohin bist du zuletzt gereist? — Ich war im Sommer in Österreich.', ru: 'Куда ты ездил в последний раз? — Летом я была в Австрии.' },
      ], why: 'Вопрос строится из слова на карточке: W-слово + глагол + du. Отвечайте полным предложением.' },
    { k: 'sprechen', title: 'Von sich erzählen: Mein Leben', ts: 'Prüfung Sprechen, Teil 2',
      task: 'Расскажите о своей жизни (около 1–2 минут). Опирайтесь на четыре пункта карточки.',
      cards: ['Wo sind Sie geboren?', 'Schule und Ausbildung?', 'Arbeit — früher und heute?', 'Ihre Pläne / Ihr Ziel?'],
      model: [
        { t: 'Ich bin in Moskau geboren und dort zur Schule gegangen.', ru: 'Я родилась в Москве и там ходила в школу.' },
        { t: 'Danach habe ich an der Universität Biologie studiert.', ru: 'Потом я изучала биологию в университете.' },
        { t: 'Damals hatte ich wenig Geld, deshalb habe ich als Kellnerin gearbeitet.', ru: 'Тогда у меня было мало денег, поэтому я работала официанткой.' },
        { t: 'Vor zwei Jahren sind wir nach Deutschland gekommen.', ru: 'Два года назад мы приехали в Германию.' },
        { t: 'Mein Ziel ist eine Stelle im Labor. Dafür brauche ich gute Deutschkenntnisse.', ru: 'Моя цель — место в лаборатории. Для этого мне нужно хорошо знать немецкий.' },
      ], why: 'Прошлое — в Perfekt (habe studiert, bin gegangen); haben, sein и приезд часто в Präteritum: hatte, war, kamen.' },
    { k: 'schreiben', title: 'Kurze Beschreibung: Mein Lebenslauf', ts: 'kurze einfache Beschreibung', words: 50,
      task: 'Напишите для курса короткий текст о своей жизни (около 50 слов).',
      points: ['где вы родились', 'школа и профессия', 'когда вы переехали и почему', 'что вы хотите сейчас'],
      model: [
        { t: 'Ich heiße Elif und bin in Izmir geboren.', ru: 'Меня зовут Элиф, я родилась в Измире.' },
        { t: 'Nach der Schule habe ich eine Ausbildung als Friseurin gemacht.', ru: 'После школы я выучилась на парикмахера.' },
        { t: 'Mein Mann arbeitet hier, deshalb bin ich vor drei Jahren nach Köln gezogen.', ru: 'Мой муж работает здесь, поэтому три года назад я переехала в Кёльн.' },
        { t: 'Jetzt lerne ich Deutsch und suche eine Stelle in einem Friseursalon.', ru: 'Сейчас я учу немецкий и ищу место в парикмахерской.' },
      ], why: 'Связный текст: порядок событий (nach, vor, jetzt), причина через deshalb — после него сразу глагол.' },
  ],
});

_T('a2-2', {
  rm: [
    { de: 'Herzlichen Glückwunsch zum Geburtstag! Alles Gute!', ru: 'Поздравляю с днём рождения! Всего хорошего!', f: 'поздравление, пожелания' },
    { de: 'Vielen Dank für die Einladung! Ich komme gern.', ru: 'Спасибо за приглашение! С удовольствием приду.', f: 'принять приглашение' },
    { de: 'Leider kann ich nicht kommen, weil ich arbeiten muss. Das tut mir wirklich leid.', ru: 'К сожалению, я не смогу прийти, потому что должна работать. Мне правда жаль.', f: 'отказ и извинение' },
    { de: 'Das Kleid steht dir super! — Danke, das ist nett.', ru: 'Платье тебе очень идёт! — Спасибо, это мило.', f: 'комплимент и ответ' },
    { de: 'Kuchen oder Torte? — Das ist mir egal, beides ist lecker.', ru: 'Пирог или торт? — Мне всё равно, и то и другое вкусно.', f: 'безразличие' },
    { de: 'Ich wünsche euch viel Glück!', ru: 'Желаю вам счастья!', f: 'добрые пожелания' },
  ],
  tasks: [
    { k: 'schreiben', title: 'E-Mail: eine Einladung absagen', ts: 'Prüfung Schreiben, Teil 2 (E-Mail, halbformell)', words: 40,
      task: 'Ваша коллега Сабина приглашает вас на свадьбу. Вы не можете прийти. Напишите ей письмо (30–40 слов).',
      points: ['поблагодарите и поздравьте', 'извинитесь и объясните, почему не придёте', 'предложите встретиться позже'],
      model: [
        { t: 'Liebe Sabine, vielen Dank für die Einladung und herzlichen Glückwunsch!', ru: 'Дорогая Сабина, спасибо за приглашение и поздравляю!' },
        { t: 'Leider kann ich am Samstag nicht kommen. Meine Cousine heiratet an dem Tag auch.', ru: 'К сожалению, в субботу я не смогу прийти. В этот день выходит замуж и моя двоюродная сестра.' },
        { t: 'Das tut mir sehr leid! Können wir uns nächste Woche treffen? Dann bringe ich dein Geschenk mit.', ru: 'Мне очень жаль! Встретимся на следующей неделе? Тогда я принесу тебе подарок.' },
        { t: 'Viele Grüße, Daria', ru: 'С приветом, Дарья' },
      ], why: 'Все три пункта раскрыты; weil-предложение — глагол в конце; обращение и подпись обязательны.' },
    { k: 'hoeren', title: 'Eine Nachricht auf der Mailbox', ts: 'Mitteilung (persönliches Umfeld), Telefon',
      task: 'Прослушайте сообщение и ответьте на вопросы.',
      text: [
        { t: 'Hallo Daria, hier ist Oma Rosa.', ru: 'Здравствуй, Дарья, это бабушка Роза.' },
        { t: 'Am Sonntag feiern wir Opas siebzigsten Geburtstag.', ru: 'В воскресенье мы празднуем семидесятилетие дедушки.' },
        { t: 'Wir essen um eins im Restaurant „Zur Post“, gegenüber dem Bahnhof.', ru: 'Обедаем в час в ресторане «Цур Пост», напротив вокзала.' },
        { t: 'Kannst du bitte eine Torte mitbringen? Opa mag Schokolade.', ru: 'Можешь принести торт? Дедушка любит шоколад.' },
        { t: 'Ruf mich bitte bis Freitag an. Tschüs!', ru: 'Позвони мне, пожалуйста, до пятницы. Пока!' },
      ],
      q: [
        { q: 'Где праздник?', o: ['В ресторане напротив вокзала', 'У бабушки дома', 'На вокзале'], a: 0, why: '«im Restaurant … gegenüber dem Bahnhof» — gegenüber + Dativ.' },
        { q: 'Что принести?', o: ['Шоколадный торт', 'Цветы', 'Вино'], a: 0, why: '«eine Torte mitbringen? Opa mag Schokolade».' },
        { q: 'До какого дня перезвонить?', o: ['До пятницы', 'До воскресенья', 'Сегодня'], a: 0, why: '«bis Freitag».' },
      ] },
  ],
});

_T('a2-3', {
  rm: [
    { de: 'Der Schrank steht zwischen dem Fenster und der Tür.', ru: 'Шкаф стоит между окном и дверью.', f: 'описать расположение' },
    { de: 'Hinter dem Haus ist ein kleiner Garten.', ru: 'За домом есть маленький сад.', f: 'описать расположение' },
    { de: 'Entschuldigen Sie, die Heizung funktioniert nicht.', ru: 'Извините, отопление не работает.', f: 'жалоба' },
    { de: 'Ab wann ist die Wohnung frei? — Vom ersten Mai an.', ru: 'С какого числа квартира свободна? — С первого мая.', f: 'уточнить срок (vom … an)' },
    { de: 'Kann ich dir beim Umzug helfen? — Ja, gern, danke! / Nein danke, das geht schon.', ru: 'Помочь тебе с переездом? — Да, с удовольствием, спасибо! / Нет, спасибо, я справлюсь.', f: 'предложить помощь, принять / отказаться' },
  ],
  tasks: [
    { k: 'lesen', title: 'Wohnungsanzeigen', ts: 'Prüfung Lesen, Teil 4 (Kleinanzeigen)',
      task: 'Прочитайте объявления. Какое объявление подходит каждому человеку?',
      text: [
        { t: 'A: 2-Zimmer-Wohnung im Zentrum, 3. Stock, mit Aufzug, 650 Euro warm. Frei vom 1. Mai an.', ru: 'A: 2-комнатная квартира в центре, 4-й этаж, с лифтом, 650 евро с отоплением. Свободна с 1 мая.' },
        { t: 'B: Zimmer in WG, außerhalb der Stadt, mit Garten hinter dem Haus. Keine Haustiere!', ru: 'B: Комната в квартире на несколько жильцов, за городом, сад за домом. Без животных!' },
        { t: 'C: Ruhige 3-Zimmer-Wohnung im Erdgeschoss, Garage, Supermarkt gegenüber. Tiere erlaubt.', ru: 'C: Тихая 3-комнатная квартира на первом этаже, гараж, супермаркет напротив. Животные разрешены.' },
      ],
      q: [
        { q: 'У семьи собака и машина. Какое объявление?', o: ['A', 'B', 'C'], a: 2, why: 'C: «Garage … Tiere erlaubt».' },
        { q: 'Пожилой женщине тяжело подниматься по лестнице, но она хочет жить в центре.', o: ['A', 'B', 'C'], a: 0, why: 'A: «im Zentrum … mit Aufzug».' },
        { q: 'Студент ищет недорогую комнату и любит природу.', o: ['A', 'B', 'C'], a: 1, why: 'B: комната в WG за городом, с садом.' },
      ] },
    { k: 'schreiben', title: 'SMS an den Vermieter', ts: 'Prüfung Schreiben, Teil 1 (SMS)', words: 25,
      task: 'В квартире не работает отопление. Напишите SMS арендодателю (20–30 слов).',
      points: ['что не работает', 'с какого времени', 'когда вы дома'],
      model: [
        { t: 'Guten Tag Herr Bauer, die Heizung in meiner Wohnung funktioniert nicht.', ru: 'Добрый день, господин Бауэр, в моей квартире не работает отопление.' },
        { t: 'Seit gestern ist es sehr kalt. Ich bin heute ab vier Uhr zu Hause.', ru: 'Со вчерашнего дня очень холодно. Сегодня я дома с четырёх часов.' },
        { t: 'Kann ein Handwerker kommen? Viele Grüße, Daria Petrova', ru: 'Может прийти мастер? С уважением, Дарья Петрова' },
      ], why: 'SMS: коротко, все три пункта; seit + Dativ (seit gestern), ab + время.' },
  ],
});

_T('a2-4', {
  rm: [
    { de: 'Du solltest zum Arzt gehen. Pass auf dich auf!', ru: 'Тебе стоит сходить к врачу. Береги себя!', f: 'совет, предупреждение' },
    { de: 'Das tut mir leid. Gute Besserung!', ru: 'Мне жаль. Выздоравливай!', f: 'сочувствие' },
    { de: 'Ich mache mir Sorgen um meinen Vater.', ru: 'Я беспокоюсь за отца.', f: 'беспокойство' },
    { de: 'Dieses Mittel hilft gegen Kopfschmerzen.', ru: 'Это средство помогает от головной боли.', f: 'назначение предмета' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Die Ansage einer Arztpraxis', ts: 'automatische Telefonansage',
      task: 'Вы звоните врачу и слышите автоответчик. Ответьте на вопросы.',
      text: [
        { t: 'Guten Tag, Sie sind verbunden mit der Praxis Dr. Wagner.', ru: 'Добрый день, вы позвонили в практику доктора Вагнер.' },
        { t: 'Die Praxis ist vom 2. bis 13. August geschlossen.', ru: 'Практика закрыта со 2 по 13 августа.' },
        { t: 'In dringenden Fällen gehen Sie bitte zu Dr. Klein in der Goethestraße 4.', ru: 'В срочных случаях обращайтесь к доктору Кляйну, Гётештрассе, 4.' },
        { t: 'Ab dem 16. August sind wir wieder montags bis freitags von 8 bis 12 Uhr für Sie da.', ru: 'С 16 августа мы снова работаем с понедельника по пятницу с 8 до 12.' },
      ],
      q: [
        { q: 'Когда практика закрыта?', o: ['2–13 августа', 'С 16 августа', 'По понедельникам'], a: 0, why: '«vom 2. bis 13. August geschlossen».' },
        { q: 'Что делать в срочном случае?', o: ['Идти к доктору Кляйну', 'Позвонить позже', 'Ехать в больницу'], a: 0, why: '«In dringenden Fällen … zu Dr. Klein».' },
        { q: 'Когда практика снова открыта?', o: ['С 16 августа, по утрам', 'С 13 августа', 'По выходным'], a: 0, why: '«Ab dem 16. August … von 8 bis 12 Uhr».' },
      ] },
    { k: 'lesen', title: 'Gebrauchsanweisung: Fieberthermometer', ts: 'kurze Anleitung, Gebrauchsanweisung',
      task: 'Прочитайте инструкцию. Правильно или неправильно?',
      text: [
        { t: 'Drücken Sie kurz auf den Knopf. Das Gerät ist dann an.', ru: 'Коротко нажмите на кнопку. Прибор включится.' },
        { t: 'Messen Sie das Fieber unter dem Arm, nicht im Mund.', ru: 'Измеряйте температуру под мышкой, не во рту.' },
        { t: 'Nach einer Minute hören Sie ein Signal. Dann können Sie die Temperatur lesen.', ru: 'Через минуту прозвучит сигнал. Тогда можно посмотреть температуру.' },
        { t: 'Das Thermometer bitte nicht in Wasser legen. Nur mit einem trockenen Tuch sauber machen.', ru: 'Не опускайте термометр в воду. Протирайте только сухой салфеткой.' },
      ],
      q: [
        { q: 'Температуру меряют во рту.', o: ['Richtig', 'Falsch'], a: 1, why: '«unter dem Arm, nicht im Mund».' },
        { q: 'Результат готов после сигнала.', o: ['Richtig', 'Falsch'], a: 0, why: '«Nach einer Minute hören Sie ein Signal».' },
        { q: 'Термометр можно мыть водой.', o: ['Richtig', 'Falsch'], a: 1, why: '«nicht in Wasser legen … mit einem trockenen Tuch».' },
      ] },
  ],
});

_T('a2-5', {
  rm: [
    { de: 'Die hellblaue Bluse gefällt mir besser als die dunkelblaue.', ru: 'Голубая блузка нравится мне больше, чем тёмно-синяя.', f: 'сравнить, выразить предпочтение' },
    { de: 'Meine Schwester ist jünger als ich, aber sie ist größer.', ru: 'Моя сестра младше меня, но выше.', f: 'сравнение (als)' },
    { de: 'Wie findest du den Rock? — Ehrlich gesagt, nicht so schön.', ru: 'Как тебе юбка? — Честно говоря, не очень.', f: 'мнение, неодобрение' },
    { de: 'Kann ich die Hose umtauschen? Sie ist zu eng.', ru: 'Можно обменять брюки? Они слишком узкие.', f: 'жалоба, просьба' },
  ],
  tasks: [
    { k: 'lesen', title: 'Im Kaufhaus: Wohin gehen Sie?', ts: 'Prüfung Lesen, Teil 2 (Hinweisschild, Etagen)',
      task: 'Прочитайте указатель универмага. На какой этаж вам нужно?',
      text: [
        { t: 'Erdgeschoss: Kosmetik, Parfüm, Schmuck, Schirme', ru: 'Первый этаж: косметика, духи, украшения, зонты' },
        { t: '1. Stock: Damenmode, Blusen, Röcke, Kinderkleidung', ru: '2-й этаж: женская одежда, блузки, юбки, детская одежда' },
        { t: '2. Stock: Herrenmode, Hemden, Anzüge, Schuhe', ru: '3-й этаж: мужская одежда, рубашки, костюмы, обувь' },
        { t: '3. Stock: Haushalt, Geschirr, Elektrogeräte, Restaurant', ru: '4-й этаж: товары для дома, посуда, электроприборы, ресторан' },
      ],
      q: [
        { q: 'Вам нужен зонт.', o: ['Erdgeschoss', '1. Stock', '2. Stock'], a: 0, why: 'Schirme — Erdgeschoss.' },
        { q: 'Вы хотите купить мужу рубашку.', o: ['1. Stock', '2. Stock', '3. Stock'], a: 1, why: 'Hemden — 2. Stock.' },
        { q: 'Вам нужны тарелки и чашки.', o: ['Erdgeschoss', '2. Stock', '3. Stock'], a: 2, why: 'Geschirr — 3. Stock.' },
      ] },
    { k: 'hoeren', title: 'Durchsage im Kaufhaus', ts: 'Lautsprecherdurchsage',
      task: 'Прослушайте объявление в универмаге. Что верно?',
      text: [
        { t: 'Liebe Kundinnen und Kunden!', ru: 'Дорогие покупательницы и покупатели!' },
        { t: 'Nur heute: alle Pullover und Jeans im ersten Stock zwanzig Prozent billiger.', ru: 'Только сегодня: все свитера и джинсы на втором этаже на двадцать процентов дешевле.' },
        { t: 'Und in unserem Restaurant im dritten Stock bekommen Sie zum Mittagessen einen Kaffee gratis.', ru: 'А в нашем ресторане на четвёртом этаже к обеду — кофе бесплатно.' },
      ],
      q: [
        { q: 'Что сегодня дешевле?', o: ['Свитера и джинсы', 'Обувь', 'Косметика'], a: 0, why: '«alle Pullover und Jeans … billiger».' },
        { q: 'Что бесплатно в ресторане?', o: ['Кофе к обеду', 'Десерт', 'Вода'], a: 0, why: '«einen Kaffee gratis».' },
      ] },
  ],
});

_T('a2-6', {
  rm: [
    { de: 'Ich hätte gern eine Portion Nudeln mit Gemüse.', ru: 'Мне, пожалуйста, порцию макарон с овощами.', f: 'заказ' },
    { de: 'Am liebsten esse ich Fisch, aber Fleisch esse ich nicht so gern.', ru: 'Больше всего я люблю рыбу, а мясо — не очень.', f: 'предпочтения' },
    { de: 'Ich habe keine Milch mehr. Hast du welche?', ru: 'У меня закончилось молоко. У тебя есть?', f: 'попросить (welche)' },
    { de: 'Verzeihen Sie, aber das Essen ist kalt.', ru: 'Простите, но еда холодная.', f: 'жалоба в ресторане' },
    { de: 'Das schmeckt fantastisch! Darf ich noch etwas nehmen?', ru: 'Очень вкусно! Можно мне ещё?', f: 'похвала, просьба' },
  ],
  tasks: [
    { k: 'lesen', title: 'Die Speisekarte der Cafeteria', ts: 'tabellarisches Verzeichnis (Speisekarte)',
      task: 'Прочитайте меню и ответьте на вопросы.',
      text: [
        { t: 'Montag: Nudeln mit Tomatensoße (vegetarisch) — 4,50 €', ru: 'Понедельник: макароны с томатным соусом (вегетарианское) — 4,50 €' },
        { t: 'Dienstag: Rindfleisch mit Kartoffeln — 6,90 €', ru: 'Вторник: говядина с картофелем — 6,90 €' },
        { t: 'Mittwoch: Fisch mit Reis und Salat — 6,20 €', ru: 'Среда: рыба с рисом и салатом — 6,20 €' },
        { t: 'Donnerstag: Bohnensuppe mit Wurst — 3,80 €', ru: 'Четверг: фасолевый суп с колбасой — 3,80 €' },
        { t: 'Studenten bekommen 10 % Ermäßigung.', ru: 'Студенты получают скидку 10 %.' },
      ],
      q: [
        { q: 'Вы не едите мясо и рыбу. Когда вам обедать в кафетерии?', o: ['В понедельник', 'В среду', 'В четверг'], a: 0, why: 'Только понедельник — vegetarisch.' },
        { q: 'Самое дешёвое блюдо —', o: ['суп в четверг', 'макароны', 'рыба'], a: 0, why: '3,80 € — меньше всех.' },
        { q: 'Кто платит меньше?', o: ['Студенты', 'Дети', 'Пенсионеры'], a: 0, why: '«Studenten bekommen 10 % Ermäßigung».' },
      ] },
  ],
});

_T('a2-7', {
  rm: [
    { de: 'Entschuldigung, wie komme ich zum Bahnhof? — Gehen Sie über die Brücke und dann an der Kreuzung links.', ru: 'Простите, как пройти к вокзалу? — Перейдите мост и на перекрёстке налево.', f: 'спросить и объяснить дорогу' },
    { de: 'Mein Zug hatte Verspätung, deshalb komme ich zu spät.', ru: 'Мой поезд опоздал, поэтому я опаздываю.', f: 'объяснить опоздание' },
    { de: 'Wir kamen erst um Mitternacht an. Ich sagte nur noch: „Gute Nacht!“', ru: 'Мы приехали только в полночь. Я только и сказала: «Спокойной ночи!»', f: 'рассказ (Präteritum)' },
    { de: 'Während der Reise habe ich viel gelesen.', ru: 'Во время поездки я много читала.', f: 'время (während + Genitiv)' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Durchsage am Bahnhof', ts: 'Prüfung Hören, Teil 1 (Lautsprecherdurchsage)',
      task: 'Прослушайте объявление на вокзале и ответьте на вопросы.',
      text: [
        { t: 'Liebe Reisende, eine Information zum ICE nach Hamburg.', ru: 'Уважаемые пассажиры, информация о поезде ICE в Гамбург.' },
        { t: 'Der Zug hat heute etwa zwanzig Minuten Verspätung und fährt von Gleis sieben, nicht von Gleis vier.', ru: 'Поезд сегодня опаздывает примерно на двадцать минут и отправляется с седьмого пути, а не с четвёртого.' },
        { t: 'Reisende nach Bremen steigen bitte in Hannover um.', ru: 'Пассажиров до Бремена просим пересесть в Ганновере.' },
        { t: 'Wir bitten um Entschuldigung.', ru: 'Приносим извинения.' },
      ],
      q: [
        { q: 'С какого пути уходит поезд?', o: ['С 7-го', 'С 4-го', 'С 20-го'], a: 0, why: '«von Gleis sieben, nicht von Gleis vier».' },
        { q: 'Где пересадка на Бремен?', o: ['В Ганновере', 'В Гамбурге', 'Без пересадки'], a: 0, why: '«nach Bremen steigen … in Hannover um».' },
      ] },
    { k: 'hoeren', title: 'Verkehrsmeldung im Radio', ts: 'Meldung im Rundfunk (Straßenverkehr)',
      task: 'Прослушайте сообщение о дорожной обстановке.',
      text: [
        { t: 'Und jetzt die Verkehrsmeldungen.', ru: 'А теперь — новости о дорожном движении.' },
        { t: 'Auf der A8 zwischen München und Salzburg gibt es wegen einer Baustelle zehn Kilometer Stau.', ru: 'На трассе A8 между Мюнхеном и Зальцбургом из-за ремонта дороги пробка десять километров.' },
        { t: 'In der Innenstadt ist die Brücke am Fluss bis Freitag gesperrt.', ru: 'В центре города мост через реку закрыт до пятницы.' },
        { t: 'Die Polizei holt gerade einen Wagen mit einem kaputten Reifen von der Straße.', ru: 'Полиция сейчас убирает с дороги машину с проколотой шиной.' },
      ],
      q: [
        { q: 'Почему пробка на A8?', o: ['Из-за стройки на дороге', 'Из-за аварии', 'Из-за снега'], a: 0, why: '«wegen einer Baustelle».' },
        { q: 'Что закрыто до пятницы?', o: ['Мост в центре', 'Трасса A8', 'Вокзал'], a: 0, why: '«die Brücke … bis Freitag gesperrt».' },
        { q: 'Кто убирает машину с дороги?', o: ['полиция', 'водитель', 'никто, она уехала сама'], a: 0, why: '«Die Polizei holt … von der Straße» — подлежащее die Polizei.' },
      ] },
  ],
});

_T('a2-8', {
  rm: [
    { de: 'Ich glaube, eine Ausbildung ist besser als ein Studium.', ru: 'Я думаю, профобучение лучше, чем учёба в вузе.', f: 'мнение' },
    { de: 'Bist du mit deinem Zeugnis zufrieden? — Na ja, es geht.', ru: 'Ты доволен своим табелем? — Ну, так себе.', f: 'довольство / недовольство' },
    { de: 'Was ist der Unterschied zwischen „lernen“ und „studieren“?', ru: 'В чём разница между «lernen» и «studieren»?', f: 'попросить объяснить' },
    { de: 'Wozu brauchst du das Wörterbuch? — Zum Übersetzen.', ru: 'Зачем тебе словарь? — Для перевода.', f: 'назначение (wozu, zum)' },
  ],
  tasks: [
    { k: 'lesen', title: 'Prospekt einer Sprachschule', ts: 'Informations-Broschüre, Werbeprospekt',
      task: 'Прочитайте проспект языковой школы. Правильно или неправильно?',
      text: [
        { t: 'Sprachschule Lingua — Deutsch lernen im Zentrum von Leipzig!', ru: 'Языковая школа «Лингва» — изучайте немецкий в центре Лейпцига!' },
        { t: 'Intensivkurse: montags bis freitags, vormittags von 9 bis 12.30 Uhr.', ru: 'Интенсивные курсы: с понедельника по пятницу, с 9 до 12:30.' },
        { t: 'Abendkurse: dienstags und donnerstags von 18 bis 20 Uhr.', ru: 'Вечерние курсы: по вторникам и четвергам с 18 до 20 часов.' },
        { t: 'Vor dem Kurs machen Sie einen kostenlosen Test. Am Ende bekommen Sie ein Zeugnis.', ru: 'Перед курсом вы проходите бесплатный тест. В конце получаете свидетельство.' },
        { t: 'Anmeldung im Sekretariat oder auf unserer Homepage.', ru: 'Запись в секретариате или на нашем сайте.' },
      ],
      q: [
        { q: 'Вечерний курс проходит дважды в неделю.', o: ['Richtig', 'Falsch'], a: 0, why: '«dienstags und donnerstags».' },
        { q: 'Тест перед курсом платный.', o: ['Richtig', 'Falsch'], a: 1, why: '«kostenlosen Test» — бесплатный.' },
        { q: 'Записаться можно только лично.', o: ['Richtig', 'Falsch'], a: 1, why: '«im Sekretariat oder auf unserer Homepage».' },
      ] },
    { k: 'sprechen', title: 'Von sich erzählen: Schule', ts: 'Prüfung Sprechen, Teil 2',
      task: 'Расскажите о своей школе. Опирайтесь на пункты карточки.',
      cards: ['Lieblingsfach?', 'Lehrer?', 'Klassenfahrt?', 'Was war schwierig?'],
      model: [
        { t: 'Mein Lieblingsfach war Biologie, weil ich Tiere und Pflanzen mag.', ru: 'Моим любимым предметом была биология, потому что я люблю животных и растения.' },
        { t: 'Unsere Lehrerin in Mathe war sehr streng, aber fair.', ru: 'Наша учительница математики была очень строгой, но справедливой.' },
        { t: 'Mit sechzehn haben wir eine Klassenfahrt nach Sankt Petersburg gemacht.', ru: 'В шестнадцать лет мы ездили классом в Санкт-Петербург.' },
        { t: 'Chemie war für mich schwierig. Ich konnte mir die Formeln nicht merken.', ru: 'Химия давалась мне трудно. Я не могла запомнить формулы.' },
      ], why: 'Прошлое: war, hatte, konnte (Präteritum) и Perfekt для действий; причина — weil.' },
  ],
});

_T('a2-9', {
  rm: [
    { de: 'Könnten Sie mir bitte sagen, wann ich anfangen kann?', ru: 'Не могли бы вы сказать, когда я могу начать?', f: 'вежливый вопрос' },
    { de: 'Ich bin ab Montag unter der Nummer 0176 23 45 67 erreichbar.', ru: 'С понедельника со мной можно связаться по номеру 0176 23 45 67.', f: 'контакт (-bar)' },
    { de: 'Ich war ein Jahr arbeitslos, jetzt suche ich eine neue Stelle.', ru: 'Я год был без работы, теперь ищу новое место.', f: 'о себе (-los)' },
    { de: 'Der Name der Firma war mir unbekannt.', ru: 'Название фирмы мне было неизвестно.', f: 'незнание (un-)' },
    { de: 'Gib mir bitte Bescheid, wenn es Neuigkeiten gibt.', ru: 'Дай мне знать, если будут новости.', f: 'просьба' },
  ],
  tasks: [
    { k: 'schreiben', title: 'E-Mail an eine Firma', ts: 'Prüfung Schreiben, Teil 2 (E-Mail, formell)', words: 40,
      task: 'Вы прочитали объявление: в кафе ищут сотрудника на выходные. Напишите формальное письмо (30–40 слов).',
      points: ['представьтесь и скажите, что вас интересует', 'ваш опыт', 'когда вы можете прийти на разговор'],
      model: [
        { t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа,' },
        { t: 'ich heiße Daria Petrova und interessiere mich für die Stelle am Wochenende.', ru: 'меня зовут Дарья Петрова, меня интересует вакансия на выходные.' },
        { t: 'Ich habe schon zwei Jahre als Kellnerin gearbeitet.', ru: 'Я уже два года работала официанткой.' },
        { t: 'Ich habe montags und mittwochs Zeit für ein Gespräch und bin unter 0176 23 45 67 erreichbar.', ru: 'Для разговора у меня есть время по понедельникам и средам, мой номер 0176 23 45 67.' },
        { t: 'Mit freundlichen Grüßen, Daria Petrova', ru: 'С уважением, Дарья Петрова' },
      ], why: 'Формальное письмо: «Sehr geehrte Damen und Herren», обращение Sie, завершение «Mit freundlichen Grüßen».' },
    { k: 'lesen', title: 'Arbeitsplan im Café', ts: 'tabellarisches Verzeichnis (Arbeitsplan)',
      task: 'Прочитайте график работы. Кто работает когда?',
      text: [
        { t: 'Samstag, 7–14 Uhr: Daria, Tom', ru: 'Суббота, 7–14: Дарья, Том' },
        { t: 'Samstag, 14–21 Uhr: Elif, Max', ru: 'Суббота, 14–21: Элиф, Макс' },
        { t: 'Sonntag, 8–15 Uhr: Max, Daria', ru: 'Воскресенье, 8–15: Макс, Дарья' },
        { t: 'Sonntag, 15–20 Uhr: Tom, Elif', ru: 'Воскресенье, 15–20: Том, Элиф' },
      ],
      q: [
        { q: 'Кто работает в оба утра?', o: ['Дарья', 'Элиф', 'Том'], a: 0, why: 'Дарья: суббота 7–14 и воскресенье 8–15.' },
        { q: 'Когда работает Элиф в воскресенье?', o: ['С 15 до 20', 'С 8 до 15', 'Не работает'], a: 0, why: '«Sonntag, 15–20 Uhr: Tom, Elif».' },
      ] },
  ],
});

_T('a2-10', {
  rm: [
    { de: 'Wollen wir am Samstag ins Konzert gehen? — Gute Idee! / Ich weiß nicht, ich habe keine Lust.', ru: 'Пойдём в субботу на концерт? — Хорошая идея! / Не знаю, не хочется.', f: 'предложить, согласиться, отказаться' },
    { de: 'Am Samstag kann ich nicht, aber wie wäre es mit Sonntag?', ru: 'В субботу не могу, а как насчёт воскресенья?', f: 'встречное предложение' },
    { de: 'Ich bin dafür. / Ich bin dagegen.', ru: 'Я за. / Я против.', f: 'согласие / несогласие' },
    { de: 'Treffen wir uns um sieben vor dem Kino? — Einverstanden!', ru: 'Встречаемся в семь у кинотеатра? — Договорились!', f: 'договорённость' },
    { de: 'Was machst du am liebsten in deiner Freizeit? — Am liebsten male ich.', ru: 'Чем ты больше всего любишь заниматься в свободное время? — Больше всего — рисовать.', f: 'интересы' },
  ],
  tasks: [
    { k: 'sprechen', title: 'Etwas gemeinsam planen', ts: 'Prüfung Sprechen, Teil 3',
      task: 'Вы с другом хотите в субботу вместе пойти на выставку. Найдите время: у каждого свой календарь.',
      cards: ['Sa 9–11: Sport', 'Sa 12: Mittagessen mit Oma', 'Sa 15–17: frei', 'Sa 18: Kino mit Tom'],
      model: [
        { t: 'Wann hast du am Samstag Zeit? Vormittags habe ich leider Sport.', ru: 'Когда у тебя есть время в субботу? До обеда у меня, к сожалению, спорт.' },
        { t: 'Am Nachmittag geht es bei mir. Wie wäre es um drei?', ru: 'После обеда у меня получается. Как насчёт трёх?' },
        { t: 'Um drei kann ich nicht, aber um vier passt es. — Gut, einverstanden!', ru: 'В три не могу, но в четыре подходит. — Хорошо, договорились!' },
        { t: 'Und wo treffen wir uns? — Direkt vor der Ausstellung.', ru: 'А где встречаемся? — Прямо у входа на выставку.' },
      ], why: 'Teil 3 проверяет переговоры: предложить (Wie wäre es…?), отказать с причиной, принять (Einverstanden).' },
    { k: 'hoeren', title: 'Interview im Radio: Mein Hobby', ts: 'Prüfung Hören, Teil 4 (Interview)',
      task: 'Прослушайте интервью. Да или нет?',
      text: [
        { t: 'Frau Berg, Sie sammeln alte Fotoapparate. Wie viele haben Sie?', ru: 'Госпожа Берг, вы собираете старые фотоаппараты. Сколько их у вас?' },
        { t: 'Ungefähr zweihundert. Den ersten hat mir mein Vater geschenkt, da war ich zehn.', ru: 'Около двухсот. Первый мне подарил отец, когда мне было десять.' },
        { t: 'Die meisten kaufe ich auf dem Flohmarkt. Sie sind oft billig, manche funktionieren sogar noch.', ru: 'Большинство я покупаю на блошином рынке. Они часто дешёвые, некоторые даже ещё работают.' },
        { t: 'Nächsten Monat zeige ich sie in einer Ausstellung im Rathaus.', ru: 'В следующем месяце я покажу их на выставке в ратуше.' },
      ],
      q: [
        { q: 'Первый фотоаппарат ей подарил отец.', o: ['Ja', 'Nein'], a: 0, why: '«Den ersten hat mir mein Vater geschenkt».' },
        { q: 'Она покупает фотоаппараты в интернете.', o: ['Ja', 'Nein'], a: 1, why: '«auf dem Flohmarkt».' },
        { q: 'Скоро будет выставка.', o: ['Ja', 'Nein'], a: 0, why: '«Nächsten Monat … in einer Ausstellung».' },
      ] },
  ],
});

_T('a2-11', {
  rm: [
    { de: 'Was denkst du? — Also ich glaube, das Internet ist sehr nützlich.', ru: 'Что ты думаешь? — Я считаю, интернет очень полезен.', f: 'мнение' },
    { de: 'Interessiert dich Politik? — Nein, das finde ich langweilig.', ru: 'Тебя интересует политика? — Нет, это мне скучно.', f: 'интерес / безразличие' },
    { de: 'Stimmt das etwa nicht? — Doch, du hast recht.', ru: 'Разве это не так? — Нет, ты прав.', f: 'подтвердить (doch)' },
    { de: 'Das ist doch Unsinn! / Also, ich weiß nicht.', ru: 'Это же ерунда! / Ну, не знаю.', f: 'возразить' },
    { de: 'Wirklich? Das ist ja eine Überraschung!', ru: 'Правда? Вот это сюрприз!', f: 'удивление' },
  ],
  tasks: [
    { k: 'lesen', title: 'Eine Zeitungsmeldung', ts: 'Prüfung Lesen, Teil 1 (kurze Zeitungsmeldung)',
      task: 'Прочитайте заметку из газеты и выберите правильный ответ.',
      text: [
        { t: 'Junge Leute lesen wieder mehr', ru: 'Молодёжь снова больше читает' },
        { t: 'Viele Eltern glauben, dass ihre Kinder nur noch mit dem Handy chatten.', ru: 'Многие родители думают, что их дети только переписываются в телефоне.' },
        { t: 'Eine neue Studie zeigt aber: Jugendliche zwischen 14 und 19 Jahren lesen wieder mehr Bücher, oft auf dem Tablet.', ru: 'Но новое исследование показывает: подростки от 14 до 19 лет снова читают больше книг, часто на планшете.' },
        { t: 'Am beliebtesten sind Krimis und spannende Geschichten. Zeitschriften lesen sie dagegen kaum.', ru: 'Самые популярные — детективы и захватывающие истории. Журналы же они почти не читают.' },
      ],
      q: [
        { q: 'О чём заметка?', o: ['Подростки снова больше читают', 'Подростки перестали читать', 'Родители читают детям'], a: 0, why: 'Заголовок и «lesen wieder mehr Bücher».' },
        { q: 'Что подростки читают реже всего?', o: ['Журналы', 'Детективы', 'Книги на планшете'], a: 0, why: '«Zeitschriften lesen sie dagegen kaum».' },
      ] },
    { k: 'hoeren', title: 'Der Wetterbericht', ts: 'Meldung im Rundfunk (Wetter)',
      task: 'Прослушайте прогноз погоды.',
      text: [
        { t: 'Das Wetter für morgen: Im Norden ist es bewölkt und kühl, nur zwölf Grad.', ru: 'Погода на завтра: на севере облачно и прохладно, всего двенадцать градусов.' },
        { t: 'Im Süden scheint die Sonne bei bis zu zweiundzwanzig Grad.', ru: 'На юге светит солнце, до двадцати двух градусов.' },
        { t: 'Am Abend gibt es im Westen Gewitter.', ru: 'Вечером на западе грозы.' },
      ],
      q: [
        { q: 'Где завтра теплее всего?', o: ['На юге', 'На севере', 'На западе'], a: 0, why: '«Im Süden … bis zu zweiundzwanzig Grad».' },
        { q: 'Что вечером на западе?', o: ['Гроза', 'Снег', 'Туман'], a: 0, why: '«Am Abend gibt es im Westen Gewitter».' },
      ] },
  ],
});

_T('a2-12', {
  rm: [
    { de: 'Ich möchte mich beschweren: Mein Pass ist immer noch nicht fertig.', ru: 'Я хочу пожаловаться: мой паспорт всё ещё не готов.', f: 'жалоба' },
    { de: 'Darf ich hier rauchen? — Nein, das ist hier leider nicht erlaubt.', ru: 'Здесь можно курить? — Нет, к сожалению, здесь нельзя.', f: 'разрешение / запрет' },
    { de: 'Ihr Antrag wird gerade bearbeitet.', ru: 'Ваше заявление сейчас обрабатывается.', f: 'понять пассив (рецептивно)' },
    { de: 'Die Nummer des Wagens steht auf dem Formular.', ru: 'Номер машины указан в бланке.', f: 'принадлежность (Genitiv)' },
    { de: 'Bringen Sie unbedingt Ihren Pass mit. Außerdem brauchen Sie ein Foto.', ru: 'Обязательно возьмите паспорт. Кроме того, нужна фотография.', f: 'указание' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Überweisung ausfüllen', ts: 'Formular (Überweisung)',
      task: 'Вы платите за квартиру 650 евро арендодателю Клаусу Бауэру. Заполните банковский перевод.',
      form: [['Empfänger', 'Klaus Bauer'], ['IBAN des Empfängers', 'DE12 3456 7890 1234 5678 90'], ['Betrag (Euro)', '650,00'], ['Verwendungszweck', 'Miete Mai, Wohnung 3'], ['Kontoinhaber', 'Daria Petrova'], ['Datum, Unterschrift', '28.04., D. Petrova']],
      model: [
        { t: 'Empfänger: Klaus Bauer', ru: 'Получатель: Клаус Бауэр' },
        { t: 'Betrag: 650,00 Euro', ru: 'Сумма: 650,00 евро' },
        { t: 'Verwendungszweck: Miete Mai, Wohnung 3', ru: 'Назначение платежа: аренда за май, квартира 3' },
      ], why: 'В Verwendungszweck пишут, за что платёж — иначе арендодатель не поймёт, что это за деньги.' },
    { k: 'lesen', title: 'Hinweise im Bürgeramt', ts: 'Hinweisschild, Mitteilung',
      task: 'Прочитайте объявления в ведомстве. Правильно или неправильно?',
      text: [
        { t: 'Vom 1. März an sind wir montags nur bis 12 Uhr geöffnet.', ru: 'С 1 марта по понедельникам мы работаем только до 12 часов.' },
        { t: 'Bitte ziehen Sie eine Nummer und warten Sie, bis Ihre Nummer angezeigt wird.', ru: 'Возьмите номерок и ждите, пока ваш номер не появится на табло.' },
        { t: 'Der Kopierer im Erdgeschoss ist kaputt, der Techniker kommt heute. Bitte benutzen Sie den Kopierer im 1. Stock.', ru: 'Копировальный аппарат на первом этаже сломан, техник придёт сегодня. Пользуйтесь копиром на втором этаже.' },
        { t: 'Im ganzen Haus ist Rauchen verboten.', ru: 'Во всём здании курить запрещено.' },
      ],
      q: [
        { q: 'С марта по понедельникам ведомство работает до обеда.', o: ['Richtig', 'Falsch'], a: 0, why: '«Vom 1. März an … montags nur bis 12 Uhr».' },
        { q: 'Копир на первом этаже работает.', o: ['Richtig', 'Falsch'], a: 1, why: '«ist kaputt» — он сломан, пользоваться им нельзя.' },
        { q: 'Курить можно на первом этаже.', o: ['Richtig', 'Falsch'], a: 1, why: '«Im ganzen Haus ist Rauchen verboten».' },
      ] },
  ],
});

_T('a2-13', {
  rm: [
    { de: 'Ich hoffe, dass es morgen nicht regnet.', ru: 'Надеюсь, завтра не будет дождя.', f: 'надежда' },
    { de: 'Ich habe Angst, dass es im Sommer zu trocken wird.', ru: 'Я боюсь, что летом будет слишком сухо.', f: 'опасение' },
    { de: 'Schade, der Ausflug fällt aus. Das ist wirklich enttäuschend.', ru: 'Жаль, экскурсия отменяется. Это правда разочаровывает.', f: 'разочарование' },
    { de: 'Hat jemand meinen Schirm gesehen? — Nein, hier ist niemand.', ru: 'Кто-нибудь видел мой зонт? — Нет, здесь никого нет.', f: 'jemand / niemand' },
  ],
  tasks: [
    { k: 'lesen', title: 'Broschüre: Müll richtig trennen', ts: 'einfache Informations-Broschüre',
      task: 'Прочитайте брошюру. В какой контейнер это выбросить?',
      text: [
        { t: 'Gelbe Tonne: Plastik, Dosen, Verpackungen', ru: 'Жёлтый бак: пластик, банки, упаковка' },
        { t: 'Blaue Tonne: Papier, Zeitungen, Kartons', ru: 'Синий бак: бумага, газеты, коробки' },
        { t: 'Braune Tonne: Obst, Gemüse, Pflanzen', ru: 'Коричневый бак: фрукты, овощи, растения' },
        { t: 'Glas bringen Sie bitte zum Container an der Ecke. Nicht abends nach 20 Uhr — das ist zu laut für die Nachbarn!', ru: 'Стекло относите в контейнер на углу. Не вечером после 20 часов — это слишком шумно для соседей!' },
      ],
      q: [
        { q: 'Старые газеты —', o: ['синий бак', 'жёлтый бак', 'коричневый бак'], a: 0, why: 'Papier, Zeitungen — blaue Tonne.' },
        { q: 'Пустая бутылка от вина —', o: ['контейнер на углу', 'жёлтый бак', 'синий бак'], a: 0, why: '«Glas … zum Container an der Ecke».' },
        { q: 'Когда нельзя выбрасывать стекло?', o: ['После 20 часов', 'Утром', 'В выходные'], a: 0, why: '«Nicht abends nach 20 Uhr».' },
      ] },
  ],
});

_T('a2-14', {
  rm: [
    { de: 'Frohe Weihnachten! / Frohe Ostern! / Ein gutes neues Jahr!', ru: 'Счастливого Рождества! / Со светлой Пасхой! / С Новым годом!', f: 'поздравления' },
    { de: 'Ich freue mich so! — Ich mich auch!', ru: 'Я так рада! — Я тоже!', f: 'радость' },
    { de: 'Was? Du warst noch nie auf einem Weihnachtsmarkt? Das ist ja komisch!', ru: 'Что? Ты ни разу не был на рождественском рынке? Вот странно!', f: 'удивление' },
    { de: 'Ich verspreche dir, nächstes Jahr feiern wir zusammen.', ru: 'Обещаю, в следующем году мы будем праздновать вместе.', f: 'обещание' },
    { de: 'Gratuliere! Das hast du toll gemacht!', ru: 'Поздравляю! Ты отлично справился!', f: 'похвала, признание' },
  ],
  tasks: [
    { k: 'schreiben', title: 'SMS an eine Freundin', ts: 'Prüfung Schreiben, Teil 1 (SMS)', words: 25,
      task: 'Вы с подругой собирались вечером на рождественский рынок, но вы опаздываете. Напишите SMS (20–30 слов).',
      points: ['извинитесь, что опаздываете', 'объясните почему', 'предложите новое время и место'],
      model: [
        { t: 'Hallo Mia, es tut mir leid, ich komme heute später.', ru: 'Привет, Мия, извини, я сегодня приду позже.' },
        { t: 'Mein Chef hat noch eine dringende Aufgabe für mich.', ru: 'У моего начальника ещё срочное задание для меня.' },
        { t: 'Treffen wir uns um sieben am Eingang vom Weihnachtsmarkt? Bis dann!', ru: 'Встретимся в семь у входа на рождественский рынок? До встречи!' },
      ], why: 'Три пункта — три коротких предложения; вопрос-предложение с глаголом на первом месте.' },
    { k: 'sprechen', title: 'Von sich erzählen: Feste', ts: 'Prüfung Sprechen, Teil 2',
      task: 'Расскажите о любимом празднике.',
      cards: ['Welches Fest?', 'Mit wem?', 'Was essen Sie?', 'Was war besonders schön?'],
      model: [
        { t: 'Mein Lieblingsfest ist Neujahr, weil die ganze Familie zusammenkommt.', ru: 'Мой любимый праздник — Новый год, потому что собирается вся семья.' },
        { t: 'Wir feiern meistens bei meinen Eltern.', ru: 'Мы чаще всего празднуем у моих родителей.' },
        { t: 'Es gibt immer viel Essen, besonders Salate und eine große Torte.', ru: 'Всегда много еды, особенно салатов, и большой торт.' },
        { t: 'Letztes Jahr ist sogar meine Cousine aus Kanada gekommen. Das war eine tolle Überraschung!', ru: 'В прошлом году даже приехала моя двоюродная сестра из Канады. Это был отличный сюрприз!' },
      ], why: 'Наречия частоты (meistens, immer), усиление (besonders, sogar), прошлое — Präteritum kam.' },
  ],
});

/* --- дополнение по программе VHS-Lernportal A2 (Themen und Grammatik) --- */
LESSONS['a2-2'].grammar.unshift('dat-akk');
LESSONS['a2-2'].gap.push(
  { q: 'Mein Cousin schickt ___ Oma eine Videobotschaft.', o: ['der', 'die', 'den'], a: 0, g: 'dat-akk', why: 'Кому → Dativ: der Oma; что → Akk: eine Videobotschaft.' },
  { q: 'Mein Bruder schenkt ___ ein Fotoalbum. (она)', o: ['ihr', 'sie', 'ihm'], a: 0, g: 'dat-akk', why: 'Кому → Dativ: ihr.' },
);
LESSONS['a2-14'].grammar.unshift('passiv-a2');
LESSONS['a2-14'].text.push(
  { t: 'Am Heiligabend wird in vielen Familien zusammen gegessen.', ru: 'В сочельник во многих семьях едят все вместе.' },
  { t: 'Die Geschenke werden am Abend geöffnet.', ru: 'Подарки открывают вечером.' },
);
LESSONS['a2-14'].gap.push(
  { q: 'Weihnachten ___ in Deutschland drei Tage gefeiert.', o: ['wird', 'werden', 'ist'], a: 0, g: 'passiv-a2', why: 'Пассив: wird + Partizip II.' },
  { q: 'Die Geschenke ___ am Abend geöffnet.', o: ['werden', 'wird', 'sind'], a: 0, g: 'passiv-a2', why: 'Мн.ч. → werden + geöffnet.' },
);
_RMP('a2-1', 
  { de: 'Annas Bruder hat das nicht gewusst.', ru: 'Брат Анны этого не знал.', f: 'Genitiv bei Namen, Perfekt: gewusst' },
  { de: 'Ich habe an dich gedacht und dir etwas mitgebracht.', ru: 'Я думала о тебе и кое-что тебе привезла.', f: 'Perfekt: Mischverben, trennbar' },
);
_RMP('a2-3', 
  { de: 'Zuerst streichen wir die Wände, danach kommen die Möbel und schließlich die Lampen.', ru: 'Сначала покрасим стены, потом мебель, а под конец лампы.', f: 'порядок: zuerst, danach, schließlich' },
);
_RMP('a2-4', 
  { de: 'Ich nehme die Tabletten, damit ich schnell gesund werde.', ru: 'Я принимаю таблетки, чтобы быстро выздороветь.', f: 'цель: damit' },
  { de: 'Ich bin erkältet, trotzdem gehe ich zur Arbeit.', ru: 'Я простужена, но всё равно иду на работу.', f: 'trotzdem' },
);
_RMP('a2-10', 
  { de: 'Ich freue mich schon auf das Wochenende.', ru: 'Я уже радуюсь предстоящим выходным.', f: 'reflexive Verben mit Präposition' },
);
_RMP('a2-11', 
  { de: 'Das ist die Freundin, die ich im Internet kennengelernt habe.', ru: 'Это подруга, с которой я познакомилась в интернете.', f: 'первое знакомство с Relativsatz' },
);
_RMP('a2-12', 
  { de: 'Entschuldigung, ich habe nichts verstanden. Können Sie das wiederholen?', ru: 'Извините, я ничего не поняла. Можете повторить?', f: 'nichts, переспросить' },
);
LESSONS['a2-12'].tasks.push(
  { k: 'lesen', title: 'Ein Konto eröffnen', ts: 'Prüfung Lesen: Informationsblatt',
    task: 'Прочитайте информацию банка. Правильно или неправильно?',
    text: [
      { t: 'Sie möchten ein Girokonto eröffnen? Bringen Sie bitte Ihren Pass und Ihre Meldebescheinigung mit.', ru: 'Хотите открыть текущий счёт? Принесите, пожалуйста, паспорт и справку о регистрации.' },
      { t: 'Für Schüler, Azubis und Studierende ist das Konto kostenlos.', ru: 'Для школьников, учеников и студентов счёт бесплатный.' },
      { t: 'Ihre Bankkarte bekommen Sie nach etwa einer Woche mit der Post.', ru: 'Банковскую карту вы получите примерно через неделю по почте.' },
      { t: 'Online-Banking können Sie sofort nutzen.', ru: 'Онлайн-банком можно пользоваться сразу.' },
    ],
    q: [
      { q: 'Для открытия счёта нужен паспорт.', o: ['Richtig', 'Falsch'], a: 0, why: '«Bringen Sie bitte Ihren Pass … mit».' },
      { q: 'Карту выдают сразу в банке.', o: ['Richtig', 'Falsch'], a: 1, why: '«nach etwa einer Woche mit der Post».' },
      { q: 'Студенты не платят за счёт.', o: ['Richtig', 'Falsch'], a: 0, why: '«Für … Studierende ist das Konto kostenlos».' },
    ] },
);
_RMP('a2-4', { de: 'Ich bin bei der AOK versichert. Hier ist meine Versichertenkarte.', ru: 'У меня страховка в AOK. Вот моя карточка медицинского страхования.', f: 'Krankenkasse' });
_RMP('a2-8', { de: 'Meine Tochter geht in die Kita. Ich hole sie um vier Uhr ab.', ru: 'Моя дочь ходит в детский сад. Я забираю её в четыре.', f: 'Kinderbetreuung' });
