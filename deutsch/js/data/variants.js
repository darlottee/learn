/* KLAR — «Как сказать иначе»: варианты выражений для B2–C2 (против тавтологии).
   Формат:  # категория · ## id | заголовок | «глосса» | ключевые леммы
            ? почему так · - вариант | перевод | стиль | уровень | заметка | пример = перевод
            ! упражнение: [[*верно|*верно|неверно~почему]]
   Стиль: р — разговорный, у — устный/нейтральный, н — нейтральный, п — письменный, ф — книжный/формальный.
   Содержание оригинальное. */
const VAR_STYLE = { р: 'разговорный', у: 'устный', н: 'нейтральный', п: 'письменный', ф: 'книжный' };
const VAR_SRC = `
# Эссе и дискуссия
## meinung | Своё мнение | «я думаю», «по-моему» | denken finden glauben meinen Meinung Ansicht
? Самое частое повторение в эссе и на устной части — «ich denke». Варианты отличаются стилем и порядком слов. После вводных выражений в начале предложения (Meiner Meinung nach, Meines Erachtens) глагол стоит сразу на втором месте. После «dass» — в конце. «Ich finde» — оценка (нравится / не нравится), «ich glaube» — скорее предположение, в эссе звучит неуверенно.
- Ich denke, dass … | я думаю, что … | н | B1 | Нейтрально, но в эссе не повторяйте больше одного раза. | Ich denke, dass das Projekt Erfolg haben wird. = Я думаю, что проект будет успешным.
- Ich finde, dass … | я считаю, мне кажется | у | B1 | Это оценка: «по мне, это хорошо или плохо». Для аргумента в эссе слабовато. | Ich finde, dass die Stadt zu laut ist. = По-моему, город слишком шумный.
- Meiner Meinung nach … | по моему мнению | н | B1 | Без «nach» неправильно. Дальше сразу глагол: Meiner Meinung nach ist … | Meiner Meinung nach ist das Angebot zu teuer. = По-моему, предложение слишком дорогое.
- Ich bin der Ansicht / Auffassung, dass … | я придерживаюсь мнения, что … | п | B2 | Хороший нейтрально-письменный вариант для эссе и письма. | Ich bin der Ansicht, dass Bildung kostenlos sein sollte. = Я придерживаюсь мнения, что образование должно быть бесплатным.
- Ich gehe davon aus, dass … | я исхожу из того, что … | п | B2 | Осторожнее, чем «ich denke»: это предположение, на котором вы строите вывод. | Ich gehe davon aus, dass die Preise weiter steigen. = Я исхожу из того, что цены будут расти дальше.
- Meines Erachtens … | на мой взгляд | ф | C1 | Книжно, для эссе и деловой речи. Глагол сразу после: Meines Erachtens fehlt … | Meines Erachtens fehlt dem Plan eine klare Finanzierung. = На мой взгляд, плану не хватает чёткого финансирования.
- Ich vertrete den Standpunkt, dass … | я отстаиваю позицию, что … | ф | B2 | Звучит твёрдо — для дискуссии и аргументации. | Ich vertrete den Standpunkt, dass Forschung unabhängig bleiben muss. = Я отстаиваю позицию, что наука должна оставаться независимой.
- Aus meiner Sicht … | с моей точки зрения | н | B2 | Нейтрально и коротко, подходит и устно, и письменно. | Aus meiner Sicht ist die Lösung zu kompliziert. = С моей точки зрения, решение слишком сложное.
- Es spricht einiges dafür, dass … | многое говорит за то, что … | ф | C1 | Безлично: мнение подаётся как вывод из фактов. Академично. | Es spricht einiges dafür, dass die Maßnahme wirkt. = Многое говорит за то, что мера действует.
- Ich neige zu der Auffassung, dass … | я склоняюсь к мнению, что … | ф | C2 | Очень сдержанно, подчёркивает взвешенность. | Ich neige zu der Auffassung, dass beide Seiten Recht haben. = Я склоняюсь к мнению, что обе стороны правы.
- Ich find(e) … / Für mich ist … | по мне … | р | B1 | Разговорно. В письменном экзамене лучше не использовать. | Für mich ist das total okay. = По мне, это совершенно нормально.
! [[*Meiner Meinung nach ist|*Aus meiner Sicht ist|Meiner Meinung ist~Без «nach» нельзя: Meiner Meinung nach.|Ich denke ist~После «ich denke» нужна запятая и придаточное или главное предложение: Ich denke, das ist …]] das Homeoffice für viele Familien eine Entlastung. Allerdings [[*bin ich der Ansicht, dass|*gehe ich davon aus, dass|finde ich, dass~«Allerdings finde ich» возможно, но «finde» — это оценка, а здесь нужен аргумент. Выберите письменный вариант.]] nicht jeder zu Hause gut arbeiten kann. [[*Meines Erachtens sollten|*Aus meiner Sicht sollten|Meines Erachtens die Firmen sollten~После «Meines Erachtens» глагол стоит сразу на втором месте: Meines Erachtens sollten die Firmen …]] die Firmen deshalb flexible Modelle anbieten.
## zustimmen | Согласие | «я согласен» | zustimmen einverstanden Recht
? «Ich bin einverstanden» — согласие с предложением или планом (на это можно пойти). Согласие с мнением — «ich stimme zu», «da haben Sie Recht». «Zustimmen» требует дательного падежа: Ich stimme Ihnen zu.
- Ich bin einverstanden. | я согласен (на это) | н | A2 | Про план или предложение, а не про мнение. | Mit dem Termin am Freitag bin ich einverstanden. = Я согласен на встречу в пятницу.
- Da haben Sie Recht. | тут вы правы | у | B1 | Устно, вежливо. | Da haben Sie Recht, das habe ich vergessen. = Тут вы правы, я об этом забыл.
- Ich stimme Ihnen zu. | я с вами согласен | н | B1 | «zustimmen» + дательный: Ihnen, dem Vorschlag. | Ich stimme Ihnen zu: Wir brauchen mehr Zeit. = Я с вами согласен: нам нужно больше времени.
- Das sehe ich genauso. | я вижу это так же | у | B1 | Устно, звучит естественно. | Das sehe ich genauso, die Miete ist zu hoch. = Я вижу это так же, аренда слишком высокая.
- Ich teile diese Auffassung. | я разделяю это мнение | п | B2 | Письменно и в дискуссии. | Ich teile diese Auffassung, denn die Zahlen sprechen dafür. = Я разделяю это мнение, ведь цифры говорят в его пользу.
- Dem kann ich mich nur anschließen. | к этому могу только присоединиться | п | B2 | Вежливое полное согласие в дискуссии. | Dem kann ich mich nur anschließen. Die Lage ist ernst. = К этому могу только присоединиться. Ситуация серьёзная.
- Dem ist nichts hinzuzufügen. | тут нечего добавить | ф | C1 | Формально, подчёркивает полное согласие. | Frau Weber hat alles gesagt, dem ist nichts hinzuzufügen. = Госпожа Вебер сказала всё, тут нечего добавить.
- Genau! / Stimmt! | точно! / верно! | р | A2 | Разговорно, только устно. | Stimmt, das war gestern. = Верно, это было вчера.
- Ich pflichte Ihnen bei. | я с вами соглашаюсь | ф | C2 | Книжно, редко в речи. | In diesem Punkt pflichte ich Ihnen bei. = В этом пункте я с вами соглашаюсь.
! Frau Klein schlägt vor, die Sitzung zu verkürzen. [[*Ich stimme ihr zu|*Ich teile diese Auffassung|Ich bin einverstanden mit ihr~«einverstanden» — согласие на план, а не с человеком; с человеком — «Ich stimme ihr zu».|Ich stimme sie zu~«zustimmen» требует дательного падежа: ihr.]], denn lange Sitzungen ermüden alle. Auch Herr Bauer meint, dass die Pausen wichtig sind. [[*Dem kann ich mich nur anschließen|*Das sehe ich genauso|Genau~«Genau!» — разговорная реплика, в протоколе или письме звучит слишком просто.]]. Mit dem neuen Termin am Montag [[*bin ich einverstanden|stimme ich zu~«zustimmen» требует, кому или чему: dem Termin zustimmen; «mit … einverstanden sein» — согласиться на что-то.|teile ich~«teilen» — разделять мнение, а не соглашаться на срок.]].
## widersprechen | Несогласие и возражение | «я не согласен», «но» | widersprechen Meinung zustimmen
? Прямое «Das ist falsch» звучит грубо. В дискуссии на экзамене возражают мягко: сначала признают часть правды, потом возражают. «widersprechen» требует дательного: Ich widerspreche Ihnen.
- Das sehe ich anders. | я смотрю на это иначе | у | B1 | Вежливо и коротко. | Das sehe ich anders, denn die Kosten sind zu hoch. = Я смотрю на это иначе, ведь расходы слишком велики.
- Ich bin anderer Meinung. | я другого мнения | н | B1 | Нейтрально. | In diesem Punkt bin ich anderer Meinung. = В этом пункте я другого мнения.
- Da muss ich widersprechen. | тут я должен возразить | н | B2 | Ясно, но вежливо. | Da muss ich widersprechen: Die Zahlen sind veraltet. = Тут я должен возразить: цифры устарели.
- Das stimmt nur zum Teil. | это верно лишь отчасти | н | B2 | Частичное несогласие — очень полезно в дискуссии. | Das stimmt nur zum Teil, denn viele Firmen sparen. = Это верно лишь отчасти, ведь многие фирмы экономят.
- Ich habe da meine Zweifel. | у меня есть сомнения | у | B2 | Мягко, устно. | Ob das funktioniert? Ich habe da meine Zweifel. = Сработает ли это? У меня есть сомнения.
- Dem kann ich nicht zustimmen. | с этим я не могу согласиться | п | B2 | Письменно и твёрдо. | Dem kann ich nicht zustimmen, da Beweise fehlen. = С этим я не могу согласиться, так как нет доказательств.
- Das halte ich für fragwürdig. | это я считаю сомнительным | п | C1 | Критично, но корректно. | Diese Schlussfolgerung halte ich für fragwürdig. = Этот вывод я считаю сомнительным.
- Dieser Einschätzung möchte ich entgegenhalten, dass … | этой оценке я хотел бы возразить, что … | ф | C1 | Академично, для эссе и докладов. | Dieser Einschätzung möchte ich entgegenhalten, dass die Studie sehr klein war. = Этой оценке я хотел бы возразить, что исследование было очень маленьким.
- So einfach ist das nicht. | всё не так просто | р | B1 | Разговорно. | So einfach ist das nicht, glaub mir. = Всё не так просто, поверь.
- Quatsch! / Das stimmt doch gar nicht! | чепуха! / да это неправда! | р | B1 | Грубо — на экзамене нельзя. | Quatsch, das stimmt doch gar nicht! = Чепуха, это же неправда!
! Herr Lang behauptet, dass E-Autos keine Nachteile haben. [[*Das stimmt nur zum Teil|*Das sehe ich anders|Quatsch~Грубо: в дискуссии на экзамене снимут баллы за речевую вежливость.]], denn die Batterien sind teuer. Er meint außerdem, dass der Strom immer sauber ist. [[*Da muss ich widersprechen|*Dem kann ich nicht zustimmen|Da muss ich ihn widersprechen~«widersprechen» требует дательного: ihm widersprechen.]]: Viel Strom kommt noch aus Kohle. Seine Schlussfolgerung [[*halte ich für fragwürdig|halte ich fragwürdig~Нужно «für»: etwas für fragwürdig halten.|sehe ich anders für~Смешение двух выражений: либо «sehe ich anders», либо «halte ich für fragwürdig».]].
## vermutung | Предположение | «наверное», «может быть» | vielleicht wahrscheinlich vermuten
? Одно и то же «vielleicht» в каждом предложении делает текст беспомощным. Степени уверенности: vielleicht / möglicherweise (может быть) < vermutlich / wahrscheinlich (вероятно) < höchstwahrscheinlich (почти наверняка). Модальный глагол «dürfte» — элегантный книжный способ выразить вероятность.
- vielleicht | может быть | н | A2 | Нейтрально, но в эссе не злоупотребляйте. | Vielleicht kommt er später. = Может быть, он придёт позже.
- wahrscheinlich | вероятно | н | B1 | Довольно высокая уверенность. | Das Wetter wird wahrscheinlich schlechter. = Погода, вероятно, ухудшится.
- möglicherweise | возможно | п | B2 | Письменный вариант «vielleicht». | Möglicherweise sind die Daten unvollständig. = Возможно, данные неполные.
- vermutlich | предположительно | п | B2 | Часто в новостях и отчётах. | Der Schaden ist vermutlich größer als gedacht. = Ущерб, предположительно, больше, чем думали.
- Es ist anzunehmen, dass … | можно предположить, что … | ф | C1 | Безлично, академично. | Es ist anzunehmen, dass die Nachfrage steigt. = Можно предположить, что спрос вырастет.
- Das dürfte … sein | это, вероятно, … | ф | C1 | «dürfte» здесь не «разрешено», а «вероятно». | Das dürfte der wichtigste Grund sein. = Это, вероятно, главная причина.
- Ich vermute, dass … | я предполагаю, что … | н | B2 | Нейтрально, от первого лица. | Ich vermute, dass der Zug Verspätung hat. = Я предполагаю, что поезд опаздывает.
- Es ist nicht auszuschließen, dass … | нельзя исключать, что … | ф | C1 | Осторожная формулировка для рисков. | Es ist nicht auszuschließen, dass weitere Kosten entstehen. = Нельзя исключать, что возникнут дополнительные расходы.
- womöglich | чего доброго, пожалуй | п | C2 | Часто с оттенком опасения. | Womöglich ist es schon zu spät. = Пожалуй, уже слишком поздно.
! Die Umfrage ist klein. [[*Möglicherweise sind|*Vermutlich sind|Möglicherweise die Ergebnisse sind~После наречия в начале глагол сразу на втором месте: Möglicherweise sind die Ergebnisse …]] die Ergebnisse deshalb nicht repräsentativ. [[*Es ist anzunehmen, dass|*Ich vermute, dass|Vielleicht dass~«vielleicht» — наречие, после него не ставят «dass».]] ältere Menschen seltener geantwortet haben. Das [[*dürfte|darf~«darf» — «разрешено». Вероятность выражает «dürfte».|*könnte]] die Zahlen stark beeinflusst haben.
## argument | Привести аргумент | «первый аргумент», «за это говорит» | Argument Grund sprechen
? В эссе TestDaF и Goethe важно не просто перечислять, а явно маркировать аргументы. «Für etwas sprechen» — «говорить в пользу»; после «dafür spricht» глагол на втором месте, подлежащее — сам аргумент.
- Ein wichtiges Argument ist … | важный аргумент — … | н | B1 | Нейтрально. | Ein wichtiges Argument ist der Preis. = Важный аргумент — цена.
- Dafür spricht, dass … | в пользу этого говорит то, что … | п | B2 | Классика эссе. | Dafür spricht, dass die Kosten sinken. = В пользу этого говорит то, что расходы снижаются.
- Für … spricht vor allem … | за … говорит прежде всего … | п | B2 | Можно назвать, в пользу чего. | Für das Fahrrad spricht vor allem die Gesundheit. = За велосипед говорит прежде всего здоровье.
- Ein weiterer Punkt ist … | ещё один момент — … | н | B1 | Для второго и третьего аргумента. | Ein weiterer Punkt ist die Umwelt. = Ещё один момент — окружающая среда.
- Hinzu kommt, dass … | к этому добавляется то, что … | п | B2 | Усиливает: «и ещё к тому же». | Hinzu kommt, dass viele Menschen allein leben. = К этому добавляется то, что многие люди живут одни.
- Nicht zu vergessen ist … | нельзя забывать … | п | C1 | Глагол сразу на втором месте. | Nicht zu vergessen ist der Zeitaufwand. = Нельзя забывать о затратах времени.
- Ein gewichtiges Argument liefert … | весомый аргумент даёт … | ф | C1 | «gewichtig» — весомый. | Ein gewichtiges Argument liefert die neue Studie. = Весомый аргумент даёт новое исследование.
- Ausschlaggebend ist dabei … | решающим при этом является … | ф | C1 | Для самого сильного аргумента. | Ausschlaggebend ist dabei die Sicherheit. = Решающим при этом является безопасность.
! Viele Städte wollen Autos aus dem Zentrum verbannen. [[*Dafür spricht, dass|*Ein wichtiges Argument ist, dass|Dafür spricht, weil~После «Dafür spricht» нужен «dass», а не «weil».]] die Luft sauberer wird. [[*Hinzu kommt, dass|*Ein weiterer Punkt ist, dass|Hinzu kommt, weil~«Hinzu kommt, dass …» — устойчивая формула с «dass».]] Fußgänger sich sicherer fühlen. [[*Ausschlaggebend ist dabei|*Nicht zu vergessen ist|Ausschlaggebend dabei ist~Глагол «ist» стоит на втором месте сразу после «Ausschlaggebend»; «dabei» идёт после глагола.]] aber die Gesundheit der Kinder.
## gegenargument | Контраргумент и уступка | «но», «однако», «хотя» | aber trotzdem allerdings jedoch Nachteil
? «Aber» — самое частое слово в эссе. Разнообразие даёт не только лексика, но и структура: «zwar … aber», «einerseits … andererseits», «trotz + Genitiv». «Jedoch», «allerdings», «dennoch» могут стоять на первом месте (тогда глагол сразу после) или в середине.
- aber | но | н | A1 | Стоит между предложениями и не меняет порядок слов. | Das Hotel ist schön, aber teuer. = Отель красивый, но дорогой.
- jedoch | однако | п | B2 | Письменно. Jedoch ist … / Das ist jedoch … | Die Idee ist gut, sie ist jedoch schwer umzusetzen. = Идея хорошая, однако её трудно реализовать.
- allerdings | впрочем, правда | н | B2 | Ограничивает сказанное. | Das Angebot ist günstig. Allerdings gilt es nur bis Freitag. = Предложение выгодное. Правда, действует только до пятницы.
- zwar …, aber … | хотя …, но … | н | B1 | Признаём, потом возражаем. | Das Auto ist zwar alt, aber zuverlässig. = Машина хоть и старая, но надёжная.
- trotzdem / dennoch | тем не менее | н | B1 | «dennoch» — письменнее. После них глагол на втором месте. | Es regnete. Dennoch fand das Fest statt. = Шёл дождь. Тем не менее праздник состоялся.
- Einerseits …, andererseits … | с одной стороны …, с другой … | н | B2 | Взвешенное сравнение двух сторон. | Einerseits spart man Zeit, andererseits fehlt der Kontakt. = С одной стороны, экономишь время, с другой — не хватает общения.
- Dem steht entgegen, dass … | этому противоречит то, что … | ф | C1 | Книжно, для контраргумента. | Dem steht entgegen, dass die Technik noch teuer ist. = Этому противоречит то, что техника пока дорогая.
- Gegen … spricht, dass … | против … говорит то, что … | п | B2 | Пара к «Dafür spricht». | Gegen diese Lösung spricht, dass sie lange dauert. = Против этого решения говорит то, что оно занимает много времени.
- nichtsdestotrotz | тем не менее, несмотря ни на что | ф | C1 | Очень книжно, не чаще раза за текст. | Nichtsdestotrotz bleibt das Ziel richtig. = Тем не менее цель остаётся верной.
! Online-Kurse sind flexibel. [[*Allerdings fehlt|*Jedoch fehlt|Allerdings der direkte Kontakt fehlt~После «Allerdings» в начале глагол стоит на втором месте: Allerdings fehlt …]] oft der direkte Kontakt zu den Lehrenden. Viele Lernende sind [[*zwar motiviert, aber|motiviert, zwar aber~Порядок: «zwar …, aber …».|*einerseits motiviert, andererseits]] schnell abgelenkt. [[*Dennoch sind|*Trotzdem sind|Trotzdem Online-Kurse sind~После «Trotzdem» глагол сразу на втором месте: Trotzdem sind Online-Kurse …]] Online-Kurse für Berufstätige oft die einzige Möglichkeit.
## grund | Причина | «потому что» | weil Grund Ursache denn
? «Weil» отправляет глагол в конец, «denn» — нет (порядок как в обычном предложении). «Da» в начале предложения — письменный вариант «weil». Предлоги «wegen» и «aufgrund» требуют родительного падежа, после них идёт существительное, а не предложение.
- weil … | потому что | н | A2 | Глагол в конце. | Ich bleibe zu Hause, weil ich krank bin. = Я остаюсь дома, потому что болею.
- denn … | ведь, так как | н | A2 | Порядок слов прямой: denn ich bin … | Ich bleibe zu Hause, denn ich bin krank. = Я остаюсь дома, ведь я болею.
- da … | так как | п | B1 | Часто в начале: Da …, … | Da es regnet, fällt das Spiel aus. = Так как идёт дождь, игра отменяется.
- wegen + Gen. | из-за | н | B1 | Дальше существительное: wegen des Wetters. | Wegen des Streiks fahren keine Züge. = Из-за забастовки поезда не ходят.
- aufgrund + Gen. | на основании, вследствие | п | B2 | Письменный вариант «wegen». | Aufgrund der hohen Kosten wurde das Projekt gestoppt. = Вследствие высоких расходов проект остановили.
- Der Grund dafür ist, dass … | причина в том, что … | н | B2 | Хорошо, чтобы начать объяснение. | Der Grund dafür ist, dass viele Fachkräfte fehlen. = Причина в том, что не хватает специалистов.
- … ist darauf zurückzuführen, dass … | объясняется тем, что … | ф | C1 | Академично, часто при описании графиков. | Der Anstieg ist darauf zurückzuführen, dass mehr Menschen online kaufen. = Рост объясняется тем, что больше людей покупают онлайн.
- … liegt an … | дело в … | у | B2 | Разговорно-нейтрально: Das liegt am Preis. | Das liegt an der schlechten Verbindung. = Дело в плохой связи.
- angesichts + Gen. | ввиду, учитывая | ф | C1 | Книжно: angesichts der Lage. | Angesichts der Lage müssen wir schnell handeln. = Ввиду ситуации нам нужно действовать быстро.
! Immer mehr Menschen arbeiten im Homeoffice. [[*Der Grund dafür ist, dass|*Das liegt daran, dass|Der Grund dafür ist, weil~После «Der Grund dafür ist» ставится «dass», а не «weil».]] viele Firmen Büroräume sparen wollen. [[*Aufgrund der|*Wegen der|Aufgrund die~«aufgrund» требует родительного падежа: aufgrund der Digitalisierung.]] Digitalisierung ist das technisch einfach. Der Anstieg [[*ist vor allem darauf zurückzuführen, dass|liegt darauf, dass~Смешение: либо «liegt daran, dass», либо «ist darauf zurückzuführen, dass».|*liegt vor allem daran, dass]] Pendeln teuer geworden ist.
## folge | Следствие | «поэтому», «в результате» | deshalb also Folge führen
? «Deshalb», «daher», «deswegen», «folglich», «somit» стоят на первом месте — тогда глагол сразу после них. «So dass» (или «sodass») — союз, глагол в конце. «führen zu + Dat.» — «приводить к».
- deshalb / deswegen | поэтому | н | A2 | Глагол сразу после: Deshalb bleibe ich … | Es regnet, deshalb bleiben wir zu Hause. = Идёт дождь, поэтому мы остаёмся дома.
- also | значит, итак | у | A2 | Устно. В эссе лучше «folglich». | Der Laden ist zu, also kaufen wir morgen ein. = Магазин закрыт, значит, купим завтра.
- daher | поэтому, отсюда | п | B1 | Письменнее, чем «deshalb». | Die Nachfrage ist gestiegen, daher steigen die Preise. = Спрос вырос, поэтому цены растут.
- sodass / so dass | так что | н | B1 | Глагол в конце. | Der Zug hatte Verspätung, sodass ich den Termin verpasste. = Поезд опоздал, так что я пропустил встречу.
- folglich | следовательно | п | B2 | Логический вывод. | Die Kosten steigen, folglich müssen wir sparen. = Расходы растут, следовательно, нам нужно экономить.
- … führt zu … | … приводит к … | н | B2 | «zu» + дательный: führt zu einem Anstieg. | Stress führt oft zu Schlafproblemen. = Стресс часто приводит к проблемам со сном.
- somit | тем самым | п | C1 | Подводит итог одного шага рассуждения. | Die Studie ist klein und somit wenig aussagekräftig. = Исследование маленькое и тем самым малоинформативное.
- infolgedessen | вследствие этого | ф | C1 | Книжно. | Der Fluss trat über die Ufer, infolgedessen wurde die Straße gesperrt. = Река вышла из берегов, вследствие этого дорогу перекрыли.
- … hat zur Folge, dass … | … влечёт за собой то, что … | ф | B2 | Для последствий в эссе. | Der Klimawandel hat zur Folge, dass Gletscher schmelzen. = Изменение климата влечёт за собой таяние ледников.
! Die Mieten in den Städten steigen stark. [[*Daher ziehen|*Deshalb ziehen|Daher viele Familien ziehen~После «Daher» в начале глагол сразу на втором месте: Daher ziehen viele Familien …]] viele Familien aufs Land. Das [[*führt zu|*hat zur Folge|führt~Нужно «zu»: führt zu längeren Wegen.]] längeren Wegen zur Arbeit. Die Pendler verbringen [[*folglich|also~Возможно в устной речи, но в письменном тексте лучше «folglich».|*somit]] mehr Zeit im Auto.
## beispiel | Пример | «например» | Beispiel zeigen
? «Zum Beispiel» в каждом абзаце — типичная ошибка. «Beispielsweise» и «etwa» стоят в середине предложения. «So» в начале предложения тоже вводит пример: So zeigt eine Studie …
- zum Beispiel (z. B.) | например | н | A2 | Нейтрально. Сокращение «z. B.» — только в письменном тексте. | Viele Länder, zum Beispiel Schweden, fördern Radwege. = Многие страны, например Швеция, развивают велодорожки.
- beispielsweise | например | п | B2 | Письменный синоним. | In Berlin gibt es beispielsweise viele Parks. = В Берлине, например, много парков.
- etwa | например, к примеру | п | B2 | Короткий книжный вариант. | Manche Berufe, etwa die Pflege, sind schlecht bezahlt. = Некоторые профессии, к примеру уход за больными, плохо оплачиваются.
- So … | так, … (в качестве примера) | п | B2 | В начале предложения; глагол сразу после. | So zeigt eine Umfrage, dass … = Так, опрос показывает, что …
- Ein gutes Beispiel dafür ist … | хороший пример этого — … | н | B1 | Чтобы подробно разобрать пример. | Ein gutes Beispiel dafür ist das Recycling von Glas. = Хороший пример этого — переработка стекла.
- Das zeigt sich etwa an … | это видно, например, по … | ф | C1 | Связывает тезис и пример. | Das zeigt sich etwa an den Mietpreisen. = Это видно, например, по ценам на аренду.
- wie etwa … | как, например, … | п | B2 | Перечисление внутри предложения. | Große Städte wie etwa München sind teuer. = Большие города, как, например, Мюнхен, дорогие.
- insbesondere | в особенности | п | B2 | Выделяет главный пример. | Insbesondere junge Menschen nutzen die App. = В особенности молодые люди пользуются приложением.
! Viele Unternehmen setzen auf Homeoffice. [[*So zeigt|*Beispielsweise zeigt|So eine Studie zeigt~После «So» в начале глагол стоит сразу: So zeigt eine Studie …]] eine Studie, dass 40 Prozent zu Hause arbeiten. Manche Branchen, [[*etwa die IT,|*wie etwa die IT,|zum Beispiel die IT~Нужны запятые с обеих сторон, а в письменном тексте лучше «etwa» или «wie etwa».]] profitieren besonders. [[*Ein gutes Beispiel dafür ist|*Dafür steht etwa|Ein gutes Beispiel dafür sind~Подлежащее одно — «ein Beispiel», поэтому «ist».]] die Firma Nordtech.
## vergleich | Сравнение | «по сравнению с», «а», «в отличие от» | vergleichen Unterschied während
? В описании графиков и сравнении стран одно «aber» не работает. «Während» — союз (глагол в конце), он противопоставляет две части. «Im Gegensatz zu» и «im Vergleich zu» требуют дательного падежа.
- … als … | чем | н | A2 | После сравнительной степени: größer als. | Berlin ist größer als Hamburg. = Берлин больше Гамбурга.
- im Vergleich zu + Dat. | по сравнению с | н | B1 | Дательный падеж. | Im Vergleich zu 2010 ist die Zahl gestiegen. = По сравнению с 2010 годом число выросло.
- im Gegensatz zu + Dat. | в отличие от | н | B1 | Противопоставление. | Im Gegensatz zu Frankreich gibt es hier kein Tempolimit. = В отличие от Франции, здесь нет ограничения скорости.
- während … | в то время как | п | B2 | Глагол в конце. | Während die Preise steigen, sinken die Löhne. = В то время как цены растут, зарплаты падают.
- verglichen mit + Dat. | в сравнении с | п | B2 | Письменный вариант. | Verglichen mit dem Vorjahr ist der Umsatz gering. = В сравнении с прошлым годом оборот невелик.
- … hingegen / dagegen | … же, напротив | п | B2 | В середине второго предложения: Spanien hingegen … | In Italien sank die Zahl, in Spanien hingegen stieg sie. = В Италии число упало, в Испании же выросло.
- Ähnlich wie … | подобно … | н | B2 | Для сходства. | Ähnlich wie in Polen ist die Lage hier stabil. = Подобно Польше, здесь ситуация стабильна.
- … unterscheidet sich von … durch … | … отличается от … тем, что … / по … | п | B2 | Для подробного сравнения. | Das Modell unterscheidet sich vom Vorgänger durch den Preis. = Модель отличается от предшественника ценой.
- … weist deutliche Parallelen zu … auf | … имеет явные параллели с … | ф | C1 | Академично. | Die Entwicklung weist deutliche Parallelen zu den 1990er Jahren auf. = Развитие имеет явные параллели с 1990-ми годами.
! In Deutschland fahren 10 Prozent mit dem Rad zur Arbeit. [[*In den Niederlanden hingegen sind|*In den Niederlanden dagegen sind|In den Niederlanden aber es sind~Порядок слов: глагол «sind» стоит на втором месте.]] es fast 30 Prozent. [[*Im Vergleich zu|*Verglichen mit|Im Vergleich zu den~Смотрите на род: Dänemark — среднего рода без артикля, «zu Dänemark».]] Dänemark liegt Deutschland also weit zurück. [[*Während|Wegen~«wegen» — причина, а не противопоставление.|*Obwohl]] Städte wie Münster schon viel investiert haben, fehlen anderswo Radwege.
## ergaenzung | Добавить ещё | «кроме того», «также» | außerdem auch zusätzlich
? «Außerdem» в начале каждого абзаца — классический повтор. Все эти слова в начале предложения требуют, чтобы глагол шёл сразу за ними. «Hinzu kommt, dass» и «Nicht nur …, sondern auch …» меняют структуру — это ценится выше, чем просто замена слова.
- außerdem | кроме того | н | A2 | Нейтрально. | Außerdem ist das Zimmer sehr hell. = Кроме того, комната очень светлая.
- auch | также, тоже | н | A1 | Внутри предложения. | Die Wohnung ist auch günstig. = Квартира к тому же недорогая.
- zudem | к тому же | п | B2 | Письменный «außerdem». | Zudem fehlen klare Regeln. = К тому же нет чётких правил.
- darüber hinaus | помимо этого | п | B2 | Для нового аргумента. | Darüber hinaus spart man Geld. = Помимо этого, экономятся деньги.
- ferner | далее, кроме того | ф | C1 | Очень книжно, в отчётах. | Ferner ist zu prüfen, ob die Daten stimmen. = Далее нужно проверить, верны ли данные.
- nicht nur …, sondern auch … | не только …, но и … | н | B1 | Меняет структуру — сильный приём. | Sport ist nicht nur gesund, sondern macht auch Spaß. = Спорт не только полезен, но и приносит удовольствие.
- Hinzu kommt, dass … | к этому добавляется то, что … | п | B2 | Усиливает. | Hinzu kommt, dass der Weg sehr weit ist. = К этому добавляется то, что дорога очень длинная.
- ebenso | точно так же | п | B2 | Для сходного пункта. | Ebenso wichtig ist die Sicherheit. = Столь же важна безопасность.
- obendrein | вдобавок | р | C1 | Разговорный оттенок, часто с недовольством. | Das Essen war kalt und obendrein teuer. = Еда была холодной и вдобавок дорогой.
! Das neue Gesetz schützt die Mieter. [[*Darüber hinaus erhalten|*Zudem erhalten|Darüber hinaus die Vermieter erhalten~После «Darüber hinaus» глагол на втором месте: Darüber hinaus erhalten die Vermieter …]] die Vermieter mehr Sicherheit. [[*Hinzu kommt, dass|*Außerdem ist es so, dass|Hinzu kommt, weil~«Hinzu kommt» сочетается только с «dass».]] die Verträge einfacher werden. Das Gesetz ist [[*nicht nur fair, sondern auch|nicht nur fair, aber auch~Пара: «nicht nur …, sondern auch …».|*sowohl fair als auch]] leicht verständlich.
## fazit | Вывод | «в итоге», «в заключение» | Fazit zusammenfassen Schluss insgesamt
? Последний абзац эссе обязателен на экзамене. «Zum Schluss» значит «в конце, напоследок» (по времени), а для вывода лучше «abschließend» или «zusammenfassend». После наречий в начале глагол стоит сразу за ними: Zusammenfassend lässt sich sagen …
- Zum Schluss … | в конце | н | A2 | Скорее «напоследок»; для вывода слабо. | Zum Schluss möchte ich mich bedanken. = В конце хочу поблагодарить.
- Insgesamt … | в целом | н | B1 | Нейтрально. | Insgesamt war der Urlaub schön. = В целом отпуск был хорошим.
- Alles in allem … | в общем и целом | н | B1 | Устно и письменно. | Alles in allem überwiegen die Vorteile. = В общем и целом преобладают преимущества.
- Zusammenfassend lässt sich sagen, dass … | подводя итог, можно сказать, что … | п | B2 | Классика заключения в эссе. | Zusammenfassend lässt sich sagen, dass das Projekt erfolgreich war. = Подводя итог, можно сказать, что проект был успешным.
- Abschließend möchte ich betonen, dass … | в заключение хочу подчеркнуть, что … | п | B2 | Для последней мысли. | Abschließend möchte ich betonen, dass Bildung der Schlüssel ist. = В заключение хочу подчеркнуть, что образование — это ключ.
- Mein Fazit lautet: … | мой вывод таков: … | п | B2 | Ясно и коротко. | Mein Fazit lautet: Die Reform ist nötig. = Мой вывод таков: реформа необходима.
- Unterm Strich … | в итоге, по сути | у | C1 | Образно «подведя черту». | Unterm Strich bleibt wenig Gewinn. = В итоге прибыли остаётся мало.
- Im Großen und Ganzen … | в общем и целом | у | B2 | Устно-нейтрально. | Im Großen und Ganzen bin ich zufrieden. = В общем и целом я доволен.
- Aus den genannten Gründen … | по названным причинам | ф | B2 | Связывает вывод с аргументами. | Aus den genannten Gründen lehne ich den Vorschlag ab. = По названным причинам я отклоняю предложение.
! [[*Zusammenfassend lässt sich sagen, dass|Zum Schluss lässt sich sagen, dass~«Zum Schluss» — «напоследок». Для вывода лучше «Zusammenfassend».|Zusammenfassend lässt sich sagen, weil~После «lässt sich sagen» идёт «dass».]] das Homeoffice viele Vorteile bietet. [[*Aus den genannten Gründen bin|*Alles in allem bin|Aus den genannten Gründen ich bin~После вводного выражения глагол стоит на втором месте: … bin ich …]] ich für flexible Regeln. [[*Mein Fazit lautet|*Unterm Strich gilt|Mein Fazit ist lautet~Два глагола подряд: либо «Mein Fazit lautet», либо «Mein Fazit ist».]]: Vertrauen ist wichtiger als Kontrolle.
## einleitung | Начать текст | «сегодня», «в последнее время», «эта тема» | heute Thema heutzutage
? Вступление «Heute ist … ein wichtiges Thema» есть почти в каждом третьем эссе. Экзаменаторы ценят вступление, которое сразу показывает актуальность и спорность темы.
- Heute … / Heutzutage … | сегодня, в наше время | н | B1 | Нейтрально. Глагол сразу после. | Heutzutage hat fast jeder ein Smartphone. = В наше время почти у каждого есть смартфон.
- In letzter Zeit … | в последнее время | н | B1 | Для новой тенденции. | In letzter Zeit sprechen viele über das Klima. = В последнее время многие говорят о климате.
- … wird kontrovers diskutiert | … вызывает споры | п | B2 | Показывает, что у темы есть две стороны. | Das Thema Tempolimit wird kontrovers diskutiert. = Тема ограничения скорости вызывает споры.
- … rückt immer mehr in den Mittelpunkt | … всё больше оказывается в центре внимания | п | C1 | Образно и по-книжному. | Der Datenschutz rückt immer mehr in den Mittelpunkt. = Защита данных всё больше оказывается в центре внимания.
- Die Frage, ob …, beschäftigt viele Menschen. | вопрос о том, …, волнует многих | п | B2 | Хорошо, чтобы сразу сформулировать проблему. | Die Frage, ob Kinder ein Handy brauchen, beschäftigt viele Eltern. = Вопрос, нужен ли детям телефон, волнует многих родителей.
- Kaum ein Thema ist so umstritten wie … | едва ли какая-то тема вызывает столько споров, как … | ф | C1 | Сильное начало. | Kaum ein Thema ist so umstritten wie die Gentechnik. = Едва ли какая-то тема вызывает столько споров, как генная инженерия.
- In der heutigen Gesellschaft … | в современном обществе | п | B2 | Нейтрально-письменно. | In der heutigen Gesellschaft spielt Mobilität eine große Rolle. = В современном обществе мобильность играет большую роль.
- Im Folgenden möchte ich … | далее я хотел бы … | п | B2 | Объявляет план текста. | Im Folgenden möchte ich Vor- und Nachteile abwägen. = Далее я хотел бы взвесить плюсы и минусы.
! [[*In letzter Zeit wird|*Seit einigen Jahren wird|In letzter Zeit es wird~После «In letzter Zeit» глагол на втором месте: … wird …]] immer häufiger über ein Tempolimit gesprochen. [[*Kaum ein Thema ist so umstritten wie|*Wohl kein Thema wird so kontrovers diskutiert wie|Kaum ein Thema ist so umstritten als~После «so … » сравнение — «wie», а не «als».]] dieses. [[*Im Folgenden möchte ich|*Im Folgenden werde ich|Im Folgenden ich möchte~После «Im Folgenden» глагол на втором месте.]] die wichtigsten Argumente darstellen.
## betonen | Подчеркнуть главное | «особенно», «прежде всего» | besonders wichtig betonen
? «Besonders» и «sehr» быстро надоедают. «Vor allem» и «insbesondere» выделяют одну часть; «gerade» — разговорный усилитель; конструкции «Hervorzuheben ist …» и «Es ist … , der/die/das …» выделяют за счёт порядка слов.
- besonders | особенно | н | A2 | Нейтрально. | Besonders im Winter ist es hier kalt. = Особенно зимой здесь холодно.
- vor allem | прежде всего | н | B1 | Выделяет главное. | Vor allem junge Leute ziehen in die Stadt. = Прежде всего молодёжь переезжает в город.
- insbesondere | в особенности | п | B2 | Письменный вариант. | Insbesondere kleine Firmen leiden unter den Kosten. = В особенности малые фирмы страдают от расходов.
- gerade | как раз, именно | у | B2 | Устный усилитель. | Gerade Kinder brauchen viel Bewegung. = Именно детям нужно много движения.
- Hervorzuheben ist … | следует выделить … | ф | C1 | Глагол «ist» сразу после. | Hervorzuheben ist das Engagement der Freiwilligen. = Следует выделить участие волонтёров.
- Ich möchte betonen, dass … | я хочу подчеркнуть, что … | н | B2 | Устно и письменно. | Ich möchte betonen, dass niemand schuld ist. = Я хочу подчеркнуть, что никто не виноват.
- in erster Linie | в первую очередь | п | B2 | Для главной причины или цели. | Das Gesetz soll in erster Linie Kinder schützen. = Закон должен в первую очередь защищать детей.
- Nicht zuletzt … | не в последнюю очередь | п | C1 | Для последнего, но важного пункта. | Nicht zuletzt spielt auch das Geld eine Rolle. = Не в последнюю очередь роль играют и деньги.
- Es ist vor allem …, der / die / das … | это прежде всего …, кто / что … | п | C1 | Выделение через конструкцию. | Es ist vor allem der Preis, der die Kunden abschreckt. = Именно цена прежде всего отпугивает покупателей.
! Die Pandemie hat viele Branchen getroffen, [[*insbesondere|*vor allem|insbesonders~Такого слова нет: правильно «insbesondere».]] die Gastronomie. [[*Hervorzuheben ist|*Besonders wichtig war|Hervorzuheben es ist~После «Hervorzuheben» сразу глагол «ist».]] die Hilfe der Nachbarschaft. [[*Nicht zuletzt hat|*Nicht zuletzt hat auch|Nicht zuletzt die Stadt hat~После «Nicht zuletzt» глагол на втором месте.]] die Stadt schnell reagiert.
## quelle | Ссылка на источник | «по данным», «согласно» | laut Studie Quelle Angabe berichten
? В TestDaF (Schreiben) нужно опираться на график и цитаты. «Laut» и «nach Angaben» требуют дательного или родительного падежа; «zufolge» стоит после существительного и требует дательного: einer Studie zufolge.
- laut + Dat./Gen. | согласно | н | B1 | laut einer Studie / laut dem Bericht. | Laut einer Umfrage lesen Kinder weniger. = Согласно опросу, дети читают меньше.
- Wie … zeigt, … | как показывает … | н | B2 | Мягко вводит источник. | Wie die Grafik zeigt, sinkt die Zahl. = Как показывает график, число снижается.
- nach Angaben + Gen. | по данным | п | B2 | Для статистики. | Nach Angaben des Statistischen Bundesamtes leben 84 Millionen Menschen in Deutschland. = По данным Федерального статистического ведомства, в Германии живут 84 миллиона человек.
- einer Studie zufolge | согласно исследованию | ф | C1 | «zufolge» после существительного + дательный. | Einer Studie zufolge schlafen Jugendliche zu wenig. = Согласно исследованию, подростки спят слишком мало.
- … geht aus … hervor | из … следует | ф | C1 | Für Grafiken: Aus der Grafik geht hervor, dass … | Aus dem Bericht geht hervor, dass die Kosten steigen. = Из отчёта следует, что расходы растут.
- Der Grafik ist zu entnehmen, dass … | из графика можно увидеть, что … | ф | C1 | Классика описания графиков. | Der Grafik ist zu entnehmen, dass sich die Zahl verdoppelt hat. = Из графика видно, что число удвоилось.
- Wie … berichtet, … | как сообщает … | н | B2 | Для СМИ. | Wie die Zeitung berichtet, schließt die Fabrik. = Как сообщает газета, завод закрывается.
- gemäß + Dat. | согласно (правилам, закону) | ф | C1 | Для правил и законов. | Gemäß dem Vertrag zahlt der Mieter die Reparatur. = Согласно договору, ремонт оплачивает арендатор.
! [[*Der Grafik ist zu entnehmen, dass|*Aus der Grafik geht hervor, dass|Laut der Grafik, dass~«laut» — предлог, после него не ставят «dass»: Laut der Grafik steigt …]] der Anteil der Radfahrer steigt. [[*Nach Angaben des|*Laut dem Bericht des|Nach Angaben der~Ведомство — das Bundesamt, родительный падеж: des Umweltbundesamtes.]] Umweltbundesamtes hat sich die Zahl seit 2010 verdoppelt. [[*Einer Studie zufolge|*Laut einer Studie|Zufolge einer Studie~«zufolge» стоит после существительного: einer Studie zufolge.]] fühlen sich Radfahrer aber oft unsicher.
## thema | О чём речь | «речь идёт о», «текст о» | gehen Thema handeln behandeln
? «Es geht um» — нейтрально, но повторяется в каждом пересказе. В Lesen и Schreiben полезно уметь сказать это разными способами. «Handeln von» — о книгах и фильмах; «sich befassen mit» и «thematisieren» — о статьях и исследованиях.
- Es geht um … | речь идёт о … | н | A2 | + Akk: um das Thema. | In dem Artikel geht es um Kinderarmut. = В статье речь идёт о детской бедности.
- … handelt von … | … рассказывает о … | н | B1 | О книгах и фильмах: von + Dat. | Der Film handelt von einer Familie in Berlin. = Фильм рассказывает о семье в Берлине.
- … behandelt … | … рассматривает … | п | B2 | + Akk без предлога. | Der Text behandelt die Folgen des Klimawandels. = Текст рассматривает последствия изменения климата.
- … befasst sich mit … | … занимается …, посвящён … | п | B2 | Для статей и исследований. | Die Studie befasst sich mit dem Schlaf von Kindern. = Исследование посвящено сну детей.
- … thematisiert … | … поднимает тему … | ф | C1 | Книжно. | Der Roman thematisiert die Einsamkeit im Alter. = Роман поднимает тему одиночества в старости.
- Im Mittelpunkt steht … | в центре внимания … | п | B2 | Хорошее начало пересказа. | Im Mittelpunkt steht die Frage der Gerechtigkeit. = В центре внимания вопрос справедливости.
- … dreht sich um … | … вращается вокруг … | у | B2 | Разговорный оттенок. | Das Gespräch drehte sich um Geld. = Разговор вращался вокруг денег.
- Gegenstand des Textes ist … | предмет текста — … | ф | C1 | Академично. | Gegenstand des Textes ist die Arbeitswelt von morgen. = Предмет текста — мир труда будущего.
! [[*Der Artikel befasst sich mit|*Der Artikel behandelt|Der Artikel handelt um~«handeln von», «es geht um» — не смешивайте.]] der Zukunft der Arbeit. [[*Im Mittelpunkt steht|*Im Zentrum steht|Im Mittelpunkt es steht~После «Im Mittelpunkt» сразу глагол.]] die Frage, ob Roboter Menschen ersetzen. Der Autor [[*thematisiert auch|*behandelt auch|befasst auch~«befassen» — возвратный: befasst sich auch mit …]] die Rolle der Bildung.
## loesung | Решение и предложение | «нужно», «надо бы», «решение» | Lösung lösen Vorschlag vorschlagen sollen
? «Man sollte …» в каждом предложении о решениях — частая слабость эссе и раздела TestDaF «что делать». Варьируйте: модальный глагол, существительное (ein Ansatz wäre …), безличная конструкция (es empfiehlt sich …), «Konjunktiv II» для вежливых советов.
- Man sollte … | следует, стоит бы | н | B1 | Нейтрально, но легко повторяется. | Man sollte mehr Radwege bauen. = Следует строить больше велодорожек.
- Ich schlage vor, … zu … | я предлагаю … | н | B1 | + zu-Infinitiv или dass. | Ich schlage vor, die Preise zu senken. = Я предлагаю снизить цены.
- Eine mögliche Lösung wäre … | возможным решением было бы … | п | B2 | Konjunktiv II звучит осторожно. | Eine mögliche Lösung wäre ein günstigeres Ticket. = Возможным решением был бы более дешёвый билет.
- Es empfiehlt sich, … zu … | рекомендуется … | ф | C1 | Безлично и формально. | Es empfiehlt sich, früh zu buchen. = Рекомендуется бронировать заранее.
- Ein sinnvoller Ansatz ist … | разумный подход — это … | п | C1 | Ansatz — подход, путь решения. | Ein sinnvoller Ansatz ist die Förderung kleiner Firmen. = Разумный подход — это поддержка малых фирм.
- Abhilfe schaffen | исправить положение | ф | C1 | Устойчиво: Abhilfe schaffen könnte … | Mehr Personal könnte hier Abhilfe schaffen. = Здесь могло бы помочь больше персонала.
- Es wäre wünschenswert, dass … | было бы желательно, чтобы … | п | B2 | Вежливое требование. | Es wäre wünschenswert, dass die Schulen mehr Geld bekommen. = Было бы желательно, чтобы школы получали больше денег.
- Wie wäre es, wenn … | а что, если … | р | B1 | Только устно, предложение собеседнику. | Wie wäre es, wenn wir zusammen fahren? = Как насчёт того, чтобы поехать вместе?
- Dem ließe sich begegnen, indem … | этому можно было бы противостоять, … | ф | C2 | Очень книжно. | Dem ließe sich begegnen, indem man die Regeln vereinfacht. = Этому можно было бы противостоять, упростив правила.
! Viele Jugendliche finden keine Wohnung. [[*Eine mögliche Lösung wäre|*Ein sinnvoller Ansatz wäre|Eine mögliche Lösung würde~Нужно «wäre» (Konjunktiv II от sein): Eine Lösung wäre …]] der Bau von Wohnheimen. [[*Es empfiehlt sich außerdem,|*Außerdem sollte man|Es empfiehlt sich außerdem, dass~После «Es empfiehlt sich» — zu-Infinitiv: …, die Mieten zu begrenzen.]] die Mieten zu begrenzen. [[*Es wäre wünschenswert, dass|*Ich schlage vor, dass|Wie wäre es, dass~«Wie wäre es» сочетается с «wenn», и это разговорно.]] die Stadt mehr investiert.
## vorteil | Плюсы и минусы | «плюс», «минус» | Vorteil Nachteil positiv negativ
? «Ein Vorteil ist … Ein Nachteil ist …» — правильно, но однообразно. Аргументы о плюсах и минусах — основа эссе B2–C1 и TestDaF. Варьируйте существительное (Pluspunkt, Schattenseite), глагол (spricht für, hat zur Folge) и конструкцию.
- Ein Vorteil / Nachteil ist … | преимущество / недостаток — … | н | B1 | Базово. | Ein Vorteil ist die Lage. = Преимущество — расположение.
- Für … spricht, dass … | в пользу … говорит то, что … | п | B2 | Für + Akk. | Für das Homeoffice spricht, dass man Zeit spart. = В пользу удалённой работы говорит то, что экономится время.
- Gegen … spricht, dass … | против … говорит то, что … | п | B2 | Gegen + Akk. | Gegen das Verbot spricht, dass es schwer zu kontrollieren ist. = Против запрета говорит то, что его трудно контролировать.
- Positiv ist / Negativ ist … | положительно / отрицательно то, что … | н | B1 | Просто и понятно. | Positiv ist, dass die Kosten sinken. = Положительно то, что расходы снижаются.
- … hat den Vorzug, dass … | … имеет то достоинство, что … | ф | C1 | Vorzug — книжное «преимущество». | Die Bahn hat den Vorzug, dass man arbeiten kann. = У поезда то достоинство, что можно работать.
- die Kehrseite der Medaille | обратная сторона медали | у | C1 | Идиома. | Die Kehrseite der Medaille ist der Stress. = Обратная сторона медали — стресс.
- die Schattenseite(n) | теневая сторона | п | C1 | Для минусов явления. | Der Tourismus hat auch Schattenseiten. = У туризма есть и теневые стороны.
- der Pluspunkt | плюс | у | B2 | Разговорно-нейтрально. | Ein großer Pluspunkt ist der Garten. = Большой плюс — сад.
- ins Gewicht fallen | иметь значение, перевешивать | п | C1 | Для веса аргумента. | Besonders fällt der Preis ins Gewicht. = Особенно значима цена.
- Vor- und Nachteile abwägen | взвесить плюсы и минусы | п | B2 | Для вступления и вывода. | Man muss Vor- und Nachteile abwägen. = Нужно взвесить плюсы и минусы.
! [[*Für das Carsharing spricht, dass|*Ein Vorteil des Carsharings ist, dass|Für das Carsharing spricht, weil~«spricht, dass» — без «weil».]] weniger Autos auf den Straßen stehen. [[*Die Kehrseite der Medaille ist|*Ein Nachteil ist|Die Kehrseite des Medaille ist~«die Medaille» — женский род: der Medaille.]] jedoch, dass man nicht immer ein Auto findet. Besonders [[*fällt der Preis ins Gewicht|*zählt der Preis|fällt der Preis ins Gewichte~Устойчиво: ins Gewicht fallen.]].
# График и статистика
## steigen | Рост | «растёт», «увеличивается» | steigen Anstieg wachsen zunehmen
? При описании графика (TestDaF Schreiben, Goethe C1) «steigt» в каждом предложении снижает оценку. Нужно различать силу роста (leicht, deutlich, sprunghaft) и формы: глагол, существительное (der Anstieg), Partizip (die steigende Zahl). Предлоги: «um» — на сколько (um 5 %), «auf» — до какого значения (auf 30 %), «von … auf …» — с … до …
- steigen | расти | н | A2 | Базово. С sein в Perfekt: ist gestiegen. | Die Zahl ist um 10 % gestiegen. = Число выросло на 10 %.
- zunehmen | увеличиваться | н | B1 | Об объёме и количестве. | Der Verkehr nimmt zu. = Движение увеличивается.
- wachsen | расти | н | B1 | О населении, рынках. | Die Bevölkerung wächst langsam. = Население растёт медленно.
- sich erhöhen | повышаться | п | B2 | Возвратный. | Der Anteil erhöhte sich auf 40 %. = Доля повысилась до 40 %.
- der Anstieg (um / auf) | рост, подъём | п | B2 | Существительное разнообразит текст. | Es gab einen deutlichen Anstieg. = Произошёл заметный рост.
- sich verdoppeln | удвоиться | п | B2 | Точно и выразительно. | Die Zahl hat sich verdoppelt. = Число удвоилось.
- einen Höchststand erreichen | достичь максимума | п | B2 | Для пика графика. | 2020 erreichte die Zahl ihren Höchststand. = В 2020 число достигло максимума.
- sprunghaft / rasant ansteigen | резко вырасти | п | C1 | Сила роста. | Die Preise stiegen sprunghaft an. = Цены резко выросли.
- in die Höhe schnellen | взлететь вверх | у | C1 | Образно, для резкого роста. | Die Mieten schnellten in die Höhe. = Аренда взлетела.
- verzeichnen | фиксировать (рост) | ф | C1 | Безлично: Es ist ein Anstieg zu verzeichnen. | Im Jahr 2021 ist ein Anstieg zu verzeichnen. = В 2021 году фиксируется рост.
! Die Grafik zeigt die Zahl der E-Autos. Von 2015 bis 2018 [[*nahm sie leicht zu|*stieg sie leicht|nahm sie leicht an~«zunehmen» — с приставкой zu-, не «an».]]. 2019 [[*hat sie sich verdoppelt|*verdoppelte sie sich|hat sie verdoppelt~«sich verdoppeln» — возвратный глагол.]], und 2022 [[*erreichte sie ihren Höchststand|*war ein Höchststand zu verzeichnen|stieg sie auf ihren Höchststand um~«um» — на сколько, а не до какого уровня.]].
## sinken | Снижение | «падает», «снижается» | sinken Rückgang fallen abnehmen
? Пара к «росту». Важно: sinken, fallen, abnehmen образуют Perfekt с sein. «Senken» (переходный) — «снижать что-то»: Die Regierung senkt die Steuern. «Sinken» — «снижаться самому».
- sinken | снижаться | н | A2 | Perfekt: ist gesunken. | Die Preise sind gesunken. = Цены снизились.
- fallen | падать | н | B1 | Нейтрально. | Die Temperatur fällt. = Температура падает.
- abnehmen | уменьшаться | н | B1 | Пара к zunehmen. | Die Zahl der Raucher nimmt ab. = Число курящих уменьшается.
- zurückgehen | сокращаться | п | B2 | Частое в статистике. | Die Geburtenrate ging zurück. = Рождаемость сократилась.
- der Rückgang | спад, сокращение | п | B2 | Существительное. | Es gab einen Rückgang um 5 %. = Произошло сокращение на 5 %.
- sich halbieren | сократиться вдвое | п | B2 | Точно. | Der Verbrauch hat sich halbiert. = Потребление сократилось вдвое.
- einen Tiefstand erreichen | достичь минимума | п | B2 | Для дна графика. | 2009 erreichte der Wert einen Tiefstand. = В 2009 значение достигло минимума.
- stark / drastisch sinken | резко снизиться | п | C1 | Сила падения. | Die Umsätze sind drastisch gesunken. = Оборот резко снизился.
- einbrechen | обвалиться | у | C1 | Образно о внезапном падении. | Der Markt brach ein. = Рынок обвалился.
- stagnieren | стоять на месте | п | C1 | Не рост и не падение. | Die Löhne stagnieren seit Jahren. = Зарплаты годами стоят на месте.
! Die Zahl der Kinobesucher [[*ging 2020 stark zurück|*sank 2020 stark|senkte 2020 stark~«senken» — переходный глагол («снижать что-то»). Нужно «sinken» или «zurückgehen».]]. 2021 [[*erreichte sie einen Tiefstand|*verzeichnete man einen Tiefstand|erreichte sie einen Tiefstand um~«um» — для разницы, а не для точки.]]. Seitdem [[*stagniert sie|*bleibt sie fast gleich|stagnieren sie~Подлежащее «sie» (die Zahl) — ед. число: stagniert.]].
## anteil | Доли и количество | «процент», «большинство», «каждый третий» | Anteil Prozent Mehrheit Hälfte
? Чтобы не писать «… Prozent» в каждой строке, используйте доли (die Hälfte, ein Drittel, jeder Dritte), существительные (die Mehrheit, der Anteil) и приблизительность (knapp, rund, gut). «Knapp 50 %» — чуть меньше, «gut 50 %» — чуть больше.
- … Prozent | … процентов | н | A2 | Базово. Глагол чаще в ед. числе: 30 % der Befragten ist / sind. | 30 % der Schüler fahren Rad. = 30 % школьников ездят на велосипеде.
- die Hälfte / ein Drittel / ein Viertel | половина / треть / четверть | н | B1 | Дроби. | Ein Drittel der Befragten ist dagegen. = Треть опрошенных против.
- jeder Zweite / Dritte | каждый второй / третий | н | B1 | Живо и наглядно. | Jeder Dritte arbeitet am Wochenende. = Каждый третий работает в выходные.
- die Mehrheit / die Minderheit | большинство / меньшинство | н | B2 | Mehrheit + Gen. | Die Mehrheit der Eltern ist zufrieden. = Большинство родителей довольны.
- der Anteil (an + Dat.) | доля | п | B2 | Der Anteil an … liegt bei … | Der Anteil an Ökostrom liegt bei 50 %. = Доля зелёной энергии составляет 50 %.
- liegen bei | составлять | п | B2 | Для значения. | Die Quote liegt bei 7 %. = Показатель составляет 7 %.
- knapp / rund / gut | чуть меньше / около / чуть больше | п | B2 | Приблизительность. | Gut die Hälfte stimmte zu. = Чуть больше половины согласились.
- die überwiegende Mehrheit | подавляющее большинство | ф | C1 | Сильнее, чем «die meisten». | Die überwiegende Mehrheit lehnt das ab. = Подавляющее большинство это отвергает.
- entfallen auf | приходиться на | ф | C1 | Für Anteile: Auf Europa entfallen 20 %. | Auf die Industrie entfallen 30 % des Verbrauchs. = На промышленность приходится 30 % потребления.
! [[*Knapp die Hälfte der Befragten|*Fast 50 % der Befragten|Knapp die Hälfte von Befragten~Нужен родительный падеж: die Hälfte der Befragten.]] nutzt täglich das Fahrrad. [[*Auf das Auto entfallen|*Mit dem Auto fahren|Auf das Auto entfällt um~«um» здесь не нужен: Auf das Auto entfallen 30 %.]] rund 30 %. [[*Jeder Zehnte|*Nur 10 %|Jeder Zehnten~Это подлежащее — именительный падеж: Jeder Zehnte fährt …]] fährt mit dem Bus.
# Частые слова
## wichtig | Важный | «важно» | wichtig bedeutend Rolle
? «Wichtig» — одно из самых повторяемых слов в эссе. Синонимы отличаются оттенком: entscheidend — «решающий», wesentlich — «существенный», zentral — «центральный», unverzichtbar — «незаменимый». Конструкция «eine große Rolle spielen» заменяет прилагательное глаголом.
- wichtig | важный | н | A1 | Базово. | Das ist eine wichtige Frage. = Это важный вопрос.
- eine große Rolle spielen | играть большую роль | н | B1 | Глагольная замена. | Geld spielt eine große Rolle. = Деньги играют большую роль.
- bedeutend | значительный, важный | п | B2 | О людях, событиях, вкладе. | Sie ist eine bedeutende Forscherin. = Она значительная исследовательница.
- wesentlich | существенный | п | B2 | Для главных пунктов. | Ein wesentlicher Punkt fehlt. = Не хватает существенного пункта.
- entscheidend | решающий | п | B2 | Сильнее, чем wichtig. | Der Preis ist entscheidend. = Цена — решающий фактор.
- zentral | центральный | п | B2 | Для главной темы. | Das ist die zentrale Frage. = Это центральный вопрос.
- von großer Bedeutung sein | иметь большое значение | ф | B2 | Книжно. | Bildung ist von großer Bedeutung. = Образование имеет большое значение.
- unverzichtbar | незаменимый | п | C1 | «без этого нельзя». | Das Handy ist heute unverzichtbar. = Телефон сегодня незаменим.
- maßgeblich | определяющий | ф | C1 | maßgeblich beteiligt sein — внести решающий вклад. | Sie war maßgeblich am Erfolg beteiligt. = Она внесла решающий вклад в успех.
- ausschlaggebend | решающий | ф | C1 | Для выбора и решения. | Ausschlaggebend war die Lage. = Решающим было расположение.
! Für viele Studierende ist der Preis der Wohnung [[*entscheidend|*ausschlaggebend|entschieden~«entschieden» — «решительно, решено»; нужно «entscheidend».]]. Auch die Lage [[*spielt eine große Rolle|*ist von großer Bedeutung|spielt eine große Bedeutung~Устойчиво: eine Rolle spielen, von Bedeutung sein.]]. [[*Unverzichtbar|*Besonders wichtig|Unverzichtbare~В начале предложения как предикатив — без окончания: Unverzichtbar ist …]] ist für die meisten ein schneller Internetanschluss.
## zeigen | Показывать | «показывает» | zeigen deutlich klar
? «Die Grafik zeigt …», «das zeigt, dass …» — повторяется в описании графика и в аргументации. Варианты: darstellen (изображать), verdeutlichen (наглядно показывать), belegen / beweisen (доказывать), hinweisen auf (указывать на). «Beweisen» сильнее — только если доказательство действительно бесспорно.
- zeigen | показывать | н | A2 | Базово. | Die Grafik zeigt die Preise. = График показывает цены.
- darstellen | изображать, представлять | п | B2 | Für Grafiken. | Die Tabelle stellt die Ergebnisse dar. = Таблица представляет результаты.
- deutlich machen | ясно показывать | н | B2 | Разделяемо. | Das Beispiel macht das Problem deutlich. = Пример ясно показывает проблему.
- verdeutlichen | наглядно показывать | п | B2 | Письменно. | Die Zahlen verdeutlichen den Trend. = Цифры наглядно показывают тенденцию.
- belegen | подтверждать (данными) | п | C1 | Для фактов. | Studien belegen diesen Effekt. = Исследования подтверждают этот эффект.
- beweisen | доказывать | н | B2 | Сильно: только для бесспорного. | Das beweist gar nichts. = Это ничего не доказывает.
- hinweisen auf + Akk. | указывать на | п | B2 | Мягче, чем beweisen. | Die Daten weisen auf ein Problem hin. = Данные указывают на проблему.
- erkennen lassen | позволять увидеть | ф | C1 | Die Grafik lässt erkennen, dass … | Die Kurve lässt einen klaren Trend erkennen. = Кривая позволяет увидеть явную тенденцию.
- veranschaulichen | иллюстрировать | ф | C1 | Für Beispiele und Bilder. | Ein Beispiel soll das veranschaulichen. = Пример должен это проиллюстрировать.
! Die Grafik [[*stellt die Entwicklung der Mieten dar|*veranschaulicht die Entwicklung der Mieten|stellt die Entwicklung der Mieten vor~«vorstellen» — «знакомить, представлять себе». Для графика — «darstellen».]]. Die Zahlen [[*weisen auf einen starken Anstieg hin|*deuten auf einen starken Anstieg hin|beweisen auf einen starken Anstieg hin~«beweisen» — без предлога; «hinweisen auf» — указывать на.]]. Das Beispiel aus München [[*verdeutlicht|*macht deutlich|zeigt deutlich machen~Два глагола подряд: либо «zeigt», либо «macht deutlich».]], wie schwer die Suche ist.
## sagen | Говорить, утверждать | «говорит», «сказал» | sagen meinen sprechen
? Пересказ чужого мнения (Lesen, Sprechen C1, TestDaF) требует разных глаголов речи. Они различаются оттенком: behaupten — «утверждает (сомнительно)», betonen — «подчёркивает», einräumen — «признаёт», kritisieren — «критикует». После них часто идёт Konjunktiv I (косвенная речь): Er sagt, er sei krank.
- sagen | говорить | н | A1 | Базово. | Sie sagt, dass sie müde ist. = Она говорит, что устала.
- erklären | заявлять, объяснять | н | B1 | Официально. | Der Minister erklärte, die Steuer bleibe. = Министр заявил, что налог останется.
- behaupten | утверждать | н | B2 | Часто с сомнением говорящего. | Er behauptet, er habe nichts gewusst. = Он утверждает, что ничего не знал.
- betonen | подчёркивать | н | B2 | Для важной мысли. | Sie betont, dass Bildung wichtig sei. = Она подчёркивает, что образование важно.
- äußern | высказывать | п | B2 | Meinung / Kritik äußern. | Viele äußerten Kritik am Plan. = Многие высказали критику плана.
- einräumen | признавать | ф | C1 | Признать что-то неприятное. | Der Autor räumt ein, dass es Risiken gibt. = Автор признаёт, что есть риски.
- vertreten (die Ansicht) | придерживаться (мнения) | п | C1 | Die Autorin vertritt die Ansicht, dass … | Er vertritt die Ansicht, dass Steuern zu hoch sind. = Он придерживается мнения, что налоги слишком высоки.
- hervorheben | выделять | п | C1 | Как betonen, книжнее. | Die Studie hebt die Rolle der Eltern hervor. = Исследование выделяет роль родителей.
- bemängeln | указывать на недостатки | ф | C1 | Критика деталей. | Kunden bemängeln den Service. = Клиенты критикуют сервис.
- zu bedenken geben | обращать внимание (на опасность) | ф | C2 | Осторожная оговорка. | Sie gibt zu bedenken, dass die Kosten steigen. = Она обращает внимание на то, что расходы растут.
! Der Autor [[*vertritt die Ansicht|*ist der Meinung|vertritt die Meinung nach~«nach» только в «meiner Meinung nach».]], dass Schulen später beginnen sollten. Er [[*räumt jedoch ein|*gibt jedoch zu|räumt jedoch zu~Глагол — einräumen: räumt … ein; zugeben: gibt … zu.]], dass das für Eltern schwierig ist. Kritiker [[*bemängeln|*kritisieren|bemängeln an~«bemängeln» — с прямым дополнением, без «an».]] vor allem die Kosten.
## machen | Делать | «делать», «проводить» | machen tun durchführen
? «Machen» подходит почти везде, поэтому в эссе им злоупотребляют. Часто лучше конкретный глагол или устойчивое сочетание: eine Entscheidung treffen, eine Umfrage durchführen, einen Fehler begehen, Fortschritte erzielen.
- machen | делать | н | A1 | Базово. | Wir machen eine Pause. = Мы делаем перерыв.
- durchführen | проводить | п | B2 | Umfrage, Studie, Projekt. | Die Uni führte eine Umfrage durch. = Университет провёл опрос.
- eine Entscheidung treffen | принять решение | п | B2 | Не «machen»! | Wir müssen eine Entscheidung treffen. = Мы должны принять решение.
- Maßnahmen ergreifen | принимать меры | ф | C1 | Устойчиво. | Die Stadt ergriff sofort Maßnahmen. = Город сразу принял меры.
- erledigen | выполнить, сделать (дела) | н | B1 | Aufgaben, Einkäufe. | Ich erledige das morgen. = Я сделаю это завтра.
- Fortschritte erzielen | добиться прогресса | п | C1 | erzielen — добиться результата. | Wir haben große Fortschritte erzielt. = Мы добились большого прогресса.
- leisten | выполнять, вносить (вклад) | п | B2 | einen Beitrag leisten, Hilfe leisten. | Freiwillige leisten viel Arbeit. = Волонтёры выполняют много работы.
- unternehmen | предпринимать | н | B2 | etwas unternehmen gegen … | Man muss etwas gegen den Lärm unternehmen. = Нужно что-то предпринять против шума.
- vornehmen | производить (изменения) | ф | C1 | Änderungen vornehmen. | Wir nehmen kleine Änderungen vor. = Мы вносим небольшие изменения.
! Die Schule hat eine Umfrage [[*durchgeführt|*gemacht|durchgeführen~Partizip II: durchgeführt.]]. Danach musste die Leitung eine Entscheidung [[*treffen|machen~По-немецки решение «принимают»: eine Entscheidung treffen.|nehmen~«nehmen» с Entscheidung не сочетается.]]. Sie [[*ergriff schnell Maßnahmen|*unternahm schnell etwas|machte schnell Maßnahmen~Устойчиво: Maßnahmen ergreifen.]].
## esgibt | Есть, существует | «есть», «имеется» | geben existieren vorhanden
? «Es gibt» — нейтрально и правильно, но в одном тексте быстро повторяется. Замены: существовать (existieren), иметься (vorhanden sein), встречаться (vorkommen), а часто лучше перестроить предложение с конкретным глаголом. Помните: «es gibt» + Akk: Es gibt einen Park.
- es gibt + Akk. | есть, имеется | н | A1 | Базово. | Es gibt einen Park in der Nähe. = Рядом есть парк.
- existieren | существовать | н | B1 | Нейтрально. | Dieses Problem existiert seit Jahren. = Эта проблема существует годами.
- vorhanden sein | иметься в наличии | п | B2 | Книжно. | Genug Plätze sind vorhanden. = Мест достаточно.
- bestehen | существовать (о связи, риске) | п | B2 | Es besteht die Gefahr, dass … | Es besteht die Gefahr eines Unfalls. = Существует опасность аварии.
- vorkommen | встречаться | н | B2 | О явлениях. | Solche Fehler kommen oft vor. = Такие ошибки встречаются часто.
- herrschen | царить | п | C1 | Mangel, Unsicherheit, Stille. | Es herrscht großer Mangel an Ärzten. = Царит большой дефицит врачей.
- sich finden | найтись, встречаться | п | C1 | In der Stadt finden sich viele Museen. | Im Text finden sich viele Beispiele. = В тексте встречается много примеров.
- verfügen über + Akk. | располагать | ф | C1 | Вместо «у … есть»: Die Stadt verfügt über … | Die Schule verfügt über ein Labor. = Школа располагает лабораторией.
! In unserer Stadt [[*herrscht|*besteht|gibt~«es gibt» требует «es» и Akk: Es gibt einen Mangel.]] ein Mangel an Kitaplätzen. [[*Es besteht die Gefahr, dass|*Es droht die Gefahr, dass|Es gibt die Gefahr, weil~Устойчиво: Es besteht die Gefahr, dass …]] Eltern nicht arbeiten können. Dabei [[*verfügt|*verfügt sogar|verfügen~Подлежащее «die Stadt» — ед. число: verfügt.]] die Stadt über genug Geld.
## viel | Много | «много», «многие» | viel zahlreich
? «Viele Menschen …» — самое частое начало аргумента. Варианты различаются стилем и точностью: zahlreich (многочисленный), eine Vielzahl von, ein Großteil (большая часть), etliche (немало, разговорно-нейтрально). С неисчисляемыми — reichlich, jede Menge (разг.).
- viel / viele | много / многие | н | A1 | Базово. | Viele Menschen fahren Rad. = Многие люди ездят на велосипеде.
- zahlreich | многочисленный | п | B2 | Прилагательное: zahlreiche Studien. | Zahlreiche Studien zeigen das. = Многочисленные исследования показывают это.
- eine Vielzahl von + Dat. | множество | п | B2 | Письменно. | Es gibt eine Vielzahl von Angeboten. = Есть множество предложений.
- ein Großteil + Gen. | большая часть | п | B2 | Для доли. | Ein Großteil der Bürger ist dafür. = Большая часть граждан — за.
- etliche | немало | н | B2 | Нейтрально-разговорно. | Ich habe etliche Fehler gefunden. = Я нашёл немало ошибок.
- unzählige | бесчисленные | п | C1 | Усиление. | Unzählige Touristen besuchen die Stadt. = Бесчисленные туристы посещают город.
- jede Menge | куча, полно | р | B1 | Только устно. | Wir haben jede Menge Zeit. = У нас полно времени.
- reichlich | в избытке | н | B2 | С неисчисляемыми. | Es gibt reichlich Wasser. = Воды в избытке.
- in hohem Maße | в высокой степени | ф | C1 | Вместо «sehr viel» с глаголом. | Das Klima beeinflusst die Ernte in hohem Maße. = Климат в высокой степени влияет на урожай.
! [[*Zahlreiche Studien|*Eine Vielzahl von Studien|Zahlreich Studien~Перед существительным нужно окончание: zahlreiche Studien.]] belegen, dass Lärm krank macht. [[*Ein Großteil der Bewohner|*Die Mehrheit der Bewohner|Ein Großteil von die Bewohner~Нужен родительный падеж: ein Großteil der Bewohner.]] leidet unter dem Verkehr. Das beeinflusst die Gesundheit [[*in hohem Maße|*stark|in hohen Maßen~Устойчиво: in hohem Maße.]].
## gross | Большой, сильный | «большой», «очень» | groß sehr stark
? «Groß» и «sehr» — слабые усилители. В немецком у многих существительных есть свои «пары»: großes Interesse → reges Interesse, große Kritik → scharfe Kritik, großer Erfolg → durchschlagender Erfolg. Такие сочетания (Kollokationen) ценятся на C1–C2.
- groß | большой | н | A1 | Базово. | Das ist ein großes Problem. = Это большая проблема.
- erheblich | значительный | п | B2 | Für Kosten, Schäden, Unterschiede. | Es entstanden erhebliche Kosten. = Возникли значительные расходы.
- beträchtlich | значительный | п | C1 | Книжный синоним erheblich. | Der Gewinn stieg beträchtlich. = Прибыль значительно выросла.
- enorm | огромный | у | B2 | Эмоционально. | Der Druck ist enorm. = Давление огромное.
- gravierend | серьёзный (о проблемах) | п | C1 | Только о негативном. | Das hat gravierende Folgen. = Это имеет серьёзные последствия.
- reges Interesse | живой интерес | п | C1 | Коллокация. | Das Angebot stieß auf reges Interesse. = Предложение вызвало живой интерес.
- scharfe Kritik | резкая критика | п | B2 | Коллокация. | Der Plan stieß auf scharfe Kritik. = План вызвал резкую критику.
- durchschlagender Erfolg | оглушительный успех | ф | C2 | Коллокация. | Die Kampagne war ein durchschlagender Erfolg. = Кампания имела оглушительный успех.
- erhebliches Ausmaß | значительный масштаб | ф | C1 | Das Ausmaß des Schadens … | Die Schäden haben ein erhebliches Ausmaß. = Ущерб значительного масштаба.
! Der neue Plan stieß auf [[*scharfe Kritik|*heftige Kritik|starke Kritik an~«an» тут лишнее; к тому же устойчиво — scharfe Kritik.]]. Die Kosten wären [[*erheblich|*beträchtlich|gravierend~«gravierend» — о проблемах и последствиях, а не о суммах.]] höher als geplant. Das könnte [[*gravierende Folgen|*ernste Folgen|große Folgen haben~Лишний глагол: haben уже стоит в конце.]] haben.
## problem | Проблема | «проблема» | Problem Schwierigkeit
? В эссе «Problem» нередко стоит в каждом абзаце. Синонимы различаются: die Schwierigkeit — трудность, die Herausforderung — вызов (позитивнее), der Missstand — неблагополучие, die Hürde — препятствие. Глаголы: ein Problem lösen / angehen / bewältigen.
- das Problem | проблема | н | A2 | Базово. | Das Problem ist der Lärm. = Проблема — шум.
- die Schwierigkeit | трудность | н | B1 | Часто во мн. числе. | Wir hatten Schwierigkeiten mit der Sprache. = У нас были трудности с языком.
- die Herausforderung | вызов, сложная задача | п | B2 | Звучит позитивнее. | Das Alter ist eine Herausforderung für die Pflege. = Старение — вызов для системы ухода.
- die Hürde | препятствие | п | B2 | Образно. | Die Sprache ist die größte Hürde. = Язык — самое большое препятствие.
- der Missstand | неблагополучие, беспорядок | ф | C1 | Социальные проблемы. | Die Zeitung deckte Missstände auf. = Газета раскрыла злоупотребления.
- das Defizit | дефицит, недостаток | п | C1 | Для нехватки. | Es gibt Defizite in der Ausbildung. = Есть недостатки в подготовке.
- der Haken | загвоздка | р | B2 | Разговорно: Wo ist der Haken? | Das Angebot hat einen Haken. = У предложения есть загвоздка.
- die Problematik | проблематика | ф | C1 | Вся совокупность проблем. | Die Problematik ist komplex. = Проблематика сложная.
- ein Problem angehen / bewältigen | взяться за / справиться с проблемой | п | B2 | Глагольные пары. | Wir müssen das Problem endlich angehen. = Мы должны наконец взяться за проблему.
! Die Integration ist für viele Städte eine große [[*Herausforderung|*Aufgabe|Herausvorderung~Правильно: Herausforderung.]]. Die größte [[*Hürde|*Schwierigkeit|Haken~«der Haken» — мужской род и разговорно; здесь нужен женский род после «die größte».]] ist oft die Sprache. Die Politik muss diese [[*Problematik|*Probleme|Problematiken an~Лишний предлог: Probleme angehen — с прямым дополнением.]] endlich angehen.
## helfen | Помогать, способствовать | «помогает», «вносит вклад» | helfen beitragen unterstützen fördern
? «Das hilft …» — разговорно. В эссе лучше: beitragen zu (способствовать), unterstützen (поддерживать), fördern (развивать, поддерживать деньгами), begünstigen (благоприятствовать). Падежи: helfen + Dat., unterstützen + Akk., beitragen zu + Dat.
- helfen + Dat. | помогать | н | A1 | Базово. | Das hilft den Kindern. = Это помогает детям.
- unterstützen + Akk. | поддерживать | н | B1 | Akk! | Die Stadt unterstützt die Vereine. = Город поддерживает объединения.
- beitragen zu + Dat. | способствовать, вносить вклад | п | B2 | einen Beitrag leisten. | Sport trägt zur Gesundheit bei. = Спорт способствует здоровью.
- fördern | развивать, финансировать | п | B2 | Talente, Projekte. | Das Land fördert junge Künstler. = Земля поддерживает молодых художников.
- begünstigen | благоприятствовать | ф | C1 | Часто о негативном: begünstigt Krankheiten. | Feuchtigkeit begünstigt Schimmel. = Влажность способствует плесени.
- zugutekommen + Dat. | идти на пользу | п | C1 | Das kommt allen zugute. | Die Reform kommt den Familien zugute. = Реформа идёт на пользу семьям.
- entlasten | разгружать, облегчать | п | B2 | Für Belastung. | Das neue Gesetz entlastet die Eltern. = Новый закон облегчает жизнь родителям.
- behilflich sein | быть полезным | ф | B2 | Вежливо: Kann ich Ihnen behilflich sein? | Kann ich Ihnen behilflich sein? = Могу я вам помочь?
- einen Beitrag leisten zu | внести вклад в | п | B2 | Существительная замена. | Jeder kann einen Beitrag zum Umweltschutz leisten. = Каждый может внести вклад в защиту среды.
! Mehr Grünflächen [[*tragen zu einem besseren Klima bei|*leisten einen Beitrag zu einem besseren Klima|helfen ein besseres Klima~«helfen» требует дательного падежа и звучит разговорно.]]. Die Stadt [[*fördert|*unterstützt|hilft~«helfen» + Dat.: hilft den Projekten, а здесь — Akk.]] deshalb Projekte von Bürgern. Das [[*kommt allen Bewohnern zugute|*hilft allen Bewohnern|kommt alle Bewohner zugute~«zugutekommen» + дательный: allen Bewohnern.]].
## brauchen | Нужно, требуется | «нужно», «надо» | brauchen benötigen müssen nötig
? «Man braucht …» и «man muss …» повторяются в разделе о решениях. Варианты: benötigen (официально), erfordern / verlangen (что-то требует чего-то), notwendig / unerlässlich (необходимый), es bedarf + Gen. (книжно, C2).
- brauchen | нуждаться | н | A1 | Базово. | Wir brauchen mehr Zeit. = Нам нужно больше времени.
- benötigen | нуждаться | п | B2 | Официально. | Für den Antrag benötigen Sie einen Pass. = Для заявления вам нужен паспорт.
- erfordern | требовать | п | B2 | Подлежащее — задача, а не человек. | Das Projekt erfordert viel Geduld. = Проект требует много терпения.
- notwendig / nötig sein | быть необходимым | н | B1 | Es ist notwendig, … zu … | Es ist notwendig, Energie zu sparen. = Необходимо экономить энергию.
- unerlässlich | непременный, обязательный | ф | C1 | Сильно. | Gute Planung ist unerlässlich. = Хорошее планирование обязательно.
- angewiesen sein auf + Akk. | зависеть от | п | C1 | Не обойтись без. | Viele sind auf das Auto angewiesen. = Многие зависят от машины.
- es fehlt an + Dat. | не хватает | п | B2 | Безлично. | Es fehlt an Lehrern. = Не хватает учителей.
- es bedarf + Gen. | требуется | ф | C2 | Очень книжно. | Es bedarf einer neuen Strategie. = Требуется новая стратегия.
! Die Energiewende [[*erfordert|*verlangt|braucht man~Подлежащее — «die Energiewende», а не «man».]] große Investitionen. Vor allem auf dem Land [[*sind viele auf das Auto angewiesen|*brauchen viele das Auto|sind viele an das Auto angewiesen~Предлог: angewiesen auf + Akk.]]. [[*Es bedarf daher einer klugen Planung|*Daher ist eine kluge Planung unerlässlich|Es bedarf daher an einer klugen Planung~«es bedarf» — с родительным, без предлога.]].
## ermoeglichen | Позволять, давать возможность | «можно», «позволяет» | können ermöglichen erlauben
? «Man kann …» в каждом предложении — частый повтор. Если подлежащее — вещь или решение, лучше: ermöglichen (делать возможным), erlauben (позволять), es jemandem gestatten (официально), die Möglichkeit bieten. «Erlauben» — ещё и «разрешать».
- können | мочь | н | A1 | Базово. | Mit dem Ticket kann man überall fahren. = С этим билетом можно ездить везде.
- ermöglichen | делать возможным | п | B2 | + Dat. (кому) + Akk. (что). | Das Stipendium ermöglicht ihr das Studium. = Стипендия делает для неё возможной учёбу.
- erlauben | позволять, разрешать | н | B1 | + Dat. + zu-Infinitiv. | Das Wetter erlaubt uns, draußen zu essen. = Погода позволяет нам поесть на улице.
- die Möglichkeit bieten | давать возможность | п | B2 | Существительная замена. | Das Internet bietet die Möglichkeit, überall zu lernen. = Интернет даёт возможность учиться где угодно.
- in der Lage sein | быть в состоянии | п | B2 | О способности. | Viele sind nicht in der Lage, die Miete zu zahlen. = Многие не в состоянии платить аренду.
- gestatten | разрешать | ф | C1 | Официально, вежливо. | Rauchen ist hier nicht gestattet. = Курить здесь не разрешается.
- … lässt sich … | можно (безлично) | п | B2 | Das lässt sich leicht ändern. | Das Problem lässt sich lösen. = Проблему можно решить.
- … ist … zu + Infinitiv | можно / нужно | ф | B2 | Das ist leicht zu verstehen. | Der Text ist gut zu lesen. = Текст легко читается.
- … -bar | можно сделать (суффикс) | п | B2 | lösbar, machbar, erreichbar. | Das Ziel ist erreichbar. = Цель достижима.
! Das Deutschlandticket [[*ermöglicht vielen Menschen|*bietet vielen Menschen die Möglichkeit zu|ermöglicht viele Menschen~Кому — дательный падеж: vielen Menschen.]] günstiges Reisen. Der Fahrplan [[*lässt sich leicht|*ist leicht zu|kann sich leicht~Безличное «можно» — «lässt sich», а не «kann sich».]] online abrufen. Damit ist das Ziel weniger Autoverkehr [[*erreichbar|*machbar|erreichlich~Суффикс -bar: erreichbar.]].
## aendern | Изменить(ся) | «меняется», «изменение» | ändern verändern Veränderung Wandel
? «Ändern» — изменить что-то частично (Plan, Text), «verändern» — изменить глубоко (Leben, Welt). «Sich ändern / sich verändern» — меняться самому. Существительные: die Änderung, die Veränderung, der Wandel (глобальные процессы), der Umbruch (резкий перелом).
- ändern | изменить (частично) | н | A2 | Plan, Text, Termin. | Wir ändern den Termin. = Мы меняем дату.
- verändern | изменить (глубоко) | н | B1 | Leben, Gesellschaft. | Das Handy hat unser Leben verändert. = Телефон изменил нашу жизнь.
- sich wandeln | меняться (постепенно) | п | C1 | Книжно. | Die Werte wandeln sich. = Ценности меняются.
- der Wandel | изменение, перемена | п | B2 | Klimawandel, gesellschaftlicher Wandel. | Die Arbeitswelt befindet sich im Wandel. = Мир труда переживает изменения.
- umgestalten | преобразовать | п | C1 | Räume, Systeme. | Der Platz wird neu umgestaltet. = Площадь заново преобразуют.
- reformieren | реформировать | п | B2 | Системы, законы. | Das Rentensystem muss reformiert werden. = Пенсионную систему нужно реформировать.
- sich verschieben | смещаться | п | C1 | Grenzen, Gewichte. | Die Prioritäten haben sich verschoben. = Приоритеты сместились.
- der Umbruch | перелом | ф | C1 | Резкая смена эпох. | Die Branche steckt mitten im Umbruch. = Отрасль переживает перелом.
- einen Wandel durchlaufen | пройти через изменения | ф | C1 | Устойчиво. | Die Stadt hat einen Wandel durchlaufen. = Город прошёл через изменения.
! Die Digitalisierung hat unseren Alltag stark [[*verändert|*geprägt|geändert~«ändern» — изменить частично (план, текст). Для жизни — «verändern».]]. Auch die Arbeitswelt [[*befindet sich im Wandel|*wandelt sich|befindet sich im Wandeln~Существительное: der Wandel — im Wandel.]]. Deshalb muss das Bildungssystem [[*reformiert|*umgestaltet|reformieren~После «muss … werden» нужен Partizip II: reformiert werden.]] werden.
## bekommen | Получать | «получить», «добиться» | bekommen erhalten kriegen
? «Bekommen» нейтрально, «kriegen» — разговорно, «erhalten» — официально. Для результатов: erreichen, erzielen; для поддержки: genießen (Vertrauen genießen); для знаний: erwerben. Не путайте с русским: «bekommen» не значит «становиться» (это «werden»).
- bekommen | получать | н | A1 | Базово. | Ich habe einen Brief bekommen. = Я получил письмо.
- kriegen | получать | р | A2 | Только устно. | Hast du die Karten gekriegt? = Ты достал билеты?
- erhalten | получать | п | B1 | Официально. | Sie erhalten die Antwort per E-Mail. = Вы получите ответ по электронной почте.
- erreichen | достигать | н | B1 | Цели, людей. | Wir haben unser Ziel erreicht. = Мы достигли цели.
- erzielen | добиться (результата) | п | C1 | Erfolg, Gewinn, Einigung. | Die Firma erzielte einen Rekordgewinn. = Фирма добилась рекордной прибыли.
- erwerben | приобретать | ф | C1 | Wissen, Rechte, Eigentum. | Im Kurs erwirbt man wichtige Kenntnisse. = На курсе приобретают важные знания.
- gewinnen | получить, завоевать | н | B1 | Eindruck, Vertrauen, Preis. | Ich habe den Eindruck gewonnen, dass er lügt. = У меня сложилось впечатление, что он лжёт.
- genießen | пользоваться (доверием) | п | C1 | Vertrauen, Ansehen genießen. | Ärzte genießen großes Vertrauen. = Врачи пользуются большим доверием.
- zuteilwerden + Dat. | выпадать на долю | ф | C2 | Очень книжно. | Ihm wurde eine große Ehre zuteil. = Ему выпала большая честь.
! Bei der Umfrage [[*erzielte die Partei|*erreichte die Partei|bekam die Partei an~«an» тут лишний.]] ein gutes Ergebnis. Ihr Kandidat [[*genießt großes Vertrauen|*hat großes Vertrauen gewonnen|bekommt großes Vertrauen~Устойчиво: Vertrauen genießen / gewinnen.]]. Im Studium [[*erwarb er viel Wissen|*hat er viel Wissen erworben|kriegte er viel Wissen~«kriegen» — разговорно, для письменного текста не подходит.]] über Wirtschaft.
## bewertung | Оценка: хорошо / плохо | «хорошо», «плохо» | gut schlecht positiv negativ
? «Gut» и «schlecht» в эссе звучат по-детски. Для оценки на B2–C2 используйте точные прилагательные: gelungen (удачный), überzeugend (убедительный), sinnvoll (разумный), fragwürdig (сомнительный), bedenklich (вызывающий опасения), mangelhaft (неудовлетворительный).
- gut / schlecht | хорошо / плохо | н | A1 | Базово. | Die Idee ist gut. = Идея хорошая.
- sinnvoll | разумный, осмысленный | н | B2 | Für Maßnahmen. | Das ist eine sinnvolle Regel. = Это разумное правило.
- gelungen | удачный | п | B2 | Für Projekte, Arbeiten. | Das Fest war gelungen. = Праздник удался.
- überzeugend | убедительный | п | B2 | Für Argumente. | Die Argumente sind überzeugend. = Аргументы убедительны.
- vorbildlich | образцовый | п | C1 | Похвала. | Die Stadt geht vorbildlich vor. = Город действует образцово.
- fragwürdig | сомнительный | п | C1 | Для сомнительного. | Die Methode ist fragwürdig. = Метод сомнительный.
- bedenklich | вызывающий опасения | п | C1 | Für Risiken. | Die Entwicklung ist bedenklich. = Развитие вызывает опасения.
- mangelhaft | неудовлетворительный | ф | C1 | Официально. | Die Qualität war mangelhaft. = Качество было неудовлетворительным.
- daneben | мимо, неуместно | р | B2 | Разговорно: Das war echt daneben. | Sein Kommentar war völlig daneben. = Его комментарий был совсем неуместным.
- nicht zu unterschätzen | не стоит недооценивать | п | C1 | Litotes, положительно. | Der Effekt ist nicht zu unterschätzen. = Эффект не стоит недооценивать.
! Die Argumente des Autors sind [[*überzeugend|*schlüssig|überzeugt~«überzeugt» — «уверен» (о человеке). Об аргументах — «überzeugend».]]. Seine Methode finde ich jedoch [[*fragwürdig|*bedenklich|daneben~«daneben» — разговорно, для письменной рецензии не подходит.]]. Insgesamt ist der Text [[*gelungen|*lesenswert|gelingend~Partizip II: gelungen.]].
## zeit | Время: сегодня и раньше | «сегодня», «раньше», «в будущем» | heute früher damals Zukunft
? Противопоставление «раньше — сегодня» — типичная тема эссе (Medien, Familie, Arbeit). «Früher» — в общем прошлом, «damals» — в конкретный момент прошлого, «einst» — книжно. Для будущего: künftig, in Zukunft, auf lange Sicht.
- heute / heutzutage | сегодня / в наше время | н | B1 | Базово. | Heute arbeiten viele zu Hause. = Сегодня многие работают дома.
- früher | раньше | н | A2 | Общее прошлое. | Früher hatte man kein Handy. = Раньше не было мобильного.
- damals | тогда | н | B1 | Конкретный момент. | Damals war ich zehn. = Тогда мне было десять.
- inzwischen / mittlerweile | тем временем, уже | н | B1 | Изменение к настоящему. | Mittlerweile hat fast jeder ein Smartphone. = Теперь уже почти у каждого есть смартфон.
- gegenwärtig / derzeit | в настоящее время | п | B2 | Письменно. | Derzeit gibt es keine Lösung. = В настоящее время решения нет.
- einst | некогда, когда-то | ф | C1 | Книжно. | Die Stadt war einst ein Dorf. = Город когда-то был деревней.
- in früheren Zeiten | в прежние времена | п | B2 | Для сравнения эпох. | In früheren Zeiten lebten Familien zusammen. = В прежние времена семьи жили вместе.
- künftig / in Zukunft | в будущем | п | B2 | künftig — книжнее. | Künftig soll alles digital sein. = В будущем всё должно быть цифровым.
- auf lange Sicht | в долгосрочной перспективе | п | C1 | Для прогнозов. | Auf lange Sicht lohnt sich das. = В долгосрочной перспективе это окупится.
! [[*In früheren Zeiten|*Früher|Damals in Zeiten~«Damals» — для конкретного момента; для эпохи — «früher».]] schrieb man Briefe. [[*Mittlerweile|*Inzwischen|Mittlerweilen~Правильно: mittlerweile.]] schreibt man fast nur Nachrichten. [[*Künftig|*In Zukunft|Zukünftig wird man~Повтор глагола: «wird man» уже стоит дальше в предложении.]] wird man vielleicht nur noch sprechen.
`;
const VARIANTS = (() => {
  const cats = [], groups = {}; let cat = null, g = null;
  VAR_SRC.trim().split('\n').forEach(raw => {
    const line = raw.trim(); if (!line) return;
    if (line.startsWith('## ')) {
      const [id, title, gloss, keys] = line.slice(3).split('|').map(x => x.trim());
      g = groups[id] = { id, title, gloss, keys: (keys || '').split(/\s+/).filter(Boolean), why: '', items: [], drill: null, cat: cat.name }; cat.groups.push(id);
    } else if (line.startsWith('# ')) { cat = { name: line.slice(2).trim(), groups: [] }; cats.push(cat); }
    else if (line.startsWith('? ')) g.why = line.slice(2).trim();
    else if (line.startsWith('- ')) {
      const [de, ru, st, lv, note, ex] = line.slice(2).split('|').map(x => x.trim()); const [exde, exru] = (ex || '').split(' = ');
      g.items.push({ de, ru, st, lv, note, ex: exde, exru });
    } else if (line.startsWith('! ')) {
      const parts = []; line.slice(2).split(/(\[\[.*?\]\])/).forEach(p => {
        if (!p) return; const m = p.match(/^\[\[(.*)\]\]$/);
        parts.push(m ? { opts: m[1].split('|').map(o => { const [t, why] = o.split('~'); return { t: t.replace(/^\*/, ''), ok: t.startsWith('*'), why: why || '' }; }) } : p);
      });
      g.drill = parts;
    }
  });
  return { cats, groups };
})();
const VAR_INDEX = {}; Object.values(VARIANTS.groups).forEach(g => g.keys.forEach(k => (VAR_INDEX[k] = VAR_INDEX[k] || []).push(g.id)));
Object.keys(VAR_INDEX).forEach(k => VAR_INDEX[k].sort((x, y) => VARIANTS.groups[x].keys.indexOf(k) - VARIANTS.groups[y].keys.indexOf(k))); // своя группа слова — первой

// слова из примеров, которых нет в словаре уровней (формы добавляются к существующим словам)
VOC(`
annehmen;принимать, предполагать;v;anzunehmen
ausschließen;исключать;v;auszuschließen
Arzt;врач;m;ärzten
Kitaplatz;место в детском саду;m;kitaplätze kitaplätzen
schmelzen;таять;v;schmilzt schmolz geschmolzen schmelze schmelzen
aufs;на (= auf das)
Ausmaß;масштаб;n;ausmaße ausmaßes
durchschlagend;оглушительный, решающий;;durchschlagende durchschlagender durchschlagenden
Kampagne;кампания;f;kampagnen
äußern;высказывать;v;äußerten äußerte
hervor;вперёд, наружу (часть глаголов hervorheben, hervorgehen)
Autor;автор;m;autors
Autoverkehr;автомобильное движение;m
Deutschlandticket;«Deutschlandticket» — проездной на весь региональный транспорт Германии;n;deutschlandtickets
Infinitiv;инфинитив;m
befassen;заниматься (sich befassen mit);v;befasst befasste befassen befasse
Kinderarmut;детская бедность;f
Bewohner;житель;m;bewohnern
zugutekommen;идти на пользу;v;zugute kommt kam zugutegekommen
Bundesamt;федеральное ведомство;n;bundesamtes
Umweltbundesamt;Федеральное ведомство по охране окружающей среды;n;umweltbundesamtes
Büroraum;офисное помещение;m;büroräume büroräumen
Carsharing;каршеринг;n;carsharings
Dänemark;Дания;N
Niederlande;Нидерланды;pl;niederlanden
Tempolimit;ограничение скорости;n;tempolimits
aufdecken;раскрывать, разоблачать;v;deckte deckt aufgedeckt aufdecken
Haken;крючок, загвоздка;m
direkt;прямой, прямо;;direkte direkten direkter
Lehrende;преподаватели;pl;lehrenden
Online-Kurs;онлайн-курс;m;online-kurse online-kursen
drastisch;резкий, радикальный;;drastische drastischen drastischer
Kinobesucher;зритель кинотеатра;m;kinobesuchern
Tiefstand;минимум, самый низкий уровень;m;tiefstände
ergreifen;хватать, предпринимать (меры);v;ergriff ergreift ergriffen ergreife
ferner;кроме того, далее
finden;находить, считать;v;find
neigen;склоняться;v;neige neigt neigte geneigt
nennen;называть;v;genannt genannte genannten genannter
unterm;под (= unter dem)
gewichtig;весомый;;gewichtiges gewichtiger gewichtigen
günstig;выгодный, недорогой;;günstigeres
Wohnheim;общежитие;n;wohnheimen
hinzufügen;добавлять;v;hinzuzufügen fügt hinzu hinzugefügt
beipflichten;соглашаться (с кем-то);v;pflichte pflichtet beigepflichtet
hoch;высокий;;hohem
Internetanschluss;подключение к интернету;m
IT;ИТ, информационные технологии;f
Park;парк;m;parks
NordTech;«NordTech» — вымышленная фирма;N
Recycling;переработка отходов;n
Ökostrom;«зелёная» электроэнергия;m
Verbrauch;потребление;m;verbrauchs verbrauches
zehnte;десятый;;zehnten zehnter
Rekordgewinn;рекордная прибыль;m;rekordgewinne
zuteilwerden;выпадать на долю;v;zuteil wurde zuteilgeworden
Rentensystem;пенсионная система;n
rücken;двигать(ся);v;rückt rückte gerückt rücke
schnellen;стремительно взлетать;v;schnellten schnellt schnellte geschnellt
abschrecken;отпугивать;v;abschreckt
`);
