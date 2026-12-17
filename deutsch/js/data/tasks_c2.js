/* =====================================================================
   KLAR — C2: задания в формате Goethe-Zertifikat C2: GDS и Redemittel.
   По «Prüfungsziele / Testbeschreibung»:
   Lesen 1 — детальное понимание мнений и имплицитного (MC, 4 варианта); 2 — главные мысли абзацев (Zuordnung);
   3 — структура текста: вставить абзац (Reportage); 4 — быстрый поиск информации в 4 коротких текстах.
   Hören 1 — короткие радиосообщения (Ja/Nein); 2 — кто из собеседников так считает (A / B / оба);
   3 — интервью с экспертом (MC, 3 варианта).
   Schreiben 1 — переформулировать текст с заданным словом; 2 — статья / письмо читателя по трём тезисам (~350 слов)
   или рецензия на книгу. Sprechen 1 — доклад 5 минут с взвешиванием позиций; 2 — дискуссия.
   В каждом уроке есть задание «Wortschatz im Kontext»: на C2 главное — точный и богатый словарь.
   Все тексты оригинальные.
   ===================================================================== */

_T('c2-1', {
  rm: [
    { de: 'Das Unternehmen erzielte einen Umsatz von … und steigerte den Gewinn um …', ru: 'Компания получила выручку… и увеличила прибыль на…', f: 'отчёт' },
    { de: 'Belastet wurde das Ergebnis durch …', ru: 'Результат отягощали…', f: 'причина спада' },
    { de: 'Die Geschäftsführung hält an ihrer Prognose fest.', ru: 'Руководство сохраняет свой прогноз.', f: 'перспектива' },
    { de: 'Ob die Strategie aufgeht, wird sich zeigen.', ru: 'Оправдается ли стратегия, покажет время.', f: 'осторожная оценка' },
  ],
  tasks: [
    { k: 'lesen', title: 'Kommentar: Die Vier-Tage-Woche', ts: 'Goethe C2 Lesen, Teil 1 (Meinungen, implizite Bedeutungen)',
      task: 'Прочитайте комментарий. Выберите ответ, который точно передаёт содержание и позицию автора.',
      text: [
        { t: 'Kaum ein Vorschlag erhitzt die Gemüter derzeit so sehr wie die Vier-Tage-Woche bei vollem Lohn.', ru: 'Едва ли какое-то предложение сейчас так горячит умы, как четырёхдневная неделя при полной зарплате.' },
        { t: 'Befürworter verweisen auf Pilotprojekte, in denen die Produktivität nicht gesunken, die Zahl der Krankmeldungen aber deutlich zurückgegangen sei.', ru: 'Сторонники ссылаются на пилотные проекты, в которых производительность не снизилась, а число больничных заметно сократилось.' },
        { t: 'Man sollte diese Ergebnisse allerdings nicht überbewerten: Teilgenommen haben vor allem Firmen, die ohnehin von dem Modell überzeugt waren.', ru: 'Однако не стоит переоценивать эти результаты: участвовали прежде всего фирмы, которые и так были убеждены в модели.' },
        { t: 'Für eine Pflegekraft oder einen Busfahrer lässt sich die Arbeit nicht einfach verdichten – hier bedeutet ein freier Tag schlicht mehr Personal.', ru: 'Для медсестры или водителя автобуса работу нельзя просто уплотнить: здесь свободный день означает просто больше персонала.' },
        { t: 'Und genau daran mangelt es.', ru: 'А именно его и не хватает.' },
        { t: 'Die Vier-Tage-Woche ist daher kein Allheilmittel, wohl aber ein Modell für Branchen, in denen Konzentration mehr zählt als Anwesenheit.', ru: 'Поэтому четырёхдневная неделя — не панацея, но модель для отраслей, где концентрация важнее присутствия.' },
      ],
      q: [
        { q: 'Was berichten die Befürworter?', o: ['Weniger Krankmeldungen bei gleicher Produktivität', 'Höhere Löhne für alle', 'Mehr Überstunden', 'Weniger Personal'], a: 0, why: '«Produktivität nicht gesunken, … Krankmeldungen … zurückgegangen».' },
        { q: 'Warum zweifelt der Autor an den Pilotprojekten?', o: ['Die Teilnehmer waren schon vorher überzeugt', 'Sie dauerten zu kurz', 'Es nahmen nur Behörden teil', 'Die Daten sind gefälscht'], a: 0, why: '«vor allem Firmen, die ohnehin von dem Modell überzeugt waren» — нерепрезентативность.' },
        { q: 'Was meint der Satz „Und genau daran mangelt es.“?', o: ['Es fehlt an Personal', 'Es fehlt an Geld', 'Es fehlt an Motivation', 'Es fehlt an Studien'], a: 0, why: 'Отсылка к «mehr Personal» в предыдущей фразе.' },
        { q: 'Welche Position vertritt der Autor?', o: ['Das Modell passt nur für bestimmte Branchen', 'Das Modell sollte gesetzlich vorgeschrieben werden', 'Das Modell ist völlig unbrauchbar', 'Er hat keine eigene Meinung'], a: 0, why: '«kein Allheilmittel, wohl aber ein Modell für Branchen …».' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Wirtschaftssprache', ts: 'Wortschatz · Kollokationen und Bedeutungsnuancen',
      task: 'Прочитайте фрагмент и выберите значение или слово, которое точно подходит в контексте.',
      text: [
        { t: 'Der Konzern hat im ersten Halbjahr kräftig zugelegt und seine Marktposition gefestigt.', ru: 'Концерн за первое полугодие сильно вырос и укрепил свою позицию на рынке.' },
        { t: 'Die Konkurrenz hingegen musste Federn lassen: Ihr Umsatz brach um zwölf Prozent ein.', ru: 'Конкуренты же понесли потери: их выручка рухнула на двенадцать процентов.' },
        { t: 'Analysten rechnen damit, dass sich der Markt im Herbst konsolidiert.', ru: 'Аналитики рассчитывают, что осенью рынок консолидируется.' },
      ],
      q: [
        { q: '„kräftig zugelegt“ bedeutet hier:', o: ['stark gewachsen', 'viel investiert', 'Personal eingestellt', 'Preise erhöht'], a: 0, why: 'zulegen — прибавить, вырасти.' },
        { q: '„Federn lassen müssen“ bedeutet:', o: ['Verluste hinnehmen', 'umziehen', 'Mitarbeiter entlassen', 'fusionieren'], a: 0, why: 'Идиома: понести потери.' },
        { q: '„Der Umsatz brach ein“ =', o: ['Der Umsatz sank stark und plötzlich', 'Der Umsatz stieg', 'Der Umsatz blieb stabil', 'Der Umsatz wurde gestohlen'], a: 0, why: 'einbrechen — резко упасть.' },
        { q: '„sich konsolidieren“ bedeutet hier:', o: ['sich festigen, stabilisieren', 'sich auflösen', 'teurer werden', 'expandieren'], a: 0, why: 'konsolidieren — укрепляться.' },
      ] },
    { k: 'hoeren', title: 'Experteninterview: Wer übernimmt das Familienunternehmen?', ts: 'Goethe C2 Hören, Teil 3 (Interview, Multiple Choice)',
      task: 'Прослушайте интервью с экспертом по семейному бизнесу. Выберите правильный ответ (3 варианта).',
      text: [
        { t: 'Moderator: Frau Professor Lang, warum finden so viele mittelständische Familienunternehmen keinen Nachfolger mehr?', ru: 'Ведущий: Госпожа профессор Ланг, почему столь многие семейные компании среднего бизнеса больше не находят преемника?' },
        { t: 'Lang: Zum einen gibt es schlicht weniger Kinder, zum anderen wollen viele Kinder ihren eigenen Weg gehen, statt in die Fußstapfen der Eltern zu treten. Die Selbstverständlichkeit, mit der man früher den Betrieb übernahm, ist verschwunden – und mit ihr ein ungeschriebener Generationenvertrag.', ru: 'Ланг: С одной стороны, детей просто стало меньше, с другой — многие дети хотят идти своим путём, а не по стопам родителей. Та само собой разумеющаяся готовность, с которой раньше принимали дело, исчезла — а вместе с ней и неписаный договор поколений.' },
        { t: 'Moderator: Und wenn kein Familienmitglied bereitsteht?', ru: 'Ведущий: А если никого из семьи нет?' },
        { t: 'Lang: Dann kommt ein Verkauf an Mitarbeiter, ein sogenanntes Management-Buy-out, oder an einen externen Käufer infrage. Ich rate allerdings dringend, die Nachfolge mindestens fünf Jahre im Voraus zu planen. Wer zu spät anfängt, verkauft unter Wert, weil ihm die Verhandlungsmacht fehlt.', ru: 'Ланг: Тогда возможна продажа сотрудникам — так называемый management buy-out — или внешнему покупателю. Однако я настоятельно советую планировать преемственность как минимум за пять лет. Кто начинает слишком поздно, продаёт ниже стоимости, потому что ему не хватает переговорной силы.' },
        { t: 'Moderator: Viele Gründer tun sich bekanntlich schwer, loszulassen.', ru: 'Ведущий: Многим основателям, как известно, тяжело отпустить своё дело.' },
        { t: 'Lang: Das ist der Kern des Problems. Das Unternehmen ist ihr Lebenswerk, oft auch Teil ihrer Identität. Ein Beirat mit externen Fachleuten kann helfen, Emotionen und Sachfragen zu trennen und den Übergang zu versachlichen.', ru: 'Ланг: В этом суть проблемы. Компания — дело их жизни, часто и часть их идентичности. Консультативный совет с внешними экспертами может помочь отделить эмоции от сути вопроса и сделать передачу более деловой.' },
      ],
      q: [
        { q: 'Warum fehlen Nachfolger?', o: ['Weniger Kinder, die zudem eigene Wege gehen', 'Zu hohe Steuern', 'Die Firmen sind zu klein'], a: 0, why: 'Обе причины названы в первом ответе.' },
        { q: 'Was rät Frau Lang?', o: ['Die Nachfolge mindestens fünf Jahre vorher planen', 'Das Unternehmen schnell verkaufen', 'Keine Mitarbeiter beteiligen'], a: 0, why: '«mindestens fünf Jahre im Voraus».' },
        { q: 'Wozu dient ein Beirat?', o: ['Emotionen und Sachfragen zu trennen', 'Die Familie zu ersetzen', 'Steuern zu sparen'], a: 0, why: '«Emotionen und Sachfragen zu trennen».' },
      ] },
    { k: 'schreiben', title: 'Artikel: Brauchen wir die Vier-Tage-Woche?', ts: 'Goethe C2 Schreiben, Teil 2 (Artikel zu drei Aussagen, ca. 350 Wörter)', words: 350,
      task: 'Напишите статью для студенческого журнала. Выскажитесь по всем трём тезисам, выстройте аргументацию логично и подкрепите примерами. Тезисы: (1) «Wer vier Tage arbeitet, arbeitet konzentrierter.» (2) «In Pflege und Handwerk ist die Vier-Tage-Woche eine Illusion.» (3) «Kürzere Arbeitszeiten machen den Beruf für junge Menschen attraktiver.»',
      points: ['вступление: актуальность темы', 'позиция к тезису 1 с примером', 'позиция к тезису 2 с примером', 'позиция к тезису 3', 'взвешенный вывод', 'связки и разнообразная лексика, регистр статьи'],
      model: [
        { t: 'Kaum eine arbeitsmarktpolitische Debatte wird derzeit so leidenschaftlich geführt wie die um die Vier-Tage-Woche.', ru: 'Едва ли какая-то дискуссия о рынке труда ведётся сейчас так страстно, как о четырёхдневной неделе.' },
        { t: 'Dass konzentrierteres Arbeiten möglich ist, liegt auf der Hand: Wer weiß, dass das Wochenende früher beginnt, verzichtet eher auf überflüssige Besprechungen.', ru: 'То, что более сосредоточенная работа возможна, очевидно: кто знает, что выходные начнутся раньше, скорее откажется от лишних совещаний.' },
        { t: 'Allerdings lässt sich nicht jede Tätigkeit beliebig verdichten.', ru: 'Однако не любую деятельность можно уплотнить сколько угодно.' },
        { t: 'In der Pflege etwa steht und fällt die Qualität mit der Anwesenheit des Personals; ein zusätzlicher freier Tag erfordert hier zusätzliche Stellen, die schon heute nicht besetzt werden können.', ru: 'В уходе, например, качество целиком зависит от присутствия персонала; дополнительный выходной требует дополнительных ставок, которые уже сегодня некем заполнить.' },
        { t: 'Gleichwohl wäre es verfehlt, das Modell deshalb pauschal abzulehnen.', ru: 'Тем не менее было бы ошибкой из-за этого огульно отвергать модель.' },
        { t: 'Gerade für junge Menschen, die Wert auf Freizeit und Familie legen, kann eine kürzere Woche den Ausschlag für einen Beruf geben – und damit dem Fachkräftemangel entgegenwirken.', ru: 'Именно для молодых людей, ценящих свободное время и семью, более короткая неделя может стать решающим фактором при выборе профессии и тем самым противодействовать нехватке кадров.' },
        { t: 'Mein Fazit: Statt einer Einheitslösung brauchen wir flexible Modelle, die den Besonderheiten der jeweiligen Branche Rechnung tragen.', ru: 'Мой вывод: вместо единого решения нам нужны гибкие модели, учитывающие особенности каждой отрасли.' },
      ],
      why: 'Каждый тезис получает свою оценку; связки (allerdings, gleichwohl, statt) показывают логику; идиомы (auf der Hand liegen, steht und fällt mit, den Ausschlag geben) — признак C2.' },
  ],
});

_T('c2-2', {
  rm: [
    { de: 'Der Leitindex schloss … Prozent im Plus / im Minus.', ru: 'Ведущий индекс закрылся на … процентов в плюсе / минусе.', f: 'биржа' },
    { de: 'Die Teuerung hat sich abgeschwächt / beschleunigt.', ru: 'Рост цен ослаб / ускорился.', f: 'инфляция' },
    { de: 'Analysten warnen vor verfrühter Entwarnung.', ru: 'Аналитики предостерегают от преждевременного отбоя тревоги.', f: 'осторожность' },
    { de: 'Laut einer Meldung von … soll …', ru: 'Согласно сообщению…, якобы…', f: 'ссылка на источник' },
  ],
  tasks: [
    { k: 'lesen', title: 'Schnell finden: Vier Angebote zur Geldanlage', ts: 'Goethe C2 Lesen, Teil 4 (selektives Lesen, vier Texte)',
      task: 'Быстро просмотрите четыре объявления (A–D). В каком из них есть названная информация?',
      text: [
        { t: 'A) Tagesgeldkonto Plus: 2,5 % Zinsen für Neukunden in den ersten sechs Monaten, danach variabel. Jederzeit verfügbar, keine Kontoführungsgebühr.', ru: 'A) Счёт до востребования «Плюс»: 2,5 % для новых клиентов первые полгода, затем плавающая ставка. Доступ в любое время, без платы за обслуживание.' },
        { t: 'B) Festgeld 24: garantierter Zinssatz von 3 % über zwei Jahre. Eine vorzeitige Kündigung ist ausgeschlossen. Mindestanlage 5.000 Euro.', ru: 'B) Срочный вклад 24: гарантированная ставка 3 % на два года. Досрочное расторжение исключено. Минимальный вклад 5000 евро.' },
        { t: 'C) Nachhaltiger ETF-Sparplan ab 25 Euro im Monat: Sie investieren ausschließlich in Unternehmen mit Umwelt- und Sozialstandards. Kursverluste sind möglich.', ru: 'C) Устойчивый план накоплений в ETF от 25 евро в месяц: вы инвестируете только в компании с экологическими и социальными стандартами. Возможны потери курса.' },
        { t: 'D) Bausparvertrag Zuhause: Erst sparen, dann ein zinsgünstiges Darlehen für den Kauf oder die Renovierung Ihrer Wohnung erhalten. Staatliche Förderung möglich.', ru: 'D) Договор строительных сбережений «Дом»: сначала копите, затем получите льготный кредит на покупку или ремонт квартиры. Возможна господдержка.' },
      ],
      q: [
        { q: 'Das Geld ist zwei Jahre fest gebunden.', o: ['A', 'B', 'C', 'D'], a: 1, why: '«über zwei Jahre … vorzeitige Kündigung ist ausgeschlossen».' },
        { q: 'Man kann mit kleinen monatlichen Beträgen anfangen.', o: ['A', 'B', 'C', 'D'], a: 2, why: '«ab 25 Euro im Monat».' },
        { q: 'Der hohe Zins gilt nur für eine begrenzte Zeit.', o: ['A', 'B', 'C', 'D'], a: 0, why: '«in den ersten sechs Monaten, danach variabel».' },
        { q: 'Der Staat kann einen Zuschuss geben.', o: ['A', 'B', 'C', 'D'], a: 3, why: '«Staatliche Förderung möglich».' },
        { q: 'Man kann Geld verlieren.', o: ['A', 'B', 'C', 'D'], a: 2, why: '«Kursverluste sind möglich».' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Schlagzeilen entschlüsseln', ts: 'Wortschatz · Ellipse und Metaphern in Nachrichten',
      task: 'Что значат заголовки? Выберите точное полное предложение.',
      text: [
        { t: 'Euro auf Talfahrt – Ölpreis zieht an – Tarifstreit: Einigung in Sicht – Aus für Werk in Bochum – Zinswende vertagt', ru: 'Евро падает — нефть дорожает — тарифный спор: соглашение близко — конец заводу в Бохуме — разворот ставок отложен' },
      ],
      q: [
        { q: '„Euro auf Talfahrt“', o: ['Der Euro verliert stark an Wert.', 'Der Euro steigt.', 'Der Euro wird abgeschafft.', 'Man reist mit Euro ins Tal.'], a: 0, why: 'Talfahrt — падение.' },
        { q: '„Ölpreis zieht an“', o: ['Der Ölpreis steigt.', 'Der Ölpreis fällt.', 'Öl wird knapp.', 'Öl wird angezogen.'], a: 0, why: 'anziehen (о ценах) — расти.' },
        { q: '„Einigung in Sicht“', o: ['Eine Einigung ist bald möglich.', 'Man hat sich geeinigt.', 'Eine Einigung ist ausgeschlossen.', 'Die Einigung wird gezeigt.'], a: 0, why: 'in Sicht — в перспективе, близко.' },
        { q: '„Zinswende vertagt“', o: ['Die Änderung der Zinspolitik wird verschoben.', 'Die Zinsen sinken heute.', 'Zinsen werden abgeschafft.', 'Die Zinsen steigen täglich.'], a: 0, why: 'vertagen — отложить.' },
      ] },
    { k: 'hoeren', title: 'Kurzmeldungen aus dem Wirtschaftsradio', ts: 'Goethe C2 Hören, Teil 1 (Kurzmeldungen, Ja/Nein)',
      task: 'Прослушайте три коротких сообщения. Соответствует ли утверждение тексту? (Ja / Nein)',
      text: [
        { t: 'Die Bundesbank rechnet für das kommende Jahr mit einem Wachstum von lediglich 0,4 Prozent. Als Gründe nannte sie die schwache Auslandsnachfrage und hohe Energiekosten.', ru: 'Бундесбанк ожидает в следующем году роста всего на 0,4 процента. Причинами назвали слабый внешний спрос и высокие расходы на энергию.' },
        { t: 'Der Online-Händler Nordmarkt will bis Ende des Jahres 300 Stellen in der Logistik streichen. Ein Sprecher betonte, man setze verstärkt auf Automatisierung; Kündigungen seien aber das letzte Mittel.', ru: 'Онлайн-ретейлер Nordmarkt хочет до конца года сократить 300 мест в логистике. Представитель подчеркнул, что делают ставку на автоматизацию, а увольнения — крайняя мера.' },
        { t: 'Die Preise für Wohneigentum sind im dritten Quartal erstmals seit zwei Jahren wieder leicht gestiegen. Experten sprechen von einer Bodenbildung, warnen aber vor zu viel Optimismus.', ru: 'Цены на жилую собственность в третьем квартале впервые за два года немного выросли. Эксперты говорят о достижении дна, но предостерегают от излишнего оптимизма.' },
      ],
      q: [
        { q: 'Die Bundesbank erwartet ein kräftiges Wachstum.', o: ['Ja', 'Nein'], a: 1, why: '«lediglich 0,4 Prozent» — очень слабый рост.' },
        { q: 'Nordmarkt will Stellen vor allem durch Automatisierung abbauen.', o: ['Ja', 'Nein'], a: 0, why: '«setze verstärkt auf Automatisierung».' },
        { q: 'Kündigungen sind laut Nordmarkt ausgeschlossen.', o: ['Ja', 'Nein'], a: 1, why: '«das letzte Mittel» — не исключены.' },
        { q: 'Die Immobilienpreise steigen seit zwei Jahren.', o: ['Ja', 'Nein'], a: 1, why: '«erstmals seit zwei Jahren wieder» — до этого падали.' },
        { q: 'Experten sind vorsichtig optimistisch.', o: ['Ja', 'Nein'], a: 0, why: '«Bodenbildung, warnen aber vor zu viel Optimismus».' },
      ] },
    { k: 'sprechen', title: 'Vortrag: Sollte Bargeld abgeschafft werden?', ts: 'Goethe C2 Sprechen, Teil 1 (Vortrag, ca. 5 Minuten)',
      task: 'Подготовьте доклад на 5 минут: «Brauchen wir noch Bargeld?» Взвесьте разные точки зрения (удобство, приватность, кризисы, пожилые люди, преступность) и ясно выразите свою позицию. После доклада экзаменатор задаст уточняющие вопросы.',
      cards: ['Datenschutz', 'Krisensicherheit', 'Schwarzarbeit', 'ältere Menschen', 'Bequemlichkeit'],
      model: [
        { t: 'Ich möchte heute der Frage nachgehen, ob wir in einer digitalen Gesellschaft überhaupt noch Bargeld brauchen.', ru: 'Сегодня я хотела бы исследовать вопрос, нужны ли нам вообще наличные в цифровом обществе.' },
        { t: 'Zunächst liegt auf der Hand, dass Kartenzahlung bequemer und hygienischer ist.', ru: 'Прежде всего очевидно, что оплата картой удобнее и гигиеничнее.' },
        { t: 'Befürworter einer Abschaffung argumentieren zudem, Schwarzarbeit und Geldwäsche ließen sich so wirksamer bekämpfen.', ru: 'Сторонники отмены также утверждают, что так можно эффективнее бороться с нелегальной работой и отмыванием денег.' },
        { t: 'Dem ist jedoch entgegenzuhalten, dass jede digitale Zahlung Spuren hinterlässt – Bargeld ist gewissermaßen gedruckte Privatsphäre.', ru: 'Этому, однако, следует противопоставить, что каждая цифровая оплата оставляет следы: наличные — своего рода напечатанная приватность.' },
        { t: 'Hinzu kommt die Krisensicherheit: Fällt der Strom aus, funktioniert kein Kartenterminal.', ru: 'К этому добавляется устойчивость к кризисам: если отключится электричество, ни один терминал не работает.' },
        { t: 'Nicht zuletzt würden ältere Menschen, die mit digitalen Geräten wenig vertraut sind, ausgeschlossen.', ru: 'Не в последнюю очередь были бы исключены пожилые люди, мало знакомые с цифровыми устройствами.' },
        { t: 'Ich komme daher zu dem Schluss, dass Bargeld nicht abgeschafft, sondern als Wahlmöglichkeit erhalten werden sollte.', ru: 'Поэтому я прихожу к выводу, что наличные следует не отменять, а сохранить как возможность выбора.' },
      ] },
  ],
});

_T('c2-3', {
  rm: [
    { de: 'Ich möchte offen ansprechen, dass …', ru: 'Хочу открыто сказать, что…', f: 'начать трудный разговор' },
    { de: 'Ich kann Ihre Bedenken nachvollziehen, gebe aber zu bedenken, dass …', ru: 'Я понимаю ваши опасения, но прошу учесть, что…', f: 'возражение дипломатично' },
    { de: 'Wären Sie unter der Bedingung bereit, dass …?', ru: 'Были бы вы готовы при условии, что…?', f: 'переговоры' },
    { de: 'Lassen Sie uns festhalten, worauf wir uns geeinigt haben.', ru: 'Давайте зафиксируем, о чём мы договорились.', f: 'итог' },
  ],
  tasks: [
    { k: 'lesen', title: 'Reportage: Verhandeln lernen im Seminar', ts: 'Goethe C2 Lesen, Teil 3 (Textstruktur: Abschnitte einfügen)',
      task: 'В репортаже пропущены абзацы. Какой абзац (A–D) подходит в пропуск? Он должен связываться и с предыдущим, и со следующим текстом.',
      text: [
        { t: 'Zwölf Führungskräfte sitzen im Halbkreis, vor ihnen liegt ein Fall: Ein Zulieferer will die Preise um 15 Prozent erhöhen. [Lücke 1]', ru: 'Двенадцать руководителей сидят полукругом, перед ними кейс: поставщик хочет повысить цены на 15 процентов. [Пропуск 1]' },
        { t: 'Die Trainerin, eine frühere Diplomatin, lässt die Teilnehmer zunächst gewähren. [Lücke 2]', ru: 'Тренер, бывший дипломат, сначала даёт участникам действовать. [Пропуск 2]' },
        { t: 'Erst in der zweiten Runde wird es wirklich interessant. [Lücke 3]', ru: 'Лишь во втором раунде становится по-настоящему интересно. [Пропуск 3]' },
        { t: 'Am Ende einigen sich beide Teams auf eine gestaffelte Erhöhung mit längerer Vertragslaufzeit – ein Ergebnis, mit dem beide Seiten leben können und das die Geschäftsbeziehung unbeschadet lässt.', ru: 'В итоге обе команды договариваются о ступенчатом повышении с более длительным сроком договора — результат, с которым могут жить обе стороны и который не вредит деловым отношениям.' },
        { t: 'Abschnitte: A) Nach zwanzig Minuten herrscht Stillstand: Beide Seiten haben ihre Positionen eingegraben, niemand will zuerst nachgeben. / B) Die Aufgabe: in einer Stunde eine Lösung finden, ohne die Geschäftsbeziehung zu gefährden. / C) Jetzt sollen die Teams nicht mehr über Prozente reden, sondern darüber, was sie eigentlich brauchen: Planungssicherheit auf der einen, Liquidität auf der anderen Seite. / D) Das Seminar kostet pro Person rund 2.000 Euro.', ru: 'Абзацы: A) Через двадцать минут — тупик: обе стороны окопались на позициях, никто не хочет уступать первым. / B) Задача: за час найти решение, не ставя под угрозу деловые отношения. / C) Теперь команды должны говорить не о процентах, а о том, что им на самом деле нужно: предсказуемость с одной стороны, ликвидность — с другой. / D) Семинар стоит около 2000 евро на человека.' },
      ],
      q: [
        { q: 'Lücke 1', o: ['A', 'B', 'C', 'D'], a: 1, why: 'После описания кейса логично идёт задача (B).' },
        { q: 'Lücke 2', o: ['A', 'B', 'C', 'D'], a: 0, why: '«lässt die Teilnehmer zunächst gewähren» → результат: тупик (A).' },
        { q: 'Lücke 3', o: ['A', 'B', 'C', 'D'], a: 2, why: '«in der zweiten Runde … interessant» → смена подхода: интересы вместо позиций (C). D не подходит никуда.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Kollokationen in der Führung', ts: 'Wortschatz · Verb-Nomen- und Adjektiv-Nomen-Verbindungen',
      task: 'Выберите слово, которое образует правильную коллокацию.',
      text: [
        { t: 'In der Besprechung wurden erhebliche Bedenken ___. Die Abteilungsleiterin ___ die volle Verantwortung und versprach, die Entscheidung bis Freitag zu ___. Ein ___ Kompromiss scheint möglich.', ru: 'На совещании были высказаны серьёзные опасения. Начальница отдела взяла на себя полную ответственность и пообещала принять решение до пятницы. Устойчивый компромисс кажется возможным.' },
      ],
      q: [
        { q: 'Bedenken ___', o: ['geäußert', 'gemacht', 'gesagt', 'getan'], a: 0, why: 'Bedenken äußern.' },
        { q: 'die Verantwortung ___', o: ['übernahm', 'nahm ab', 'machte', 'gab'], a: 0, why: 'Verantwortung übernehmen.' },
        { q: 'die Entscheidung ___', o: ['treffen', 'machen', 'tun', 'stellen'], a: 0, why: 'eine Entscheidung treffen.' },
        { q: 'ein ___ Kompromiss', o: ['tragfähiger', 'tragender', 'getragener', 'tragischer'], a: 0, why: 'tragfähig — устойчивый.' },
      ] },
    { k: 'hoeren', title: 'Gespräch: Führen auf Distanz', ts: 'Goethe C2 Hören, Teil 2 (Meinungen: Sprecherin A, Sprecher B oder beide?)',
      task: 'Прослушайте разговор двух менеджеров о руководстве командой на удалёнке. Кто так считает: только A (Sabine), только B (Jonas) или оба?',
      text: [
        { t: 'Sabine: Seit mein Team im Homeoffice arbeitet, habe ich das Gefühl, weniger mitzubekommen. Wer Probleme hat, meldet sich oft zu spät.', ru: 'Сабина: С тех пор как моя команда работает из дома, у меня ощущение, что я меньше замечаю. Кто испытывает трудности, часто обращается слишком поздно.' },
        { t: 'Jonas: Das stimmt, man muss aktiver nachfragen. Aber ehrlich gesagt arbeiten meine Leute zu Hause konzentrierter als im Großraumbüro.', ru: 'Йонас: Это верно, нужно активнее спрашивать. Но, честно говоря, мои люди дома работают сосредоточеннее, чем в опен-спейсе.' },
        { t: 'Sabine: Konzentrierter vielleicht. Aber Kreativität entsteht oft zufällig, an der Kaffeemaschine. Das fehlt mir.', ru: 'Сабина: Сосредоточеннее — может быть. Но креативность часто возникает случайно, у кофемашины. Мне этого не хватает.' },
        { t: 'Jonas: Na ja, an der Kaffeemaschine wird auch viel Zeit verplempert. Ich setze lieber auf feste Teamtage einmal pro Woche.', ru: 'Йонас: Ну, у кофемашины и времени много теряется впустую. Я предпочитаю фиксированные командные дни раз в неделю.' },
        { t: 'Sabine: Teamtage finde ich auch gut, nur reichen sie meiner Meinung nach nicht aus.', ru: 'Сабина: Командные дни я тоже считаю хорошими, только, по-моему, их недостаточно.' },
      ],
      q: [
        { q: 'Bei Remote-Arbeit muss die Führungskraft aktiver nachfragen.', o: ['nur Sabine', 'nur Jonas', 'beide'], a: 2, why: 'Сабина описывает проблему, Йонас: «Das stimmt, man muss aktiver nachfragen».' },
        { q: 'Zu Hause wird konzentrierter gearbeitet.', o: ['nur Sabine', 'nur Jonas', 'beide'], a: 1, why: 'Сабина: «Konzentrierter vielleicht. Aber …» — уступка без согласия по сути.' },
        { q: 'Zufällige Begegnungen fördern Kreativität.', o: ['nur Sabine', 'nur Jonas', 'beide'], a: 0, why: 'Йонас иронизирует: «wird auch viel Zeit verplempert».' },
        { q: 'Feste Teamtage sind sinnvoll.', o: ['nur Sabine', 'nur Jonas', 'beide'], a: 2, why: 'Сабина: «Teamtage finde ich auch gut».' },
      ] },
    { k: 'schreiben', title: 'Umformulieren: Kurzreferat „Führungsstile“', ts: 'Goethe C2 Schreiben, Teil 1 (Formulieren sprachlicher Varianten)',
      task: 'Перепишите каждое предложение с данным словом так, чтобы смысл не изменился. Данное слово менять нельзя. 1) Viele Mitarbeiter kritisieren autoritäre Vorgesetzte scharf. (ÜBEN) 2) Obwohl flache Hierarchien beliebt sind, funktionieren sie nicht überall. (TROTZ) 3) Man muss Entscheidungen schnell treffen. (SIND) 4) Wenn Ziele unklar sind, sinkt die Motivation. (BEI) 5) Die Führungskraft ist dafür verantwortlich, dass das Team informiert ist. (VERANTWORTUNG)',
      points: ['смысл не меняется', 'данное слово стоит без изменений', 'грамматически правильно', 'регистр реферата сохранён'],
      model: [
        { t: '1) Viele Mitarbeiter üben scharfe Kritik an autoritären Vorgesetzten.', ru: '1) Многие сотрудники резко критикуют авторитарных начальников.' },
        { t: '2) Trotz ihrer Beliebtheit funktionieren flache Hierarchien nicht überall.', ru: '2) Несмотря на популярность, плоские иерархии работают не везде.' },
        { t: '3) Entscheidungen sind schnell zu treffen.', ru: '3) Решения необходимо принимать быстро.' },
        { t: '4) Bei unklaren Zielen sinkt die Motivation.', ru: '4) При неясных целях мотивация падает.' },
        { t: '5) Die Führungskraft trägt die Verantwortung dafür, dass das Team informiert ist.', ru: '5) Руководитель несёт ответственность за то, чтобы команда была информирована.' },
      ],
      why: 'Типичные трансформации C2: глагол → коллокация (kritisieren → Kritik üben), obwohl → trotz + Genitiv, müssen → sein + zu, wenn → bei + существительное, verantwortlich sein → Verantwortung tragen.' },
  ],
});

_T('c2-4', {
  rm: [
    { de: 'Neuere Befunde deuten darauf hin, dass …', ru: 'Новые данные указывают на то, что…', f: 'наука' },
    { de: 'Das ist ein weitverbreiteter Irrtum.', ru: 'Это распространённое заблуждение.', f: 'опровержение мифа' },
    { de: 'Hier muss man differenzieren: …', ru: 'Здесь нужно различать: …', f: 'нюансировать' },
    { de: 'Ich bin geneigt, Ihnen zuzustimmen, möchte aber einschränken, dass …', ru: 'Я склонна согласиться, но хотела бы оговориться, что…', f: 'дискуссия' },
  ],
  tasks: [
    { k: 'lesen', title: 'Sachtext: Was Mehrsprachigkeit mit dem Gehirn macht', ts: 'Goethe C2 Lesen, Teil 2 (Hauptaussagen den Abschnitten zuordnen)',
      task: 'Прочитайте четыре абзаца (1–4). Какое утверждение передаёт главную мысль абзаца? Одно утверждение лишнее.',
      text: [
        { t: '1) Lange hielt man Mehrsprachigkeit bei Kindern für eine Überforderung, die zu Sprachverwirrung führe. Eltern wurde geraten, sich für eine Sprache zu entscheiden. Diese Empfehlung gilt heute als überholt.', ru: '1) Долгое время многоязычие у детей считали перегрузкой, которая якобы ведёт к путанице языков. Родителям советовали выбрать один язык. Сегодня эта рекомендация считается устаревшей.' },
        { t: '2) Studien zeigen, dass mehrsprachige Menschen beim Wechsel zwischen Aufgaben oft schneller sind. Sie müssen ständig eine Sprache aktivieren und die andere unterdrücken – ein Training für die sogenannten exekutiven Funktionen.', ru: '2) Исследования показывают, что многоязычные люди часто быстрее переключаются между задачами. Им постоянно нужно активировать один язык и подавлять другой — тренировка так называемых исполнительных функций.' },
        { t: '3) Allerdings sind diese Ergebnisse umstritten. Größere, methodisch strengere Untersuchungen konnten den Vorteil nicht immer bestätigen, und manche Forscher vermuten, dass vorwiegend positive Befunde veröffentlicht wurden.', ru: '3) Однако эти результаты спорны. Более крупные и методологически строгие исследования подтверждали преимущество не всегда, а некоторые учёные подозревают, что публиковались преимущественно положительные результаты.' },
        { t: '4) Unstrittig ist dagegen ein anderer Effekt: Bei Mehrsprachigen treten die Symptome einer Demenz im Durchschnitt einige Jahre später auf – vermutlich, weil das Gehirn mehr Reserven aufgebaut hat.', ru: '4) Бесспорен зато другой эффект: у многоязычных симптомы деменции в среднем проявляются на несколько лет позже — вероятно, потому что мозг накопил больше резервов.' },
        { t: 'Aussagen: A) Der kognitive Vorteil ist wissenschaftlich nicht gesichert. / B) Mehrsprachigkeit kann den Ausbruch von Demenz verzögern. / C) Frühere Ratschläge an Eltern gelten nicht mehr. / D) Mehrsprachige wechseln flexibler zwischen Aufgaben. / E) Mehrsprachige Kinder lernen langsamer lesen.', ru: 'Утверждения: A) Когнитивное преимущество научно не доказано. / B) Многоязычие может отсрочить деменцию. / C) Прежние советы родителям больше не действуют. / D) Многоязычные гибче переключаются между задачами. / E) Многоязычные дети медленнее учатся читать.' },
      ],
      q: [
        { q: 'Abschnitt 1', o: ['A', 'B', 'C', 'D', 'E'], a: 2, why: '«Diese Empfehlung gilt heute als überholt».' },
        { q: 'Abschnitt 2', o: ['A', 'B', 'C', 'D', 'E'], a: 3, why: '«beim Wechsel zwischen Aufgaben oft schneller».' },
        { q: 'Abschnitt 3', o: ['A', 'B', 'C', 'D', 'E'], a: 0, why: '«umstritten … nicht immer bestätigen».' },
        { q: 'Abschnitt 4', o: ['A', 'B', 'C', 'D', 'E'], a: 1, why: '«Symptome einer Demenz … einige Jahre später». E — лишнее, в тексте этого нет.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Fachbegriffe und ihre deutschen Entsprechungen', ts: 'Wortschatz · Fachsprache Neurobiologie',
      task: 'Подберите к термину точный немецкий эквивалент или значение.',
      text: [
        { t: 'Die kognitive Reserve schützt vor Defiziten. Exekutive Funktionen steuern unser Verhalten. Bei der Inhibition wird eine Reaktion unterdrückt. Die Synapse überträgt Signale.', ru: 'Когнитивный резерв защищает от дефицитов. Исполнительные функции управляют нашим поведением. При торможении подавляется реакция. Синапс передаёт сигналы.' },
      ],
      q: [
        { q: 'kognitiv', o: ['das Denken und Erkennen betreffend', 'das Fühlen betreffend', 'die Bewegung betreffend', 'den Schlaf betreffend'], a: 0, why: 'Kognition — познание.' },
        { q: 'exekutive Funktionen', o: ['steuernde, planende Fähigkeiten', 'ausführende Muskeln', 'staatliche Gewalt', 'Sinnesorgane'], a: 0, why: 'В психологии — функции управления (планирование, торможение).' },
        { q: 'die Inhibition', o: ['die Hemmung', 'die Anregung', 'die Erinnerung', 'die Wahrnehmung'], a: 0, why: 'Inhibition = Hemmung.' },
        { q: 'das Defizit', o: ['der Mangel', 'der Überschuss', 'der Vorteil', 'der Befund'], a: 0, why: 'Defizit — недостаток.' },
      ] },
    { k: 'hoeren', title: 'Interview: Fünf Mythen über das Lernen', ts: 'Goethe C2 Hören, Teil 3 (Experteninterview)',
      task: 'Прослушайте интервью с нейробиологом о мифах об обучении. Выберите правильный ответ.',
      text: [
        { t: 'Moderatorin: Frau Dr. Wendt, hält die verbreitete Behauptung, wir nutzten nur zehn Prozent unseres Gehirns, einer Überprüfung stand?', ru: 'Ведущая: Доктор Вендт, выдерживает ли проверку распространённое утверждение, что мы используем лишь десять процентов мозга?' },
        { t: 'Wendt: Das ist ein erstaunlich hartnäckiger Mythos. Bildgebende Verfahren zeigen, dass praktisch alle Areale aktiv sind – nur eben nicht alle gleichzeitig.', ru: 'Вендт: Это удивительно живучий миф. Методы визуализации показывают, что активны практически все области — просто не все одновременно.' },
        { t: 'Moderatorin: Und die Lerntypen? Viele sagen, sie seien visuelle Lerner.', ru: 'Ведущая: А типы восприятия? Многие говорят, что они визуалы.' },
        { t: 'Wendt: Menschen haben Vorlieben, keine Frage. Aber es gibt keine belastbaren Belege dafür, dass man besser lernt, wenn der Unterricht auf den angeblichen Lerntyp zugeschnitten ist. Entscheidend ist vielmehr, dass der Stoff aktiv und tiefgehend verarbeitet wird – etwa indem man ihn jemandem erklärt oder sich selbst abfragt.', ru: 'Вендт: У людей есть предпочтения, без сомнения. Но нет надёжных доказательств того, что учишься лучше, если обучение подогнано под якобы свойственный тебе тип. Решающее значение имеет скорее то, что материал активно и глубоко перерабатывается — например, когда его кому-то объясняешь или проверяешь себя сам.' },
        { t: 'Moderatorin: Ist es nicht trotzdem harmlos, an solche Mythen zu glauben?', ru: 'Ведущая: Разве не безобидно всё-таки верить в такие мифы?' },
        { t: 'Wendt: Nicht ganz. Wer glaubt, er könne ausschließlich mit Bildern lernen, verzichtet womöglich auf nachweislich wirksame Methoden. Und Schulen geben knappe Mittel für Programme aus, deren Nutzen nie belegt wurde.', ru: 'Вендт: Не совсем. Кто думает, что может учиться только с картинками, возможно, отказывается от доказанно эффективных методов. А школы тратят скудные средства на программы, польза которых никогда не была доказана.' },
      ],
      q: [
        { q: 'Was sagt Dr. Wendt über die Zehn-Prozent-These?', o: ['Fast alle Areale sind aktiv, nur nicht gleichzeitig', 'Sie stimmt für Erwachsene', 'Man nutzt sogar nur fünf Prozent'], a: 0, why: '«praktisch alle Areale aktiv sind – nur eben nicht alle gleichzeitig».' },
        { q: 'Was hält sie von Lerntypen?', o: ['Vorlieben ja, aber kein belegter Lernvorteil', 'Sie sind wissenschaftlich bewiesen', 'Es gibt nur visuelle Lerner'], a: 0, why: '«keine belastbaren Belege».' },
        { q: 'Warum sind solche Mythen nicht harmlos?', o: ['Man verzichtet auf wirksame Methoden, Schulen verschwenden Geld', 'Sie machen krank', 'Sie sind verboten'], a: 0, why: 'Последний ответ.' },
      ] },
    { k: 'sprechen', title: 'Diskussion: Handyverbot an Schulen?', ts: 'Goethe C2 Sprechen, Teil 2 (Diskussion mit dem Prüfer)',
      task: 'Обсудите с экзаменатором: «Smartphones sollten an Schulen ganz verboten werden.» Займите позицию, реагируйте на контраргументы, взвешивайте и убеждайте. Опирайтесь на знания о мозге: внимание, многозадачность, сон.',
      cards: ['Konzentration', 'Multitasking', 'Medienkompetenz', 'Cybermobbing', 'Eigenverantwortung'],
      model: [
        { t: 'Prüfer: Ein Verbot ist doch die einfachste Lösung, oder?', ru: 'Экзаменатор: Запрет ведь самое простое решение, не так ли?' },
        { t: 'Kandidatin: Einfach schon, aber nicht unbedingt die klügste. Ich bin geneigt, Ihnen insofern zuzustimmen, als ständige Benachrichtigungen die Konzentration nachweislich stören.', ru: 'Кандидат: Простое — да, но не обязательно самое умное. Я склонна согласиться в том, что постоянные уведомления доказанно мешают концентрации.' },
        { t: 'Kandidatin: Multitasking ist ohnehin ein Mythos: Das Gehirn springt nur schnell hin und her und verliert dabei Zeit.', ru: 'Кандидат: Многозадачность — вообще миф: мозг лишь быстро переключается и при этом теряет время.' },
        { t: 'Prüfer: Dann spricht doch alles für ein Verbot.', ru: 'Экзаменатор: Тогда всё говорит за запрет.' },
        { t: 'Kandidatin: Hier muss man differenzieren. Im Unterricht – ja, das Handy gehört in die Tasche. Ein Totalverbot würde aber das Kind mit dem Bade ausschütten, denn Schule soll ja gerade Medienkompetenz vermitteln.', ru: 'Кандидат: Здесь нужно различать. На уроке — да, телефон должен быть в сумке. Но тотальный запрет означал бы выплеснуть ребёнка вместе с водой, ведь школа как раз должна учить медиаграмотности.' },
        { t: 'Kandidatin: Mein Vorschlag wäre daher eine klare Regel für den Unterricht und gezielte Projekte, in denen Schüler lernen, digitale Medien verantwortungsvoll zu nutzen.', ru: 'Кандидат: Поэтому я бы предложила чёткое правило для уроков и целевые проекты, где ученики учатся ответственно пользоваться цифровыми медиа.' },
      ] },
  ],
});

_T('c2-5', {
  rm: [
    { de: 'Es ist hinlänglich bekannt, dass …', ru: 'Достаточно хорошо известно, что…', f: 'общее знание' },
    { de: 'Was dabei oft übersehen wird, ist …', ru: 'При этом часто упускают из виду…', f: 'новый аспект' },
    { de: 'Ich kann mich des Eindrucks nicht erwehren, dass …', ru: 'Не могу отделаться от впечатления, что…', f: 'личная оценка (высокий стиль)' },
    { de: 'Mit Verlaub, …', ru: 'С вашего позволения…', f: 'вежливое возражение' },
  ],
  tasks: [
    { k: 'lesen', title: 'Kommentar: Der Schlaf als Statussymbol', ts: 'Goethe C2 Lesen, Teil 1 (Meinungen, implizite Bedeutungen)',
      task: 'Прочитайте комментарий и выберите ответ, точно передающий содержание и позицию автора.',
      text: [
        { t: 'Früher prahlten Manager damit, mit vier Stunden Schlaf auszukommen. Heute prahlen sie mit ihren Schlafdaten.', ru: 'Раньше менеджеры хвастались, что обходятся четырьмя часами сна. Сегодня они хвастаются данными о своём сне.' },
        { t: 'Ringe und Uhren messen Tiefschlaf, Herzfrequenz und Erholungswert; wer morgens einen hohen Wert erreicht, teilt ihn stolz in sozialen Netzwerken.', ru: 'Кольца и часы измеряют глубокий сон, пульс и показатель восстановления; кто утром получает высокий балл, гордо делится им в соцсетях.' },
        { t: 'Auf den ersten Blick ist das ein Fortschritt: Die Einsicht, dass Schlaf für Gedächtnis und Gesundheit unverzichtbar ist, hat sich endlich durchgesetzt.', ru: 'На первый взгляд это прогресс: понимание того, что сон незаменим для памяти и здоровья, наконец утвердилось.' },
        { t: 'Doch Schlafforscher beobachten eine paradoxe Nebenwirkung: Manche Menschen schlafen schlechter, gerade weil sie sich Sorgen um ihre Werte machen.', ru: 'Однако сомнологи наблюдают парадоксальный побочный эффект: некоторые спят хуже именно потому, что беспокоятся о своих показателях.' },
        { t: 'Der Schlaf, einst der letzte Rückzugsort vor dem Leistungsdenken, wird so selbst zur Leistung.', ru: 'Так сон, некогда последнее убежище от мышления категориями результатов, сам становится достижением.' },
        { t: 'Vielleicht wäre es an der Zeit, das Gerät nachts einfach einmal abzulegen.', ru: 'Пожалуй, пора бы просто снять устройство на ночь.' },
      ],
      q: [
        { q: 'Was hat sich laut Autor verändert?', o: ['Statt wenig Schlaf zeigt man heute gute Schlafwerte vor', 'Manager schlafen weniger als früher', 'Schlaftracker sind verboten', 'Niemand spricht mehr über Schlaf'], a: 0, why: 'Первые две фразы.' },
        { q: 'Was ist die „paradoxe Nebenwirkung“?', o: ['Die Sorge um die Werte verschlechtert den Schlaf', 'Die Geräte sind ungenau', 'Man träumt mehr', 'Man braucht weniger Schlaf'], a: 0, why: '«schlafen schlechter, gerade weil sie sich Sorgen um ihre Werte machen».' },
        { q: 'Was meint der Autor mit „Der Schlaf … wird so selbst zur Leistung“?', o: ['Auch Schlaf wird nun nach Leistung bewertet', 'Schlaf steigert die Arbeitsleistung', 'Man wird für Schlaf bezahlt', 'Schlaf ist ein Sport'], a: 0, why: 'Имплицитная критика культуры самооптимизации.' },
        { q: 'Welche Haltung hat der Autor?', o: ['Ironisch-kritisch gegenüber Schlafoptimierung', 'Begeistert von Schlaftrackern', 'Gleichgültig', 'Er empfiehlt mehr Messgeräte'], a: 0, why: 'Ирония («prahlen») и совет снять устройство.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Wortfamilien', ts: 'Wortschatz · Wortbildung erschließen',
      task: 'Определите значение слова по корню и аффиксам.',
      text: [
        { t: 'Die Ergebnisse sind bemerkenswert. Die Teilnehmer waren aufmerksamer, ihre Merkfähigkeit nahm zu, und die Wirkung hielt nachhaltig an. Unwirksam blieb nur das Placebo.', ru: 'Результаты примечательны. Участники были внимательнее, их способность запоминать выросла, и эффект сохранялся надолго. Неэффективным осталось только плацебо.' },
      ],
      q: [
        { q: 'bemerkenswert', o: ['beachtenswert, auffallend', 'vergesslich', 'merkwürdig, seltsam', 'bewertbar'], a: 0, why: 'bemerken + -wert = достойный внимания.' },
        { q: 'aufmerksam', o: ['konzentriert, achtsam', 'auffällig', 'merkbar', 'misstrauisch'], a: 0, why: 'aufmerksam — внимательный.' },
        { q: 'nachhaltig', o: ['dauerhaft', 'kurz', 'nachträglich', 'zurückhaltend'], a: 0, why: 'nachhaltig — долговременный, устойчивый.' },
        { q: 'unwirksam', o: ['ohne Wirkung', 'sehr wirksam', 'unwirklich', 'unwichtig'], a: 0, why: 'un- + wirksam.' },
      ] },
    { k: 'hoeren', title: 'Kurzmeldungen aus der Wissenschaft', ts: 'Goethe C2 Hören, Teil 1 (Ja/Nein)',
      task: 'Прослушайте научные новости. Соответствует ли утверждение тексту?',
      text: [
        { t: 'Forscher der Universität Lübeck haben gezeigt, dass Vokabeln, die abends gelernt werden, besser behalten werden als solche, die morgens gelernt werden – vorausgesetzt, man schläft danach mindestens sechs Stunden.', ru: 'Исследователи Любекского университета показали, что слова, выученные вечером, запоминаются лучше, чем утренние, — при условии, что после этого спишь минимум шесть часов.' },
        { t: 'Eine britische Studie mit über 7.000 Teilnehmenden deutet darauf hin, dass dauerhaft weniger als sechs Stunden Schlaf im mittleren Lebensalter mit einem höheren Demenzrisiko einhergeht. Ein ursächlicher Zusammenhang ist allerdings nicht belegt.', ru: 'Британское исследование с более чем 7000 участников указывает на то, что постоянный сон меньше шести часов в среднем возрасте связан с более высоким риском деменции. Причинная связь, однако, не доказана.' },
        { t: 'Mehrere Bundesländer prüfen, den Schulbeginn für ältere Schüler auf neun Uhr zu verlegen. Jugendliche haben einen biologisch späteren Schlafrhythmus.', ru: 'Несколько федеральных земель рассматривают перенос начала уроков для старших школьников на девять часов. У подростков биологически более поздний ритм сна.' },
      ],
      q: [
        { q: 'Abends gelernte Vokabeln werden immer besser behalten.', o: ['Ja', 'Nein'], a: 1, why: 'Только при условии сна ≥ 6 часов («vorausgesetzt»).' },
        { q: 'Die britische Studie beweist, dass Schlafmangel Demenz verursacht.', o: ['Ja', 'Nein'], a: 1, why: '«Ein ursächlicher Zusammenhang ist … nicht belegt».' },
        { q: 'Die Studie hatte mehr als 7.000 Teilnehmende.', o: ['Ja', 'Nein'], a: 0, why: '«über 7.000 Teilnehmenden».' },
        { q: 'Der spätere Schulbeginn ist bereits beschlossen.', o: ['Ja', 'Nein'], a: 1, why: '«prüfen» — только рассматривают.' },
      ] },
    { k: 'schreiben', title: 'Leserbrief: Später Schulbeginn für Jugendliche?', ts: 'Goethe C2 Schreiben, Teil 2 (Leserbrief zu drei Aussagen, ca. 350 Wörter)', words: 350,
      task: 'Напишите письмо в редакцию газеты по поводу статьи о позднем начале уроков. Выскажитесь по всем трём тезисам: (1) «Jugendliche sind morgens biologisch noch im Nachtmodus.» (2) «Ein späterer Beginn bringt Familien und Busverkehr durcheinander.» (3) «Wer später anfängt, geht einfach später ins Bett.»',
      points: ['ссылка на статью и обращение', 'оценка тезиса 1 (наука)', 'оценка тезиса 2 (организация)', 'оценка тезиса 3 (контраргумент)', 'собственное предложение', 'формулы письма в редакцию'],
      model: [
        { t: 'Sehr geehrte Damen und Herren, mit großem Interesse habe ich Ihren Artikel „Schule ab neun?“ vom 12. Oktober gelesen.', ru: 'Уважаемые дамы и господа, с большим интересом я прочитала вашу статью «Школа с девяти?» от 12 октября.' },
        { t: 'Dass Jugendliche biologisch später müde werden, ist hinlänglich belegt; wer um 7:45 Uhr eine Mathearbeit schreibt, tut dies gewissermaßen im Halbschlaf.', ru: 'То, что подростки биологически позже устают, достаточно доказано; кто в 7:45 пишет контрольную по математике, делает это как бы в полусне.' },
        { t: 'Die organisatorischen Einwände nehme ich durchaus ernst, doch sie scheinen mir lösbar: Gestaffelte Anfangszeiten würden den Busverkehr sogar entlasten.', ru: 'Организационные возражения я вполне принимаю всерьёз, но они кажутся мне решаемыми: ступенчатое начало даже разгрузило бы автобусы.' },
        { t: 'Was mich jedoch stört, ist die Behauptung, Jugendliche würden einfach später ins Bett gehen.', ru: 'Меня же смущает утверждение, что подростки просто будут ложиться позже.' },
        { t: 'Mit Verlaub: Genau das zeigen die Studien aus den USA nicht – dort schliefen die Schüler im Schnitt eine halbe Stunde länger.', ru: 'С вашего позволения: именно этого исследования из США не показывают — там ученики в среднем спали на полчаса дольше.' },
        { t: 'Ich plädiere daher für ein Modellprojekt an einigen Schulen, das wissenschaftlich begleitet wird.', ru: 'Поэтому я выступаю за пилотный проект в нескольких школах с научным сопровождением.' },
        { t: 'Mit freundlichen Grüßen, Anna Berger', ru: 'С уважением, Анна Бергер' },
      ],
      why: 'Письмо в редакцию: ссылка на статью, отношение к каждому тезису, вежливые, но твёрдые формулы (Mit Verlaub, Ich plädiere für), конкретное предложение.' },
  ],
});

_T('c2-6', {
  rm: [
    { de: 'Diese Metapher legt nahe, dass …, blendet aber aus, dass …', ru: 'Эта метафора наводит на мысль, что…, но упускает, что…', f: 'анализ метафоры' },
    { de: 'Daraus den Schluss zu ziehen, dass …, wäre voreilig.', ru: 'Делать из этого вывод, что…, было бы поспешно.', f: 'критика вывода' },
    { de: 'Man muss zwischen … und … unterscheiden.', ru: 'Нужно различать… и…', f: 'уточнение' },
    { de: 'Ich halte es mit …, der/die sagte: …', ru: 'Я согласна с…, который/ая сказал/а: …', f: 'опора на авторитет' },
  ],
  tasks: [
    { k: 'lesen', title: 'Reportage: Ein Tag in der Suchtklinik', ts: 'Goethe C2 Lesen, Teil 3 (Textstruktur)',
      task: 'Какой абзац (A–D) подходит в пропуск? Один абзац лишний.',
      text: [
        { t: 'Um acht Uhr beginnt in der Suchtklinik am Waldrand die Gruppentherapie. Acht Männer und vier Frauen sitzen im Stuhlkreis; die meisten sind wegen ihrer Alkoholabhängigkeit hier, zwei wegen pathologischen Glücksspiels. [Lücke 1]', ru: 'В восемь утра в клинике для лечения зависимостей у опушки леса начинается групповая терапия. Восемь мужчин и четыре женщины сидят в кругу; большинство здесь из-за алкогольной зависимости, двое — из-за патологической игромании. [Пропуск 1]' },
        { t: 'Chefarzt Dr. Brandt erklärt den neurobiologischen Mechanismus nüchtern: Das Belohnungssystem lerne, dass eine Substanz oder ein Verhalten unverzüglich angenehme Gefühle verschaffe, und speichere diese Verknüpfung dauerhaft ab. [Lücke 2]', ru: 'Главврач доктор Брандт трезво объясняет нейробиологический механизм: система вознаграждения усваивает, что вещество или поведение немедленно приносит приятные ощущения, и надолго запоминает эту связь. [Пропуск 2]' },
        { t: 'Deshalb geht es in der Therapie weniger um Willensstärke als um den mühsamen Aufbau neuer Routinen, die das alte Verhaltensmuster allmählich überlagern. [Lücke 3]', ru: 'Поэтому в терапии речь идёт не столько о силе воли, сколько о кропотливом выстраивании новых привычек, которые постепенно вытесняют старый шаблон поведения. [Пропуск 3]' },
        { t: 'Abschnitte: A) Mit der Zeit brauche das Gehirn immer höhere Dosen, während alltägliche Freuden zusehends an Reiz verlören. Aus einer Gewohnheit werde so ein Zwang. / B) Wer gelernt hat, in Stresssituationen reflexhaft zum Glas zu greifen, muss alternative Bewältigungsstrategien entwickeln: Sport, Gespräche, feste Tagesabläufe. / C) Die Klinik wurde 1972 gegründet und verfügt über 120 Betten. / D) Ein Mann Mitte fünfzig erzählt, wie er sich jahrelang einredete, alles im Griff zu haben. „Ich war nie betrunken“, sagt er. „Ich war nur nie nüchtern.“', ru: 'Абзацы: A) Со временем мозгу якобы нужны всё большие дозы, а повседневные радости всё больше теряют привлекательность. Так привычка превращается в принуждение. / B) Кто привык в стрессе рефлекторно тянуться к бокалу, должен выработать другие стратегии совладания: спорт, разговоры, чёткий распорядок дня. / C) Клиника основана в 1972 году и располагает 120 койками. / D) Мужчина лет пятидесяти пяти рассказывает, как годами убеждал себя, что всё держит под контролем. «Я никогда не был пьян, — говорит он. — Я просто никогда не был трезв».' },
      ],
      q: [
        { q: 'Lücke 1', o: ['A', 'B', 'C', 'D'], a: 3, why: 'После описания группы — история одного участника (D).' },
        { q: 'Lücke 2', o: ['A', 'B', 'C', 'D'], a: 0, why: 'Продолжение объяснения механизма в косвенной речи (A).' },
        { q: 'Lücke 3', o: ['A', 'B', 'C', 'D'], a: 1, why: '«neuer Routinen» → примеры новых путей (B). C — лишний.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Metaphern verstehen', ts: 'Wortschatz · Metaphorik in Wissenschaft und Presse',
      task: 'Что значит метафора в контексте?',
      text: [
        { t: 'Das Gedächtnis ist kein Archiv, sondern eher eine Baustelle. Der präfrontale Kortex gilt als Dirigent des Gehirns. Bei Sucht wird das Belohnungssystem regelrecht gekapert. Die Debatte um den freien Willen ist ein Minenfeld.', ru: 'Память — не архив, а скорее стройка. Префронтальную кору считают дирижёром мозга. При зависимости система вознаграждения буквально захватывается. Дебаты о свободе воли — минное поле.' },
      ],
      q: [
        { q: '„eher eine Baustelle“', o: ['Das Gedächtnis wird ständig umgebaut', 'Das Gedächtnis ist kaputt', 'Das Gedächtnis ist laut', 'Das Gedächtnis ist leer'], a: 0, why: 'Стройка — постоянная перестройка.' },
        { q: '„Dirigent des Gehirns“', o: ['koordiniert und steuert andere Bereiche', 'macht Musik', 'ist der größte Teil', 'schläft nie'], a: 0, why: 'Дирижёр координирует.' },
        { q: '„gekapert“', o: ['übernommen, missbraucht', 'gestärkt', 'repariert', 'abgeschaltet'], a: 0, why: 'kapern — захватить (судно).' },
        { q: '„ein Minenfeld“', o: ['ein Thema voller Gefahren und Konflikte', 'ein Forschungsgebiet ohne Fragen', 'ein langweiliges Thema', 'ein militärisches Thema'], a: 0, why: 'Опасная, конфликтная тема.' },
      ] },
    { k: 'hoeren', title: 'Gespräch: Haben wir einen freien Willen?', ts: 'Goethe C2 Hören, Teil 2 (A, B oder beide?)',
      task: 'Разговор философа (A, Petra) и нейробиолога (B, Tom). Кто так считает: только A, только B или оба?',
      text: [
        { t: 'Petra: Die berühmten Experimente beweisen für mich gar nichts. Eine Handbewegung ist keine Lebensentscheidung.', ru: 'Петра: Знаменитые эксперименты для меня ничего не доказывают. Движение руки — не жизненное решение.' },
        { t: 'Tom: Da gebe ich dir recht, die Versuche waren sehr künstlich. Trotzdem: Unser Gehirn bereitet Entscheidungen vor, bevor wir sie bewusst erleben. Das lässt sich nicht wegdiskutieren.', ru: 'Том: Тут ты права, опыты были очень искусственными. И всё же: наш мозг готовит решения до того, как мы их осознаём. Этого не отменить.' },
        { t: 'Petra: Vorbereiten heißt aber nicht festlegen. Wir können immer noch Nein sagen.', ru: 'Петра: Но готовить — не значит предопределять. Мы всё ещё можем сказать «нет».' },
        { t: 'Tom: Vielleicht. Aber auch dieses Nein ist ein neuronaler Prozess. Ich glaube, der freie Wille ist eine nützliche Illusion.', ru: 'Том: Возможно. Но и это «нет» — нейронный процесс. Я думаю, свобода воли — полезная иллюзия.' },
        { t: 'Petra: Nützlich ist sie allemal – ohne sie könnten wir niemanden zur Verantwortung ziehen.', ru: 'Петра: Полезна она в любом случае — без неё мы никого не могли бы привлечь к ответственности.' },
      ],
      q: [
        { q: 'Die Experimente waren sehr künstlich.', o: ['nur Petra', 'nur Tom', 'beide'], a: 2, why: 'Том: «Da gebe ich dir recht».' },
        { q: 'Das Gehirn legt Entscheidungen endgültig fest.', o: ['nur Petra', 'nur Tom', 'beide'], a: 1, why: 'Петра: «Vorbereiten heißt aber nicht festlegen».' },
        { q: 'Der freie Wille ist eine Illusion.', o: ['nur Petra', 'nur Tom', 'beide'], a: 1, why: 'Только Том.' },
        { q: 'Die Vorstellung vom freien Willen ist gesellschaftlich nützlich.', o: ['nur Petra', 'nur Tom', 'beide'], a: 2, why: 'Том: «nützliche Illusion»; Петра: «Nützlich ist sie allemal».' },
      ] },
    { k: 'sprechen', title: 'Vortrag: Gehirndoping – Leistungssteigerung um jeden Preis?', ts: 'Goethe C2 Sprechen, Teil 1 (Vortrag, ca. 5 Minuten)',
      task: 'Доклад на 5 минут: «Neuroenhancement» — студенты и сотрудники принимают препараты для концентрации. Взвесьте аргументы (справедливость, риски, давление, свобода) и обоснуйте свою позицию.',
      cards: ['Chancengleichheit', 'Nebenwirkungen', 'Leistungsdruck', 'Selbstbestimmung'],
      model: [
        { t: 'Mein Vortrag widmet sich einem Phänomen, das unter dem Schlagwort „Gehirndoping“ diskutiert wird.', ru: 'Мой доклад посвящён явлению, которое обсуждается под лозунгом «допинг для мозга».' },
        { t: 'Befürworter sehen darin eine Frage der Selbstbestimmung: Wer Kaffee trinken darf, dürfe auch zu anderen Mitteln greifen.', ru: 'Сторонники видят в этом вопрос самоопределения: кому можно пить кофе, тому можно и другие средства.' },
        { t: 'Dieser Vergleich hinkt jedoch: Viele Präparate haben erhebliche Nebenwirkungen, deren Langzeitfolgen kaum erforscht sind.', ru: 'Однако это сравнение хромает: у многих препаратов значительные побочные эффекты, долгосрочные последствия которых почти не изучены.' },
        { t: 'Hinzu kommt ein Gerechtigkeitsproblem: Wenn einige sich „dopen“, geraten alle anderen unter Druck, nachzuziehen.', ru: 'К этому добавляется проблема справедливости: если одни «допингуются», все остальные оказываются под давлением последовать.' },
        { t: 'Daraus ein generelles Verbot abzuleiten, wäre allerdings voreilig – es würde den Konsum vermutlich nur in die Illegalität drängen.', ru: 'Выводить из этого общий запрет было бы, однако, поспешно: потребление, вероятно, просто ушло бы в нелегальность.' },
        { t: 'Ich plädiere vielmehr dafür, an den Ursachen anzusetzen: am Leistungsdruck in Studium und Beruf.', ru: 'Я скорее выступаю за то, чтобы бороться с причинами — с давлением результатов в учёбе и работе.' },
      ] },
  ],
});

_T('c2-7', {
  rm: [
    { de: 'Laut Artikel 20 des Grundgesetzes …', ru: 'Согласно статье 20 Основного закона…', f: 'ссылка на норму' },
    { de: 'Dies wirft verfassungsrechtliche Fragen auf.', ru: 'Это поднимает конституционно-правовые вопросы.', f: 'проблематизация' },
    { de: 'Es sei dahingestellt, ob …', ru: 'Оставим открытым вопрос, …', f: 'Konj. I: оставить вопрос открытым' },
    { de: 'Bei aller Kritik darf nicht übersehen werden, dass …', ru: 'При всей критике нельзя упускать из виду, что…', f: 'уступка' },
  ],
  tasks: [
    { k: 'lesen', title: 'Sachtext: Wählen ab 16?', ts: 'Goethe C2 Lesen, Teil 2 (Hauptaussagen zuordnen)',
      task: 'Подберите к каждому абзацу (1–4) утверждение, передающее главную мысль. Одно утверждение лишнее.',
      text: [
        { t: '1) In mehreren Bundesländern dürfen Sechzehnjährige bereits bei Kommunal- und Landtagswahlen ihre Stimme abgeben. Für die Bundestagswahl gilt dagegen weiterhin ein Mindestalter von achtzehn Jahren, das im Grundgesetz festgeschrieben ist.', ru: '1) В нескольких землях шестнадцатилетние уже голосуют на коммунальных и земельных выборах. Для выборов в бундестаг действует минимальный возраст 18 лет, закреплённый в Основном законе.' },
        { t: '2) Befürworter argumentieren, junge Menschen seien von politischen Entscheidungen – etwa beim Klimaschutz oder der Rente – besonders lange betroffen. Es sei nur gerecht, ihnen ein Mitspracherecht einzuräumen.', ru: '2) Сторонники утверждают, что молодёжь особенно долго затронута политическими решениями — например, о климате или пенсии. Справедливо дать ей право голоса.' },
        { t: '3) Kritiker bezweifeln, dass Sechzehnjährige die nötige Reife besitzen. Sie verweisen darauf, dass man in diesem Alter auch keine Verträge ohne Zustimmung der Eltern schließen darf.', ru: '3) Критики сомневаются, что шестнадцатилетние достаточно зрелы. Они указывают, что в этом возрасте нельзя и заключать договоры без согласия родителей.' },
        { t: '4) Studien aus Österreich, wo bundesweit ab sechzehn gewählt wird, zeigen ein gemischtes Bild: Die Wahlbeteiligung der Jüngsten liegt zwar nicht unter dem Durchschnitt, ein Effekt auf das politische Interesse ist aber kaum messbar.', ru: '4) Исследования из Австрии, где по всей стране голосуют с шестнадцати, показывают смешанную картину: явка самых молодых не ниже средней, но эффект на интерес к политике почти неизмерим.' },
        { t: 'Aussagen: A) Erfahrungen aus dem Nachbarland sind nicht eindeutig. / B) Die Regelungen sind je nach Wahlebene unterschiedlich. / C) Es wird an der Urteilsfähigkeit Jugendlicher gezweifelt. / D) Wer lange mit den Folgen lebt, soll mitentscheiden. / E) Jugendliche wählen überwiegend kleine Parteien.', ru: 'Утверждения: A) Опыт соседней страны неоднозначен. / B) Правила различаются в зависимости от уровня выборов. / C) Сомневаются в способности подростков к суждению. / D) Кто долго живёт с последствиями, должен участвовать в решении. / E) Подростки голосуют в основном за малые партии.' },
      ],
      q: [
        { q: 'Abschnitt 1', o: ['A', 'B', 'C', 'D', 'E'], a: 1, why: 'Коммунальные/земельные vs федеральные выборы.' },
        { q: 'Abschnitt 2', o: ['A', 'B', 'C', 'D', 'E'], a: 3, why: '«besonders lange betroffen … Mitspracherecht».' },
        { q: 'Abschnitt 3', o: ['A', 'B', 'C', 'D', 'E'], a: 2, why: '«bezweifeln … die nötige Reife».' },
        { q: 'Abschnitt 4', o: ['A', 'B', 'C', 'D', 'E'], a: 0, why: '«gemischtes Bild». E — в тексте нет.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Sprache der Politik', ts: 'Wortschatz · Staat und Verfassung',
      task: 'Выберите точное значение выделенного выражения.',
      text: [
        { t: 'Der Gesetzentwurf wurde in erster Lesung beraten und an den Ausschuss überwiesen. Die Opposition kündigte an, notfalls das Bundesverfassungsgericht anzurufen. Der Kanzler stellte die Vertrauensfrage. Die Koalition verfügt über eine knappe Mehrheit.', ru: 'Законопроект обсудили в первом чтении и передали в комитет. Оппозиция заявила, что при необходимости обратится в Конституционный суд. Канцлер поставил вопрос о доверии. Коалиция располагает небольшим большинством.' },
      ],
      q: [
        { q: 'an den Ausschuss überwiesen', o: ['zur weiteren Beratung an ein Gremium gegeben', 'Geld an den Ausschuss gezahlt', 'endgültig beschlossen', 'abgelehnt'], a: 0, why: 'überweisen — передать (на рассмотрение).' },
        { q: 'das Gericht anrufen', o: ['sich an das Gericht wenden, klagen', 'beim Gericht telefonieren', 'das Gericht kritisieren', 'das Gericht auflösen'], a: 0, why: 'ein Gericht anrufen — обратиться в суд.' },
        { q: 'die Vertrauensfrage stellen', o: ['das Parlament fragen, ob es die Regierung weiter unterstützt', 'eine Umfrage machen', 'einen Minister entlassen', 'zurücktreten'], a: 0, why: 'Процедура по ст. 68 GG.' },
        { q: 'über eine knappe Mehrheit verfügen', o: ['nur wenige Stimmen mehr haben als nötig', 'keine Mehrheit haben', 'eine Zweidrittelmehrheit haben', 'die Wahl verloren haben'], a: 0, why: 'knapp — небольшой перевес.' },
      ] },
    { k: 'hoeren', title: 'Interview: Wie stark ist der Föderalismus?', ts: 'Goethe C2 Hören, Teil 3 (Experteninterview)',
      task: 'Прослушайте интервью со специалистом по конституционному праву. Выберите правильный ответ.',
      text: [
        { t: 'Moderator: Herr Professor Albers, in der Pandemie hatte jedes Bundesland eigene Regeln. War das nicht chaotisch?', ru: 'Ведущий: Профессор Альберс, в пандемию у каждой земли были свои правила. Разве это не было хаотично?' },
        { t: 'Albers: Für die Bürger war es oft verwirrend, das will ich gar nicht bestreiten. Aber der Föderalismus hat auch Vorteile gezeigt: Länder konnten unterschiedliche Maßnahmen ausprobieren, und man konnte voneinander lernen.', ru: 'Альберс: Для граждан это часто было запутанно, не стану отрицать. Но федерализм показал и преимущества: земли могли пробовать разные меры, и можно было учиться друг у друга.' },
        { t: 'Moderator: Viele fordern trotzdem mehr Kompetenzen für den Bund, etwa in der Bildung.', ru: 'Ведущий: Многие всё же требуют больше полномочий для федерации, например в образовании.' },
        { t: 'Albers: Das wäre eine Verfassungsänderung, für die man eine Zweidrittelmehrheit in beiden Kammern braucht. Und die Länder geben ungern Macht ab. Realistischer sind gemeinsame Standards, auf die sich die Kultusminister einigen.', ru: 'Альберс: Это было бы изменение конституции, для которого нужно две трети в обеих палатах. А земли неохотно отдают власть. Реалистичнее общие стандарты, о которых договариваются министры культуры.' },
        { t: 'Moderator: Ihr Fazit?', ru: 'Ведущий: Ваш вывод?' },
        { t: 'Albers: Der Föderalismus ist langsam, aber er verhindert, dass zu viel Macht an einer Stelle gebündelt wird. Diesen Preis sollten wir bereit sein zu zahlen.', ru: 'Альберс: Федерализм медленный, но он не даёт сосредоточить слишком много власти в одном месте. Эту цену мы должны быть готовы платить.' },
      ],
      q: [
        { q: 'Was räumt Prof. Albers ein?', o: ['Die Regeln waren für Bürger verwirrend', 'Der Föderalismus ist gescheitert', 'Alle Länder hatten dieselben Regeln'], a: 0, why: '«das will ich gar nicht bestreiten».' },
        { q: 'Warum hält er mehr Bundeskompetenz in der Bildung für unrealistisch?', o: ['Verfassungsänderung und Widerstand der Länder', 'Der Bund will das nicht', 'Die EU verbietet es'], a: 0, why: '«Zweidrittelmehrheit … Länder geben ungern Macht ab».' },
        { q: 'Wie lautet sein Fazit?', o: ['Langsamkeit ist der Preis für Machtverteilung', 'Der Föderalismus sollte abgeschafft werden', 'Die Länder brauchen weniger Macht'], a: 0, why: 'Последний ответ.' },
      ] },
    { k: 'schreiben', title: 'Artikel: Wahlpflicht für alle?', ts: 'Goethe C2 Schreiben, Teil 2 (Artikel, ca. 350 Wörter)', words: 350,
      task: 'Напишите статью для онлайн-журнала о политике. Выскажитесь по трём тезисам: (1) «Eine Wahlpflicht stärkt die Demokratie.» (2) «Wer zur Wahl gezwungen wird, wählt aus Protest extrem.» (3) «Nichtwählen ist auch eine politische Aussage.»',
      points: ['вступление: падающая явка', 'тезис 1 с примером (напр., Бельгия, Австралия)', 'тезис 2 — оценка риска', 'тезис 3 — свобода и её границы', 'вывод с собственным предложением', 'формулы высокого стиля, Konjunktiv I'],
      model: [
        { t: 'Bei der letzten Kommunalwahl gab in manchen Stadtteilen nicht einmal jeder Dritte seine Stimme ab – ein alarmierender Befund.', ru: 'На последних коммунальных выборах в некоторых районах голосовал даже не каждый третий — тревожный результат.' },
        { t: 'Länder wie Belgien oder Australien kennen eine Wahlpflicht und erreichen Beteiligungen von über achtzig Prozent.', ru: 'Такие страны, как Бельгия или Австралия, знают обязательное голосование и достигают явки свыше восьмидесяти процентов.' },
        { t: 'Ob eine höhere Beteiligung die Demokratie jedoch automatisch stärkt, sei dahingestellt.', ru: 'Однако укрепляет ли более высокая явка автоматически демократию — вопрос открытый.' },
        { t: 'Die Sorge, zur Wahl Gezwungene würden aus Trotz extreme Parteien wählen, lässt sich empirisch kaum bestätigen; wohl aber steigt die Zahl ungültiger Stimmen.', ru: 'Опасение, что принуждённые из упрямства проголосуют за крайние партии, эмпирически почти не подтверждается; зато растёт число недействительных бюллетеней.' },
        { t: 'Schwerer wiegt für mich das Argument der Freiheit: Wer bewusst nicht wählt, tut damit ebenfalls seine Meinung kund.', ru: 'Тяжелее для меня весит аргумент свободы: кто сознательно не голосует, тоже выражает этим своё мнение.' },
        { t: 'Statt einer Pflicht sollte man daher die Hürden senken – etwa durch Wahllokale in Schulen und Supermärkten oder eine einfachere Briefwahl.', ru: 'Поэтому вместо обязанности следует снижать барьеры — например, избирательными участками в школах и супермаркетах или упрощённым голосованием по почте.' },
      ],
      why: 'Konjunktiv I «sei dahingestellt», уступительная структура «wohl aber», коллокации «seine Meinung kundtun», «schwerer wiegen» — признаки письменного C2.' },
  ],
});

_T('c2-8', {
  rm: [
    { de: 'Hiermit lege ich gegen den Bescheid vom … Widerspruch ein.', ru: 'Настоящим подаю возражение на решение от…', f: 'возражение ведомству' },
    { de: 'Ich bitte um Fristverlängerung bis zum …', ru: 'Прошу продлить срок до…', f: 'просьба' },
    { de: 'Anbei übersende ich Ihnen …', ru: 'В приложении направляю вам…', f: 'вложения' },
    { de: 'Auf gut Deutsch heißt das: …', ru: 'Проще говоря, это значит: …', f: 'перевод канцелярита' },
  ],
  tasks: [
    { k: 'lesen', title: 'Schnell finden: Online-Dienste der Stadt', ts: 'Goethe C2 Lesen, Teil 4 (selektives Lesen)',
      task: 'В каком тексте (A–D) есть информация?',
      text: [
        { t: 'A) Wohnsitz ummelden: Die Ummeldung ist innerhalb von zwei Wochen nach dem Umzug vorzunehmen. Online nur mit Personalausweis mit Online-Funktion möglich; die Wohnungsgeberbestätigung ist hochzuladen.', ru: 'A) Перерегистрация места жительства: её нужно провести в течение двух недель после переезда. Онлайн — только с удостоверением личности с онлайн-функцией; подтверждение арендодателя загружается.' },
        { t: 'B) Bewohnerparkausweis: Antragsberechtigt sind Personen mit Hauptwohnsitz im Parkgebiet. Die Gebühr von 120 Euro jährlich ist vor Ausstellung zu entrichten. Bearbeitungszeit: ca. drei Wochen.', ru: 'B) Парковочное разрешение для жителей: право подачи — у лиц с основным местом жительства в зоне. Сбор 120 евро в год оплачивается до выдачи. Срок обработки — около трёх недель.' },
        { t: 'C) Führungszeugnis: Kann online beim Bundesamt für Justiz beantragt werden. Die Zustellung erfolgt ausschließlich per Post. Für ehrenamtlich Tätige entfällt die Gebühr auf Antrag.', ru: 'C) Справка о несудимости: можно заказать онлайн в Федеральном ведомстве юстиции. Доставка — только по почте. Для волонтёров сбор по заявлению отменяется.' },
        { t: 'D) Hundesteuer: Jeder Hund ist binnen eines Monats nach Anschaffung anzumelden. Für Hunde aus dem Tierheim wird die Steuer im ersten Jahr erlassen. Die Steuermarke ist sichtbar am Halsband zu tragen.', ru: 'D) Налог на собаку: каждую собаку нужно зарегистрировать в течение месяца после приобретения. Для собак из приюта налог в первый год отменяется. Налоговый жетон носят на ошейнике на виду.' },
      ],
      q: [
        { q: 'Für Ehrenamtliche ist der Dienst kostenlos.', o: ['A', 'B', 'C', 'D'], a: 2, why: '«Für ehrenamtlich Tätige entfällt die Gebühr».' },
        { q: 'Man muss vorher bezahlen.', o: ['A', 'B', 'C', 'D'], a: 1, why: '«vor Ausstellung zu entrichten».' },
        { q: 'Eine Bestätigung des Vermieters wird benötigt.', o: ['A', 'B', 'C', 'D'], a: 0, why: 'Wohnungsgeberbestätigung.' },
        { q: 'Wer ein Tier aus dem Tierheim nimmt, spart Geld.', o: ['A', 'B', 'C', 'D'], a: 3, why: '«im ersten Jahr erlassen».' },
        { q: 'Das Dokument kommt nicht digital.', o: ['A', 'B', 'C', 'D'], a: 2, why: '«ausschließlich per Post».' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Amtsdeutsch übersetzen', ts: 'Wortschatz · Verwaltungssprache und Komposita',
      task: 'Что значит выражение на простом немецком?',
      text: [
        { t: 'Ihrem Antrag kann nicht entsprochen werden. Die Gebühr ist zu entrichten. Die Frist ist verstrichen. Die Unterlagen sind beizubringen. Die Wohnungsgeberbestätigung fehlt.', ru: 'Ваше заявление не может быть удовлетворено. Сбор необходимо уплатить. Срок истёк. Документы необходимо представить. Нет подтверждения арендодателя.' },
      ],
      q: [
        { q: 'Ihrem Antrag kann nicht entsprochen werden.', o: ['Ihr Antrag wird abgelehnt.', 'Ihr Antrag ist unvollständig.', 'Ihr Antrag wird geprüft.', 'Ihr Antrag ist angenommen.'], a: 0, why: 'einem Antrag entsprechen = удовлетворить.' },
        { q: 'Die Gebühr ist zu entrichten.', o: ['Sie müssen die Gebühr bezahlen.', 'Die Gebühr entfällt.', 'Die Gebühr wird erstattet.', 'Die Gebühr ist zu hoch.'], a: 0, why: 'entrichten = zahlen; sein + zu = müssen.' },
        { q: 'Die Frist ist verstrichen.', o: ['Die Frist ist abgelaufen.', 'Die Frist wurde verlängert.', 'Die Frist beginnt.', 'Die Frist wurde gestrichen.'], a: 0, why: 'verstreichen — пройти (о времени).' },
        { q: 'die Wohnungsgeberbestätigung', o: ['Bestätigung der Person, die die Wohnung zur Verfügung stellt', 'Mietvertrag', 'Rechnung für Strom', 'Bestätigung der Bank'], a: 0, why: 'Bestätigung ← Wohnungsgeber.' },
      ] },
    { k: 'hoeren', title: 'Kurzmeldungen: Verwaltung digital', ts: 'Goethe C2 Hören, Teil 1 (Ja/Nein)',
      task: 'Соответствует ли утверждение сообщению?',
      text: [
        { t: 'Ab Januar können Eltern das Kindergeld in allen Bundesländern vollständig online beantragen. Eine Geburtsurkunde in Papierform muss nur noch in Ausnahmefällen vorgelegt werden.', ru: 'С января родители во всех землях смогут полностью онлайн подать заявление на детское пособие. Бумажное свидетельство о рождении нужно будет предъявлять лишь в исключительных случаях.' },
        { t: 'Der Normenkontrollrat kritisiert, dass die Digitalisierung der Verwaltung weiterhin zu langsam voranschreite. Von 575 geplanten Leistungen seien bislang nicht einmal die Hälfte flächendeckend verfügbar.', ru: 'Совет по контролю за нормами критикует, что цифровизация администрации по-прежнему идёт слишком медленно. Из 575 запланированных услуг пока даже половина не доступна повсеместно.' },
        { t: 'Die Stadt Hamburg testet einen Chatbot, der Bürgerinnen und Bürgern Behördenbriefe in einfacher Sprache erklärt. Rechtsverbindlich sind die Erklärungen nicht.', ru: 'Гамбург тестирует чат-бот, который объясняет гражданам письма ведомств простым языком. Юридической силы объяснения не имеют.' },
      ],
      q: [
        { q: 'Für das Kindergeld braucht man künftig nie mehr Papierdokumente.', o: ['Ja', 'Nein'], a: 1, why: '«nur noch in Ausnahmefällen» — иногда всё же нужно.' },
        { q: 'Weniger als die Hälfte der geplanten Leistungen ist überall verfügbar.', o: ['Ja', 'Nein'], a: 0, why: '«nicht einmal die Hälfte».' },
        { q: 'Der Normenkontrollrat ist mit dem Tempo zufrieden.', o: ['Ja', 'Nein'], a: 1, why: '«zu langsam».' },
        { q: 'Die Erklärungen des Chatbots haben rechtliche Gültigkeit.', o: ['Ja', 'Nein'], a: 1, why: '«Rechtsverbindlich sind die Erklärungen nicht».' },
      ] },
    { k: 'schreiben', title: 'Umformulieren: Amtsbrief in verständliche Sprache', ts: 'Goethe C2 Schreiben, Teil 1 (Formulieren sprachlicher Varianten)',
      task: 'Перепишите предложения с данным словом без изменения смысла. 1) Der Antrag muss bis zum 30. Juni eingereicht werden. (IST) 2) Wenn die Unterlagen nicht vollständig sind, wird der Antrag abgelehnt. (BEI) 3) Die Behörde hat die Gebühr erlassen. (WURDE) 4) Man kann die Entscheidung anfechten. (LÄSST) 5) Die Regelung gilt ab Januar. (ANWENDUNG)',
      points: ['смысл сохранён', 'данное слово не изменено', 'грамматика', 'официальный регистр'],
      model: [
        { t: '1) Der Antrag ist bis zum 30. Juni einzureichen.', ru: '1) Заявление необходимо подать до 30 июня.' },
        { t: '2) Bei unvollständigen Unterlagen wird der Antrag abgelehnt.', ru: '2) При неполных документах заявление отклоняется.' },
        { t: '3) Die Gebühr wurde von der Behörde erlassen.', ru: '3) Сбор был отменён ведомством.' },
        { t: '4) Die Entscheidung lässt sich anfechten.', ru: '4) Решение можно оспорить.' },
        { t: '5) Die Regelung kommt ab Januar zur Anwendung.', ru: '5) Правило применяется с января.' },
      ],
      why: 'Пассив-замены (sein + zu, sich lassen), wenn → bei + существительное, Aktiv → Passiv, глагол → функциональное сочетание (gelten → zur Anwendung kommen).' },
  ],
});

_T('c2-9', {
  rm: [
    { de: 'Nach geltendem Recht …', ru: 'По действующему праву…', f: 'правовая норма' },
    { de: 'Das Gericht gab der Klage statt / wies die Klage ab.', ru: 'Суд удовлетворил иск / отклонил иск.', f: 'исход дела' },
    { de: 'Hier gilt es abzuwägen zwischen … und …', ru: 'Здесь нужно взвесить… и…', f: 'взвешивание' },
    { de: 'Im Zweifel für den Angeklagten.', ru: 'Сомнение толкуется в пользу обвиняемого.', f: 'принцип права' },
  ],
  tasks: [
    { k: 'lesen', title: 'Kommentar: Laien auf der Richterbank', ts: 'Goethe C2 Lesen, Teil 1',
      task: 'Прочитайте комментарий о шёффенах (народных заседателях). Выберите правильный ответ.',
      text: [
        { t: 'Rund 60.000 Schöffinnen und Schöffen sprechen in Deutschland Recht – ohne juristische Ausbildung, aber mit gleichem Stimmrecht wie die Berufsrichter.', ru: 'Около 60 000 шёффенов вершат в Германии правосудие — без юридического образования, но с тем же правом голоса, что и профессиональные судьи.' },
        { t: 'Kritiker halten das für einen Anachronismus: Moderne Strafverfahren seien zu komplex, um sie Laien zu überlassen.', ru: 'Критики считают это анахронизмом: современные уголовные процессы слишком сложны, чтобы доверять их непрофессионалам.' },
        { t: 'Dieser Einwand verkennt den Sinn des Amtes.', ru: 'Это возражение не понимает смысла должности.' },
        { t: 'Schöffen sollen nicht Paragrafen auslegen, sondern die Lebenserfahrung der Bevölkerung einbringen – und die Berufsrichter zwingen, ihre Überlegungen verständlich zu begründen.', ru: 'Шёффены должны не толковать параграфы, а привносить жизненный опыт населения — и вынуждать профессиональных судей понятно обосновывать свои соображения.' },
        { t: 'Wer einem Laien nicht erklären kann, warum ein Urteil gerecht ist, sollte sich ohnehin fragen, ob es das ist.', ru: 'Кто не может объяснить непрофессионалу, почему приговор справедлив, должен в любом случае спросить себя, справедлив ли он.' },
        { t: 'Problematisch ist eher, dass sich immer weniger Menschen für das Ehrenamt melden – und manche gerade deshalb, weil sie eine politische Agenda verfolgen.', ru: 'Проблематичнее скорее то, что всё меньше людей вызывается на эту почётную должность — а некоторые именно потому, что преследуют политические цели.' },
      ],
      q: [
        { q: 'Was kritisieren die Gegner?', o: ['Verfahren seien zu komplex für Laien', 'Schöffen seien zu teuer', 'Schöffen hätten zu wenig Stimmrecht', 'Es gebe zu viele Berufsrichter'], a: 0, why: '«zu komplex, um sie Laien zu überlassen».' },
        { q: 'Was ist laut Autor die Aufgabe der Schöffen?', o: ['Lebenserfahrung einbringen und Richter zur Begründung zwingen', 'Gesetze auslegen', 'Die Polizei kontrollieren', 'Strafen festsetzen ohne Richter'], a: 0, why: 'См. четвёртое предложение.' },
        { q: 'Was impliziert der Satz „Wer einem Laien nicht erklären kann …“?', o: ['Unverständliche Urteile sind möglicherweise ungerecht', 'Laien verstehen nichts von Recht', 'Richter sollten keine Laien treffen', 'Urteile müssen kurz sein'], a: 0, why: 'Имплицитный вывод автора.' },
        { q: 'Welches Problem sieht der Autor tatsächlich?', o: ['Mangel an Bewerbern und politisch motivierte Bewerber', 'Zu viele Schöffen', 'Schöffen werden nicht bezahlt', 'Schöffen sind zu jung'], a: 0, why: 'Последнее предложение.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Juristische Begriffe', ts: 'Wortschatz · Rechtssprache',
      task: 'Выберите точное значение.',
      text: [
        { t: 'Der Angeklagte wurde freigesprochen. Die Staatsanwaltschaft legte Berufung ein. Das Urteil ist noch nicht rechtskräftig. Die Klägerin hat Anspruch auf Schadensersatz.', ru: 'Обвиняемого оправдали. Прокуратура подала апелляцию. Приговор ещё не вступил в силу. Истица имеет право на возмещение ущерба.' },
      ],
      q: [
        { q: 'freigesprochen', o: ['für nicht schuldig erklärt', 'aus dem Gefängnis entlassen', 'verurteilt', 'zum Sprechen aufgefordert'], a: 0, why: 'freisprechen — оправдать.' },
        { q: 'Berufung einlegen', o: ['ein höheres Gericht anrufen', 'einen Beruf wählen', 'einen Zeugen rufen', 'das Verfahren beenden'], a: 0, why: 'Berufung — апелляция.' },
        { q: 'noch nicht rechtskräftig', o: ['es kann noch angefochten werden', 'es ist ungerecht', 'es ist rechtswidrig', 'es ist geheim'], a: 0, why: 'Ещё можно обжаловать.' },
        { q: 'Anspruch auf Schadensersatz', o: ['Recht auf Ausgleich eines Schadens', 'Pflicht zu zahlen', 'Wunsch nach Rache', 'Strafe für den Kläger'], a: 0, why: 'Anspruch — право требования.' },
      ] },
    { k: 'hoeren', title: 'Gespräch: Mehr Videoüberwachung?', ts: 'Goethe C2 Hören, Teil 2 (A, B oder beide?)',
      task: 'Разговор юристки (A, Mira) и полицейского (B, Frank). Кто так считает?',
      text: [
        { t: 'Frank: An Bahnhöfen haben Kameras schon oft geholfen, Täter zu identifizieren und Ermittlungen erheblich zu beschleunigen. Das kann niemand ernsthaft bestreiten.', ru: 'Франк: На вокзалах камеры уже не раз помогали установить преступников и значительно ускорить расследование. Этого никто всерьёз не может оспорить.' },
        { t: 'Mira: Bei der Aufklärung helfen sie, keine Frage. Aber verhindern sie auch Straftaten? Da bin ich, ehrlich gesagt, ausgesprochen skeptisch.', ru: 'Мира: В раскрытии они помогают, вопросов нет. Но предотвращают ли они преступления? Тут я, честно говоря, настроена весьма скептически.' },
        { t: 'Frank: An manchen Brennpunkten sind die Delikte deutlich zurückgegangen, seit dort Kameras installiert wurden.', ru: 'Франк: В некоторых горячих точках число правонарушений заметно снизилось с тех пор, как там установили камеры.' },
        { t: 'Mira: Oder sie haben sich lediglich in die nächste Straße verlagert – Kriminologen sprechen von Verdrängungseffekten. Und automatische Gesichtserkennung geht mir eindeutig zu weit.', ru: 'Мира: Или они просто переместились на соседнюю улицу — криминологи называют это эффектом вытеснения. А автоматическое распознавание лиц для меня явно перебор.' },
        { t: 'Frank: Da sind wir uns ausnahmsweise einig. Ohne klare gesetzliche Grenzen hätte ich da auch Bauchschmerzen.', ru: 'Франк: Тут мы в виде исключения согласны. Без чётких законных рамок мне бы тоже было не по себе.' },
      ],
      q: [
        { q: 'Kameras helfen bei der Aufklärung von Straftaten.', o: ['nur Mira', 'nur Frank', 'beide'], a: 2, why: 'Мира: «Bei der Aufklärung helfen sie, keine Frage».' },
        { q: 'Kameras verhindern Straftaten.', o: ['nur Mira', 'nur Frank', 'beide'], a: 1, why: 'Мира скептична.' },
        { q: 'Kriminalität verlagert sich nur an andere Orte.', o: ['nur Mira', 'nur Frank', 'beide'], a: 0, why: 'Только Мира.' },
        { q: 'Gesichtserkennung ohne klare Grenzen ist bedenklich.', o: ['nur Mira', 'nur Frank', 'beide'], a: 2, why: '«Da sind wir uns ausnahmsweise einig».' },
      ] },
    { k: 'sprechen', title: 'Diskussion: Sollten Gerichtsverfahren im Fernsehen übertragen werden?', ts: 'Goethe C2 Sprechen, Teil 2 (Diskussion)',
      task: 'Обсудите с экзаменатором: «Gerichtsverhandlungen sollten live übertragen werden – das schafft Transparenz.» Отстаивайте позицию, реагируйте на возражения, ищите компромисс.',
      cards: ['Transparenz', 'Persönlichkeitsrechte', 'Zeugenschutz', 'Sensationsgier', 'Vertrauen in die Justiz'],
      model: [
        { t: 'Prüferin: Die Öffentlichkeit hat doch ein Recht darauf zu sehen, wie Urteile zustande kommen.', ru: 'Экзаменатор: Общественность ведь имеет право видеть, как выносятся приговоры.' },
        { t: 'Kandidat: Grundsätzlich ja – Verhandlungen sind ja bereits öffentlich. Eine Liveübertragung ist allerdings etwas qualitativ anderes.', ru: 'Кандидат: В принципе да — заседания и так открыты. Но прямая трансляция — нечто качественно иное.' },
        { t: 'Kandidat: Zeugen, die wissen, dass Millionen zuschauen, sagen womöglich nicht mehr unbefangen aus.', ru: 'Кандидат: Свидетели, знающие, что смотрят миллионы, возможно, уже не дают показаний непредвзято.' },
        { t: 'Prüferin: Aber das Vertrauen in die Justiz würde doch wachsen.', ru: 'Экзаменатор: Но доверие к правосудию ведь выросло бы.' },
        { t: 'Kandidat: Das bezweifle ich, mit Verlaub. Die Erfahrung aus anderen Ländern zeigt, dass Prozesse dann leicht zur Show werden.', ru: 'Кандидат: С вашего позволения, сомневаюсь. Опыт других стран показывает, что процессы тогда легко превращаются в шоу.' },
        { t: 'Kandidat: Ein Kompromiss könnte darin bestehen, nur die Urteilsverkündung höchster Gerichte zu übertragen – so wie es beim Bundesverfassungsgericht bereits möglich ist.', ru: 'Кандидат: Компромиссом могла бы быть трансляция только оглашения приговоров высших судов — как это уже возможно в Конституционном суде.' },
      ] },
  ],
});

_T('c2-10', {
  rm: [
    { de: 'Die Symptome deuten auf … hin.', ru: 'Симптомы указывают на…', f: 'диагноз' },
    { de: 'Wir sollten zunächst weitere Befunde abwarten.', ru: 'Сначала нам стоит дождаться дальнейших результатов.', f: 'осторожность' },
    { de: 'Die Prognose ist günstig / ungünstig.', ru: 'Прогноз благоприятный / неблагоприятный.', f: 'прогноз' },
    { de: 'Ich muss Ihnen leider mitteilen, dass …', ru: 'К сожалению, должна сообщить вам, что…', f: 'плохая новость' },
  ],
  tasks: [
    { k: 'lesen', title: 'Reportage: Die Tierärztin im Zoo', ts: 'Goethe C2 Lesen, Teil 3 (Textstruktur)',
      task: 'Какой абзац (A–D) подходит в пропуск?',
      text: [
        { t: 'Wenn Dr. Sara Okafor morgens durch den Zoo geht, sieht sie nicht Publikumslieblinge, sondern Patienten, deren Befinden sie aus kleinsten Verhaltensänderungen erschließen muss. [Lücke 1]', ru: 'Когда доктор Сара Окафор утром идёт по зоопарку, она видит не любимцев публики, а пациентов, о самочувствии которых должна судить по малейшим изменениям поведения. [Пропуск 1]' },
        { t: 'Das Grundproblem: Wildtiere verbergen Schwäche instinktiv, denn in freier Wildbahn macht sie zur leichten Beute für Fressfeinde. [Lücke 2]', ru: 'Главная проблема: дикие животные инстинктивно скрывают слабость, ведь в дикой природе она делает их лёгкой добычей для хищников. [Пропуск 2]' },
        { t: 'Für Untersuchungen müssen große Tiere oft narkotisiert werden – jedes Mal ein nicht zu unterschätzendes Risiko, gerade bei betagten Tieren. [Lücke 3]', ru: 'Для обследования крупных животных часто приходится усыплять — каждый раз это риск, который нельзя недооценивать, особенно у старых животных. [Пропуск 3]' },
        { t: 'Abschnitte: A) Deshalb trainieren die Pfleger die Tiere geduldig darauf, sich freiwillig Blut abnehmen oder die Zähne kontrollieren zu lassen – gegen Belohnung. / B) Der Zoo verzeichnet jährlich rund eine Million Besucher. / C) Der Elefant, der etwas langsamer frisst als gewöhnlich; die Giraffe, die ein Bein kaum merklich entlastet. / D) Wenn ein Tier sichtbar krank wirkt, ist es oft schon zu spät für eine schonende Behandlung.', ru: 'Абзацы: A) Поэтому смотрители терпеливо приучают животных добровольно давать брать кровь или осматривать зубы — за вознаграждение. / B) Зоопарк ежегодно посещают около миллиона человек. / C) Слон, который ест чуть медленнее обычного; жираф, который едва заметно не наступает на одну ногу. / D) Когда животное выглядит явно больным, для щадящего лечения часто уже слишком поздно.' },
      ],
      q: [
        { q: 'Lücke 1', o: ['A', 'B', 'C', 'D'], a: 2, why: 'Конкретизация «пациентов» (C).' },
        { q: 'Lücke 2', o: ['A', 'B', 'C', 'D'], a: 3, why: 'Следствие скрытой слабости (D).' },
        { q: 'Lücke 3', o: ['A', 'B', 'C', 'D'], a: 0, why: '«Deshalb» — решение проблемы наркоза (A). B — лишний.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Tiermedizinische Fachbegriffe', ts: 'Wortschatz · Fachsprache Tiermedizin, Fremdwortplural',
      task: 'Выберите правильную форму или значение.',
      text: [
        { t: 'Bei der Sektion zeigten sich Läsionen an mehreren Organen. Die Erreger waren resistent gegen gängige Antibiotika. Das Tier wurde prophylaktisch geimpft. Es handelt sich um eine Zoonose.', ru: 'При вскрытии обнаружились поражения нескольких органов. Возбудители были устойчивы к обычным антибиотикам. Животное привили профилактически. Речь идёт о зоонозе.' },
      ],
      q: [
        { q: 'eine Zoonose', o: ['eine Krankheit, die zwischen Tier und Mensch übertragen wird', 'ein Zoo-Besuch', 'eine Tierart', 'ein Impfstoff'], a: 0, why: 'Zoonose — болезнь, общая для животных и людей.' },
        { q: 'prophylaktisch', o: ['vorbeugend', 'nachträglich', 'heilend', 'schmerzhaft'], a: 0, why: 'Prophylaxe — профилактика.' },
        { q: 'die Sektion', o: ['die Untersuchung eines toten Tieres', 'eine Abteilung im Zoo', 'eine Operation', 'eine Impfung'], a: 0, why: 'Sektion — вскрытие.' },
        { q: 'ein Bakterium – viele ___', o: ['Bakterien', 'Bakteriums', 'Bakteria', 'Bakteriumen'], a: 0, why: '-um → -en.' },
      ] },
    { k: 'hoeren', title: 'Interview: Antibiotikaresistenzen im Stall', ts: 'Goethe C2 Hören, Teil 3 (Experteninterview)',
      task: 'Интервью с ветеринарным микробиологом. Выберите правильный ответ.',
      text: [
        { t: 'Moderatorin: Herr Dr. Keller, wie groß ist das Problem resistenter Keime in der Tierhaltung?', ru: 'Ведущая: Доктор Келлер, насколько велика проблема устойчивых микробов в животноводстве?' },
        { t: 'Keller: Es ist ernst, aber es gibt Fortschritte. Die Menge der in der Tiermedizin abgegebenen Antibiotika hat sich in Deutschland seit 2011 mehr als halbiert.', ru: 'Келлер: Она серьёзна, но есть прогресс. Количество антибиотиков, выдаваемых в ветеринарии, в Германии с 2011 года сократилось более чем вдвое.' },
        { t: 'Moderatorin: Woran liegt das?', ru: 'Ведущая: С чем это связано?' },
        { t: 'Keller: An strengeren Regeln und einer lückenlosen Dokumentation. Betriebe, die überdurchschnittlich viel verbrauchen, müssen einen Plan zur Reduktion vorlegen. Entscheidend ist aber die Haltung: Gesunde Tiere mit ausreichend Platz und Auslauf brauchen schlicht weniger Medikamente.', ru: 'Келлер: В более строгих правилах и полной документации. Хозяйства, которые расходуют больше среднего, обязаны представить план сокращения. Но решающее значение имеют условия содержания: здоровым животным с достаточным пространством и выгулом попросту нужно меньше лекарств.' },
        { t: 'Moderatorin: Und die sogenannten Reserveantibiotika?', ru: 'Ведущая: А так называемые резервные антибиотики?' },
        { t: 'Keller: Die sollten wir unbedingt der Humanmedizin vorbehalten. Dass sie in Ställen noch eingesetzt werden, halte ich für grob fahrlässig.', ru: 'Келлер: Их следует непременно оставить для медицины человека. То, что их ещё применяют в хлевах, я считаю грубой халатностью.' },
      ],
      q: [
        { q: 'Wie hat sich der Antibiotikaeinsatz entwickelt?', o: ['Er hat sich mehr als halbiert', 'Er hat sich verdoppelt', 'Er ist gleich geblieben'], a: 0, why: '«mehr als halbiert».' },
        { q: 'Was ist laut Keller entscheidend?', o: ['Die Haltungsbedingungen der Tiere', 'Neue Medikamente', 'Mehr Tierärzte'], a: 0, why: '«Entscheidend ist aber die Haltung».' },
        { q: 'Was hält er vom Einsatz von Reserveantibiotika im Stall?', o: ['Er hält ihn für fahrlässig', 'Er hält ihn für notwendig', 'Er hat keine Meinung'], a: 0, why: '«halte ich für grob fahrlässig».' },
      ] },
    { k: 'schreiben', title: 'Leserbrief: Haustiere in Mietwohnungen', ts: 'Goethe C2 Schreiben, Teil 2 (Leserbrief, ca. 350 Wörter)', words: 350,
      task: 'Напишите письмо в редакцию по статье «Darf der Vermieter Hunde verbieten?». Тезисы: (1) «Haustiere sind gut für die psychische Gesundheit.» (2) «Vermieter müssen ihr Eigentum schützen dürfen.» (3) «Wer ein Tier hält, trägt Verantwortung – nicht der Nachbar.»',
      points: ['ссылка на статью', 'тезис 1 с аргументом/примером', 'тезис 2 — понимание другой стороны', 'тезис 3 — ответственность', 'предложение решения', 'формулы письма'],
      model: [
        { t: 'Sehr geehrte Redaktion, Ihr Beitrag über Tierhaltung in Mietwohnungen hat mich zum Schreiben bewogen.', ru: 'Уважаемая редакция, ваша статья о содержании животных в съёмных квартирах побудила меня написать.' },
        { t: 'Dass Haustiere Einsamkeit lindern und Stress abbauen können, ist inzwischen gut belegt – gerade für ältere Menschen ist ein Hund oft der wichtigste Grund, täglich das Haus zu verlassen.', ru: 'То, что домашние животные могут смягчать одиночество и снижать стресс, уже хорошо доказано; именно для пожилых людей собака часто — главная причина ежедневно выходить из дома.' },
        { t: 'Gleichwohl kann ich die Sorgen der Vermieter nachvollziehen: Zerkratzte Böden und Lärm sind keine Kleinigkeit.', ru: 'Тем не менее я понимаю опасения арендодателей: поцарапанные полы и шум — не мелочь.' },
        { t: 'Ein pauschales Verbot schießt jedoch über das Ziel hinaus; nach geltender Rechtsprechung ist es ohnehin unwirksam.', ru: 'Однако огульный запрет — перебор; по действующей судебной практике он и так недействителен.' },
        { t: 'Sinnvoller wäre eine Einzelfallprüfung in Verbindung mit einer Haftpflichtversicherung, die Tierhalter nachweisen müssen.', ru: 'Разумнее была бы проверка в каждом отдельном случае в сочетании со страховкой ответственности, которую владельцы животных обязаны подтвердить.' },
        { t: 'Denn wer ein Tier hält, haftet für die Schäden – das ist nur recht und billig.', ru: 'Ведь кто держит животное, отвечает за ущерб — это вполне справедливо.' },
        { t: 'Mit freundlichen Grüßen', ru: 'С уважением' },
      ],
      why: 'Идиомы (über das Ziel hinausschießen, recht und billig), уступка (gleichwohl), юридическая формула (wer …, haftet), конкретное предложение.' },
  ],
});

_T('c2-11', {
  rm: [
    { de: 'Die Wortwahl verrät, dass der Autor …', ru: 'Выбор слов выдаёт, что автор…', f: 'анализ оценки' },
    { de: 'Was hier als … bezeichnet wird, ist im Grunde …', ru: 'То, что здесь называют…, по сути…', f: 'раскрыть эвфемизм' },
    { de: 'Man darf die Augen nicht davor verschließen, dass …', ru: 'Нельзя закрывать глаза на то, что…', f: 'призыв' },
    { de: 'Das Tierwohl muss gegen … abgewogen werden.', ru: 'Благополучие животных нужно соотнести с…', f: 'взвешивание' },
  ],
  tasks: [
    { k: 'lesen', title: 'Sachtext: Die Rückkehr des Wolfes', ts: 'Goethe C2 Lesen, Teil 2 (Hauptaussagen zuordnen)',
      task: 'Подберите утверждение к каждому абзацу. Одно утверждение лишнее.',
      text: [
        { t: '1) Mehr als hundert Jahre galt der Wolf in Deutschland als ausgerottet. Seit Beginn des Jahrtausends wandert er aus Polen wieder ein; inzwischen leben mehrere Hundert Rudel im Land.', ru: '1) Более ста лет волк в Германии считался истреблённым. С начала тысячелетия он снова приходит из Польши; сейчас в стране живут несколько сотен стай.' },
        { t: '2) Für Schäfer ist das eine erhebliche wirtschaftliche Belastung. Jedes Jahr werden Tausende Nutztiere gerissen; wolfssichere Zäune und Herdenschutzhunde sind kostspielig, und die Entschädigungen kommen oft mit monatelanger Verzögerung.', ru: '2) Для пастухов это серьёзная экономическая нагрузка. Каждый год волки задирают тысячи сельскохозяйственных животных; защищённые от волков заборы и сторожевые собаки стоят дорого, а компенсации часто приходят с многомесячной задержкой.' },
        { t: '3) Naturschützer betonen dagegen die ökologische Rolle des Raubtiers: Es reguliert Wildbestände und verhindert so, dass Rehe und Hirsche junge Bäume verbeißen.', ru: '3) Защитники природы, напротив, подчёркивают экологическую роль хищника: он регулирует численность дичи и тем самым не даёт косулям и оленям объедать молодые деревья.' },
        { t: '4) Die EU hat den Schutzstatus des Wolfes inzwischen gelockert. Ob „Problemwölfe“ künftig leichter abgeschossen werden dürfen, hängt nun von der Umsetzung in nationales Recht ab.', ru: '4) ЕС уже ослабил охранный статус волка. Можно ли будет в будущем легче отстреливать «проблемных волков», теперь зависит от переноса в национальное право.' },
        { t: 'Aussagen: A) Der Wolf erfüllt eine Funktion im Ökosystem. / B) Rechtliche Änderungen sind noch nicht abgeschlossen. / C) Wölfe greifen häufig Menschen an. / D) Der Wolf ist zurückgekehrt und verbreitet sich. / E) Weidetierhalter tragen hohe Kosten.', ru: 'Утверждения: A) Волк выполняет функцию в экосистеме. / B) Правовые изменения ещё не завершены. / C) Волки часто нападают на людей. / D) Волк вернулся и распространяется. / E) Владельцы пастбищного скота несут большие расходы.' },
      ],
      q: [
        { q: 'Abschnitt 1', o: ['A', 'B', 'C', 'D', 'E'], a: 3, why: 'Возвращение и распространение.' },
        { q: 'Abschnitt 2', o: ['A', 'B', 'C', 'D', 'E'], a: 4, why: 'Потери и расходы пастухов.' },
        { q: 'Abschnitt 3', o: ['A', 'B', 'C', 'D', 'E'], a: 0, why: 'Экологическая роль.' },
        { q: 'Abschnitt 4', o: ['A', 'B', 'C', 'D', 'E'], a: 1, why: '«hängt … von der Umsetzung … ab». C — в тексте нет.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Konnotation und Euphemismus', ts: 'Wortschatz · wertende Lexik',
      task: 'Определите оценку или скрытое значение слова.',
      text: [
        { t: 'Der Wolf wurde „entnommen“. Die Firma spricht von einer „Bestandsregulierung“. Gegner nennen die Anlage eine „Tierfabrik“. Der Minister lobte die „tierwohlgerechte Haltung“.', ru: 'Волка «изъяли». Фирма говорит о «регулировании поголовья». Противники называют предприятие «фабрикой животных». Министр похвалил «содержание с учётом благополучия животных».' },
      ],
      q: [
        { q: 'Der Wolf wurde „entnommen“ bedeutet:', o: ['Er wurde getötet (Euphemismus)', 'Er wurde gefangen und umgesiedelt', 'Er wurde geimpft', 'Er wurde gezählt'], a: 0, why: 'Официальный эвфемизм отстрела.' },
        { q: '„Tierfabrik“ ist …', o: ['stark abwertend', 'neutral', 'positiv', 'ein Fachbegriff'], a: 0, why: 'Животные как продукция — критическая оценка.' },
        { q: '„Bestandsregulierung“ klingt …', o: ['sachlich, verschleiernd', 'emotional, empört', 'umgangssprachlich', 'ironisch'], a: 0, why: 'Технический термин скрывает суть.' },
        { q: '„tierwohlgerecht“ hat eine … Konnotation.', o: ['positive', 'negative', 'neutrale', 'ironische'], a: 0, why: 'Позитивно, часто в рекламе и политике.' },
      ] },
    { k: 'hoeren', title: 'Kurzmeldungen: Tiergesundheit', ts: 'Goethe C2 Hören, Teil 1 (Ja/Nein)',
      task: 'Соответствует ли утверждение сообщению?',
      text: [
        { t: 'In einem Schweinebetrieb in Brandenburg ist die Afrikanische Schweinepest festgestellt worden. Für Menschen ist das Virus ungefährlich, für Haus- und Wildschweine verläuft die Infektion jedoch fast immer tödlich.', ru: 'На свиноферме в Бранденбурге обнаружена африканская чума свиней. Для людей вирус безопасен, но у домашних и диких свиней инфекция почти всегда смертельна.' },
        { t: 'Das Friedrich-Loeffler-Institut warnt vor einer Ausbreitung der Blauzungenkrankheit. Übertragen wird sie von Mücken; eine Impfung für Rinder und Schafe steht zur Verfügung.', ru: 'Институт Фридриха Лёффлера предупреждает о распространении болезни синего языка. Её переносят комары; для коров и овец есть вакцина.' },
        { t: 'Ab dem kommenden Jahr müssen alle Hunde in Niedersachsen gechippt und registriert sein. Tierschutzverbände begrüßen die Regelung, weil entlaufene Tiere so schneller zu ihren Haltern zurückfinden.', ru: 'Со следующего года все собаки в Нижней Саксонии должны быть чипированы и зарегистрированы. Зоозащитные союзы приветствуют правило, так как сбежавшие животные быстрее найдут владельцев.' },
      ],
      q: [
        { q: 'Die Schweinepest ist für Menschen gefährlich.', o: ['Ja', 'Nein'], a: 1, why: '«Für Menschen ist das Virus ungefährlich».' },
        { q: 'Die Blauzungenkrankheit wird durch Insekten übertragen.', o: ['Ja', 'Nein'], a: 0, why: '«von Mücken».' },
        { q: 'Gegen die Blauzungenkrankheit gibt es noch keinen Impfstoff.', o: ['Ja', 'Nein'], a: 1, why: '«eine Impfung … steht zur Verfügung».' },
        { q: 'Tierschützer lehnen die Chip-Pflicht ab.', o: ['Ja', 'Nein'], a: 1, why: '«begrüßen die Regelung».' },
      ] },
    { k: 'sprechen', title: 'Vortrag: Tierversuche in der Forschung', ts: 'Goethe C2 Sprechen, Teil 1 (Vortrag, ca. 5 Minuten)',
      task: 'Доклад на 5 минут: «Sind Tierversuche ethisch vertretbar?» Взвесьте позиции (медицинский прогресс, страдания животных, альтернативные методы, принцип 3R) и выразите свою позицию. Следите за оценочной лексикой.',
      cards: ['medizinischer Fortschritt', 'Leid der Tiere', 'Zellkulturen', '3R-Prinzip: vermeiden, verringern, verbessern'],
      model: [
        { t: 'Kaum ein Thema wird so emotional diskutiert wie Tierversuche – und schon die Begriffe sind umkämpft: Die einen sprechen von „Versuchstieren“, die anderen von „Opfern“.', ru: 'Едва ли какая-то тема обсуждается так эмоционально, как опыты на животных, — и уже понятия спорны: одни говорят о «подопытных животных», другие — о «жертвах».' },
        { t: 'Unbestritten ist, dass viele Medikamente ohne Tierversuche nicht entwickelt worden wären.', ru: 'Бесспорно, что многие лекарства без опытов на животных не были бы созданы.' },
        { t: 'Ebenso unbestritten ist jedoch, dass Tiere dabei Schmerzen und Angst erleiden.', ru: 'Но столь же бесспорно, что животные при этом испытывают боль и страх.' },
        { t: 'Das sogenannte 3R-Prinzip versucht, beides abzuwägen: Versuche sollen vermieden, verringert und verbessert werden.', ru: 'Так называемый принцип 3R пытается взвесить и то и другое: опыты нужно избегать, сокращать и улучшать.' },
        { t: 'Moderne Alternativen wie Zellkulturen oder Organchips machen große Fortschritte, können den lebenden Organismus aber noch nicht vollständig ersetzen.', ru: 'Современные альтернативы, например клеточные культуры или органы-на-чипе, делают большие успехи, но пока не могут полностью заменить живой организм.' },
        { t: 'Meine Position lautet daher: Tierversuche sind nur als letztes Mittel vertretbar – und der Staat sollte die Forschung an Alternativen deutlich stärker fördern.', ru: 'Поэтому моя позиция: опыты на животных допустимы лишь как крайнее средство, а государство должно значительно сильнее поддерживать исследования альтернатив.' },
      ] },
  ],
});

_T('c2-12', {
  rm: [
    { de: 'In Österreich sagt man dazu …', ru: 'В Австрии это называют…', f: 'вариант' },
    { de: 'Das ist eher umgangssprachlich / regional gefärbt.', ru: 'Это скорее разговорное / регионально окрашенное.', f: 'оценка регистра' },
    { de: 'Wie bitte? Könnten Sie das noch einmal sagen? Ich bin mit dem Dialekt nicht vertraut.', ru: 'Простите? Не могли бы вы повторить? Я не знакома с диалектом.', f: 'переспросить' },
    { de: 'Beide Formen sind standardsprachlich korrekt.', ru: 'Обе формы правильны с точки зрения стандарта.', f: 'плюрицентризм' },
  ],
  tasks: [
    { k: 'lesen', title: 'Schnell finden: Sprachangebote in Wien, Zürich und Berlin', ts: 'Goethe C2 Lesen, Teil 4 (selektives Lesen)',
      task: 'В каком тексте (A–D) есть информация?',
      text: [
        { t: 'A) Wienerisch für Zuagraste: Sie verstehen beim Heurigen nur Bahnhof? In sechs Abenden lernen Sie die wichtigsten Ausdrücke – mit Verkostung. Kein Vorwissen nötig.', ru: 'A) Венский для приезжих: в винном погребке ничего не понимаете? За шесть вечеров выучите важнейшие выражения — с дегустацией. Предварительные знания не нужны.' },
        { t: 'B) Schweizerdeutsch verstehen (Niveau C1–C2): Hörtraining mit Radiobeiträgen aus verschiedenen Kantonen. Einstufungstest erforderlich. Kursort: Zürich und online.', ru: 'B) Понимать швейцарский немецкий (C1–C2): тренировка аудирования по радиопередачам из разных кантонов. Нужен тест на уровень. Место: Цюрих и онлайн.' },
        { t: 'C) Berliner Schnauze – Stadtführung mit Sprachwitz: Auf einem zweistündigen Spaziergang erfahren Sie, warum der Berliner „icke“ sagt. Treffpunkt: Alexanderplatz, Teilnahme kostenlos, Spende erwünscht.', ru: 'C) Берлинская острота — экскурсия с языковым юмором: за двухчасовую прогулку узнаете, почему берлинец говорит «icke». Встреча: Александерплац, участие бесплатно, пожертвование приветствуется.' },
        { t: 'D) Österreichisches Deutsch im Beruf: Für Fachkräfte, die in Österreich arbeiten wollen. Schwerpunkte: Amtssprache, Fachbegriffe im Gesundheitswesen, Telefonieren. Förderung durch das Arbeitsmarktservice möglich.', ru: 'D) Австрийский немецкий для работы: для специалистов, желающих работать в Австрии. Акценты: официальный язык, термины здравоохранения, телефонные разговоры. Возможна поддержка службы занятости.' },
      ],
      q: [
        { q: 'Man muss vorher sein Niveau testen lassen.', o: ['A', 'B', 'C', 'D'], a: 1, why: '«Einstufungstest erforderlich».' },
        { q: 'Das Angebot kostet nichts.', o: ['A', 'B', 'C', 'D'], a: 2, why: '«Teilnahme kostenlos».' },
        { q: 'Es gibt finanzielle Unterstützung vom Staat.', o: ['A', 'B', 'C', 'D'], a: 3, why: '«Förderung durch das Arbeitsmarktservice».' },
        { q: 'Das Angebot kann man auch von zu Hause nutzen.', o: ['A', 'B', 'C', 'D'], a: 1, why: '«Zürich und online».' },
        { q: 'Zum Kurs gehört etwas zu trinken.', o: ['A', 'B', 'C', 'D'], a: 0, why: '«mit Verkostung».' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Varianten und Umgangssprache', ts: 'Wortschatz · Varietäten des Deutschen',
      task: 'Что означает слово или выражение?',
      text: [
        { t: 'Ich verstehe nur Bahnhof. Er hat die Matura bestanden. Nimm das Velo! Das Spital ist gleich um die Ecke. Wir gehen zum Heurigen. Das ist mir wurscht.', ru: 'Я ничего не понимаю. Он сдал выпускные экзамены. Возьми велосипед! Больница сразу за углом. Мы идём в винный погребок. Мне всё равно.' },
      ],
      q: [
        { q: '„Ich verstehe nur Bahnhof.“', o: ['Ich verstehe gar nichts.', 'Ich bin am Bahnhof.', 'Ich verstehe alles.', 'Ich fahre weg.'], a: 0, why: 'Идиома.' },
        { q: '„das Spital“ (AT/CH)', o: ['das Krankenhaus', 'der Spielplatz', 'die Schule', 'das Rathaus'], a: 0, why: 'Spital — больница.' },
        { q: '„der Heurige“ (AT)', o: ['ein Weinlokal mit neuem Wein', 'ein Bauer', 'ein Festtag', 'ein Gericht'], a: 0, why: 'Венский винный погребок.' },
        { q: '„Das ist mir wurscht.“', o: ['Das ist mir egal. (umgangssprachlich)', 'Ich habe Hunger.', 'Das ist schlecht.', 'Das gefällt mir sehr.'], a: 0, why: 'Разговорное «всё равно».' },
      ] },
    { k: 'hoeren', title: 'Gespräch: Gehört der Dialekt in die Schule?', ts: 'Goethe C2 Hören, Teil 2 (A, B oder beide?)',
      task: 'Разговор учительницы из Баварии (A, Resi) и учителя из Гамбурга (B, Lars). Кто так считает?',
      text: [
        { t: 'Resi: Bei uns reden viele Kinder daheim Bairisch. Wenn ich ihnen das in der Schule konsequent abgewöhne, nehme ich ihnen ein Stück Heimat und Identität.', ru: 'Рези: У нас многие дети дома говорят по-баварски. Если я буду последовательно отучать их от этого в школе, я отниму у них частичку родины и идентичности.' },
        { t: 'Lars: Verstehe ich. Trotzdem müssen sie am Ende ein Bewerbungsgespräch auf Hochdeutsch führen können.', ru: 'Ларс: Понимаю. И всё же в итоге они должны уметь провести собеседование на литературном языке.' },
        { t: 'Resi: Natürlich, da sind wir uns einig. Aber Sprachwissenschaftler gehen davon aus, dass Kinder, die mühelos zwischen Dialekt und Standard wechseln, sprachlich sogar flexibler sind.', ru: 'Рези: Конечно, тут мы согласны. Но лингвисты исходят из того, что дети, которые легко переключаются между диалектом и литературным языком, даже более гибки в языковом отношении.' },
        { t: 'Lars: Das halte ich für übertrieben. Ich beobachte eher, dass Dialektsprecher in Norddeutschland belächelt und mitunter sogar für weniger kompetent gehalten werden.', ru: 'Ларс: Я считаю это преувеличением. Я скорее наблюдаю, что над носителями диалекта в Северной Германии посмеиваются, а иногда даже считают их менее компетентными.' },
        { t: 'Resi: Das ist leider wahr. Genau deshalb sollte die Schule Dialekte wertschätzen, statt sie zu verbieten und damit Vorurteile zu zementieren.', ru: 'Рези: К сожалению, это правда. Именно поэтому школа должна ценить диалекты, а не запрещать их и тем самым цементировать предрассудки.' },
      ],
      q: [
        { q: 'Schüler müssen Hochdeutsch beherrschen.', o: ['nur Resi', 'nur Lars', 'beide'], a: 2, why: 'Рези: «da sind wir uns einig».' },
        { q: 'Dialektsprecher sind sprachlich flexibler.', o: ['nur Resi', 'nur Lars', 'beide'], a: 0, why: 'Ларс: «übertrieben».' },
        { q: 'Dialektsprecher werden manchmal belächelt.', o: ['nur Resi', 'nur Lars', 'beide'], a: 2, why: 'Рези: «Das ist leider wahr».' },
        { q: 'Die Schule sollte Dialekte wertschätzen.', o: ['nur Resi', 'nur Lars', 'beide'], a: 0, why: 'Только Рези.' },
      ] },
    { k: 'schreiben', title: 'Umformulieren: Kurzreferat „Deutsch als plurizentrische Sprache“', ts: 'Goethe C2 Schreiben, Teil 1',
      task: 'Перепишите с данным словом, не меняя смысла. 1) Viele Deutsche halten österreichische Wörter für Fehler. (BETRACHTEN) 2) Obwohl die Varianten gleichberechtigt sind, gilt das deutsche Deutsch oft als Maßstab. (ZWAR) 3) Man kann Schweizer Texte am fehlenden ß erkennen. (ERKENNBAR) 4) Weil die Medien grenzüberschreitend sind, gleichen sich die Varianten an. (AUFGRUND) 5) Es ist nicht nötig, alle Dialekte zu verstehen. (BRAUCHT)',
      points: ['смысл', 'данное слово без изменений', 'грамматика', 'регистр реферата'],
      model: [
        { t: '1) Viele Deutsche betrachten österreichische Wörter als Fehler.', ru: '1) Многие немцы считают австрийские слова ошибками.' },
        { t: '2) Die Varianten sind zwar gleichberechtigt, doch gilt das deutsche Deutsch oft als Maßstab.', ru: '2) Варианты хотя и равноправны, но немецкий из Германии часто считается эталоном.' },
        { t: '3) Schweizer Texte sind am fehlenden ß erkennbar.', ru: '3) Швейцарские тексты узнаваемы по отсутствию ß.' },
        { t: '4) Aufgrund grenzüberschreitender Medien gleichen sich die Varianten an.', ru: '4) Благодаря трансграничным СМИ варианты сближаются.' },
        { t: '5) Man braucht nicht alle Dialekte zu verstehen.', ru: '5) Не обязательно понимать все диалекты.' },
      ],
      why: 'halten für → betrachten als; obwohl → zwar … doch; können + Passiv → -bar; weil → aufgrund + Genitiv; nicht müssen → nicht brauchen zu.' },
  ],
});

_T('c2-13', {
  rm: [
    { de: 'Der Roman besticht durch …', ru: 'Роман подкупает…', f: 'похвала' },
    { de: 'Nicht ganz überzeugend ist …', ru: 'Не совсем убедительно…', f: 'мягкая критика (литота)' },
    { de: 'Die Autorin bedient sich … (+ Genitiv)', ru: 'Автор пользуется…', f: 'анализ приёмов' },
    { de: 'Wer …, dem sei dieses Buch empfohlen.', ru: 'Тому, кто…, рекомендуется эта книга.', f: 'рекомендация' },
  ],
  tasks: [
    { k: 'lesen', title: 'Essay: Lesen wir noch?', ts: 'Goethe C2 Lesen, Teil 1',
      task: 'Прочитайте эссе и выберите ответ, передающий содержание и позицию автора.',
      text: [
        { t: 'Alle paar Jahre wird das Ende des Lesens ausgerufen – zuletzt angesichts kurzer Videos, die unsere ohnehin strapazierte Aufmerksamkeit in Sekundenhäppchen zerlegen.', ru: 'Каждые несколько лет провозглашают конец чтения — в последний раз в связи с короткими видео, которые дробят наше и без того истощённое внимание на секундные кусочки.' },
        { t: 'Die Zahlen scheinen den Kulturpessimisten recht zu geben: Der Anteil der Menschen, die regelmäßig Bücher zur Hand nehmen, sinkt seit Jahren kontinuierlich.', ru: 'Цифры, похоже, подтверждают правоту культурных пессимистов: доля людей, регулярно берущих в руки книги, уже много лет неуклонно снижается.' },
        { t: 'Doch gelesen wird heute mehr denn je – nur eben anders: Nachrichten, Chats, Forenbeiträge.', ru: 'Однако читают сегодня больше, чем когда-либо, — только иначе: новости, чаты, сообщения на форумах.' },
        { t: 'Was dabei verloren zu gehen droht, ist nicht das Lesen an sich, sondern das tiefe Lesen: die Fähigkeit, sich über Stunden einem komplexen Text zu überlassen, Widersprüche auszuhalten und zwischen den Zeilen zu lesen.', ru: 'Под угрозой утраты не чтение как таковое, а глубокое чтение: способность часами отдаваться сложному тексту, выдерживать противоречия и читать между строк.' },
        { t: 'Gerade diese Fähigkeit aber ist für eine Demokratie unverzichtbar, in der man fremde Perspektiven nachvollziehen und unbequeme Argumente abwägen muss.', ru: 'Но именно эта способность незаменима для демократии, в которой нужно понимать чужие точки зрения и взвешивать неудобные аргументы.' },
        { t: 'Der Roman ist daher kein Luxusgut, sondern – man verzeihe das Pathos – eine Schule der Empathie.', ru: 'Поэтому роман — не предмет роскоши, а — простите за пафос — школа эмпатии.' },
      ],
      q: [
        { q: 'Was sagt der Autor über die Menge des Lesens?', o: ['Es wird mehr gelesen, aber anders', 'Es wird weniger gelesen als früher', 'Niemand liest mehr', 'Nur Ältere lesen'], a: 0, why: '«gelesen wird heute mehr denn je – nur eben anders».' },
        { q: 'Was droht laut Autor verloren zu gehen?', o: ['Die Fähigkeit zum tiefen, konzentrierten Lesen', 'Das Interesse an Nachrichten', 'Das Schreiben mit der Hand', 'Die Bibliotheken'], a: 0, why: '«das tiefe Lesen».' },
        { q: 'Warum ist tiefes Lesen für die Demokratie wichtig?', o: ['Man lernt, fremde Perspektiven nachzuvollziehen', 'Bücher sind billig', 'Politiker schreiben Bücher', 'Es fördert die Wahlbeteiligung direkt'], a: 0, why: '«fremde Perspektiven nachvollziehen».' },
        { q: 'Was zeigt die Bemerkung „man verzeihe das Pathos“?', o: ['Der Autor ist sich bewusst, dass seine Formulierung feierlich ist', 'Der Autor entschuldigt sich für einen Fehler', 'Der Autor lehnt Romane ab', 'Der Autor zitiert einen Dichter'], a: 0, why: 'Konjunktiv I + метакомментарий о стиле.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Sprache der Literaturkritik', ts: 'Wortschatz · Rezension, Stilmittel, Idiomatik',
      task: 'Что значит выражение рецензента?',
      text: [
        { t: 'Der Plot ist vorhersehbar. Die Figuren bleiben eindimensional. Die Sprache ist schnörkellos. Das Buch hat mich nicht vom Hocker gerissen. Ein Lesevergnügen der Extraklasse!', ru: 'Сюжет предсказуем. Персонажи остаются одномерными. Язык без прикрас. Книга меня не сбила с ног. Удовольствие от чтения высшего класса!' },
      ],
      q: [
        { q: '„eindimensional“ (über Figuren)', o: ['ohne Tiefe, schablonenhaft', 'sehr komplex', 'historisch', 'lustig'], a: 0, why: 'Одномерные — плоские персонажи.' },
        { q: '„schnörkellos“', o: ['schlicht, ohne Verzierungen', 'fehlerhaft', 'altmodisch', 'unverständlich'], a: 0, why: 'Schnörkel — завиток.' },
        { q: '„hat mich nicht vom Hocker gerissen“', o: ['hat mich nicht begeistert', 'hat mich wütend gemacht', 'war zu lang', 'hat mich überrascht'], a: 0, why: 'Идиома: не впечатлило.' },
        { q: '„vorhersehbar“', o: ['man ahnt das Ende früh', 'spannend', 'unlogisch', 'kurz'], a: 0, why: 'vorher + sehen + -bar.' },
      ] },
    { k: 'hoeren', title: 'Interview: Die Kunst des Übersetzens', ts: 'Goethe C2 Hören, Teil 3 (Experteninterview)',
      task: 'Интервью с литературной переводчицей. Выберите правильный ответ.',
      text: [
        { t: 'Moderator: Frau Sommer, Sie übertragen seit zwanzig Jahren Romane aus dem Russischen ins Deutsche. Was ist dabei am schwierigsten?', ru: 'Ведущий: Госпожа Зоммер, вы уже двадцать лет переводите романы с русского на немецкий. Что в этом самое трудное?' },
        { t: 'Sommer: Nicht die Wörter, sondern der Ton. Ironie zum Beispiel funktioniert oft über feine Andeutungen, die im Deutschen wirkungslos verpuffen, wenn man wörtlich übersetzt.', ru: 'Зоммер: Не слова, а тон. Ирония, например, часто строится на тонких намёках, которые в немецком бесследно пропадают, если переводить дословно.' },
        { t: 'Moderator: Und wie lösen Sie dieses Dilemma in der Praxis?', ru: 'Ведущий: И как вы решаете эту дилемму на практике?' },
        { t: 'Sommer: Manchmal muss ich mich vom Original entfernen, um ihm treu zu bleiben. Das klingt paradox, ist aber der Kern unseres Berufs: Es geht um die Wirkung, nicht um den Buchstaben.', ru: 'Зоммер: Иногда мне приходится отходить от оригинала, чтобы остаться ему верной. Звучит парадоксально, но это суть нашей профессии: важен эффект, а не буква.' },
        { t: 'Moderator: Droht Übersetzerinnen und Übersetzern angesichts künstlicher Intelligenz nicht über kurz oder lang die Verdrängung?', ru: 'Ведущий: Не грозит ли переводчикам рано или поздно вытеснение искусственным интеллектом?' },
        { t: 'Sommer: Bei Gebrauchstexten zum Teil schon. In der Literatur sehe ich das nicht – noch nicht. Maschinen sind gut im Wahrscheinlichen; Literatur lebt aber gerade vom Unwahrscheinlichen, vom kalkulierten Regelbruch.', ru: 'Зоммер: В прикладных текстах — отчасти уже да. В литературе я этого не вижу — пока не вижу. Машины сильны в вероятном, а литература живёт как раз невероятным, продуманным нарушением правил.' },
      ],
      q: [
        { q: 'Was ist laut Frau Sommer am schwierigsten?', o: ['den Ton, z. B. Ironie, zu treffen', 'einzelne Wörter zu finden', 'die Grammatik'], a: 0, why: '«Nicht die Wörter, sondern der Ton».' },
        { q: 'Was meint sie mit „mich vom Original entfernen, um ihm treu zu bleiben“?', o: ['Freier übersetzen, um die Wirkung zu erhalten', 'Das Original kürzen', 'Eigene Kapitel hinzufügen'], a: 0, why: 'Верность эффекту, а не букве.' },
        { q: 'Wie schätzt sie KI ein?', o: ['Für Gebrauchstexte teilweise, für Literatur noch nicht geeignet', 'KI hat Übersetzer bereits ersetzt', 'KI ist völlig nutzlos'], a: 0, why: '«Bei Gebrauchstexten zum Teil schon … Literatur … noch nicht».' },
      ] },
    { k: 'schreiben', title: 'Buchbesprechung: Ein Buch, das Sie geprägt hat', ts: 'Goethe C2 Schreiben, Teil 2 (Buchbesprechung, ca. 350 Wörter)', words: 350,
      task: 'Напишите рецензию (~350 слов) на роман, который вы читали (на любом языке). Кратко изложите содержание без раскрытия финала, проанализируйте язык, перспективу и приёмы, оцените сильные и слабые стороны и дайте рекомендацию.',
      points: ['автор, название, жанр', 'краткое содержание без спойлера', 'анализ: перспектива, язык, приёмы', 'сильные стороны', 'слабые стороны (смягчённо)', 'рекомендация: кому'],
      model: [
        { t: 'In ihrem Debütroman „Die Brücke“ erzählt die Autorin von einem Sommer, der das Leben zweier Schwestern für immer verändert.', ru: 'В своём дебютном романе «Мост» автор рассказывает о лете, навсегда изменившем жизнь двух сестёр.' },
        { t: 'Ohne zu viel zu verraten: Ein Unfall, über den in der Familie nie gesprochen wird, steht im Zentrum der Handlung.', ru: 'Не раскрывая слишком многого: в центре сюжета — несчастный случай, о котором в семье никогда не говорят.' },
        { t: 'Die Autorin bedient sich einer wechselnden Erzählperspektive; vor allem die Passagen in erlebter Rede gewähren tiefe Einblicke in die Gedankenwelt der jüngeren Schwester.', ru: 'Автор использует сменяющуюся перспективу; особенно отрывки в несобственно-прямой речи дают глубокий взгляд в мир мыслей младшей сестры.' },
        { t: 'Die Sprache ist schnörkellos, doch gerade dadurch entfalten einzelne Bilder eine enorme Wirkung.', ru: 'Язык без прикрас, но именно поэтому отдельные образы производят огромное впечатление.' },
        { t: 'Nicht ganz überzeugend ist das letzte Drittel, in dem sich die Ereignisse überstürzen.', ru: 'Не вполне убедительна последняя треть, где события развиваются слишком стремительно.' },
        { t: 'Wer jedoch Familienromane mit psychologischem Tiefgang schätzt, dem sei dieses Buch wärmstens empfohlen.', ru: 'Тому же, кто ценит семейные романы с психологической глубиной, эта книга настоятельно рекомендуется.' },
      ],
      why: 'Структура рецензии: содержание без финала → анализ приёмов (erlebte Rede, Perspektive) → оценка с литотой → рекомендация с Konj. I.' },
  ],
});

_T('c2-14', {
  rm: [
    { de: 'Anders formuliert: …', ru: 'Иначе говоря: …', f: 'переформулировать' },
    { de: 'Um Missverständnissen vorzubeugen: …', ru: 'Чтобы избежать недоразумений: …', f: 'устранить двусмысленность' },
    { de: 'Genauer gesagt …', ru: 'Точнее говоря…', f: 'уточнить' },
    { de: 'Damit will ich nicht sagen, dass …, sondern …', ru: 'Этим я не хочу сказать, что…, а…', f: 'нюансировать' },
  ],
  tasks: [
    { k: 'lesen', title: 'Reportage: Leichte Sprache im Amt', ts: 'Goethe C2 Lesen, Teil 3 (Textstruktur)',
      task: 'Какой абзац (A–D) подходит в пропуск?',
      text: [
        { t: 'Im Büro für Leichte Sprache in Bremen liegt ein Bescheid des Jobcenters auf dem Tisch. Zwei Seiten, 41 Sätze, der längste umfasst 58 Wörter und drei Verweise auf Paragrafen. [Lücke 1]', ru: 'В бюро «лёгкого языка» в Бремене на столе лежит решение центра занятости. Две страницы, 41 предложение, самое длинное — 58 слов и три ссылки на параграфы. [Пропуск 1]' },
        { t: 'Die Prüfgruppe besteht aus Menschen mit Lernschwierigkeiten. Sie lesen jeden Satz laut und signalisieren unmittelbar, an welcher Stelle sie den Faden verlieren. [Lücke 2]', ru: 'Проверочная группа состоит из людей с трудностями в обучении. Они читают каждое предложение вслух и сразу сигнализируют, в каком месте теряют нить. [Пропуск 2]' },
        { t: 'Kritiker aus Wissenschaft und Feuilleton werfen der Leichten Sprache vor, sie vereinfache bis zur Verfälschung und bevormunde ihre Leserschaft. [Lücke 3]', ru: 'Критики из науки и литературной журналистики упрекают «лёгкий язык» в том, что он упрощает до искажения и опекает своих читателей. [Пропуск 3]' },
        { t: 'Abschnitte: A) Am Ende ist aus „Ihre Mitwirkungspflicht gemäß § 60 SGB I“ geworden: „Sie müssen uns helfen. Sie müssen uns Papiere schicken.“ / B) Die Übersetzerinnen zerlegen den Text in seine Bestandteile: ein Gedanke pro Satz, keine Fremdwörter, keine Verneinungen, wo es sich vermeiden lässt. / C) Die Leiterin widerspricht entschieden: Es gehe nicht um einen Ersatz des Originals, sondern um ein ergänzendes Angebot – rechtlich verbindlich bleibe ausschließlich der ursprüngliche Bescheid. / D) Bremen hat rund 570.000 Einwohner.', ru: 'Абзацы: A) В итоге «Ваша обязанность содействия согласно § 60 SGB I» превратилась в: «Вы должны нам помочь. Вы должны прислать нам бумаги». / B) Переводчицы разбирают текст на составные части: одна мысль в предложении, никаких иностранных слов, никаких отрицаний, где без них можно обойтись. / C) Руководительница решительно возражает: речь идёт не о замене оригинала, а о дополнительном предложении — юридически обязательным остаётся только исходное решение. / D) В Бремене около 570 000 жителей.' },
      ],
      q: [
        { q: 'Lücke 1', o: ['A', 'B', 'C', 'D'], a: 1, why: 'После описания сложного письма — работа переводчиц (B).' },
        { q: 'Lücke 2', o: ['A', 'B', 'C', 'D'], a: 0, why: 'Результат проверки и переработки (A).' },
        { q: 'Lücke 3', o: ['A', 'B', 'C', 'D'], a: 2, why: 'Ответ на критику (C). D — лишний.' },
      ] },
    { k: 'lesen', title: 'Wortschatz im Kontext: Paronyme und Register', ts: 'Wortschatz · Bedeutungsnuancen',
      task: 'Выберите слово, которое точно подходит.',
      text: [
        { t: 'Das Verfahren ist schnell und billig, also sehr ___. Er ist ___ verreist, denn sein Briefkasten quillt über. Ihr Verhalten war ___ – sie ist doch schon 30! Der Pfarrer trägt ___ Kleidung.', ru: 'Процесс быстрый и дешёвый, то есть очень экономичный. Он, по-видимому, уехал: его почтовый ящик переполнен. Её поведение было ребяческим — ей же уже 30! Священник носит церковную одежду.' },
      ],
      q: [
        { q: 'schnell und billig → sehr ___', o: ['effizient', 'effektiv', 'affektiert', 'effektvoll'], a: 0, why: 'Соотношение затрат и результата.' },
        { q: 'Er ist ___ verreist.', o: ['anscheinend', 'scheinbar', 'scheinheilig', 'erscheinend'], a: 0, why: 'Предположение по признакам.' },
        { q: 'Ihr Verhalten war ___.', o: ['kindisch', 'kindlich', 'kinderfreundlich', 'kindgerecht'], a: 0, why: 'Неодобрение у взрослого.' },
        { q: 'Der Pfarrer trägt ___ Kleidung.', o: ['geistliche', 'geistige', 'geistreiche', 'begeisterte'], a: 0, why: 'geistlich — церковный.' },
      ] },
    { k: 'hoeren', title: 'Kurzmeldungen: Sprache und Gesellschaft', ts: 'Goethe C2 Hören, Teil 1 (Ja/Nein)',
      task: 'Соответствует ли утверждение сообщению?',
      text: [
        { t: 'Der Rat für deutsche Rechtschreibung hat sich erneut gegen die Aufnahme von Sonderzeichen wie dem Genderstern in das amtliche Regelwerk ausgesprochen. Die Entwicklung werde aber weiter beobachtet.', ru: 'Совет по немецкой орфографии вновь высказался против включения спецзнаков вроде гендерной звёздочки в официальный свод правил. Развитие, однако, будет и дальше наблюдаться.' },
        { t: 'Laut einer Umfrage des Instituts für Deutsche Sprache halten zwei Drittel der Befragten Anglizismen im Alltag für unproblematisch; im Behördenkontakt wünschen sich jedoch die meisten deutsche Begriffe.', ru: 'По опросу Института немецкого языка, две трети опрошенных считают англицизмы в быту безобидными; но в общении с ведомствами большинство хотели бы немецких терминов.' },
        { t: 'Das „Wort des Jahres“ wird traditionell im Dezember von der Gesellschaft für deutsche Sprache gekürt. Es soll nicht das häufigste, sondern das für das Jahr prägendste Wort sein.', ru: '«Слово года» традиционно в декабре выбирает Общество немецкого языка. Это должно быть не самое частое, а самое характерное для года слово.' },
      ],
      q: [
        { q: 'Der Genderstern wurde offiziell in die Rechtschreibung aufgenommen.', o: ['Ja', 'Nein'], a: 1, why: '«gegen die Aufnahme … ausgesprochen».' },
        { q: 'Die meisten Befragten wollen bei Behörden deutsche Begriffe.', o: ['Ja', 'Nein'], a: 0, why: '«wünschen sich jedoch die meisten deutsche Begriffe».' },
        { q: 'Zwei Drittel lehnen Anglizismen ab.', o: ['Ja', 'Nein'], a: 1, why: 'Наоборот, считают безобидными.' },
        { q: 'Das Wort des Jahres ist das am häufigsten verwendete Wort.', o: ['Ja', 'Nein'], a: 1, why: '«nicht das häufigste, sondern das … prägendste».' },
      ] },
    { k: 'sprechen', title: 'Diskussion: Braucht Deutsch Schutz vor Anglizismen?', ts: 'Goethe C2 Sprechen, Teil 2 (Diskussion)',
      task: 'Обсудите с экзаменатором тезис: «Der Staat sollte Anglizismen in Behörden und Werbung begrenzen.» Отстаивайте позицию, уточняйте, устраняйте недоразумения, реагируйте на возражения.',
      cards: ['Verständlichkeit', 'Sprachwandel', 'ältere Menschen', 'Internationalität', 'Sprachpolitik in Frankreich'],
      model: [
        { t: 'Prüfer: Viele Menschen verstehen Wörter wie „Service Point“ oder „Upgrade“ nicht. Muss der Staat da nicht eingreifen?', ru: 'Экзаменатор: Многие не понимают слов вроде «Service Point» или «Upgrade». Разве государство не должно вмешаться?' },
        { t: 'Kandidatin: Um Missverständnissen vorzubeugen: Ich bin nicht gegen Anglizismen an sich. Sprache hat schon immer Wörter aus anderen Sprachen übernommen.', ru: 'Кандидат: Чтобы избежать недоразумений: я не против англицизмов как таковых. Язык всегда заимствовал слова из других языков.' },
        { t: 'Kandidatin: Bei Behörden sieht es allerdings anders aus. Wer auf staatliche Leistungen angewiesen ist, muss verstehen können, was von ihm verlangt wird.', ru: 'Кандидат: Однако с ведомствами дело обстоит иначе. Кто зависит от государственных услуг, должен понимать, что от него требуют.' },
        { t: 'Prüfer: Und in der Werbung? Frankreich hat ja strenge Quoten.', ru: 'Экзаменатор: А в рекламе? Во Франции ведь строгие квоты.' },
        { t: 'Kandidatin: Das halte ich für überzogen. Werbung ist ein Spiel mit Sprache; ein Verbot würde vermutlich wenig bewirken und eher belächelt werden, zumal sich Sprachgebrauch kaum per Dekret steuern lässt.', ru: 'Кандидат: Это я считаю чрезмерным. Реклама — игра с языком; запрет, вероятно, мало что дал бы и скорее вызвал бы насмешки, тем более что языковой практикой вряд ли можно управлять указами.' },
        { t: 'Kandidatin: Genauer gesagt plädiere ich für Verständlichkeit, nicht für Sprachreinheit: Verbindliche Regeln für Behörden ja, Vorschriften für Werbung nein.', ru: 'Кандидат: Точнее говоря, я выступаю за понятность, а не за чистоту языка: обязательные правила для ведомств — да, предписания для рекламы — нет.' },
      ] },
  ],
});
