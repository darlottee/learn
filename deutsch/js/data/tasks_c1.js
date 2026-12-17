/* =====================================================================
   KLAR — C1: задания в формате экзаменов и Redemittel.
   Goethe-Zertifikat C1: Leseverstehen 1 (Zusammenfassung ergänzen), 2 (Informationen aus mehreren Texten), 3 (Lückentext);
   Hörverstehen 1 (Notizen), 2 (Hauptaussagen); Schriftlicher Ausdruck 1 (Text zu einem Thema, ca. 200 Wörter),
   2 (informell → formell); Mündlicher Ausdruck 1 (Vortrag), 2 (Diskussion).
   TestDaF (TDN 4–5): Grafik, Argumentation, Vorlesung, Stellungnahme. Профессиональные темы — DVV C1 Beruf.
   Все тексты оригинальные.
   ===================================================================== */

_T('c1-1', {
  rm: [
    { de: 'In der vorliegenden Arbeit wird untersucht, inwiefern …', ru: 'В настоящей работе исследуется, в какой мере…', f: 'введение научной работы' },
    { de: 'Es ist davon auszugehen, dass …', ru: 'Следует исходить из того, что…', f: 'осторожное утверждение' },
    { de: 'Die Befunde legen nahe, dass …', ru: 'Результаты позволяют предположить, что…', f: 'интерпретация' },
    { de: 'Dies ist jedoch mit Vorsicht zu interpretieren.', ru: 'Однако это следует интерпретировать с осторожностью.', f: 'ограничение' },
  ],
  tasks: [
    { k: 'lesen', title: 'Zusammenfassung ergänzen: Warum wir aufschieben', ts: 'Goethe C1 Leseverstehen, Aufgabe 1 (Zusammenfassung ergänzen)',
      task: 'Прочитайте текст. Выберите слово, которое правильно дополняет краткое содержание.',
      text: [
        { t: 'Prokrastination, also das ständige Aufschieben wichtiger Aufgaben, betrifft Studien zufolge etwa jeden fünften Studierenden in starkem Maße.', ru: 'Прокрастинация, то есть постоянное откладывание важных дел, по данным исследований, сильно затрагивает примерно каждого пятого студента.' },
        { t: 'Lange wurde sie als Zeichen mangelnder Disziplin gedeutet. Neuere Befunde legen jedoch nahe, dass es sich vor allem um ein Problem der Gefühlsregulation handelt.', ru: 'Долго её считали признаком недостатка дисциплины. Однако новые данные позволяют предположить, что это прежде всего проблема регуляции эмоций.' },
        { t: 'Wer eine Aufgabe als unangenehm empfindet, verschafft sich durch das Aufschieben kurzfristig Erleichterung – langfristig steigt aber der Stress.', ru: 'Кто воспринимает задачу как неприятную, откладыванием получает кратковременное облегчение, но в долгосрочной перспективе стресс растёт.' },
        { t: 'Als wirksam erweisen sich kleine, konkrete Zwischenziele sowie feste Arbeitszeiten in einer Lerngruppe.', ru: 'Эффективными оказываются небольшие конкретные промежуточные цели, а также фиксированное время работы в учебной группе.' },
      ],
      q: [
        { q: 'Zusammenfassung: Etwa ___ der Studierenden schieben Aufgaben stark auf.', o: ['ein Fünftel', 'die Hälfte', 'ein Drittel'], a: 0, why: '«etwa jeden fünften Studierenden».' },
        { q: 'Die Ursache liegt weniger in fehlender Disziplin als in der Regulation von ___ .', o: ['Gefühlen', 'Zeit', 'Geld'], a: 0, why: '«ein Problem der Gefühlsregulation».' },
        { q: 'Hilfreich sind kleine ___ und feste Arbeitszeiten.', o: ['Zwischenziele', 'Pausen', 'Belohnungen'], a: 0, why: '«kleine, konkrete Zwischenziele».' },
      ] },
    { k: 'hoeren', title: 'Vorlesung mitschreiben: Wie man eine Hausarbeit gliedert', ts: 'Goethe C1 Hörverstehen, Aufgabe 1 (Notizen) / TestDaF Hören (Vorlesung)',
      task: 'Прослушайте фрагмент лекции и выберите, что нужно записать в конспект.',
      text: [
        { t: 'Eine wissenschaftliche Hausarbeit besteht in der Regel aus drei Teilen: Einleitung, Hauptteil und Schluss.', ru: 'Научная курсовая работа, как правило, состоит из трёх частей: введение, основная часть и заключение.' },
        { t: 'In der Einleitung wird die Forschungsfrage formuliert und begründet, warum sie relevant ist.', ru: 'Во введении формулируется исследовательский вопрос и обосновывается, почему он актуален.' },
        { t: 'Der Hauptteil sollte etwa siebzig Prozent des Umfangs ausmachen.', ru: 'Основная часть должна составлять около семидесяти процентов объёма.' },
        { t: 'Im Schluss werden keine neuen Argumente eingeführt; vielmehr fasst man die Ergebnisse zusammen und gibt einen Ausblick.', ru: 'В заключении не вводятся новые аргументы; скорее подводят итоги и дают перспективу.' },
      ],
      q: [
        { q: 'Что формулируется во введении?', o: ['Исследовательский вопрос и его актуальность', 'Результаты', 'Список литературы'], a: 0, why: '«die Forschungsfrage formuliert und begründet, warum sie relevant ist».' },
        { q: 'Какую долю объёма занимает основная часть?', o: ['Около 70 %', 'Около 50 %', 'Около 90 %'], a: 0, why: '«etwa siebzig Prozent des Umfangs».' },
        { q: 'Чего не делают в заключении?', o: ['Не вводят новых аргументов', 'Не подводят итог', 'Не дают перспективу'], a: 0, why: '«Im Schluss werden keine neuen Argumente eingeführt».' },
      ] },
  ],
});

_T('c1-2', {
  rm: [
    { de: 'Auffällig ist, dass sich der Anteil … nahezu verdoppelt hat.', ru: 'Бросается в глаза, что доля… почти удвоилась.', f: 'главное в графике' },
    { de: 'Gegenüber dem Jahr … ist ein Rückgang um ein Viertel zu verzeichnen.', ru: 'По сравнению с … годом наблюдается снижение на четверть.', f: 'точное изменение' },
    { de: 'Im Gegensatz zu … blieb … nahezu konstant.', ru: 'В отличие от … оставалось почти неизменным.', f: 'контраст' },
    { de: 'Diese Entwicklung lässt sich vermutlich darauf zurückführen, dass …', ru: 'Это развитие, вероятно, объясняется тем, что…', f: 'объяснение' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Grafik beschreiben: Wie wohnen die Deutschen?', ts: 'TestDaF Schreiben (Grafik) · TDN 5', words: 200,
      task: 'Опишите график «Формы проживания в Германии, 1995 → 2025»: одиноко живущие 34 % → 41 %; пары без детей 29 % → 30 %; семьи с детьми 31 % → 22 %; другие формы (WG, многопоколенные дома) 6 % → 7 %. Назовите главное, точные изменения, контраст и возможную причину.',
      points: ['тема, источник, период', 'самая заметная тенденция с точной величиной', 'контраст / стабильность', 'объяснение', 'вывод'],
      model: [
        { t: 'Die Grafik gibt Aufschluss darüber, in welchen Haushaltsformen die Menschen in Deutschland in den Jahren 1995 und 2025 lebten.', ru: 'График даёт представление о том, в каких формах домохозяйств жили люди в Германии в 1995 и 2025 годах.' },
        { t: 'Auffällig ist, dass der Anteil der Alleinlebenden von 34 auf 41 Prozent gestiegen ist; mittlerweile lebt also fast jeder Zweite allein oder zu zweit ohne Kinder.', ru: 'Бросается в глаза, что доля одиноко живущих выросла с 34 до 41 процента; таким образом, теперь почти каждый второй живёт один или вдвоём без детей.' },
        { t: 'Der Anteil der Familien mit Kindern ist dagegen um fast ein Drittel zurückgegangen, und zwar von 31 auf 22 Prozent.', ru: 'Доля семей с детьми, напротив, снизилась почти на треть, а именно с 31 до 22 процентов.' },
        { t: 'Im Gegensatz dazu blieben Paare ohne Kinder sowie andere Wohnformen nahezu konstant.', ru: 'В отличие от этого, пары без детей и другие формы проживания остались почти неизменными.' },
        { t: 'Diese Entwicklung lässt sich vermutlich auf die Alterung der Gesellschaft und die sinkende Geburtenrate zurückführen.', ru: 'Это развитие, вероятно, объясняется старением общества и снижением рождаемости.' },
      ], why: 'TDN 5 требует точности (um / von … auf, um ein Drittel), уточняющих связок (und zwar) и гипотезы о причине.' },
    { k: 'sprechen', title: 'Grafik mündlich: Mediennutzung nach Altersgruppen', ts: 'TestDaF Sprechen (Grafik beschreiben und Hypothese)',
      task: 'Опишите устно (около 90 секунд) график «Ежедневное время в соцсетях»: 14–19 лет — 3,5 ч; 20–39 — 2 ч; 40–59 — 1 ч; 60+ — 0,3 ч. Сравните группы и предположите, как изменится картина через 10 лет.',
      cards: ['Thema', 'Vergleich mit Zahlen', 'Hypothese für die Zukunft'],
      model: [
        { t: 'Die Grafik zeigt, wie viel Zeit verschiedene Altersgruppen täglich in sozialen Netzwerken verbringen.', ru: 'График показывает, сколько времени разные возрастные группы ежедневно проводят в соцсетях.' },
        { t: 'Jugendliche sind mit dreieinhalb Stunden mehr als dreimal so lange online wie Menschen zwischen vierzig und neunundfünfzig.', ru: 'Подростки с тремя с половиной часами находятся онлайн более чем втрое дольше, чем люди от сорока до пятидесяти девяти.' },
        { t: 'Je älter die Menschen sind, umso weniger nutzen sie soziale Medien.', ru: 'Чем старше люди, тем меньше они пользуются соцсетями.' },
        { t: 'In zehn Jahren dürften sich die Unterschiede verringern, weil die heutigen Erwachsenen ihre Gewohnheiten mitnehmen.', ru: 'Через десять лет различия, вероятно, уменьшатся, потому что нынешние взрослые сохранят свои привычки.' },
      ], why: 'Устное описание тоже должно содержать точные сравнения (dreimal so lange wie, je … umso).' },
  ],
});

_T('c1-3', {
  rm: [
    { de: 'Zunächst ist festzuhalten, dass …', ru: 'Прежде всего следует констатировать, что…', f: 'тезис' },
    { de: 'Dem ist entgegenzuhalten, dass …', ru: 'Этому следует противопоставить то, что…', f: 'контраргумент' },
    { de: 'Dies lässt sich am Beispiel … veranschaulichen.', ru: 'Это можно проиллюстрировать на примере…', f: 'пример' },
    { de: 'Meines Erachtens überwiegen die Nachteile, und zwar aus zwei Gründen.', ru: 'По моему мнению, недостатки перевешивают, а именно по двум причинам.', f: 'позиция + уточнение' },
    { de: 'Das ist kein Argument gegen …, vielmehr eines für …', ru: 'Это не аргумент против…, а скорее аргумент за…', f: 'переоценка аргумента' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Erörterung: Anwesenheitspflicht an Hochschulen', ts: 'Goethe C1 Schriftlicher Ausdruck, Aufgabe 1 (ca. 200 Wörter) / TestDaF Schreiben (Argumentation)', words: 200,
      task: 'Напишите текст на тему «Должно ли посещение лекций быть обязательным?» (около 200 слов). Используйте пункты ниже.',
      points: ['значение темы сегодня', 'аргументы за', 'аргументы против', 'пример', 'ваша позиция с обоснованием'],
      model: [
        { t: 'Ob an Hochschulen eine Anwesenheitspflicht gelten soll, ist gerade seit der Pandemie umstritten.', ru: 'Должно ли в вузах действовать обязательное посещение — вопрос спорный, особенно после пандемии.' },
        { t: 'Befürworter argumentieren, dass Diskussionen im Seminar nur funktionieren, wenn alle anwesend sind.', ru: 'Сторонники утверждают, что дискуссии на семинаре работают, только если все присутствуют.' },
        { t: 'Dem ist entgegenzuhalten, dass viele Studierende arbeiten müssen; sie können nämlich nicht von BAföG allein leben.', ru: 'Этому следует противопоставить то, что многим студентам приходится работать: дело в том, что на одно BAföG они прожить не могут.' },
        { t: 'Dies lässt sich am Beispiel von Studierenden mit Kindern veranschaulichen, für die eine Pflicht kaum zu erfüllen ist.', ru: 'Это можно проиллюстрировать на примере студентов с детьми, для которых обязательное посещение почти невыполнимо.' },
        { t: 'Meines Erachtens sollte die Anwesenheit freiwillig sein, vorausgesetzt, die Lehrveranstaltungen werden aufgezeichnet.', ru: 'По моему мнению, посещение должно быть добровольным при условии, что занятия записываются.' },
      ], why: 'Goethe C1 оценивает структуру, связность и разнообразие средств: тезис, контраргумент, пример, собственная позиция.' },
    { k: 'lesen', title: 'Lückentext: Konnektoren der Argumentation', ts: 'Goethe C1 Leseverstehen, Aufgabe 3 (Lückentext, a–d)',
      task: 'Выберите слово, которое подходит в пропуск.',
      text: [
        { t: 'Homeoffice spart Zeit, ___(1) sinkt der Kontakt zu den Kollegen.', ru: 'Удалёнка экономит время, однако снижается контакт с коллегами.' },
        { t: 'Viele Firmen bleiben skeptisch; sie fürchten ___(2), dass die Produktivität leidet.', ru: 'Многие фирмы остаются скептичными; дело в том, что они опасаются снижения производительности.' },
        { t: 'Studien zeigen jedoch keinen Rückgang, ___(3) eine leichte Steigerung.', ru: 'Однако исследования показывают не снижение, а скорее небольшой рост.' },
        { t: 'Die Regeln gelten für alle Beschäftigten ___(4) Auszubildenden.', ru: 'Правила действуют для всех сотрудников или учащихся.' },
      ],
      q: [
        { q: '(1)', o: ['allerdings', 'nämlich', 'und zwar', 'vielmehr'], a: 0, why: 'Противопоставление → allerdings.' },
        { q: '(2)', o: ['nämlich', 'und zwar', 'folglich', 'zudem'], a: 0, why: 'Объяснение причины после глагола → nämlich.' },
        { q: '(3)', o: ['vielmehr', 'nämlich', 'zudem', 'hingegen'], a: 0, why: 'Исправление после отрицания → vielmehr.' },
        { q: '(4)', o: ['beziehungsweise', 'nämlich', 'vielmehr', 'folglich'], a: 0, why: 'Альтернатива → beziehungsweise.' },
      ] },
  ],
});

_T('c1-4', {
  rm: [
    { de: 'Ich möchte heute auf drei Aspekte eingehen.', ru: 'Сегодня я хотел бы остановиться на трёх аспектах.', f: 'план лекции' },
    { de: 'Der Studie soll ein methodischer Fehler zugrunde liegen.', ru: 'В основе исследования якобы лежит методическая ошибка.', f: 'sollen — дистанция' },
    { de: 'Die Autorin will die Daten selbst erhoben haben.', ru: 'Автор утверждает, что сама собрала данные.', f: 'wollen — утверждение о себе' },
    { de: 'Das dürfte mehrere Ursachen gehabt haben.', ru: 'Это, вероятно, имело несколько причин.', f: 'предположение о прошлом' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Radiointerview: Wissenschaftsjournalismus in der Krise?', ts: 'Goethe C1 Hörverstehen, Aufgabe 2 (Hauptaussagen, richtig/falsch)',
      task: 'Прослушайте интервью. Правильно или неправильно?',
      text: [
        { t: 'Moderatorin: Frau Dr. Lenz, viele Zeitungen haben ihre Wissenschaftsredaktionen verkleinert. Was bedeutet das?', ru: 'Ведущая: Доктор Ленц, многие газеты сократили научные редакции. Что это значит?' },
        { t: 'Dr. Lenz: Pressemitteilungen von Universitäten werden oft fast unverändert übernommen. Kritische Nachfragen fehlen.', ru: 'Доктор Ленц: Пресс-релизы университетов часто перенимаются почти без изменений. Критических вопросов не хватает.' },
        { t: 'Hinzu kommt, dass Überschriften zuspitzen: Aus „könnte helfen“ wird schnell „heilt“.', ru: 'К тому же заголовки заостряют: «может помочь» быстро превращается в «лечит».' },
        { t: 'Positiv sehe ich, dass viele Forschende inzwischen selbst kommunizieren, etwa in Podcasts. Das ersetzt aber keinen unabhängigen Journalismus.', ru: 'Позитивным я считаю то, что многие исследователи теперь сами рассказывают о науке, например в подкастах. Но это не заменяет независимую журналистику.' },
      ],
      q: [
        { q: 'Пресс-релизы университетов часто перенимаются почти без изменений.', o: ['Richtig', 'Falsch'], a: 0, why: '«werden oft fast unverändert übernommen».' },
        { q: 'Заголовки обычно осторожнее самих исследований.', o: ['Richtig', 'Falsch'], a: 1, why: 'Наоборот: «Überschriften zuspitzen».' },
        { q: 'Подкасты учёных, по её мнению, заменяют журналистику.', o: ['Richtig', 'Falsch'], a: 1, why: '«Das ersetzt aber keinen unabhängigen Journalismus».' },
      ] },
    { k: 'sprechen', title: 'Stellung nehmen zu einer Meldung', ts: 'TestDaF Sprechen (Stellung nehmen) / Goethe C1 Mündlicher Ausdruck',
      task: 'Вы прочитали заголовок: «Учёные: шоколад продлевает жизнь». Объясните другу, почему стоит осторожно относиться к таким новостям. Используйте sollen / wollen и предположения о прошлом.',
      cards: ['Meldung wiedergeben (Distanz)', 'mögliche Fehler der Studie', 'eigene Einschätzung', 'Rat'],
      model: [
        { t: 'Laut der Meldung soll Schokolade das Leben verlängern – das klingt zu schön, um wahr zu sein.', ru: 'Согласно сообщению, шоколад якобы продлевает жизнь — звучит слишком хорошо, чтобы быть правдой.' },
        { t: 'Die Forscher wollen einen Zusammenhang gefunden haben, aber das muss noch kein Beweis für eine Ursache sein.', ru: 'Исследователи утверждают, что нашли связь, но это ещё не доказательство причины.' },
        { t: 'Vermutlich dürften die Teilnehmer, die Schokolade aßen, auch sonst gesünder gelebt haben.', ru: 'Вероятно, участники, которые ели шоколад, и в остальном жили здоровее.' },
        { t: 'Ich würde dir raten, bei solchen Meldungen stets nachzuprüfen, wer die Studie in Auftrag gegeben und finanziert hat und wie groß die Stichprobe war.', ru: 'Я бы посоветовала тебе при таких сообщениях всегда проверять, кто заказал и финансировал исследование и насколько большой была выборка.' },
      ], why: 'Позиция C1: дистанция к источнику (soll / will), критика метода, взвешенный вывод.' },
  ],
});

_T('c1-5', {
  rm: [
    { de: 'Die Ministerin betonte, … habe Vorrang.', ru: 'Министр подчеркнула, что… имеет приоритет.', f: 'глагол речи + Konj. I' },
    { de: 'Auf die Frage, ob …, räumte sie ein, dass …', ru: 'На вопрос, …ли, она признала, что…', f: 'вопрос + признание' },
    { de: 'Er forderte, man möge die Familien stärker einbeziehen.', ru: 'Он потребовал, чтобы семьи сильнее вовлекали.', f: 'просьба/требование, высокий стиль' },
    { de: 'Der Verband bestreitet, dass …', ru: 'Ассоциация отрицает, что…', f: 'отрицание' },
  ],
  tasks: [
    { k: 'lesen', title: 'Vier Stellungnahmen zum Social-Media-Verbot', ts: 'Goethe C1 Leseverstehen, Aufgabe 2 (Informationen aus mehreren Texten)',
      task: 'Прочитайте четыре мнения. Кто что утверждает?',
      text: [
        { t: 'A – Kinderärztin: In meiner Praxis sehe ich immer mehr Jugendliche mit Schlafproblemen, Konzentrationsstörungen und Anzeichen von Suchtverhalten. Eine verbindliche Altersgrenze für soziale Netzwerke halte ich daher für längst überfällig.', ru: 'A — Детский врач: В своей практике я вижу всё больше подростков с нарушениями сна, концентрации и признаками зависимости. Поэтому обязательное возрастное ограничение для соцсетей я считаю давно назревшим.' },
        { t: 'B – Lehrer: Verbote haben sich in der Medienerziehung noch nie bewährt; Jugendliche finden stets Mittel und Wege, sie zu umgehen. Wir sollten Medienkompetenz zum Pflichtfach machen.', ru: 'B — Учитель: Запреты в медиавоспитании никогда себя не оправдывали: подростки всегда находят способы их обойти. Нам следует сделать медиаграмотность обязательным предметом.' },
        { t: 'C – Datenschützerin: Für eine wirksame Alterskontrolle müssten alle Nutzer ihren Ausweis hochladen. Das wäre ein enormes Risiko, denn derart sensible Daten wecken zwangsläufig Begehrlichkeiten.', ru: 'C — Специалист по защите данных: Для эффективного контроля возраста всем пользователям пришлось бы загружать удостоверение личности. Это был бы огромный риск: столь чувствительные данные неизбежно вызывают соблазн ими завладеть.' },
        { t: 'D – Schülerin: Über soziale Netzwerke halte ich Kontakt zu meiner Familie im Ausland, die ich nur alle paar Jahre besuchen kann. Ein Verbot würde mich ausgrenzen und ausgerechnet diejenigen bestrafen, die verantwortungsvoll damit umgehen.', ru: 'D — Школьница: Через соцсети я поддерживаю связь с семьёй за границей, которую могу навещать лишь раз в несколько лет. Запрет исключил бы меня и наказал бы как раз тех, кто пользуется ими ответственно.' },
      ],
      q: [
        { q: 'Кто видит угрозу для защиты данных?', o: ['A', 'B', 'C', 'D'], a: 2, why: '«alle Nutzer ihren Ausweis hochladen … ein enormes Risiko».' },
        { q: 'Кто предлагает альтернативу через школу?', o: ['A', 'B', 'C', 'D'], a: 1, why: '«Medienkompetenz zum Pflichtfach machen».' },
        { q: 'Кто опирается на медицинский опыт?', o: ['A', 'B', 'C', 'D'], a: 0, why: '«In meiner Praxis … Schlafproblemen».' },
        { q: 'Кто боится социальной изоляции?', o: ['A', 'B', 'C', 'D'], a: 3, why: '«Ein Verbot würde mich ausgrenzen».' },
      ] },
    { k: 'schreiben', title: 'Bericht über eine Podiumsdiskussion', ts: 'Goethe C1 Schreiben / TestDaF: Aussagen wiedergeben (indirekte Rede)', words: 150,
      task: 'Вы были на дискуссии о запрете соцсетей для подростков. Напишите короткий отчёт для студенческой газеты: передайте позиции, вопросы и требования участников косвенной речью и закончите своей оценкой.',
      points: ['повод и участники', 'позиции (Konjunktiv I, глаголы речи)', 'вопросы и требования (ob, solle, möge)', 'ваша оценка'],
      model: [
        { t: 'Am Dienstag diskutierten im Audimax eine Kinderärztin, ein Lehrer und eine Datenschützerin über ein mögliches Social-Media-Verbot.', ru: 'Во вторник в главной аудитории педиатр, учитель и специалист по защите данных обсуждали возможный запрет соцсетей.' },
        { t: 'Die Ärztin betonte, die Zahl der Jugendlichen mit Schlafstörungen sei deutlich gestiegen.', ru: 'Врач подчеркнула, что число подростков с нарушениями сна заметно выросло.' },
        { t: 'Der Lehrer bestritt, dass Verbote wirken, und forderte, die Schulen sollten mehr Medienkompetenz vermitteln.', ru: 'Учитель отрицал, что запреты действуют, и потребовал, чтобы школы больше учили медиаграмотности.' },
        { t: 'Eine Studentin fragte, wer eigentlich die Ausweise kontrollieren solle; darauf räumte die Datenschützerin ein, dass es dafür keine sichere Lösung gebe.', ru: 'Одна студентка спросила, кто, собственно, должен проверять удостоверения; на это специалист по защите данных признала, что надёжного решения нет.' },
        { t: 'Insgesamt zeigte die Diskussion, wie schwierig es ist, Schutz und Freiheit miteinander zu vereinbaren.', ru: 'В целом дискуссия показала, как трудно совместить защиту и свободу.' },
      ], why: 'Отчёт C1: косвенная речь, точные глаголы речи (betonen, bestreiten, einräumen, fordern) и передача вопросов.' },
  ],
});

_T('c1-6', {
  rm: [
    { de: 'Angesichts meiner Erfahrung halte ich ein Gehalt von … für angemessen.', ru: 'Учитывая мой опыт, я считаю уместной зарплату в…', f: 'переговоры о зарплате' },
    { de: 'Wären Sie bereit, mir bei der Weiterbildung entgegenzukommen?', ru: 'Были бы вы готовы пойти мне навстречу в вопросе повышения квалификации?', f: 'альтернатива деньгам' },
    { de: 'Ich bin in der Lage, kurzfristig anzufangen.', ru: 'Я могу приступить в короткий срок.', f: 'modal-alt' },
    { de: 'Gern würde ich mich mit Ihnen über … austauschen.', ru: 'Я была бы рада обменяться с вами мнениями о…', f: 'запрос на контакт в профессиональной сети' },
  ],
  tasks: [
    { k: 'schreiben', title: 'Vom Informellen ins Formelle: Nachricht an die Personalabteilung', ts: 'Goethe C1 Schriftlicher Ausdruck, Aufgabe 2 (informell → formell)', words: 120,
      task: 'Подруга написала черновик: «Hi, ich will nächstes Jahr ’ne Weiterbildung machen. Könnt ihr die bezahlen? Ich muss dann freitags frei haben. Sagt mal Bescheid, ok?» Перепишите письмо в отдел кадров в формальном стиле.',
      points: ['формальное обращение', 'намерение (beabsichtigen)', 'просьба об оплате', 'необходимость (erforderlich sein)', 'вежливое завершение'],
      model: [
        { t: 'Sehr geehrte Damen und Herren,', ru: 'Уважаемые дамы и господа,' },
        { t: 'ich beabsichtige, im kommenden Jahr eine berufsbegleitende Weiterbildung im Projektmanagement zu absolvieren.', ru: 'я намерена в следующем году пройти повышение квалификации по управлению проектами без отрыва от работы.' },
        { t: 'Ich möchte Sie daher fragen, ob das Unternehmen bereit wäre, die Kosten ganz oder teilweise zu übernehmen.', ru: 'Поэтому хочу спросить, была бы фирма готова полностью или частично взять на себя расходы.' },
        { t: 'Da die Kurse freitags stattfinden, wäre es erforderlich, meine Arbeitszeit an diesem Tag anzupassen.', ru: 'Поскольку занятия проходят по пятницам, было бы необходимо скорректировать моё рабочее время в этот день.' },
        { t: 'Für eine Rückmeldung wäre ich Ihnen sehr dankbar. Mit freundlichen Grüßen', ru: 'Буду очень благодарна за ответ. С уважением' },
      ], why: 'Задание проверяет смену регистра: will → beabsichtige, muss → wäre erforderlich, sagt Bescheid → Rückmeldung.' },
    { k: 'sprechen', title: 'Gehaltsverhandlung', ts: 'DVV C1 Beruf: Gehaltsverhandlung · Goethe C1 Mündlicher Ausdruck 2 (aushandeln)',
      task: 'Вам предлагают работу. Предложено 48 000 евро в год, вы хотите 54 000. Проведите переговоры: обоснуйте требование, отреагируйте на возражение, предложите альтернативу, придите к соглашению.',
      cards: ['Forderung begründen', 'auf Einwand reagieren', 'Alternative anbieten', 'Einigung festhalten'],
      model: [
        { t: 'Angesichts meiner fünfjährigen Erfahrung in der Projektleitung halte ich ein Jahresgehalt von 54.000 Euro für angemessen.', ru: 'Учитывая мой пятилетний опыт руководства проектами, я считаю уместной годовую зарплату в 54 000 евро.' },
        { t: 'Ich verstehe, dass Ihr Budget begrenzt ist. Ich bin allerdings imstande, das neue Team sofort zu übernehmen.', ru: 'Я понимаю, что ваш бюджет ограничен. Однако я в состоянии сразу взять на себя новую команду.' },
        { t: 'Wenn eine höhere Summe nicht möglich ist, könnten wir dann über zusätzliche Urlaubstage oder eine Weiterbildung sprechen?', ru: 'Если более высокая сумма невозможна, могли бы мы обсудить дополнительные дни отпуска или повышение квалификации?' },
        { t: 'Dann halten wir fest: 51.000 Euro, eine Gehaltsüberprüfung nach der Probezeit und zwei zusätzliche Urlaubstage.', ru: 'Тогда фиксируем: 51 000 евро, пересмотр зарплаты после испытательного срока и два дополнительных дня отпуска.' },
      ], why: 'Переговоры C1: аргументированное требование, гибкость (Konjunktiv II), чёткая фиксация результата.' },
    { k: 'lesen', title: 'Stellenanzeige und gendergerechte Sprache', ts: 'DVV C1 Beruf: Stellenanzeigen, gendergerechte Sprache, Inklusion',
      task: 'Прочитайте объявление о вакансии и ответьте на вопросы.',
      text: [
        { t: 'Wir suchen zum nächstmöglichen Zeitpunkt eine*n Projektmanager*in (m/w/d) in Vollzeit oder vollzeitnaher Teilzeit.', ru: 'Ищем при первой возможности руководителя проектов (м/ж/д) на полную или почти полную ставку.' },
        { t: 'Sie verfügen über ein abgeschlossenes Studium und sind in der Lage, Teams auch in Konfliktsituationen zu führen.', ru: 'У вас законченное высшее образование, и вы способны руководить командами и в конфликтных ситуациях.' },
        { t: 'Wir begrüßen Bewerbungen unabhängig von Geschlecht, Herkunft, Religion, Behinderung, Alter oder sexueller Identität.', ru: 'Мы приветствуем заявления независимо от пола, происхождения, религии, инвалидности, возраста или сексуальной идентичности.' },
        { t: 'Schwerbehinderte Bewerberinnen und Bewerber werden bei gleicher Eignung bevorzugt berücksichtigt.', ru: 'Кандидаты с тяжёлой инвалидностью при равной квалификации рассматриваются в приоритетном порядке.' },
      ],
      q: [
        { q: 'Что означает «(m/w/d)»?', o: ['Вакансия для мужчин, женщин и людей других гендеров', 'Должность на неполную ставку', 'Требуется водительское удостоверение'], a: 0, why: 'm/w/d = männlich, weiblich, divers — гендерно-нейтральное объявление.' },
        { q: 'Какое требование названо?', o: ['Умение руководить командами в конфликтах', 'Знание трёх языков', 'Собственная машина'], a: 0, why: '«in der Lage, Teams auch in Konfliktsituationen zu führen».' },
        { q: 'Кого рассматривают в приоритетном порядке при равной квалификации?', o: ['Людей с тяжёлой инвалидностью', 'Молодых кандидатов', 'Местных жителей'], a: 0, why: '«Schwerbehinderte … bei gleicher Eignung bevorzugt».' },
      ] },
  ],
});

_T('c1-7', {
  rm: [
    { de: 'Wie sehr man sich auch bemüht, …', ru: 'Как бы ни старались…', f: 'уступка' },
    { de: '…, es sei denn, die Politik handelt.', ru: '…, если только политика не начнёт действовать.', f: 'ограничение' },
    { de: 'In meinem Herkunftsland ist das Schulsystem ähnlich, nur dass …', ru: 'В моей стране школьная система похожа, только вот…', f: 'сравнение со своей страной' },
    { de: 'Sollte sich nichts ändern, wird …', ru: 'Если ничего не изменится, …', f: 'условие без wenn' },
  ],
  tasks: [
    { k: 'sprechen', title: 'Vortrag: Bildungschancen in meinem Herkunftsland', ts: 'Goethe C1 Mündlicher Ausdruck, Aufgabe 1 (Vortrag, 3–4 Minuten)',
      task: 'Сделайте доклад: как устроена школьная система в вашей стране, зависят ли шансы от происхождения, сравнение с Германией, ваш прогноз и предложение.',
      cards: ['Einleitung und Gliederung', 'Schulsystem im Herkunftsland', 'Vergleich mit Deutschland', 'Prognose und Vorschlag', 'Schluss'],
      model: [
        { t: 'In meinem Vortrag möchte ich der Frage nachgehen, wie gerecht das Bildungssystem in meinem Herkunftsland ist.', ru: 'В докладе я хотела бы рассмотреть вопрос, насколько справедлива система образования в моей стране.' },
        { t: 'Bei uns lernen alle Kinder bis zur neunten Klasse gemeinsam – anders als in Deutschland, wo schon nach der vierten Klasse getrennt wird.', ru: 'У нас все дети учатся вместе до девятого класса — в отличие от Германии, где разделяют уже после четвёртого.' },
        { t: 'Wenn das System auch offener wirkt, so entscheidet doch oft das Geld der Eltern über private Nachhilfe.', ru: 'Хотя система и кажется более открытой, всё же часто деньги родителей решают, будет ли частный репетитор.' },
        { t: 'Sollte sich daran nichts ändern, wird die Kluft zwischen Arm und Reich weiter wachsen.', ru: 'Если ничего не изменится, пропасть между бедными и богатыми будет расти.' },
        { t: 'Mein Vorschlag wäre daher kostenlose Lernförderung an allen Schulen. Vielen Dank für Ihre Aufmerksamkeit.', ru: 'Поэтому моё предложение — бесплатная учебная поддержка во всех школах. Спасибо за внимание.' },
      ], why: 'Доклад C1: чёткая структура, сравнение, связки уступки (wenn … auch, so … doch), условие без wenn.' },
    { k: 'lesen', title: 'Diskriminierung am Arbeitsplatz: Was sagt das AGG?', ts: 'DVV C1 Beruf: Inklusion und Diskriminierung · Goethe C1 Lesen 1',
      task: 'Прочитайте информацию о законе о равном обращении и ответьте на вопросы.',
      text: [
        { t: 'Das Allgemeine Gleichbehandlungsgesetz (AGG) verbietet Benachteiligungen wegen Herkunft, Geschlecht, Religion, Behinderung, Alter oder sexueller Identität.', ru: 'Общий закон о равном обращении (AGG) запрещает дискриминацию по признаку происхождения, пола, религии, инвалидности, возраста или сексуальной идентичности.' },
        { t: 'Es gilt bereits im Bewerbungsverfahren: Fragen nach einer Schwangerschaft sind zum Beispiel unzulässig.', ru: 'Он действует уже при отборе кандидатов: например, вопросы о беременности недопустимы.' },
        { t: 'Wer sich benachteiligt fühlt, muss seinen Anspruch innerhalb von zwei Monaten schriftlich geltend machen, es sei denn, der Tarifvertrag sieht etwas anderes vor.', ru: 'Кто считает себя дискриминированным, должен письменно заявить требование в течение двух месяцев, если только коллективный договор не предусматривает иного.' },
        { t: 'Unterstützung bietet die Antidiskriminierungsstelle des Bundes kostenlos an.', ru: 'Поддержку бесплатно предлагает Федеральное антидискриминационное ведомство.' },
      ],
      q: [
        { q: 'Можно ли спросить кандидатку о беременности?', o: ['Нет, это недопустимо', 'Да, всегда', 'Только в госсекторе'], a: 0, why: '«Fragen nach einer Schwangerschaft sind … unzulässig».' },
        { q: 'В какой срок нужно заявить требование?', o: ['В течение двух месяцев, если коллективный договор не предусматривает иного', 'В течение года', 'Срока нет'], a: 0, why: '«innerhalb von zwei Monaten …, es sei denn, der Tarifvertrag sieht etwas anderes vor».' },
        { q: 'Кто бесплатно помогает?', o: ['Федеральное антидискриминационное ведомство', 'Работодатель', 'Агентство по труду'], a: 0, why: '«die Antidiskriminierungsstelle des Bundes kostenlos».' },
      ] },
  ],
});

_T('c1-8', {
  rm: [
    { de: 'Die Frage ist zu komplex, als dass man sie pauschal beantworten könnte.', ru: 'Вопрос слишком сложен, чтобы на него можно было ответить огульно.', f: 'irreal-folge' },
    { de: 'Patienten bekommen das Medikament nur nach ausführlicher Aufklärung verabreicht.', ru: 'Пациентам дают лекарство только после подробного разъяснения.', f: 'bekommen-Passiv' },
    { de: 'Aus ethischer Sicht ist zu bedenken, dass …', ru: 'С этической точки зрения следует учитывать, что…', f: 'этическая оценка' },
    { de: 'Ich halte die Widerspruchslösung für vertretbar, sofern …', ru: 'Я считаю «решение о возражении» допустимым при условии, что…', f: 'взвешенная позиция' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Radiodiskussion: Widerspruchslösung bei der Organspende', ts: 'Goethe C1 Hörverstehen, Aufgabe 2 (Hauptaussagen) / TestDaF Hören',
      task: 'Прослушайте дискуссию. Правильно или неправильно?',
      text: [
        { t: 'Moderator: Professor Brandt, Sie sind Transplantationsmediziner. Warum befürworten Sie die Widerspruchslösung?', ru: 'Ведущий: Профессор Брандт, вы трансплантолог. Почему вы поддерживаете «решение о возражении»?' },
        { t: 'Prof. Brandt: Weil jeden Tag Menschen sterben, die rechtzeitig ein Organ hätten bekommen können. In Spanien hat sich die Zahl der Spender seit der Reform fast verdoppelt.', ru: 'Проф. Брандт: Потому что каждый день умирают люди, которые могли бы вовремя получить орган. В Испании после реформы число доноров почти удвоилось.' },
        { t: 'Frau Sommer (Ethikrat): Schweigen ist keine Zustimmung. Der Staat darf nicht einfach über den Körper verfügen.', ru: 'Госпожа Зоммер (Совет по этике): Молчание — не согласие. Государство не вправе просто распоряжаться телом.' },
        { t: 'Prof. Brandt: Jeder kann ja widersprechen – das kostet eine Minute. – Frau Sommer: Das setzt voraus, dass alle informiert sind, und genau das ist nicht der Fall.', ru: 'Проф. Брандт: Каждый ведь может возразить — это стоит одну минуту. — Госпожа Зоммер: Это предполагает, что все информированы, а именно это не так.' },
      ],
      q: [
        { q: 'В Испании после реформы число доноров почти удвоилось.', o: ['Richtig', 'Falsch'], a: 0, why: '«fast verdoppelt».' },
        { q: 'Госпожа Зоммер считает молчание согласием.', o: ['Richtig', 'Falsch'], a: 1, why: '«Schweigen ist keine Zustimmung».' },
        { q: 'Главный аргумент Зоммер — не все информированы.', o: ['Richtig', 'Falsch'], a: 0, why: '«Das setzt voraus, dass alle informiert sind, und genau das ist nicht der Fall».' },
      ] },
    { k: 'schreiben', title: 'Erörterung: Sollte jeder automatisch Organspender sein?', ts: 'TestDaF Schreiben (Argumentation) / Goethe C1 Schreiben 1', words: 200,
      task: 'Напишите аргументированный текст (около 200 слов): должен ли каждый автоматически считаться донором, если не возразил? Приведите аргументы обеих сторон, пример и свою позицию.',
      points: ['актуальность', 'аргументы за', 'аргументы против', 'пример из другой страны', 'ваша позиция и условие'],
      model: [
        { t: 'Kaum eine medizinethische Frage wird so leidenschaftlich diskutiert wie die Organspende.', ru: 'Едва ли какой-либо медико-этический вопрос обсуждается так страстно, как донорство органов.' },
        { t: 'Für die Widerspruchslösung spricht, dass Tausende Patienten jahrelang warten und viele kein Organ transplantiert bekommen.', ru: 'За «решение о возражении» говорит то, что тысячи пациентов ждут годами и многие так и не получают пересадку.' },
        { t: 'Kritiker halten den Eingriff in die Selbstbestimmung jedoch für zu schwer, als dass er sich mit Nützlichkeit rechtfertigen ließe.', ru: 'Однако критики считают вмешательство в самоопределение слишком серьёзным, чтобы его можно было оправдать пользой.' },
        { t: 'Das Beispiel Spanien zeigt allerdings, dass gute Organisation in den Kliniken mindestens ebenso wichtig ist wie das Gesetz.', ru: 'Однако пример Испании показывает, что хорошая организация в клиниках не менее важна, чем закон.' },
        { t: 'Ich halte die Widerspruchslösung für vertretbar, sofern jeder Bürger persönlich und verständlich informiert wird.', ru: 'Я считаю это решение допустимым при условии, что каждого гражданина информируют лично и понятно.' },
      ], why: 'Аргументация TDN 5: взвешивание, пример, позиция с условием; конструкции zu …, als dass и bekommen-Passiv.' },
  ],
});

_T('c1-9', {
  rm: [
    { de: 'Entgegen der weit verbreiteten Annahme …', ru: 'Вопреки широко распространённому предположению…', f: 'опровержение' },
    { de: 'Hinsichtlich der Kosten sehe ich folgendes Problem: …', ru: 'В отношении расходов я вижу следующую проблему: …', f: 'аспект' },
    { de: 'Wir sind auf die Zustimmung der Bürger angewiesen.', ru: 'Мы зависим от согласия граждан.', f: 'adj-praep' },
    { de: 'Könnten wir uns darauf einigen, dass …?', ru: 'Могли бы мы договориться о том, что…?', f: 'договориться (Diskussion)' },
  ],
  tasks: [
    { k: 'lesen', title: 'Zusammenfassung ergänzen: Hitze in der Stadt', ts: 'Goethe C1 Leseverstehen, Aufgabe 1',
      task: 'Прочитайте текст и дополните краткое содержание.',
      text: [
        { t: 'Städte heizen sich im Sommer bis zu zehn Grad stärker auf als ihr Umland. Verantwortlich dafür sind vor allem versiegelte Flächen aus Beton und Asphalt, die tagsüber Wärme speichern und sie nachts nur zögerlich wieder abgeben.', ru: 'Летом города нагреваются до десяти градусов сильнее, чем окрестности. Причина прежде всего — запечатанные поверхности из бетона и асфальта, которые днём накапливают тепло, а ночью лишь медленно его отдают.' },
        { t: 'Besonders gefährdet sind ältere Menschen, Vorerkrankte und Kleinkinder; in ausgeprägten Hitzesommern steigt die Zahl der hitzebedingten Todesfälle nachweislich an.', ru: 'Особенно уязвимы пожилые люди, хронически больные и маленькие дети; в особенно жаркие годы число смертей, связанных с жарой, доказанно растёт.' },
        { t: 'Abhilfe schaffen Bäume, begrünte Dächer und Fassaden sowie offene Wasserflächen. Paris etwa hat zahlreiche asphaltierte Schulhöfe in schattige „Klimaoasen“ umgewandelt.', ru: 'Помогают деревья, озеленённые крыши и фасады, а также открытые водоёмы. Париж, например, превратил многие асфальтированные школьные дворы в тенистые «климатические оазисы».' },
        { t: 'Mangels finanzieller Mittel und angesichts langwieriger Genehmigungsverfahren kommen viele Kommunen jedoch nur schleppend voran.', ru: 'Однако из-за нехватки финансовых средств и затяжных процедур согласования многие муниципалитеты продвигаются лишь медленно.' },
      ],
      q: [
        { q: 'Städte sind im Sommer bis zu ___ Grad wärmer als das Umland.', o: ['zehn', 'fünf', 'zwanzig'], a: 0, why: '«bis zu zehn Grad».' },
        { q: 'Die Hauptursache sind ___ Flächen.', o: ['versiegelte', 'grüne', 'landwirtschaftliche'], a: 0, why: '«versiegelte Flächen aus Beton und Asphalt».' },
        { q: 'Viele Kommunen handeln langsam, weil ___ fehlt.', o: ['Geld', 'Personal', 'Wasser'], a: 0, why: '«Mangels finanzieller Mittel».' },
      ] },
    { k: 'sprechen', title: 'Diskussion: Wofür soll die Stadt ihr Klimabudget ausgeben?', ts: 'Goethe C1 Mündlicher Ausdruck, Aufgabe 2 (Diskussion, gemeinsam entscheiden)',
      task: 'В городском совете у вас 2 млн евро на защиту климата. Варианты: деревья и зелёные крыши, бесплатный общественный транспорт для школьников, солнечные панели на школах. Обсудите с партнёром и примите общее решение.',
      cards: ['Vorschlag begründen', 'Gegenargument aufnehmen', 'Kompromiss', 'Entscheidung'],
      model: [
        { t: 'Ich würde vorschlagen, den größten Teil in Bäume und begrünte Dächer zu investieren, weil gerade ältere Menschen von der Hitze betroffen sind.', ru: 'Я бы предложила вложить большую часть в деревья и зелёные крыши, потому что именно пожилые люди страдают от жары.' },
        { t: 'Da muss ich widersprechen: Hinsichtlich der Emissionen bringen Solaranlagen auf Schulen deutlich mehr.', ru: 'Тут я должен возразить: с точки зрения выбросов солнечные панели на школах дают значительно больше.' },
        { t: 'Das stimmt, aber Bäume wirken sofort, Solaranlagen erst über Jahre. Könnten wir uns darauf einigen, das Geld aufzuteilen?', ru: 'Верно, но деревья действуют сразу, а панели — через годы. Могли бы мы договориться разделить деньги?' },
        { t: 'Einverstanden: 1,2 Millionen für Grünflächen und 800.000 für Solaranlagen. Den Nahverkehr sollten wir beim Land beantragen.', ru: 'Согласна: 1,2 миллиона на зелёные зоны и 800 000 на солнечные панели. Транспорт стоит запросить у земли.' },
      ], why: 'Aufgabe 2 оценивает умение реагировать, аргументировать и вместе прийти к решению.' },
  ],
});

_T('c1-10', {
  rm: [
    { de: 'Dies wirft die Frage auf, ob …', ru: 'Это поднимает вопрос, …ли', f: 'когезия' },
    { de: 'Ersteres betrifft …, Letzteres hingegen …', ru: 'Первое касается…, последнее же…', f: 'отсылки' },
    { de: 'Leider erscheint seit dem Update folgende Fehlermeldung: …', ru: 'К сожалению, после обновления появляется следующее сообщение об ошибке: …', f: 'техподдержка' },
    { de: 'Ich habe das Programm bereits deinstalliert und neu installiert.', ru: 'Я уже удалила программу и установила заново.', f: 'de- приставка' },
  ],
  tasks: [
    { k: 'lesen', title: 'Lückentext: Wem gehören meine Daten?', ts: 'Goethe C1 Leseverstehen, Aufgabe 3 (Lückentext, a–d) · DVV C1: Datenschutz',
      task: 'Выберите слово, которое подходит в пропуск.',
      text: [
        { t: 'Sprachassistenten zeichnen mehr auf, als viele Nutzer ___(1).', ru: 'Голосовые помощники записывают больше, чем предполагают многие пользователи.' },
        { t: 'Diese Daten werden ausgewertet; ___(2) entstehen detaillierte Persönlichkeitsprofile.', ru: 'Эти данные анализируются; при этом возникают подробные профили личности.' },
        { t: 'Die Hersteller betonen, die Aufnahmen würden anonymisiert. Datenschützer ___(3) dies jedoch.', ru: 'Производители подчёркивают, что записи анонимизируются. Однако специалисты по защите данных это оспаривают.' },
        { t: 'Wer seine Daten löschen lassen will, muss sich auf ein langwieriges Verfahren ___(4).', ru: 'Кто хочет удалить свои данные, должен настроиться на долгую процедуру.' },
      ],
      q: [
        { q: '(1)', o: ['ahnen', 'achten', 'ahnden', 'ändern'], a: 0, why: 'ahnen — догадываться, предполагать.' },
        { q: '(2)', o: ['dabei', 'davor', 'damit', 'darum'], a: 0, why: 'Отсылка к процессу → dabei.' },
        { q: '(3)', o: ['bezweifeln', 'beschließen', 'bewirken', 'bestätigen'], a: 0, why: 'По смыслу противопоставления (jedoch) → bezweifeln.' },
        { q: '(4)', o: ['einstellen', 'einrichten', 'einsetzen', 'einlassen'], a: 0, why: 'sich auf etwas einstellen — настроиться на что-то.' },
      ] },
    { k: 'hoeren', title: 'Support-Hotline: Fehlermeldung nach dem Update', ts: 'DVV C1 Beruf: Support- und Serviceleistungen, technische Probleme · Goethe C1 Hören 1 (Notizen)',
      task: 'Прослушайте звонок в техподдержку. Что записать?',
      text: [
        { t: 'Mitarbeiter: IT-Support, Sie sprechen mit Herrn Özdemir. Was kann ich für Sie tun?', ru: 'Сотрудник: ИТ-поддержка, вы говорите с господином Оздемиром. Чем могу помочь?' },
        { t: 'Kundin: Seit dem Update gestern startet unser Kassensystem nicht mehr. Es erscheint die Meldung „Lizenz ungültig“.', ru: 'Клиентка: После вчерашнего обновления наша кассовая система не запускается. Появляется сообщение «Лицензия недействительна».' },
        { t: 'Mitarbeiter: Das Problem ist uns bekannt. Bitte deinstallieren Sie das Update nicht, sondern geben Sie den neuen Lizenzschlüssel aus unserer E-Mail von heute Morgen ein.', ru: 'Сотрудник: Проблема нам известна. Пожалуйста, не удаляйте обновление, а введите новый лицензионный ключ из нашего сегодняшнего утреннего письма.' },
        { t: 'Sollte es danach immer noch nicht funktionieren, schalte ich mich per Fernwartung auf Ihr System. Ihre Ticketnummer lautet 5-3-8-1.', ru: 'Если и после этого не заработает, я подключусь к вашей системе удалённо. Номер вашей заявки 5381.' },
      ],
      q: [
        { q: 'Какое сообщение об ошибке?', o: ['«Лицензия недействительна»', '«Нет соединения»', '«Память заполнена»'], a: 0, why: '«Lizenz ungültig».' },
        { q: 'Что нужно сделать?', o: ['Ввести новый лицензионный ключ из письма', 'Удалить обновление', 'Перезагрузить компьютер'], a: 0, why: '«geben Sie den neuen Lizenzschlüssel … ein».' },
        { q: 'Номер заявки?', o: ['5381', '5831', '3581'], a: 0, why: '«5-3-8-1».' },
      ] },
    { k: 'schreiben', title: 'Forumsbeitrag: KI im Bewerbungsverfahren?', ts: 'Goethe C1 Schriftlicher Ausdruck, Aufgabe 1', words: 200,
      task: 'В профессиональном форуме обсуждают: должны ли программы ИИ отбирать кандидатов? Напишите свой вклад (около 200 слов) с отсылками и связками.',
      points: ['ситуация сегодня', 'преимущества', 'риски (искажения, ответственность)', 'ваше предложение'],
      model: [
        { t: 'Immer mehr Unternehmen lassen Bewerbungen zunächst von Algorithmen sortieren.', ru: 'Всё больше компаний сначала поручают сортировку заявлений алгоритмам.' },
        { t: 'Dies spart zweifellos Zeit, und zwar vor allem bei Stellen mit Hunderten von Bewerbungen.', ru: 'Это, несомненно, экономит время, а именно прежде всего на вакансиях с сотнями заявлений.' },
        { t: 'Problematisch ist jedoch zweierlei: die Verzerrung durch alte Daten und die ungeklärte Haftung. Ersteres kann dazu führen, dass Frauen systematisch benachteiligt werden; Letzteres lässt Betroffene ohne Ansprechpartner.', ru: 'Однако проблематично двоякое: искажение из-за старых данных и непрояснённая ответственность. Первое может привести к систематической дискриминации женщин; последнее оставляет пострадавших без контактного лица.' },
        { t: 'Ich plädiere daher dafür, die KI nur als Hilfsmittel einzusetzen, während die Entscheidung stets bei einem Menschen liegt.', ru: 'Поэтому я выступаю за то, чтобы использовать ИИ лишь как вспомогательное средство, а решение всегда оставалось за человеком.' },
      ], why: 'Когезия C1: dies, Ersteres/Letzteres, und zwar — текст читается как единое целое.' },
  ],
});

_T('c1-11', {
  rm: [
    { de: 'Darf ich Ihnen kurz unser brandneues Modell vorstellen?', ru: 'Позвольте коротко представить вам нашу совершенно новую модель?', f: 'начать разговор на ярмарке' },
    { de: 'Bei einer Abnahme von über 100 Stück können wir Ihnen einen Rabatt von acht Prozent einräumen.', ru: 'При закупке свыше 100 штук мы можем предоставить вам скидку восемь процентов.', f: 'переговоры о продаже' },
    { de: 'Wir bedauern die Unannehmlichkeiten außerordentlich.', ru: 'Мы чрезвычайно сожалеем о доставленных неудобствах.', f: 'Beschwerdemanagement' },
    { de: 'Als Zeichen unseres Entgegenkommens erhalten Sie …', ru: 'В знак нашей доброй воли вы получаете…', f: 'компенсация клиенту' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Messegespräch mit einem Interessenten', ts: 'DVV C1 Beruf: Messegespräche, Kundenanfragen, Verkaufsverhandlung · Goethe C1 Hören 1 (Notizen)',
      task: 'Прослушайте разговор на ярмарке и отметьте, что записать для отдела продаж.',
      text: [
        { t: 'Interessent: Guten Tag, ich bin Einkaufsleiter einer Supermarktkette mit 60 Filialen. Ihr neues Kühlsystem interessiert mich.', ru: 'Посетитель: Добрый день, я руководитель закупок сети супермаркетов с 60 филиалами. Меня интересует ваша новая система охлаждения.' },
        { t: 'Verkäuferin: Das freut mich. Die Geräte sind äußerst energiesparend – gegenüber älteren Modellen sparen Sie etwa 30 Prozent Strom.', ru: 'Продавец: Очень рада. Приборы крайне энергоэкономичны — по сравнению со старыми моделями вы экономите около 30 % электроэнергии.' },
        { t: 'Interessent: Und die Wartung? – Verkäuferin: Im ersten Jahr kostenlos, danach kostenpflichtig, mit einem festen Jahresvertrag.', ru: 'Посетитель: А обслуживание? — Продавец: В первый год бесплатно, потом платно, по фиксированному годовому договору.' },
        { t: 'Interessent: Schicken Sie mir bitte bis Ende Mai ein Angebot für zunächst zehn Filialen.', ru: 'Посетитель: Пришлите мне, пожалуйста, до конца мая предложение сначала для десяти филиалов.' },
      ],
      q: [
        { q: 'Сколько филиалов у сети?', o: ['60', '10', '30'], a: 0, why: '«mit 60 Filialen».' },
        { q: 'Сколько электроэнергии экономит новая система?', o: ['Около 30 %', 'Около 60 %', 'Около 10 %'], a: 0, why: '«etwa 30 Prozent Strom».' },
        { q: 'Что нужно отправить и до когда?', o: ['Предложение для 10 филиалов до конца мая', 'Каталог до июня', 'Счёт для 60 филиалов'], a: 0, why: '«bis Ende Mai ein Angebot für zunächst zehn Filialen».' },
      ] },
    { k: 'schreiben', title: 'Antwort auf eine Kundenbeschwerde', ts: 'DVV C1 Beruf: Beschwerdemanagement, Kunden entschädigen · Goethe C1 Schreiben 2', words: 150,
      task: 'Клиент жалуется: доставленная холодильная витрина вышла из строя через неделю, техник пришёл только через пять дней, товар испортился. Напишите ответ от имени фирмы.',
      points: ['благодарность и сожаление', 'объяснение без оправданий', 'конкретные меры', 'компенсация', 'сохранение отношений'],
      model: [
        { t: 'Sehr geehrter Herr Lindner, vielen Dank für Ihre offenen Worte. Wir bedauern die Unannehmlichkeiten außerordentlich.', ru: 'Уважаемый господин Линднер, спасибо за ваши откровенные слова. Мы чрезвычайно сожалеем о неудобствах.' },
        { t: 'Ursache war ein fehlerhaftes Bauteil, das in sämtlichen betroffenen Geräten inzwischen ausgetauscht wurde.', ru: 'Причиной была неисправная деталь, которую тем временем заменили во всех затронутых приборах.' },
        { t: 'Dass unser Techniker erst nach fünf Tagen bei Ihnen war, ist inakzeptabel. Wir haben unseren Notdienst daher personell verstärkt.', ru: 'То, что наш техник пришёл к вам только через пять дней, недопустимо. Поэтому мы усилили аварийную службу персоналом.' },
        { t: 'Als Zeichen unseres Entgegenkommens erstatten wir Ihnen den Warenschaden in voller Höhe und übernehmen die Wartung für zwei weitere Jahre kostenlos.', ru: 'В знак нашей доброй воли мы полностью возместим вам ущерб от испорченного товара и ещё два года бесплатно будем обслуживать оборудование.' },
        { t: 'Wir hoffen, Sie auch künftig zu unseren zufriedenen Kunden zählen zu dürfen. Mit freundlichen Grüßen', ru: 'Надеемся и впредь видеть вас среди наших довольных клиентов. С уважением' },
      ], why: 'Ответ на жалобу C1: эмпатия, факты, меры, компенсация — и точная степень (außerordentlich, in voller Höhe).' },
    { k: 'sprechen', title: 'Produkt präsentieren', ts: 'DVV C1 Beruf: Produkte beschreiben, Präsentation · Goethe C1 Mündlicher Ausdruck 1',
      task: 'Представьте продукт вашей фирмы (реальный или придуманный) на ярмарке: для кого, преимущества с точной степенью, условия, призыв к действию.',
      cards: ['Zielgruppe', 'Vorteile (Graduierung)', 'Konditionen', 'Handlungsaufforderung'],
      model: [
        { t: 'Unser brandneuer Lastenroller richtet sich an Lieferdienste in Innenstädten.', ru: 'Наш совершенно новый грузовой самокат предназначен для служб доставки в центре города.' },
        { t: 'Er ist superleicht, äußerst wendig und dank des Akkus nahezu wartungsfrei.', ru: 'Он сверхлёгкий, чрезвычайно манёвренный и благодаря аккумулятору почти не требует обслуживания.' },
        { t: 'Sämtliche Ersatzteile sind innerhalb von 24 Stunden lieferbar; die ersten zwei Jahre ist der Service kostenlos.', ru: 'Все запчасти можно поставить в течение 24 часов; первые два года сервис бесплатный.' },
        { t: 'Probieren Sie ihn doch gleich hier am Stand aus!', ru: 'Попробуйте его прямо здесь, у стенда!' },
      ], why: 'Презентация продукта: точная степень (superleicht, äußerst, nahezu) и чёткие условия.' },
  ],
});

_T('c1-12', {
  rm: [
    { de: 'Ich möchte ansprechen, was mich an der Kritik gestört hat.', ru: 'Я хочу затронуть то, что меня смутило в критике.', f: 'Umgang mit Kritik' },
    { de: 'Den Fehler hätte ich früher bemerken müssen, das räume ich ein.', ru: 'Ошибку я должна была заметить раньше, признаю.', f: 'признать ошибку (Ersatzinfinitiv)' },
    { de: 'Hiermit kündige ich das Arbeitsverhältnis fristgerecht zum 30. Juni.', ru: 'Настоящим расторгаю трудовые отношения с соблюдением срока к 30 июня.', f: 'Kündigungsschreiben' },
    { de: 'Er hat die ihm übertragenen Aufgaben stets zu unserer vollsten Zufriedenheit erledigt.', ru: 'Он всегда выполнял порученные задачи к нашему полному удовлетворению.', f: 'Arbeitszeugnis: «отлично»' },
  ],
  tasks: [
    { k: 'lesen', title: 'Arbeitszeugnis entschlüsseln', ts: 'DVV C1 Beruf: Arbeits- und Zwischenzeugnis · Goethe C1 Leseverstehen',
      task: 'Прочитайте формулировки из Arbeitszeugnis. Какой оценке они соответствуют?',
      text: [
        { t: '1) „Sie erledigte ihre Aufgaben stets zu unserer vollsten Zufriedenheit.“', ru: '1) «Она всегда выполняла задачи к нашему полному удовлетворению».' },
        { t: '2) „Er erledigte seine Aufgaben zu unserer Zufriedenheit.“', ru: '2) «Он выполнял задачи к нашему удовлетворению».' },
        { t: '3) „Sie war stets bemüht, die Aufgaben zu erledigen.“', ru: '3) «Она всегда старалась выполнять задачи».' },
        { t: '4) „Er trug durch seine Geselligkeit zur Verbesserung des Betriebsklimas bei.“', ru: '4) «Своей общительностью он способствовал улучшению климата в коллективе».' },
      ],
      q: [
        { q: 'Формулировка 1 означает…', o: ['очень хорошо', 'удовлетворительно', 'плохо'], a: 0, why: '«stets zu unserer vollsten Zufriedenheit» — высшая оценка.' },
        { q: 'Формулировка 2 означает…', o: ['удовлетворительно', 'отлично', 'хорошо'], a: 0, why: 'Без «stets» и «vollsten» — только «befriedigend».' },
        { q: 'Формулировка 3 означает…', o: ['старался, но не справлялся', 'очень хорошо', 'хорошо'], a: 0, why: '«bemüht» — код для неудовлетворительной работы.' },
        { q: 'Формулировка 4 может намекать на…', o: ['злоупотребление алкоголем на праздниках', 'лидерские качества', 'хорошее знание языков'], a: 0, why: 'Известный код: «Geselligkeit» в характеристике часто намёк на алкоголь.' },
      ] },
    { k: 'sprechen', title: 'Kritikgespräch: auf einen Vorwurf reagieren', ts: 'DVV C1 Beruf: Umgang mit Fehlern und Kritik, Konflikte · Goethe C1 Mündlicher Ausdruck 2',
      task: 'Начальник упрекает вас: «Отчёт для клиента пришёл с опозданием и с ошибками». Отреагируйте профессионально: выслушайте, частично признайте, объясните причины, предложите решение.',
      cards: ['zuhören, nachfragen', 'Fehler einräumen', 'Gründe sachlich nennen', 'Lösung vorschlagen'],
      model: [
        { t: 'Danke, dass Sie das direkt ansprechen. Darf ich nachfragen, welche Fehler genau gemeint sind?', ru: 'Спасибо, что говорите об этом прямо. Можно уточнить, какие именно ошибки имеются в виду?' },
        { t: 'Die Zahlen in Tabelle 3 hätte ich noch einmal prüfen müssen, das räume ich ein.', ru: 'Цифры в таблице 3 я должна была проверить ещё раз, признаю.' },
        { t: 'Die Verspätung hat allerdings auch damit zu tun, dass ich die Daten aus der Buchhaltung erst am Vortag bekommen habe.', ru: 'Однако опоздание связано и с тем, что данные из бухгалтерии я получила только накануне.' },
        { t: 'Ich schlage vor, dass wir für künftige Berichte einen festen Abgabetermin für alle Abteilungen vereinbaren.', ru: 'Предлагаю установить для будущих отчётов фиксированный срок сдачи для всех отделов.' },
      ], why: 'Реакция на критику C1: без оправданий, с признанием (Ersatzinfinitiv: hätte prüfen müssen) и предложением.' },
    { k: 'schreiben', title: 'Kündigungsschreiben und Bitte um ein Zeugnis', ts: 'DVV C1 Beruf: Kündigung und Formalitäten · Goethe C1 Schreiben 2 (formell)', words: 100,
      task: 'Вы нашли новую работу. Напишите заявление об увольнении: срок, благодарность, просьба о характеристике и оставшемся отпуске.',
      points: ['увольнение с соблюдением срока', 'дата окончания', 'просьба о квалифицированной характеристике', 'остаток отпуска', 'благодарность'],
      model: [
        { t: 'Sehr geehrte Frau Hoffmann,', ru: 'Уважаемая госпожа Хофман,' },
        { t: 'hiermit kündige ich mein Arbeitsverhältnis fristgerecht zum 30. Juni.', ru: 'настоящим расторгаю свои трудовые отношения с соблюдением срока к 30 июня.' },
        { t: 'Ich bitte Sie, mir ein qualifiziertes Arbeitszeugnis auszustellen und mir den Eingang dieser Kündigung schriftlich zu bestätigen.', ru: 'Прошу выдать мне квалифицированную характеристику и письменно подтвердить получение этого заявления.' },
        { t: 'Meinen restlichen Urlaub von acht Tagen würde ich gern vor Ende des Arbeitsverhältnisses nehmen.', ru: 'Оставшиеся восемь дней отпуска я хотела бы взять до окончания трудовых отношений.' },
        { t: 'Für die gute Zusammenarbeit in den vergangenen Jahren bedanke ich mich herzlich. Mit freundlichen Grüßen', ru: 'Сердечно благодарю за хорошее сотрудничество в прошедшие годы. С уважением' },
      ], why: 'Формальное письмо C1: юридически точные формулы (fristgerecht, qualifiziertes Arbeitszeugnis).' },
  ],
});

_T('c1-13', {
  rm: [
    { de: 'Genau genommen …', ru: 'Строго говоря…', f: 'причастный оборот' },
    { de: 'Es ist gerade die Einfachheit, die mich an diesem Bild fasziniert.', ru: 'Именно простота завораживает меня в этой картине.', f: 'выделение' },
    { de: 'Im Vordergrund sieht man …, im Hintergrund …', ru: 'На переднем плане видно…, на заднем…', f: 'описание картины' },
    { de: 'Das Werk wirkt auf mich, als ob …', ru: 'Произведение действует на меня так, будто…', f: 'впечатление' },
  ],
  tasks: [
    { k: 'lesen', title: 'Vier Wege zum Glück', ts: 'Goethe C1 Leseverstehen, Aufgabe 2 (Informationen aus mehreren Texten)',
      task: 'Прочитайте четыре коротких текста. В каком тексте говорится…?',
      text: [
        { t: 'A: Wer täglich drei Dinge aufschreibt, für die er dankbar ist, fühlt sich Studien zufolge schon nach wenigen Wochen zufriedener – ein Effekt, der sich mit vergleichsweise geringem Aufwand erzielen lässt.', ru: 'A: Кто ежедневно записывает три вещи, за которые благодарен, по данным исследований уже через несколько недель чувствует себя более довольным, — эффект, которого можно добиться сравнительно малыми усилиями.' },
        { t: 'B: Geld macht durchaus glücklich – allerdings nur bis zu einem bestimmten Einkommen, das die Grundbedürfnisse zuverlässig absichert. Darüber hinaus steigt die Lebenszufriedenheit kaum noch nennenswert.', ru: 'B: Деньги действительно делают счастливее — но лишь до определённого дохода, который надёжно покрывает базовые потребности. Сверх этого удовлетворённость жизнью почти не растёт.' },
        { t: 'C: Ehrenamtlich Engagierte berichten häufiger von einem Sinn im Leben als Vergleichspersonen ohne Ehrenamt. Anderen zu helfen, wirkt offenbar auf beide Seiten wohltuend.', ru: 'C: Волонтёры чаще, чем люди без волонтёрской деятельности, говорят о смысле жизни. Помощь другим, по-видимому, благотворно действует на обе стороны.' },
        { t: 'D: Der ständige Vergleich mit anderen in sozialen Netzwerken senkt das Selbstwertgefühl, insbesondere bei Jugendlichen.', ru: 'D: Постоянное сравнение себя с другими в соцсетях снижает самооценку, особенно у подростков.' },
      ],
      q: [
        { q: '…о том, что у влияния денег есть предел?', o: ['A', 'B', 'C', 'D'], a: 1, why: '«nur bis zu einem bestimmten Einkommen».' },
        { q: '…о негативном эффекте?', o: ['A', 'B', 'C', 'D'], a: 3, why: '«senkt das Selbstwertgefühl».' },
        { q: '…о простом ежедневном упражнении?', o: ['A', 'B', 'C', 'D'], a: 0, why: '«täglich drei Dinge aufschreibt».' },
        { q: '…о пользе помощи другим?', o: ['A', 'B', 'C', 'D'], a: 2, why: '«Anderen zu helfen, wirkt … auf beide Seiten».' },
      ] },
    { k: 'hoeren', title: 'Führung durch eine Ausstellung', ts: 'Goethe C1 Hörverstehen (Führung, Notizen) · Sicher! C1: Kunst und Kultur',
      task: 'Прослушайте фрагмент экскурсии по выставке современного искусства. Правильно или неправильно?',
      text: [
        { t: 'Führerin: Meine Damen und Herren, vor uns sehen Sie eine Installation aus 3000 gebrauchten Handys, gesammelt von Schülern aus Kassel.', ru: 'Экскурсовод: Дамы и господа, перед нами инсталляция из 3000 подержанных мобильных телефонов, собранных школьниками из Касселя.' },
        { t: 'Aus der Nähe betrachtet, wirkt sie chaotisch; aus der Entfernung erkennt man das Gesicht eines Kindes.', ru: 'Если смотреть вблизи, она кажется хаотичной; издали узнаёшь лицо ребёнка.' },
        { t: 'Die Künstlerin will damit auf die Rohstoffe aufmerksam machen, die für unsere Geräte unter oft schlimmen Bedingungen abgebaut werden.', ru: 'Этим художница хочет обратить внимание на сырьё, которое для наших устройств добывают часто в ужасных условиях.' },
        { t: 'Nach der Ausstellung werden die Handys fachgerecht recycelt.', ru: 'После выставки телефоны будут надлежащим образом переработаны.' },
      ],
      q: [
        { q: 'Инсталляция состоит из новых телефонов.', o: ['Richtig', 'Falsch'], a: 1, why: '«3000 gebrauchten Handys» — подержанных.' },
        { q: 'Издали в инсталляции видно лицо ребёнка.', o: ['Richtig', 'Falsch'], a: 0, why: '«aus der Entfernung erkennt man das Gesicht eines Kindes».' },
        { q: 'После выставки телефоны выбросят.', o: ['Richtig', 'Falsch'], a: 1, why: '«werden … fachgerecht recycelt».' },
      ] },
    { k: 'sprechen', title: 'Ein Kunstwerk beschreiben und deuten', ts: 'Goethe C1 Mündlicher Ausdruck 1 (Vortrag) · Sicher! C1: Kunst',
      task: 'Опишите любимую картину или произведение искусства (2–3 минуты): что изображено, как оно действует на вас, что, по-вашему, хотел сказать автор.',
      cards: ['Werk und Künstler (Apposition)', 'Beschreibung', 'Wirkung', 'Deutung'],
      model: [
        { t: 'Ich möchte Ihnen „Der Wanderer über dem Nebelmeer“ vorstellen, ein Gemälde von Caspar David Friedrich, dem wichtigsten Maler der deutschen Romantik.', ru: 'Я хочу представить вам «Странника над морем тумана», картину Каспара Давида Фридриха, важнейшего художника немецкого романтизма.' },
        { t: 'Im Vordergrund steht ein Mann auf einem Felsen, mit dem Rücken zum Betrachter; im Hintergrund sieht man Berge im Nebel.', ru: 'На переднем плане стоит мужчина на скале спиной к зрителю; на заднем плане видны горы в тумане.' },
        { t: 'Ganz in den Anblick versunken, scheint er die Welt um sich herum zu vergessen.', ru: 'Полностью погружённый в созерцание, он, кажется, забывает мир вокруг.' },
        { t: 'Es ist gerade diese Stille, die mich an dem Bild fasziniert. Genau genommen sehen wir nicht die Landschaft, sondern das Gefühl eines Menschen.', ru: 'Именно эта тишина завораживает меня в картине. Строго говоря, мы видим не пейзаж, а чувство человека.' },
      ], why: 'Описание произведения C1: приложение (dem wichtigsten Maler), причастный оборот, выделение через es ist … , die.' },
  ],
});

_T('c1-14', {
  rm: [
    { de: 'Während der Elternzeit besteht Kündigungsschutz.', ru: 'Во время отпуска по уходу за ребёнком действует защита от увольнения.', f: 'социальное право' },
    { de: 'Aufgrund der demografischen Entwicklung …', ru: 'Из-за демографического развития…', f: 'причина (предлог)' },
    { de: 'Infolgedessen müsste das Rentenalter steigen, es sei denn, …', ru: 'Вследствие этого пенсионный возраст должен был бы вырасти, если только не…', f: 'следствие + ограничение' },
    { de: 'Durch die Einführung einer Bürgerversicherung ließe sich …', ru: 'Введением всеобщего страхования можно было бы…', f: 'способ (предлог)' },
  ],
  tasks: [
    { k: 'hoeren', title: 'Beratungsgespräch: Elternzeit und Elterngeld', ts: 'DVV C1 Beruf: Elternzeit/Mutterschutz, Sozialversicherungssystem · Goethe C1 Hören 1',
      task: 'Прослушайте консультацию и выберите правильный ответ.',
      text: [
        { t: 'Beraterin: Elternzeit können Sie bis zum dritten Geburtstag Ihres Kindes nehmen, und zwar beide Elternteile.', ru: 'Консультант: Отпуск по уходу вы можете взять до трёхлетия ребёнка, а именно оба родителя.' },
        { t: 'Sie müssen sie spätestens sieben Wochen vorher schriftlich bei Ihrem Arbeitgeber beantragen.', ru: 'Подать заявление работодателю нужно письменно не позже чем за семь недель.' },
        { t: 'Das Elterngeld beträgt etwa 65 Prozent Ihres bisherigen Nettoeinkommens und wird bis zu 14 Monate gezahlt, sofern beide Eltern mindestens zwei Monate nehmen.', ru: 'Родительское пособие составляет около 65 % прежнего дохода нетто и выплачивается до 14 месяцев, если оба родителя берут минимум по два месяца.' },
        { t: 'Während der Elternzeit sind Sie vor einer Kündigung geschützt, und die Krankenversicherung läuft beitragsfrei weiter.', ru: 'Во время отпуска вы защищены от увольнения, а медицинское страхование продолжается без взносов.' },
      ],
      q: [
        { q: 'До какого возраста ребёнка можно брать отпуск?', o: ['До трёх лет', 'До одного года', 'До шести лет'], a: 0, why: '«bis zum dritten Geburtstag».' },
        { q: 'За какой срок нужно подать заявление?', o: ['Не позже чем за 7 недель', 'За 3 месяца', 'За 2 недели'], a: 0, why: '«spätestens sieben Wochen vorher».' },
        { q: 'При каком условии пособие платят 14 месяцев?', o: ['Если оба родителя берут минимум по 2 месяца', 'Если доход низкий', 'Всегда'], a: 0, why: '«sofern beide Eltern mindestens zwei Monate nehmen».' },
      ] },
    { k: 'schreiben', title: 'Erörterung: Rente mit 70?', ts: 'TestDaF Schreiben (Argumentation, TDN 5) / Goethe C1 Schreiben 1', words: 200,
      task: 'Напишите аргументированный текст: должен ли пенсионный возраст вырасти до 70 лет? Выражайте связи разными средствами (союз — наречие — предлог).',
      points: ['ситуация и причины', 'аргументы за', 'аргументы против', 'альтернативы', 'ваша позиция'],
      model: [
        { t: 'Aufgrund der steigenden Lebenserwartung wird immer häufiger eine Rente mit 70 gefordert.', ru: 'Из-за роста продолжительности жизни всё чаще требуют пенсии в 70 лет.' },
        { t: 'Da immer weniger Erwerbstätige für immer mehr Rentner aufkommen, gerät das System unter Druck; folglich scheint ein späterer Ruhestand logisch.', ru: 'Поскольку всё меньше работающих обеспечивает всё больше пенсионеров, система оказывается под давлением; следовательно, более поздний выход на пенсию кажется логичным.' },
        { t: 'Trotz dieser Logik wäre eine pauschale Erhöhung ungerecht, denn wer körperlich arbeitet, kann oft schon mit 60 nicht mehr.', ru: 'Несмотря на эту логику, огульное повышение было бы несправедливым, ведь тот, кто работает физически, часто уже в 60 не может.' },
        { t: 'Durch eine flexible Rente oder die Einbeziehung von Beamten und Selbstständigen ließe sich das System ebenfalls stabilisieren.', ru: 'Гибкой пенсией или включением госслужащих и самозанятых также можно было бы стабилизировать систему.' },
        { t: 'Ich halte deshalb flexible Modelle für gerechter als ein starres Rentenalter von 70 Jahren.', ru: 'Поэтому я считаю гибкие модели более справедливыми, чем жёсткий пенсионный возраст в 70 лет.' },
      ], why: 'TDN 5: разнообразие средств связи (aufgrund, da, folglich, trotz, durch) вместо однообразного weil/aber.' },
    { k: 'lesen', title: 'Tagesordnung und Protokoll einer Betriebsversammlung', ts: 'DVV C1 Beruf: Tagesordnung, Protokoll, Onlineschulung, Digitalisierung in der Arbeitswelt',
      task: 'Прочитайте выдержку из протокола и ответьте на вопросы.',
      text: [
        { t: 'TOP 1: Digitalisierung der Personalverwaltung. Ab 1. März werden Urlaubsanträge und Krankmeldungen ausschließlich über das Intranet eingereicht.', ru: 'П. 1: Цифровизация кадрового учёта. С 1 марта заявления на отпуск и больничные подаются исключительно через интранет.' },
        { t: 'Für alle Beschäftigten findet vorab eine verpflichtende Onlineschulung von 90 Minuten statt.', ru: 'Для всех сотрудников заранее проводится обязательный онлайн-тренинг на 90 минут.' },
        { t: 'TOP 2: Betriebliche Altersvorsorge. Der Arbeitgeberzuschuss wird von 15 auf 20 Prozent erhöht.', ru: 'П. 2: Корпоративное пенсионное обеспечение. Доплата работодателя повышается с 15 до 20 процентов.' },
        { t: 'Beschluss: einstimmig angenommen. Nächste Sitzung: 12. April. Protokoll: J. Weber.', ru: 'Решение: принято единогласно. Следующее заседание: 12 апреля. Протокол вела Ю. Вебер.' },
      ],
      q: [
        { q: 'Как с 1 марта подаются заявления на отпуск?', o: ['Только через интранет', 'Бумажным письмом', 'По телефону'], a: 0, why: '«ausschließlich über das Intranet».' },
        { q: 'Что обязательно для всех сотрудников?', o: ['Онлайн-тренинг на 90 минут', 'Медосмотр', 'Курс немецкого'], a: 0, why: '«verpflichtende Onlineschulung von 90 Minuten».' },
        { q: 'Как изменилась доплата работодателя к пенсии?', o: ['С 15 до 20 %', 'С 20 до 15 %', 'Не изменилась'], a: 0, why: '«von 15 auf 20 Prozent erhöht».' },
      ] },
  ],
});
