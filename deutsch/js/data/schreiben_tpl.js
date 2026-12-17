/* =====================================================================
   KLAR — шаблоны ответов для письменных заданий (автопроверка на сайте).
   Пропуск: {{ответ|вариант::подсказка::почему так}}.
   Письма, SMS, отчёты, описания графиков, переформулирование — проверяются
   полностью шаблоном. Сочинения (Erörterung, Forumsbeitrag, Artikel,
   Leserbrief, Buchbesprechung) — шаблон тренирует каркас и связки, а свой
   текст проверяется промтом в ChatGPT (tasks.js → writePrompt).
   ===================================================================== */
const TPL = {
/* ---------------- A1 ---------------- */
'a1-1.2': [
  'Ich {{heiße::heißen::После ich глагол оканчивается на -e: ich heiße.}} Daria und ich {{bin::sein::sein неправильный: ich bin.}} dreißig Jahre alt.',
  'Ich {{komme::kommen::ich komme; «откуда» — kommen aus.}} {{aus::из::kommen aus + страна/город.}} Russland und wohne jetzt {{in::в::wohnen in + город.}} Berlin.',
  'Ich bin verheiratet und {{habe::haben::ich habe — форма глагола haben.}} eine Tochter.',
  'Ich bin {{Ärztin::врач (жен.)::Профессия без артикля; женский род — суффикс -in.}}, aber jetzt {{lerne::lernen::ich lerne. Наречие jetzt на 1-м месте → глагол 2-м, ich после него.}} ich Deutsch.',
  'Ich {{spreche::sprechen::ich spreche (e→i только у du/er/sie/es).}} Russisch und Englisch.',
],
'a1-3.1': [
  'Hallo Jonas, ich bin {{bis::до::bis — «до» какого-то времени.}} sechs Uhr im Deutschkurs.',
  '{{Kannst::können::Вопрос-просьба: модальный глагол на 1-м месте, du kannst.}} du bitte das Bad {{putzen::убирать::При модальном глаголе инфинитив в конце.}}?',
  '{{Um::в (о времени)::Точное время — um.}} sieben {{essen::есть::Обстоятельство на 1-м месте → глагол 2-м: Um sieben essen wir.}} wir zusammen. Bis {{später::позже::Bis später — «до встречи позже».}}, Lena',
],
'a1-6.1': [
  'Liebe Mia, vielen {{Dank::спасибо::Устойчиво: vielen Dank für + Akk.}} {{für::за::Dank für + Akkusativ.}} die Einladung!',
  'Ich komme {{gern|gerne::охотно::gern — «с удовольствием».}}, aber erst {{um::в::um + время.}} neun Uhr, {{denn::потому что::denn не меняет порядок слов: denn ich muss…}} ich muss bis acht {{arbeiten::работать::При müssen инфинитив в конце.}}.',
  'Was {{kann::мочь::Was kann ich…? — модальный глагол 2-м после вопросительного слова.}} ich {{mitbringen::принести с собой::Отделяемый глагол в инфинитиве пишется слитно.}}? Viele Grüße, Elif',
],
'a1-13.1': [
  '{{Liebe::дорогая::К женщине — Liebe, к мужчине — Lieber.}} Anna, viele Grüße {{aus::из::Grüße aus + город.}} Hamburg!',
  'Das Wetter {{ist::быть::das Wetter ist…}} nicht so gut, es ist kalt und {{windig::ветрено::Погода: прилагательные на -ig: windig, sonnig.}}.',
  'Aber die Stadt ist toll. Ich gehe {{ins::в (in + das)::Куда? → Akkusativ: in das = ins.}} Museum und {{esse::есть::ich esse.}} viel Fisch.',
  'Bis {{bald::скоро::Bis bald — «до скорого».}}, deine Daria',
],
/* ---------------- A2 ---------------- */
'a2-1.2': [
  'Ich heiße Elif und bin in Izmir {{geboren::родиться::ich bin … geboren — «я родилась».}}.',
  'Nach der Schule {{habe::вспомогательный глагол::machen образует Perfekt с haben.}} ich eine Ausbildung als Friseurin {{gemacht::machen (Partizip II)::ge- + mach + -t.}}.',
  'Mein Mann {{arbeitet::arbeiten::er → -et: er arbeitet.}} hier, {{deshalb::поэтому::deshalb занимает 1-е место — глагол сразу после него.}} {{bin::вспомогательный глагол::ziehen (переезжать) — движение, Perfekt с sein.}} ich {{vor::назад::vor + Dativ = «… назад»: vor drei Jahren.}} drei Jahren nach Köln gezogen.',
  'Jetzt lerne ich Deutsch und suche eine Stelle in {{einem::артикль (Dativ, m)::in + Dativ (где?): der Salon → in einem Salon.}} Friseursalon.',
],
'a2-2.0': [
  'Liebe Sabine, vielen Dank für die Einladung und herzlichen {{Glückwunsch::поздравление::Формула: Herzlichen Glückwunsch!}}!',
  '{{Leider::к сожалению::Leider на 1-м месте → глагол сразу 2-м.}} kann ich am Samstag nicht {{kommen::прийти::Инфинитив в конец.}}. Meine Cousine {{heiratet::heiraten::sie → -et: sie heiratet.}} an dem Tag auch.',
  'Das {{tut::формула сожаления::Das tut mir leid — устойчивое выражение.}} mir sehr leid! Können wir {{uns::себя (возвр.)::sich treffen — возвратный: wir treffen uns.}} nächste Woche treffen? Dann bringe ich dein Geschenk {{mit::приставка::mitbringen — отделяемая приставка уходит в конец.}}.',
  'Viele Grüße, Daria',
],
'a2-3.1': [
  'Guten Tag Herr Bauer, die {{Heizung::отопление::die Heizung — отопление.}} in meiner Wohnung {{funktioniert::работать (о технике)::funktionieren — о приборах; arbeiten — о людях.}} nicht.',
  '{{Seit::с (какого-то времени)::seit + Dativ — действие длится до сих пор.}} gestern ist es sehr kalt. Ich bin heute {{ab::с (времени)::ab vier Uhr — начиная с четырёх.}} vier Uhr zu {{Hause::дома::zu Hause — где? (nach Hause — куда?).}}.',
  'Kann ein Handwerker {{kommen::прийти::Инфинитив в конце.}}? Viele Grüße, Daria Petrova',
],
'a2-9.0': [
  'Sehr {{geehrte::уважаемые::Формально: Sehr geehrte Damen und Herren.}} Damen und Herren,',
  'ich heiße Daria Petrova und interessiere mich {{für::предлог::sich interessieren für + Akk.}} die Stelle am Wochenende.',
  'Ich habe schon zwei Jahre {{als::в качестве::als + профессия: работать кем.}} Kellnerin {{gearbeitet::arbeiten (Partizip II)::ge-arbeit-et.}}.',
  'Ich habe montags und mittwochs Zeit für ein {{Gespräch::разговор::das Gespräch — собеседование.}} und bin unter 0176 23 45 67 {{erreichbar::доступна по телефону::erreichbar — «со мной можно связаться».}}.',
  'Mit {{freundlichen::дружеские::Mit freundlichen Grüßen — формальное прощание.}} Grüßen, Daria Petrova',
],
'a2-14.0': [
  'Hallo Mia, es {{tut::формула сожаления::Es tut mir leid.}} mir leid, ich komme heute {{später::позже::spät → später (сравнительная степень).}}.',
  'Mein Chef {{hat::иметь::Mein Chef hat … für mich.}} noch eine dringende Aufgabe {{für::для::für + Akk: für mich.}} mich.',
  '{{Treffen::встречаться::Вопрос да/нет: глагол на 1-м месте.}} wir uns um sieben {{am::у (an + dem)::Где? → an + Dativ: an dem = am.}} Eingang vom Weihnachtsmarkt? Bis dann!',
],
/* ---------------- B1 ---------------- */
'b1-1.1': [
  'Lieber Paul, stell dir vor, wen ich gestern {{getroffen::treffen (Partizip II)::treffen — traf — getroffen.}} habe: Anna aus unserer alten Klasse!',
  'Ich stand gerade an der Kasse, {{als::когда (один раз в прошлом)::als — одно событие в прошлом; wenn — повторяющееся.}} sie plötzlich hinter mir {{war::sein (Präteritum)::В придаточном глагол в конце; sein → war.}}.',
  'Wir haben über die Klassenfahrt nach Prag gelacht, nach {{der::которой::Относительное местоимение: die Klassenfahrt → nach der (Dativ f).}} wir drei Tage krank waren.',
  'Hast du {{Lust::желание::Hast du Lust…? — «хочешь…?»}}, dass wir uns nächsten Samstag zu {{dritt::втроём::zu dritt — втроём.}} treffen? Viele Grüße, Daria',
],
'b1-3.0': [
  'Sehr geehrte Frau Becker,',
  'ich möchte Sie bitten, meinen Urlaub um eine Woche {{vorzuziehen::перенести на раньше::Отделяемая приставка: zu встаёт внутрь — vor-zu-ziehen.}}, {{da::так как::da — «так как», глагол в конец.}} meine Schwester im Juli {{heiratet::heiraten::Глагол в конце придаточного.}}.',
  'Herr Klein ist {{bereit::готов::bereit sein, etwas zu tun.}}, mich in dieser Zeit zu {{vertreten::замещать::jemanden vertreten — замещать.}}.',
  'Mit freundlichen Grüßen, Daria Petrova',
],
'b1-5.1': [
  'Sehr geehrte Damen und Herren,',
  '{{seit::уже (с)::seit einer Woche — длится до сих пор.}} einer Woche funktioniert die Heizung in meiner Wohnung (Lindenstraße 5, 2. Stock) nicht mehr.',
  'Ich habe schon zweimal beim Hausmeister {{angerufen::anrufen (Partizip II)::an-ge-rufen: ge- между приставкой и корнем.}}, aber leider ist bisher nichts {{passiert::passieren (Partizip II)::Глаголы на -ieren без ge-; Perfekt с sein.}}.',
  'Da es nachts sehr kalt ist, bitte ich Sie, die Heizung so schnell wie möglich reparieren zu {{lassen::поручить::etwas machen lassen — поручить кому-то сделать.}}.',
  'Ich bin täglich {{ab::с::ab 16 Uhr — начиная с 16 часов.}} 16 Uhr zu Hause. Mit freundlichen Grüßen, Daria Petrova',
],
'b1-6.1': [
  'Ich kaufe online und im Laden {{ein::приставка::einkaufen — отделяемая приставка уходит в конец.}}, aber für Kleidung gehe ich {{lieber::охотнее::gern → lieber.}} ins Geschäft.',
  'Online ist es {{bequem::удобно::bequem — удобно.}}, {{trotzdem::тем не менее::trotzdem занимает 1-е место, глагол сразу после.}} muss man vieles zurückschicken, weil es nicht {{passt::подходить по размеру::passen — подходить (по размеру).}}.',
  'Letztes Jahr habe ich drei Paar Schuhe bestellt und alle wieder {{zurückgeschickt::zurückschicken (Partizip II)::zurück-ge-schickt.}}.',
  '{{Meiner::по моему::Meiner Meinung nach — «по-моему».}} Meinung nach ist der Laden für Kleidung besser, für Bücher und Technik {{dagegen::напротив::dagegen — противопоставление.}} das Internet.',
],
'b1-7.2': [
  'Sehr geehrte Damen und Herren,',
  'ich möchte einen Unfall {{melden::сообщить::einen Unfall melden — заявить о происшествии.}}. Am 3. Mai gegen 8 Uhr {{hat::вспомогательный глагол::anfahren образует Perfekt с haben.}} mich an der Kreuzung Hauptstraße/Parkweg ein Auto {{angefahren::anfahren (Partizip II)::jemanden anfahren — сбить, задеть машиной.}}.',
  'Der Fahrer {{hatte::Plusquamperfekt::Действие раньше другого прошлого: hatte … gesehen.}} mich beim Abbiegen nicht gesehen. Zum Glück habe ich mich nicht {{verletzt::пострадать::sich verletzen → verletzt (с приставкой ver- без ge-).}}, aber mein Fahrrad ist so stark beschädigt, {{dass::что::so … dass — следствие, глагол в конец.}} ich es nicht mehr benutzen kann.',
  'Die Polizei hat den Unfall aufgenommen. Eine Kopie des Polizeiberichts und Fotos von dem Schaden an meinem Fahrrad schicke ich Ihnen im {{Anhang::вложение::im Anhang — во вложении.}}.',
  'Mit freundlichen Grüßen, Daria Petrova',
],
'b1-10.1': [
  'Ich bin {{für::за::für/gegen + Akk — за/против.}} eine autofreie Innenstadt, weil die Luft besser und die Straßen ruhiger {{werden::становиться::werden — «становиться», в конце придаточного.}}.',
  '{{Andererseits::с другой стороны::einerseits … andererseits.}} müssen alte Menschen und Lieferanten weiterhin in die Stadt kommen {{können::мочь::Два инфинитива подряд: kommen können.}}.',
  '{{Deshalb::поэтому::Вывод: Deshalb на 1-м месте, глагол сразу после.}} schlage ich {{vor::приставка::vorschlagen — vor уходит в конец главного предложения.}}, dass mehr Busse fahren und Ausnahmen für Lieferwagen gemacht {{werden::Passiv::Passiv: gemacht werden.}}.',
],
'b1-12.1': [
  'Liebe Eva, ich habe zwei Karten {{für::на::Karten für + Akk.}} das Konzert von „Silbermond“ am Samstag {{gewonnen::gewinnen (Partizip II)::gewinnen — gewann — gewonnen.}}!',
  'Ich weiß, {{dass::что::dass — глагол в конец.}} du die Band schon lange {{magst::mögen::du magst.}}. {{Deshalb::поэтому::Deshalb на 1-м месте → глагол 2-м: Deshalb habe ich…}} habe ich sofort an dich gedacht.',
  'Das Konzert beginnt um 20 Uhr. Wollen wir uns vorher um sieben im Café {{gegenüber::напротив::gegenüber + Dativ.}} der Halle treffen?',
  'Schreib mir bald! Liebe Grüße, Daria',
],
'b1-13.0': [
  'Sehr geehrte Damen und Herren,',
  'leider kann ich meine Unterlagen nicht {{bis zum::до (даты)::bis zum 15. Juli — до определённой даты.}} 15. Juli schicken, da mein Zeugnis noch übersetzt {{werden::Passiv::Passiv с модальным: übersetzt werden muss.}} muss.',
  '{{Wäre::было бы::Вежливый вопрос: Wäre es möglich, … zu …?}} es möglich, die {{Frist::срок::die Frist — срок подачи.}} um eine Woche zu {{verlängern::продлить::eine Frist verlängern.}}? Ich schicke alles bis zum 22. Juli.',
  'Mit freundlichen Grüßen, Daria Petrova',
],
/* ---------------- B2 ---------------- */
'b2-3.1': [
  'Ich habe die Diskussion mit großem Interesse {{verfolgt::следить (Partizip II)::verfolgen → verfolgt (ver- без ge-).}} und möchte meine Meinung dazu {{äußern::высказать::seine Meinung äußern.}}.',
  'Ein wichtiges Argument {{für::за::ein Argument für + Akk.}} das Homeoffice ist der Wegfall langer Arbeitswege, {{wodurch::благодаря чему::wodurch — отсылает ко всему предыдущему.}} man Zeit und Geld spart.',
  '{{Dagegen::против этого::Dagegen spricht, dass…}} spricht allerdings, dass der Kontakt zu den Kollegen {{leidet::страдать::leiden — страдать.}} und Beruf und Privatleben verschwimmen.',
  'Aus eigener {{Erfahrung::опыт::Aus eigener Erfahrung kann ich sagen…}} kann ich sagen, dass ich zu Hause konzentrierter arbeite, mich aber manchmal einsam fühle.',
  'Ein Recht auf Homeoffice halte ich trotzdem {{für::считать (halten für)::etwas für sinnvoll halten.}} sinnvoll, {{wenn::если::wenn — условие, глагол в конец.}} es feste Bürotage für das Team {{gibt::есть::es gibt → в придаточном глагол в конце.}}.',
],
'b2-5.1': [
  'Sehr geehrte Damen und Herren,',
  'ich {{wende::обращаться::sich an jemanden wenden — обращаться.}} mich an Sie, weil ich seit einigen Monaten {{unter::от (страдать)::leiden unter + Dativ.}} Schlafstörungen leide und einen Kurs zur Stressbewältigung besuchen möchte.',
  'Ich {{wäre::был бы::Ich wäre Ihnen dankbar, wenn… — вежливо.}} Ihnen dankbar, wenn Sie mir mitteilen {{könnten::могли бы::Konjunktiv II вежливости.}}, ob und in welcher Höhe Sie die Kosten {{übernehmen::взять на себя::die Kosten übernehmen.}}.',
  'Außerdem würde ich gern wissen, welche {{Unterlagen::документы::die Unterlagen (Pl.) — документы.}} ich nach dem Kurs einreichen muss.',
  'Für Ihre Antwort bedanke ich mich im {{Voraus::заранее::im Voraus — заранее.}}. Mit freundlichen Grüßen, Daria Petrova',
],
'b2-8.1': [
  'Zu dieser Frage habe ich eine klare Meinung: Ja, faire Produkte sind ihren {{Preis::цена::etwas ist seinen Preis wert.}} wert.',
  '{{Aufgrund::из-за::aufgrund + Genitiv — причина.}} niedriger Löhne in Asien können Firmen T-Shirts für fünf Euro verkaufen.',
  '{{Infolgedessen::вследствие этого::Наречие следствия на 1-м месте, глагол сразу после.}} arbeiten dort viele Menschen {{unter::в (условиях)::unter … Bedingungen.}} gefährlichen Bedingungen.',
  '{{Zur::для (zu + der)::zur Verbesserung — цель через существительное.}} Verbesserung der Lage schlage ich vor, weniger, aber {{dafür::зато::aber dafür — «но зато».}} bessere Kleidung zu kaufen.',
],
'b2-8.3': [
  'Sehr geehrte Damen und Herren,',
  'am 3. März haben wir bei Ihnen 50 Bürostühle bestellt ({{Bestellnummer::номер заказа::Ссылка на заказ — Bestellnummer.}} 4471).',
  'Gestern wurden {{jedoch::однако::jedoch — противопоставление внутри предложения.}} nur 30 Stühle geliefert, von {{denen::которых::von denen — относительное местоимение (Dativ Pl.).}} fünf beschädigt sind.',
  'Wir bitten Sie, die fehlenden und die beschädigten Stühle bis {{spätestens::не позднее::bis spätestens + дата.}} 20. März zu {{ersetzen::заменить::ersetzen — заменить.}}. {{Andernfalls::в противном случае::Andernfalls — указание на последствия.}} sehen wir uns gezwungen, vom Vertrag {{zurückzutreten::отказаться от::vom Vertrag zurücktreten; zu внутри отделяемого глагола.}}.',
  'Mit freundlichen Grüßen, Anna Wolf, Einkauf',
],
'b2-10.1': [
  'Sehr geehrte Frau Schmitt,',
  'ich wende mich an Sie, weil ich {{mit::с (довольна чем)::zufrieden mit + Dativ.}} dem Intensivkurs B2 leider ganz und gar nicht zufrieden bin.',
  'In Ihrer {{Anzeige::объявление::die Anzeige — объявление.}} stand, dass höchstens zwölf Personen teilnehmen. {{Tatsächlich::на самом деле::Tatsächlich — противопоставление обещанию.}} sitzen wir zu zwanzigst im Raum, {{sodass::так что::sodass — следствие, глагол в конец.}} kaum jemand sprechen kann.',
  'Da ich mich gezielt {{auf::к::sich vorbereiten auf + Akk.}} die Goethe-Prüfung vorbereite, ist dieser Zustand für mich nicht {{hinnehmbar::приемлемый::hinnehmbar — то, с чем можно смириться; nicht hinnehmbar = неприемлемо.}}.',
  'Ich {{erwarte::ожидаю::Ich erwarte, dass… — требование.}} daher, dass Sie die Gruppe umgehend teilen oder mir einen angemessenen Teil der Kursgebühr {{erstatten::возместить::Kosten erstatten — возместить.}}. Mit freundlichen Grüßen, Daria Petrova',
],
'b2-12.0': [
  'Die Grafik gibt {{Auskunft::сведения::Die Grafik gibt Auskunft darüber, … — стандартное вступление.}} darüber, mit welchen Verkehrsmitteln Studierende zur Universität kommen. Sie vergleicht die Jahre {{2015::год::Из условия: 2015 и 2025.}} und 2025.',
  'Im Jahr 2025 hat das Fahrrad mit {{38::число::Из данных: велосипед 38 %.}} Prozent den größten Anteil, {{gefolgt::за ним следует::gefolgt von — «за которым следует».}} von Bus und Straßenbahn mit 34 Prozent.',
  'Im Vergleich zu 2015 ist der Anteil des Fahrrads um {{acht|8::на сколько::38 − 30 = 8 пунктов; um — величина разницы.}} Prozentpunkte {{gestiegen::вырос::steigen → gestiegen (Perfekt с sein).}}, {{während::в то время как::während — контраст, глагол в конец.}} der Anteil des Autos von 25 {{auf::до (значения)::von … auf … — с … до.}} 15 Prozent gesunken ist.',
  'Ein möglicher Grund dafür {{könnte::мог бы::Предположение: könnte sein.}} sein, dass viele Städte neue Radwege gebaut haben.',
  '{{Zusammenfassend::подводя итог::Zusammenfassend lässt sich sagen… — вывод.}} lässt sich sagen, dass umweltfreundliche Verkehrsmittel immer beliebter werden.',
],
'b2-13.0': [
  'Sehr geehrte Frau Hartmann,',
  'vielen Dank für die {{Zusendung::присылку::die Zusendung — отправка документа вам.}} des Arbeitsvertrags. Ich freue mich sehr, ausgewählt worden zu {{sein::Infinitiv Passiv Perfekt::ausgewählt worden zu sein — «что меня выбрали».}}.',
  '{{Bevor::прежде чем::bevor — глагол в конец.}} ich unterschreibe, {{hätte::имел бы::Вежливо: hätte ich noch Fragen.}} ich noch zwei Fragen: Wie lange dauert die {{Probezeit::испытательный срок::die Probezeit.}}, und wie werden Überstunden ausgeglichen?',
  'Gern können wir das auch telefonisch {{klären::выяснить::etwas klären — выяснить.}}. Am besten {{erreichen::застать::jemanden erreichen — дозвониться.}} Sie mich vormittags.',
  'Mit freundlichen Grüßen, Lena Kovač',
],
'b2-13.4': [
  'Unfallbericht: Am 12. Mai gegen 10:30 Uhr {{rutschte::поскользнулся (Präteritum)::Отчёт пишут в Präteritum: ausrutschen → rutschte … aus.}} Herr Klein im Lager auf dem nassen Boden {{aus::приставка::rutschte … aus — приставка в конце.}}.',
  'Der Boden war kurz zuvor gereinigt {{worden::Plusquamperfekt Passiv::war … gereinigt worden.}}, ein entsprechendes Warnschild war jedoch nicht {{aufgestellt::установлен::Zustandspassiv: war aufgestellt.}}.',
  'Herr Klein verletzte sich am Knie. Ihm {{wurde::Passiv::Ihm wurde … erste Hilfe geleistet.}} von einer Kollegin erste Hilfe {{geleistet::оказана::erste Hilfe leisten.}}, anschließend brachte man ihn zum Arzt.',
  '{{Um::чтобы::um … zu — цель.}} derartige Unfälle künftig zu vermeiden, schlage ich vor, dass nach jeder Nassreinigung unverzüglich ein Warnschild aufgestellt {{wird::Passiv::Passiv Präsens в придаточном.}}.',
],
/* ---------------- C1 ---------------- */
'c1-2.0': [
  'Die Grafik gibt {{Aufschluss::сведения::Aufschluss geben über — книжный вариант «Auskunft geben».}} darüber, in welchen Haushaltsformen die Menschen in Deutschland in den Jahren 1995 und 2025 lebten.',
  '{{Auffällig::примечательно::Auffällig ist, dass… — главная тенденция.}} ist, dass der Anteil der Alleinlebenden von {{34::число::Из данных: 34 → 41.}} auf 41 Prozent gestiegen ist; mittlerweile lebt also fast jeder Zweite allein oder zu zweit ohne Kinder.',
  'Der Anteil der Familien mit Kindern ist {{dagegen::напротив::Контраст к предыдущему.}} um fast ein {{Drittel::треть::31 → 22: минус 9 — почти треть.}} zurückgegangen, und zwar von 31 auf {{22::число::Из данных.}} Prozent.',
  'Im {{Gegensatz::противоположность::Im Gegensatz dazu — контраст.}} dazu blieben Paare ohne Kinder sowie andere Wohnformen nahezu {{konstant::постоянными::konstant bleiben — оставаться неизменным.}}.',
  'Diese Entwicklung lässt sich vermutlich {{auf::на::zurückführen auf + Akk.}} die Alterung der Gesellschaft und die sinkende Geburtenrate {{zurückführen::объяснить (свести к)::sich zurückführen lassen auf — объясняться чем-то.}}.',
],
'c1-3.0': [
  'Ob an Hochschulen eine Anwesenheitspflicht gelten soll, ist gerade seit der Pandemie {{umstritten::спорно::umstritten sein — быть предметом спора.}}.',
  '{{Befürworter::сторонники::Befürworter argumentieren, dass…}} argumentieren, dass Diskussionen im Seminar nur funktionieren, wenn alle anwesend sind.',
  'Dem ist {{entgegenzuhalten::возразить::Dem ist entgegenzuhalten, dass… (sein + zu = нужно).}}, dass viele Studierende arbeiten müssen; sie können {{nämlich::ведь::nämlich — обоснование, никогда не на 1-м месте.}} nicht von BAföG allein leben.',
  'Dies lässt sich am Beispiel von Studierenden mit Kindern {{veranschaulichen::проиллюстрировать::lässt sich veranschaulichen — можно проиллюстрировать.}}, für die eine Pflicht kaum zu erfüllen ist.',
  '{{Meines::по моему::Meines Erachtens — «по моему мнению» (Genitiv).}} Erachtens sollte die Anwesenheit freiwillig sein, {{vorausgesetzt::при условии::vorausgesetzt — условие.}}, die Lehrveranstaltungen werden aufgezeichnet.',
],
'c1-5.1': [
  'Am Dienstag diskutierten im Audimax eine Kinderärztin, ein Lehrer und eine Datenschützerin über ein mögliches Social-Media-Verbot.',
  'Die Ärztin {{betonte::подчеркнула::betonen — глагол речи.}}, die Zahl der Jugendlichen mit Schlafstörungen {{sei::Konjunktiv I (sein)::Косвенная речь: sie sei gestiegen.}} deutlich gestiegen.',
  'Der Lehrer {{bestritt::оспорил::bestreiten — bestritt — bestritten.}}, dass Verbote wirken, und forderte, die Schulen {{sollten::требование (Konjunktiv)::Требование в косвенной речи: sollten (KI совпадает с индикативом → KII).}} mehr Medienkompetenz vermitteln.',
  'Eine Studentin fragte, {{wer::кто::Косвенный вопрос с вопросительным словом.}} eigentlich die Ausweise kontrollieren {{solle::Konjunktiv I (sollen)::solle — KI от sollen.}}; darauf {{räumte::признала::einräumen — räumte … ein.}} die Datenschützerin ein, dass es dafür keine sichere Lösung {{gebe::Konjunktiv I (geben)::es gebe — косвенная речь.}}.',
  'Insgesamt zeigte die Diskussion, wie schwierig es ist, Schutz und Freiheit miteinander zu {{vereinbaren::совместить::vereinbaren — совмещать.}}.',
],
'c1-6.0': [
  'Sehr geehrte Damen und Herren,',
  'ich {{beabsichtige::намереваюсь::beabsichtigen — формальная замена «ich will».}}, im kommenden Jahr eine berufsbegleitende Weiterbildung im Projektmanagement zu {{absolvieren::пройти::eine Weiterbildung absolvieren.}}.',
  'Ich möchte Sie daher fragen, {{ob::ли::Косвенный вопрос без вопросительного слова — ob.}} das Unternehmen bereit {{wäre::было бы::Konjunktiv II вежливости.}}, die Kosten ganz oder teilweise zu übernehmen.',
  'Da die Kurse freitags stattfinden, wäre es {{erforderlich::необходимо::erforderlich sein — формальная замена «ich muss».}}, meine Arbeitszeit an diesem Tag {{anzupassen::адаптировать::anpassen → anzupassen.}}.',
  'Für eine {{Rückmeldung::ответ::Rückmeldung — формальная замена «Sagt Bescheid».}} wäre ich Ihnen sehr dankbar. Mit freundlichen Grüßen',
],
'c1-8.1': [
  'Kaum eine medizinethische Frage wird so {{leidenschaftlich::страстно::Kaum … so … wie — сильное вступление.}} diskutiert wie die Organspende.',
  'Für die Widerspruchslösung {{spricht::говорит::Für … spricht, dass…}}, dass Tausende Patienten jahrelang warten und viele kein Organ transplantiert bekommen.',
  'Kritiker halten den Eingriff in die Selbstbestimmung jedoch für zu schwer, {{als dass::чтобы::zu …, als dass — нереальное следствие.}} er sich mit Nützlichkeit rechtfertigen {{ließe::Konjunktiv II::als dass + Konjunktiv II: ließe.}}.',
  'Das Beispiel Spanien zeigt {{allerdings::однако::allerdings — ограничение.}}, dass gute Organisation in den Kliniken mindestens ebenso wichtig ist wie das Gesetz.',
  'Ich halte die Widerspruchslösung für {{vertretbar::допустимой::vertretbar — «можно оправдать».}}, {{sofern::при условии что::sofern — условие, глагол в конец.}} jeder Bürger persönlich und verständlich informiert wird.',
],
'c1-10.2': [
  'Immer mehr Unternehmen lassen Bewerbungen zunächst von Algorithmen {{sortieren::сортировать::lassen + Infinitiv — поручать.}}.',
  'Dies spart {{zweifellos::несомненно::zweifellos — оценка.}} Zeit, und {{zwar::а именно::und zwar — уточнение.}} vor allem bei Stellen mit Hunderten von Bewerbungen.',
  'Problematisch ist jedoch {{zweierlei::двоякое::zweierlei — «две вещи».}}: die Verzerrung durch alte Daten und die ungeklärte Haftung. {{Ersteres::первое::Ersteres … Letzteres — отсылки к перечисленному.}} kann dazu führen, dass Frauen systematisch benachteiligt werden; {{Letzteres::последнее::Отсылка ко второму пункту.}} lässt Betroffene ohne Ansprechpartner.',
  'Ich {{plädiere::выступаю::plädieren für — выступать за.}} daher dafür, die KI nur als Hilfsmittel einzusetzen, {{während::тогда как::während — противопоставление.}} die Entscheidung stets bei einem Menschen liegt.',
],
'c1-11.1': [
  'Sehr geehrter Herr Lindner, vielen Dank für Ihre offenen Worte. Wir {{bedauern::сожалеем::Wir bedauern die Unannehmlichkeiten — формула.}} die Unannehmlichkeiten außerordentlich.',
  'Ursache war ein fehlerhaftes Bauteil, das in {{sämtlichen::всех::sämtliche склоняется как der: in sämtlichen (Dat. Pl.).}} betroffenen Geräten inzwischen ausgetauscht wurde.',
  'Dass unser Techniker erst nach fünf Tagen bei Ihnen war, ist {{inakzeptabel::недопустимо::Признание ошибки без оправданий.}}. Wir haben unseren Notdienst daher personell {{verstärkt::усилили::verstärken.}}.',
  'Als Zeichen unseres {{Entgegenkommens::доброй воли::Als Zeichen unseres Entgegenkommens — формула компенсации (Genitiv).}} erstatten wir Ihnen den Warenschaden in voller {{Höhe::размере::in voller Höhe — полностью.}} und übernehmen die Wartung für zwei weitere Jahre kostenlos.',
  'Wir hoffen, Sie auch künftig zu unseren zufriedenen Kunden {{zählen::причислять::zu … zählen dürfen.}} zu dürfen. Mit freundlichen Grüßen',
],
'c1-12.2': [
  'Sehr geehrte Frau Hoffmann,',
  '{{hiermit::настоящим::hiermit kündige ich — юридическая формула.}} kündige ich mein Arbeitsverhältnis {{fristgerecht::с соблюдением срока::fristgerecht zum … — по сроку договора.}} zum 30. Juni.',
  'Ich bitte Sie, mir ein {{qualifiziertes::квалифицированную::qualifiziertes Arbeitszeugnis — характеристика с оценкой работы.}} Arbeitszeugnis auszustellen und mir den {{Eingang::получение::den Eingang bestätigen — подтвердить получение.}} dieser Kündigung schriftlich zu bestätigen.',
  'Meinen restlichen Urlaub von acht Tagen würde ich gern vor Ende des Arbeitsverhältnisses {{nehmen::взять::Urlaub nehmen.}}.',
  'Für die gute {{Zusammenarbeit::сотрудничество::die Zusammenarbeit.}} in den vergangenen Jahren bedanke ich mich herzlich. Mit freundlichen Grüßen',
],
'c1-14.1': [
  '{{Aufgrund::из-за (предлог)::Причина как предлог: aufgrund + Genitiv.}} der steigenden Lebenserwartung wird immer häufiger eine Rente mit 70 gefordert.',
  '{{Da::так как (союз)::Причина как союз: da, глагол в конец.}} immer weniger Erwerbstätige für immer mehr Rentner aufkommen, gerät das System unter Druck; {{folglich::следовательно (наречие)::Следствие как наречие, глагол сразу после.}} scheint ein späterer Ruhestand logisch.',
  '{{Trotz::несмотря на (предлог)::Уступка как предлог: trotz + Genitiv.}} dieser Logik wäre eine pauschale Erhöhung ungerecht, {{denn::ведь (союз)::denn — порядок слов не меняется.}} wer körperlich arbeitet, kann oft schon mit 60 nicht mehr.',
  '{{Durch::посредством (предлог)::Способ как предлог: durch + Akk.}} eine flexible Rente oder die Einbeziehung von Beamten und Selbstständigen ließe sich das System ebenfalls stabilisieren.',
  'Ich halte {{deshalb::поэтому (наречие)::Следствие как наречие внутри предложения.}} flexible Modelle für gerechter als ein starres Rentenalter von 70 Jahren.',
],
/* ---------------- C2 ---------------- */
'c2-1.3': [
  'Kaum eine arbeitsmarktpolitische Debatte wird derzeit so leidenschaftlich {{geführt::ведётся::eine Debatte führen — вести дебаты.}} wie die um die Vier-Tage-Woche.',
  'Dass konzentrierteres Arbeiten möglich ist, liegt auf der {{Hand::рука (идиома)::auf der Hand liegen — быть очевидным.}}: Wer weiß, dass das Wochenende früher beginnt, verzichtet eher {{auf::от (отказаться)::verzichten auf + Akk.}} überflüssige Besprechungen.',
  'Allerdings lässt sich nicht jede Tätigkeit beliebig {{verdichten::уплотнить::verdichten — сжать работу во времени.}}.',
  'In der Pflege etwa steht und {{fällt::падает (идиома)::mit etwas stehen und fallen — полностью зависеть.}} die Qualität mit der Anwesenheit des Personals; ein zusätzlicher freier Tag erfordert hier zusätzliche Stellen, die schon heute nicht besetzt werden können.',
  '{{Gleichwohl::тем не менее::Gleichwohl — книжное «тем не менее».}} wäre es verfehlt, das Modell deshalb pauschal abzulehnen.',
  'Gerade für junge Menschen, die Wert auf Freizeit und Familie legen, kann eine kürzere Woche den {{Ausschlag::решающий фактор::den Ausschlag geben — решить дело.}} für einen Beruf geben – und damit dem Fachkräftemangel {{entgegenwirken::противодействовать::entgegenwirken + Dativ.}}.',
  'Mein Fazit: Statt einer Einheitslösung brauchen wir flexible Modelle, die den Besonderheiten der jeweiligen Branche {{Rechnung::учёт (идиома)::einer Sache Rechnung tragen — учитывать.}} tragen.',
],
'c2-3.3': [
  '1) Viele Mitarbeiter üben scharfe {{Kritik::критика::Kritik üben an + Dativ = kritisieren.}} {{an::предлог::Kritik üben an.}} {{autoritären::autoritär + окончание::an + Dativ Plural без артикля → -en.}} Vorgesetzten.',
  '2) {{Trotz::несмотря на::trotz + Genitiv вместо obwohl.}} {{ihrer::их (Genitiv)::Genitiv f: ihrer Beliebtheit.}} {{Beliebtheit::популярность::Номинализация: beliebt → die Beliebtheit.}} funktionieren flache Hierarchien nicht überall.',
  '3) Entscheidungen {{sind::sein::sein + zu + Infinitiv = man muss.}} schnell zu {{treffen::принимать::Entscheidungen treffen.}}.',
  '4) Bei {{unklaren::unklar + окончание::bei + Dativ Plural без артикля → -en.}} {{Zielen::цели (Dat. Pl.)::Dativ Plural: + -n.}} sinkt die Motivation.',
  '5) Die Führungskraft {{trägt::нести::die Verantwortung tragen.}} die Verantwortung {{dafür::за то::Verantwortung für → dafür, dass.}}, dass das Team informiert ist.',
],
'c2-5.3': [
  'Sehr geehrte Damen und Herren, mit großem {{Interesse::интерес::Mit großem Interesse habe ich … gelesen — вступление письма в редакцию.}} habe ich Ihren Artikel „Schule ab neun?“ vom 12. Oktober gelesen.',
  'Dass Jugendliche biologisch später müde werden, ist {{hinlänglich::достаточно::hinlänglich belegt — книжное «достаточно доказано».}} belegt; wer um 7:45 Uhr eine Mathearbeit schreibt, tut dies {{gewissermaßen::в некотором смысле::gewissermaßen — смягчение.}} im Halbschlaf.',
  'Die organisatorischen Einwände nehme ich {{durchaus::вполне::durchaus ernst nehmen — признать чужой аргумент.}} ernst, doch sie scheinen mir lösbar: Gestaffelte Anfangszeiten würden den Busverkehr sogar {{entlasten::разгрузить::entlasten — снизить нагрузку.}}.',
  'Was mich jedoch stört, ist die {{Behauptung::утверждение::die Behauptung — утверждение (часто спорное).}}, Jugendliche würden einfach später ins Bett gehen.',
  'Mit {{Verlaub::позволения::Mit Verlaub — вежливое возражение.}}: Genau das zeigen die Studien aus den USA nicht – dort schliefen die Schüler im Schnitt eine halbe Stunde länger.',
  'Ich {{plädiere::выступаю::plädieren für — выступать за.}} daher für ein Modellprojekt an einigen Schulen, das wissenschaftlich begleitet wird.',
  'Mit freundlichen Grüßen, Anna Berger',
],
'c2-7.3': [
  'Bei der letzten Kommunalwahl {{gab::отдавал::seine Stimme abgeben → gab … ab.}} in manchen Stadtteilen nicht einmal jeder Dritte seine Stimme {{ab::приставка::abgeben — приставка в конце.}} – ein alarmierender Befund.',
  'Länder wie Belgien oder Australien kennen eine Wahlpflicht und erreichen Beteiligungen von über achtzig Prozent.',
  'Ob eine höhere Beteiligung die Demokratie jedoch automatisch stärkt, {{sei::Konjunktiv I::Es sei dahingestellt — оставим вопрос открытым.}} {{dahingestellt::оставлено открытым::sei dahingestellt.}}.',
  'Die Sorge, zur Wahl Gezwungene {{würden::würden (косв. речь)::Konjunktiv I «werden» совпадает с индикативом → würden.}} aus Trotz extreme Parteien wählen, lässt sich empirisch kaum bestätigen; {{wohl::однако (wohl aber)::wohl aber — «зато».}} aber steigt die Zahl ungültiger Stimmen.',
  'Schwerer {{wiegt::весит::schwer wiegen — иметь больший вес.}} für mich das Argument der Freiheit: Wer bewusst nicht wählt, tut damit ebenfalls seine Meinung {{kund::приставка (объявлять)::kundtun — объявлять, книжное.}}.',
  'Statt einer Pflicht sollte man daher die {{Hürden::барьеры::die Hürden senken — снижать барьеры.}} senken – etwa durch Wahllokale in Schulen und Supermärkten oder eine einfachere Briefwahl.',
],
'c2-8.3': [
  '1) Der Antrag ist bis zum 30. Juni {{einzureichen::подать::sein + zu: у отделяемого глагола zu внутри — ein-zu-reichen.}}.',
  '2) Bei {{unvollständigen::неполные::bei + Dativ Plural без артикля → -en.}} {{Unterlagen::документы::die Unterlagen — в Dativ Plural без изменений.}} wird der Antrag abgelehnt.',
  '3) Die Gebühr wurde {{von::кем (Passiv)::Passiv: von + Dativ — кто совершает действие.}} {{der::артикль (Dativ f)::von der Behörde.}} Behörde {{erlassen::отменена (Partizip II)::erlassen — Partizip II совпадает с инфинитивом.}}.',
  '4) Die Entscheidung {{lässt::позволяет::sich lassen + Infinitiv = можно.}} {{sich::себя::lässt sich anfechten.}} anfechten.',
  '5) Die Regelung {{kommt::приходит (FVG)::zur Anwendung kommen = gelten.}} ab Januar {{zur::к (zu + der)::zur Anwendung kommen.}} Anwendung.',
],
'c2-10.3': [
  'Sehr geehrte Redaktion, Ihr Beitrag über Tierhaltung in Mietwohnungen hat mich zum Schreiben {{bewogen::побудил::bewegen (побуждать) — bewog — bewogen; в смысле «двигать» — bewegte.}}.',
  'Dass Haustiere Einsamkeit {{lindern::смягчать::Einsamkeit lindern — облегчать одиночество.}} und Stress abbauen können, ist inzwischen gut belegt – gerade für ältere Menschen ist ein Hund oft der wichtigste Grund, täglich das Haus zu verlassen.',
  '{{Gleichwohl::тем не менее::Gleichwohl — уступка противоположной стороне.}} kann ich die Sorgen der Vermieter {{nachvollziehen::понять::nachvollziehen — понимать чужую логику.}}: Zerkratzte Böden und Lärm sind keine Kleinigkeit.',
  'Ein pauschales Verbot {{schießt::стреляет (идиома)::über das Ziel hinausschießen — перегибать палку.}} jedoch über das Ziel hinaus; nach {{geltender::действующей::nach geltender Rechtsprechung: Dativ f без артикля → -er.}} Rechtsprechung ist es ohnehin unwirksam.',
  'Sinnvoller wäre eine Einzelfallprüfung in Verbindung mit einer Haftpflichtversicherung, die Tierhalter nachweisen müssen.',
  'Denn wer ein Tier hält, haftet für die Schäden – das ist nur recht und {{billig::справедливо (идиома)::recht und billig — справедливо.}}.',
  'Mit freundlichen Grüßen',
],
'c2-12.3': [
  '1) Viele Deutsche {{betrachten::рассматривают::betrachten … als + Akk.}} österreichische Wörter {{als::как::betrachten als — считать чем-то.}} Fehler.',
  '2) Die Varianten sind {{zwar::хотя и::zwar … doch — уступка.}} gleichberechtigt, {{doch::но::После doch возможна инверсия: doch gilt …}} gilt das deutsche Deutsch oft als Maßstab.',
  '3) Schweizer Texte {{sind::быть::sein + erkennbar.}} am fehlenden ß {{erkennbar::узнаваемы::-bar = «можно»: erkennbar = man kann erkennen.}}.',
  '4) {{Aufgrund::из-за::aufgrund + Genitiv вместо weil.}} {{grenzüberschreitender::трансграничных::Genitiv Plural без артикля → -er.}} Medien gleichen sich die Varianten an.',
  '5) Man {{braucht::нуждаться::nicht brauchen + zu = nicht müssen.}} nicht alle Dialekte {{zu::частица::brauchen требует zu + Infinitiv.}} verstehen.',
],
'c2-13.3': [
  'In ihrem Debütroman „Die Brücke“ erzählt die Autorin von einem Sommer, der das Leben zweier Schwestern für immer verändert.',
  'Ohne zu viel zu {{verraten::выдать::Ohne zu viel zu verraten — формула «без спойлеров».}}: Ein Unfall, über den in der Familie nie gesprochen wird, steht im {{Zentrum::центр::im Zentrum der Handlung stehen.}} der Handlung.',
  'Die Autorin {{bedient::пользуется::sich bedienen + Genitiv — пользоваться (книжно).}} sich einer wechselnden Erzählperspektive; vor allem die Passagen in erlebter Rede {{gewähren::дают::Einblicke gewähren — давать возможность заглянуть.}} tiefe Einblicke in die Gedankenwelt der jüngeren Schwester.',
  'Die Sprache ist {{schnörkellos::без завитушек::schnörkellos — простой, без украшений.}}, doch gerade dadurch entfalten einzelne Bilder eine enorme Wirkung.',
  'Nicht ganz {{überzeugend::убедительно::Смягчённая критика: nicht ganz überzeugend.}} ist das letzte Drittel, in dem sich die Ereignisse überstürzen.',
  'Wer jedoch Familienromane mit psychologischem Tiefgang schätzt, dem {{sei::Konjunktiv I::dem sei … empfohlen — книжная рекомендация.}} dieses Buch wärmstens empfohlen.',
],
};

/* формы: [поле, пример, проверка (RegExp), почему] */
const FORMCHK = {
'a1-12.0': [
  ['^[A-ZÄÖÜ][a-zäöüß-]+( [A-ZÄÖÜ][a-zäöüß-]+)*$', 'Фамилия латиницей, с большой буквы.'],
  ['^[A-ZÄÖÜ][a-zäöüß-]+$', 'Имя латиницей, с большой буквы.'],
  ['^\\d{1,2}\\.\\d{1,2}\\.\\d{4}$', 'Дата в немецком формате: ДД.ММ.ГГГГ, с точками.'],
  ['^[A-ZÄÖÜ][a-zäöüß -]+$', 'Город с большой буквы, по-немецки (Moskau, nicht Moskva).'],
  ['^[a-zäöüß]+$', 'Гражданство — прилагательное с маленькой буквы: russisch, ukrainisch, deutsch.'],
  ['[A-Za-zäöüß]+.*\\d+.*,?\\s*[A-ZÄÖÜ]', 'Улица и номер дома, затем город: Bergstraße 10, Berlin.'],
  ['^[+0][\\d\\s/-]{6,}$', 'Номер телефона цифрами (можно с пробелами).'],
  ['(A1|A2|B1|B2|C1|C2)', 'Укажите уровень курса, например A1.'],
],
'a2-12.0': [
  ['^klaus bauer$', 'Получатель из условия: Klaus Bauer.'],
  ['^DE\\s?\\d{2}(\\s?\\d){18}$', 'Немецкий IBAN: DE + 20 цифр.'],
  ['^650([,.]00)?$', 'Сумма из условия: 650,00 (в Германии копейки через запятую).'],
  ['miete', 'В назначении платежа должно быть слово Miete (и лучше месяц).'],
  ['^[A-ZÄÖÜ][a-zäöüß-]+ [A-ZÄÖÜ][a-zäöüß-]+$', 'Владелец счёта — вы: имя и фамилия.'],
  ['\\d{1,2}\\.\\d{1,2}\\.?.*[A-Za-z]', 'Дата (ДД.ММ.) и подпись.'],
],
};

for (const [k, tpl] of Object.entries(TPL)) { const [id, n] = k.split('.'); const t = LESSONS[id] && LESSONS[id].tasks[+n]; if (t) t.tpl = tpl; }
for (const [k, chk] of Object.entries(FORMCHK)) { const [id, n] = k.split('.'); const t = LESSONS[id] && LESSONS[id].tasks[+n]; if (t && t.form) t.form.forEach((f, i) => { if (chk[i]) { f[2] = chk[i][0]; f[3] = chk[i][1]; } }); }
