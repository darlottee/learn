/* KLAR — свои примеры к словам, у которых нет фразы в словаре урока и в текстах курса.
   Строка: лемма|фраза|перевод. Слова фразы — не выше уровня леммы (проверка: tools/excheck.js). */
function EXX(src) {
  src.trim().split('\n').forEach(line => {
    const [l, de, ru] = line.split('|').map(x => x.trim()); const e = l && DICT[l];
    if (e && de && ru && !e[4]) { e[4] = de; e[5] = ru; }
  });
}
EXX(`
Arbeit|Meine Arbeit beginnt um acht Uhr.|Моя работа начинается в восемь часов.
Bankangestellter|Mein Vater ist Bankangestellter.|Мой отец — служащий банка.
Dank|Vielen Dank für das Essen!|Большое спасибо за еду!
Frühstück|Das Frühstück ist um sieben Uhr.|Завтрак в семь часов.
Koch|Der Koch arbeitet im Restaurant.|Повар работает в ресторане.
Postbeamtin|Die Postbeamtin verkauft Briefmarken.|Служащая почты продаёт марки.
achte|Am achten Mai habe ich Geburtstag.|Восьмого мая у меня день рождения.
b|Mein Name schreibt man mit b.|Моё имя пишется с b.
dreihundertfünfundvierzig|Das Zimmer kostet dreihundertfünfundvierzig Euro.|Комната стоит триста сорок пять евро.
dreizehn|Meine Schwester ist dreizehn Jahre alt.|Моей сестре тринадцать лет.
e|Wie schreibt man das? Mit e am Ende.|Как это пишется? С e на конце.
einundzwanzig|Ich bin einundzwanzig Jahre alt.|Мне двадцать один год.
f|Das Wort beginnt mit f.|Слово начинается на f.
fangen|Das Kind fängt die Katze.|Ребёнок ловит кошку.
früher|Früher habe ich in Berlin gewohnt.|Раньше я жил в Берлине.
füllen|Er füllt die Flasche mit Wasser.|Он наполняет бутылку водой.
g|Am Ende steht ein g.|В конце стоит g.
j|Ja schreibt man mit j.|«Ja» пишется с j.
k|Kaffee schreibt man mit k.|«Kaffee» пишется с k.
kaufen|Ich kaufe heute Milch und Kaffee.|Сегодня я покупаю молоко и кофе.
lieben|Ich liebe meine Familie.|Я люблю свою семью.
los|Was ist los? Bist du müde?|Что случилось? Ты устал?
losgehen|Wann gehen wir los?|Когда мы выходим?
n|Nein schreibt man mit n.|«Nein» пишется с n.
o|Oma schreibt man mit o.|«Oma» пишется с o.
p|Post beginnt mit p.|«Post» начинается на p.
packen|Ich packe meine Tasche.|Я собираю сумку.
q|Das q kommt nicht oft vor.|Буква q встречается нечасто.
r|Rot schreibt man mit r.|«Rot» пишется с r.
siebte|Ich wohne im siebten Stock.|Я живу на седьмом этаже.
tausend|Das Auto kostet tausend Euro.|Машина стоит тысячу евро.
u|Uhr schreibt man mit u.|«Uhr» пишется с u.
v|Vater schreibt man mit v.|«Vater» пишется с v.
w|Wasser beginnt mit w.|«Wasser» начинается на w.
wem|Mit wem gehst du ins Kino?|С кем ты идёшь в кино?
x|Das x kommt nicht oft vor.|Буква x встречается нечасто.
y|Das y kommt nicht oft vor.|Буква y встречается нечасто.
z|Zug schreibt man mit z.|«Zug» пишется с z.
zwanzigste|Heute ist der zwanzigste Tag im Kurs.|Сегодня двадцатый день курса.
zweihundert|Die Fahrt kostet zweihundert Euro.|Поездка стоит двести евро.
Abendkurs|Ich besuche einen Abendkurs in Deutsch.|Я хожу на вечерний курс немецкого.
Altstadt|Die Altstadt ist sehr schön und alt.|Старый город очень красивый и древний.
Bankkarte|Kann ich mit Bankkarte bezahlen?|Можно заплатить банковской картой?
Bohnensuppe|Heute gibt es Bohnensuppe.|Сегодня фасолевый суп.
Damenmode|Die Damenmode ist im ersten Stock.|Женская одежда на втором этаже.
Dose|Ich kaufe eine Dose Tomaten.|Я покупаю банку помидоров.
Dr|Der Arzt heißt Dr. Müller.|Врача зовут доктор Мюллер.
Friseurin|Meine Schwester ist Friseurin.|Моя сестра — парикмахер.
Herrenmode|Die Herrenmode finden Sie unten.|Мужскую одежду вы найдёте внизу.
Intensivkurs|Im Sommer mache ich einen Intensivkurs.|Летом я прохожу интенсивный курс.
Kinderkleidung|Die Kinderkleidung ist heute billiger.|Детская одежда сегодня дешевле.
Kopierer|Der Kopierer im Büro ist kaputt.|Копировальный аппарат в офисе сломан.
Kundin|Die Kundin möchte einen Pullover kaufen.|Покупательница хочет купить свитер.
Lieblingsfest|Weihnachten ist mein Lieblingsfest.|Рождество — мой любимый праздник.
Online-Banking|Ich bezahle meine Rechnungen mit Online-Banking.|Я оплачиваю счета через онлайн-банк.
Regal|Die Bücher stehen im Regal.|Книги стоят на полке.
Reisender|Ein Reisender fragt nach dem Zug.|Пассажир спрашивает о поезде.
Rhein|Köln liegt am Rhein.|Кёльн стоит на Рейне.
Sa|Der Laden ist Sa bis 14 Uhr geöffnet.|Магазин открыт в субботу до 14 часов.
Schaffner|Der Schaffner kontrolliert die Fahrkarten.|Контролёр проверяет билеты.
Schreibtisch|Mein Computer steht auf dem Schreibtisch.|Мой компьютер стоит на письменном столе.
Sprachschule|Ich lerne Deutsch in einer Sprachschule.|Я учу немецкий в языковой школе.
Teppich|Im Wohnzimmer liegt ein großer Teppich.|В гостиной лежит большой ковёр.
Tomatensoße|Ich esse Nudeln mit Tomatensoße.|Я ем макароны с томатным соусом.
Verkehrsmeldung|Im Radio kommt eine Verkehrsmeldung.|По радио передают сообщение о движении.
anzeigen|Die Uhr zeigt die Zeit an.|Часы показывают время.
darin|Hier ist eine Tasche. Was ist darin?|Вот сумка. Что в ней?
fair|Das Spiel war nicht fair.|Игра была нечестной.
fünfte|Heute ist der fünfte Tag im Kurs.|Сегодня пятый день курса.
gesperrt|Die Straße ist heute gesperrt.|Улица сегодня закрыта.
gratis|Der Kaffee ist heute gratis.|Кофе сегодня бесплатно.
hängen|Das Bild hängt an der Wand.|Картина висит на стене.
messen|Die Ärztin misst das Fieber.|Врач измеряет температуру.
siebzigst|Mein Opa feiert seinen siebzigsten Geburtstag.|Мой дедушка празднует семидесятилетие.
ungefähr|Die Fahrt dauert ungefähr eine Stunde.|Поездка длится примерно час.
vegetarisch|Ich esse vegetarisch.|Я ем вегетарианскую еду.
zusammenkommen|Am Sonntag kommt die ganze Familie zusammen.|В воскресенье собирается вся семья.
Anschlussflug|Mein Anschlussflug geht um 14 Uhr.|Мой стыковочный рейс в 14 часов.
Armut|In vielen Ländern gibt es noch große Armut.|Во многих странах всё ещё большая бедность.
Basler|Ich habe eine Basler Zeitung gekauft.|Я купил базельскую газету.
Bericht|Ich muss einen Bericht über das Projekt schreiben.|Мне нужно написать отчёт о проекте.
Bewerbungsfrist|Die Bewerbungsfrist endet am 15. Juli.|Срок подачи заявлений заканчивается 15 июля.
Bio-Produkt|Im Supermarkt gibt es immer mehr Bio-Produkte.|В супермаркете всё больше биопродуктов.
Boarding|Das Boarding beginnt in zehn Minuten.|Посадка начинается через десять минут.
Chat|Wir sprechen im Chat über die Hausaufgaben.|Мы обсуждаем домашнее задание в чате.
Computerkurs|Meine Oma macht einen Computerkurs.|Моя бабушка ходит на компьютерные курсы.
E-Auto|Mein Nachbar fährt ein E-Auto.|Мой сосед ездит на электромобиле.
Einwegbecher|Ein Einwegbecher landet nach fünf Minuten im Müll.|Одноразовый стаканчик через пять минут оказывается в мусоре.
Elektro-Markt|Den Fernseher habe ich im Elektro-Markt gekauft.|Телевизор я купил в магазине электроники.
Ersatzgerät|Während der Reparatur bekommen Sie ein Ersatzgerät.|На время ремонта вы получите подменный прибор.
Fahrradkeller|Die Fahrräder stehen im Fahrradkeller.|Велосипеды стоят в подвале для велосипедов.
Falschparken|Für Falschparken muss man zahlen.|За неправильную парковку надо платить.
Futter|Ich kaufe Futter für die Katze.|Я покупаю корм для кошки.
Gate|Bitte gehen Sie zu Gate 12.|Пожалуйста, пройдите к выходу 12.
Gegenargument|Hast du ein Gegenargument?|У тебя есть контраргумент?
Kassenzettel|Bitte bringen Sie den Kassenzettel mit.|Пожалуйста, принесите кассовый чек.
Kinderkino|Am Sonntag gibt es Kinderkino in der Bibliothek.|В воскресенье в библиотеке детское кино.
Landtag|Der Landtag hat das neue Gesetz beschlossen.|Ландтаг принял новый закон.
Marillenkuchen|In Wien isst man gern Marillenkuchen.|В Вене любят абрикосовый пирог.
Mehrwegbecher|Ich nehme meinen Kaffee im Mehrwegbecher mit.|Я беру кофе с собой в многоразовом стаканчике.
Meldebescheinigung|Für das Konto brauchen Sie eine Meldebescheinigung.|Для счёта вам нужна справка о регистрации.
Monatsanfang|Die Miete zahle ich am Monatsanfang.|Квартплату я плачу в начале месяца.
Pauschalreise|Wir haben eine Pauschalreise nach Spanien gebucht.|Мы забронировали пакетный тур в Испанию.
Personalchef|Der Personalchef lädt mich zum Gespräch ein.|Начальник отдела кадров приглашает меня на собеседование.
Pflaumenkuchen|Im September backt meine Mutter Pflaumenkuchen.|В сентябре мама печёт сливовый пирог.
Probezeit|Die Probezeit dauert sechs Monate.|Испытательный срок длится шесть месяцев.
Reparatur-Café|Im Reparatur-Café reparieren wir alte Geräte.|В ремонт-кафе мы чиним старые приборы.
Ruhezeit|Von 22 bis 6 Uhr ist Ruhezeit.|С 22 до 6 часов — время тишины.
Second-Hand-Laden|Diese Jacke habe ich im Second-Hand-Laden gefunden.|Эту куртку я нашла в секонд-хенде.
Semester|Das Semester beginnt im Oktober.|Семестр начинается в октябре.
Semesterbeitrag|Den Semesterbeitrag muss man vor dem Studium bezahlen.|Семестровый взнос надо заплатить до начала учёбы.
Semesterticket|Mit dem Semesterticket fahre ich billig Bus und Bahn.|Со студенческим проездным я дёшево езжу на автобусе и поезде.
Soße|Die Soße ist ein bisschen zu scharf.|Соус немного слишком острый.
Sprachnachweis|Für das Studium brauchen Sie einen Sprachnachweis.|Для учёбы вам нужен языковой сертификат.
Stadtbibliothek|In der Stadtbibliothek kann man Bücher leihen.|В городской библиотеке можно брать книги.
Studieninteressierte|Die Universität lädt Studieninteressierte zu einem Tag der offenen Tür ein.|Университет приглашает абитуриентов на день открытых дверей.
Tanzkurs|Wir machen zusammen einen Tanzkurs.|Мы вместе ходим на курс танцев.
Wassertank|Der Wassertank ist leer, ich brauche Wasser.|Резервуар для воды пуст, мне нужна вода.
Zeichentrickfilm|Die Kinder sehen einen Zeichentrickfilm.|Дети смотрят мультфильм.
abstellen|Hier darf man keine Fahrräder abstellen.|Здесь нельзя ставить велосипеды.
abwechselnd|Wir kochen abwechselnd.|Мы готовим по очереди.
anfahren|Ein Auto hat den Radfahrer angefahren.|Машина задела велосипедиста.
anprobieren|Darf ich die Hose anprobieren?|Можно примерить брюки?
aufstellen|Wir stellen den Tisch in die Mitte auf.|Мы ставим стол в середину.
autofrei|Am Sonntag ist die Innenstadt autofrei.|В воскресенье центр города без машин.
blockieren|Ein Lkw blockiert die Straße.|Грузовик блокирует улицу.
darum|Ich war krank, darum bin ich nicht gekommen.|Я был болен, поэтому не пришёл.
einige|Einige Studenten sind schon da.|Некоторые студенты уже здесь.
einschicken|Schicken Sie das Gerät bitte zur Reparatur ein.|Пожалуйста, отправьте прибор в ремонт.
engagieren|Sie engagiert sich für den Umweltschutz.|Она участвует в защите окружающей среды.
enthalten|Der Preis enthält das Frühstück.|Цена включает завтрак.
entkalken|Man muss die Maschine regelmäßig entkalken.|Машину нужно регулярно очищать от накипи.
entspannen|Am Wochenende will ich mich entspannen.|На выходных я хочу расслабиться.
erweitern|Die Firma will ihr Angebot erweitern.|Фирма хочет расширить предложение.
fest|Er hat eine feste Stelle gefunden.|Он нашёл постоянную работу.
forschen|An der Universität forscht sie über Pflanzen.|В университете она исследует растения.
fürs|Danke fürs Zuhören!|Спасибо, что выслушали!
hinein|Die Tür ist offen, du kannst hinein.|Дверь открыта, можешь заходить.
immatrikulieren|Ich habe mich an der Universität immatrikuliert.|Я зачислилась в университет.
klatschen|Am Ende klatschen alle.|В конце все хлопают.
kreuzen|Kreuzen Sie die richtige Antwort an.|Отметьте крестиком правильный ответ.
lösbar|Das Problem ist lösbar.|Проблема решаемая.
raus|Komm raus, die Sonne scheint!|Выходи, солнце светит!
staatlich|Das ist eine staatliche Schule.|Это государственная школа.
stabil|Der Tisch ist sehr stabil.|Стол очень прочный.
steuern|Er steuert das Boot sicher in den Hafen.|Он уверенно ведёт лодку в порт.
ums|Es geht ums Geld.|Речь о деньгах.
umwerfen|Pass auf, du wirfst das Glas um!|Осторожно, ты опрокинешь стакан!
verspätet|Der Zug kommt verspätet an.|Поезд прибывает с опозданием.
vieles|Ich habe in diesem Jahr vieles gelernt.|В этом году я многому научился.
vorziehen|Können wir den Termin auf Montag vorziehen?|Можно перенести встречу на понедельник?
zu dritt|Wir wohnen zu dritt in einer Wohnung.|Мы живём втроём в одной квартире.
zufällig|Ich habe ihn zufällig im Bus getroffen.|Я случайно встретил его в автобусе.
zurückgeben|Ich muss das Buch morgen zurückgeben.|Мне нужно завтра вернуть книгу.
zurückschicken|Die Schuhe passen nicht, ich schicke sie zurück.|Туфли не подходят, я отправлю их обратно.
zuschicken|Können Sie mir die Unterlagen zuschicken?|Вы можете прислать мне документы?
ärztlich|Bei Krankheit brauchen Sie ein ärztliches Attest.|При болезни вам нужна справка от врача.
Arbeitslosenversicherung|Die Arbeitslosenversicherung zahlt eine Zeit lang Geld.|Страхование по безработице какое-то время платит деньги.
Arzttermin|Ich habe morgen um neun einen Arzttermin.|Завтра в девять у меня приём у врача.
Aufgabenplan|Im Aufgabenplan steht, wer diese Woche putzt.|В плане задач написано, кто убирает на этой неделе.
Bahnticket|Das Bahnticket habe ich online gekauft.|Билет на поезд я купил онлайн.
Bestellnummer|Bitte nennen Sie Ihre Bestellnummer.|Пожалуйста, назовите номер вашего заказа.
Betriebsanleitung|Lesen Sie vor dem ersten Gebrauch die Betriebsanleitung.|Перед первым использованием прочтите инструкцию по эксплуатации.
Bruttogehalt|Mein Bruttogehalt ist höher als das, was ich bekomme.|Моя зарплата брутто выше той, что я получаю на руки.
Businessplan|Für den Kredit braucht die Bank einen Businessplan.|Для кредита банку нужен бизнес-план.
Büroangestellte|Viele Büroangestellte arbeiten heute auch von zu Hause.|Многие офисные работники сегодня работают и из дома.
Bürostuhl|Ein guter Bürostuhl ist wichtig für den Rücken.|Хороший офисный стул важен для спины.
Bürotag|Dienstag ist mein Bürotag, sonst arbeite ich zu Hause.|Вторник — мой офисный день, в остальные дни я работаю дома.
Computersystem|Das neue Computersystem funktioniert noch nicht richtig.|Новая компьютерная система ещё не работает как следует.
Einführungswoche|In der Einführungswoche lernen die Studenten die Universität kennen.|В вводную неделю студенты знакомятся с университетом.
Eingliederungsvereinbarung|Mit dem Amt habe ich eine Eingliederungsvereinbarung unterschrieben.|С ведомством я подписал соглашение об интеграции.
Einzelunternehmer|Als Einzelunternehmer trägt er das ganze Risiko allein.|Как индивидуальный предприниматель он несёт весь риск один.
Fazit|Mein Fazit: Der Kurs hat sich gelohnt.|Мой вывод: курс того стоил.
Gehaltsabrechnung|Auf der Gehaltsabrechnung sieht man alle Abzüge.|В расчётном листке видны все вычеты.
Geschäftsvermögen|Das Geschäftsvermögen gehört der Firma, nicht dem Chef.|Имущество фирмы принадлежит фирме, а не начальнику.
GmbH|Sie haben zusammen eine GmbH gegründet.|Они вместе основали ООО.
Ich-Botschaft|Mit einer Ich-Botschaft sagt man, wie man sich fühlt.|С помощью Я-высказывания говорят, что чувствуют.
KI-Programm|Ein KI-Programm übersetzt den Text in Sekunden.|Программа ИИ переводит текст за секунды.
Kinderprogramm|Im Museum gibt es am Wochenende ein Kinderprogramm.|В музее на выходных есть детская программа.
Krankheitstag|Im letzten Jahr hatte ich nur zwei Krankheitstage.|В прошлом году у меня было всего два больничных дня.
Kundenfrage|Jede Kundenfrage beantworten wir innerhalb eines Tages.|На каждый вопрос клиента мы отвечаем в течение дня.
Lebensmittelrest|Lebensmittelreste gehören nicht in den normalen Müll.|Остатки продуктов не выбрасывают в обычный мусор.
Leihfrist|Die Leihfrist beträgt vier Wochen.|Срок выдачи составляет четыре недели.
Lieblings-App|Meine Lieblings-App ist ein Wörterbuch.|Моё любимое приложение — словарь.
Literaturhaus|Im Literaturhaus gibt es heute eine Lesung.|Сегодня в литературном доме чтения.
Matheaufgabe|Die Matheaufgabe war wirklich schwierig.|Задача по математике была действительно трудной.
Maßnahme|Die Regierung plant neue Maßnahmen gegen die Armut.|Правительство планирует новые меры против бедности.
Mehrgenerationenhaus|Im Mehrgenerationenhaus wohnen alte und junge Menschen zusammen.|В многопоколенном доме вместе живут старые и молодые люди.
Mitarbeiter|Die Firma sucht neue Mitarbeiter.|Фирма ищет новых сотрудников.
Mitarbeitergespräch|Im Mitarbeitergespräch sprechen wir über meine Ziele.|На ежегодной беседе мы говорим о моих целях.
Münchner|Das Münchner Oktoberfest ist sehr bekannt.|Мюнхенский Октоберфест очень известен.
Nettogehalt|Nach den Abzügen bleibt das Nettogehalt.|После вычетов остаётся зарплата нетто.
Open-Air-Konzert|Im Sommer gehen wir zu einem Open-Air-Konzert.|Летом мы идём на концерт под открытым небом.
Peer-Review|Jeder Artikel bekommt vor dem Druck ein Peer-Review.|Каждая статья перед печатью проходит рецензирование.
Roboter|In der Fabrik arbeiten viele Roboter.|На фабрике работает много роботов.
Rückgabe|Die Rückgabe ist innerhalb von 14 Tagen möglich.|Возврат возможен в течение 14 дней.
Schließfach|Lassen Sie Ihre Tasche im Schließfach.|Оставьте сумку в шкафчике.
Solarstrom|Auf dem Dach produzieren wir Solarstrom.|На крыше мы производим солнечную энергию.
Sozialversicherung|Ein Teil vom Gehalt geht an die Sozialversicherung.|Часть зарплаты идёт на социальное страхование.
Sportkurs|Die Universität bietet viele Sportkurse an.|Университет предлагает много спортивных курсов.
Sprachlehrer|Mein Sprachlehrer korrigiert meine Fehler sehr freundlich.|Мой учитель языка очень дружелюбно исправляет мои ошибки.
Stammkapital|Für eine GmbH braucht man ein Stammkapital.|Для ООО нужен уставный капитал.
Start-up|Sie arbeitet in einem kleinen Start-up.|Она работает в маленьком стартапе.
Stressbewältigung|Sport hilft bei der Stressbewältigung.|Спорт помогает справляться со стрессом.
Stromkosten|Die Stromkosten sind im Winter höher.|Зимой расходы на электричество выше.
Studienberatung|Bei Fragen zum Studium hilft die Studienberatung.|С вопросами об учёбе помогает консультация.
Teambesprechung|Die Teambesprechung ist jeden Montag um zehn.|Планёрка каждый понедельник в десять.
Unfallbericht|Die Polizei schreibt einen Unfallbericht.|Полиция составляет отчёт о происшествии.
Urlaubsplanung|Die Urlaubsplanung für den Sommer machen wir im Januar.|Отпуска на лето мы планируем в январе.
Versicherungskonzern|Er arbeitet bei einem großen Versicherungskonzern.|Он работает в крупном страховом концерне.
Warnschild|Das Warnschild zeigt: Hier ist es gefährlich.|Предупреждающий знак показывает: здесь опасно.
Zusendung|Vielen Dank für die Zusendung der Unterlagen.|Большое спасибо за присланные документы.
ableiten|Aus den Zahlen kann man eine Entwicklung ableiten.|Из цифр можно вывести тенденцию развития.
ablenken|Das Handy lenkt mich beim Lernen ab.|Телефон отвлекает меня от учёбы.
abziehen|Von dem Gehalt werden die Steuern abgezogen.|Из зарплаты вычитаются налоги.
andernfalls|Melde dich bis Freitag, andernfalls ist der Platz weg.|Отпишись до пятницы, иначе место уйдёт.
annehmen|Ich nehme an, dass er heute nicht kommt.|Полагаю, что сегодня он не придёт.
arbeitssuchend|Seit März bin ich arbeitssuchend.|С марта я ищу работу.
aufbewahren|Bewahren Sie den Kassenzettel gut auf.|Хорошо сохраните кассовый чек.
ausbauen|Die Stadt will die Radwege ausbauen.|Город хочет расширить велодорожки.
ausbilden|Der Betrieb bildet jedes Jahr fünf junge Leute aus.|Предприятие каждый год обучает профессии пять молодых людей.
auskommen|Ohne Auto komme ich gut aus.|Без машины я хорошо обхожусь.
ausleihen|Kannst du mir dein Fahrrad ausleihen?|Можешь одолжить мне велосипед?
aussterben|Viele Tierarten sterben aus.|Многие виды животных вымирают.
bemängeln|Die Kunden bemängeln den langsamen Service.|Клиенты жалуются на медленное обслуживание.
bisherig|Die bisherigen Ergebnisse sind gut.|Прежние результаты хорошие.
demonstrieren|Tausende Menschen demonstrieren für die Umwelt.|Тысячи людей выходят на демонстрацию за окружающую среду.
deutsch|Ich lese gern deutsche Bücher.|Я люблю читать немецкие книги.
erstmals|Erstmals arbeiten mehr Frauen als Männer in der Firma.|Впервые в фирме работает больше женщин, чем мужчин.
extern|Wir arbeiten mit einer externen Firma zusammen.|Мы сотрудничаем с внешней фирмой.
förmlich|Der Brief ist sehr förmlich geschrieben.|Письмо написано очень официально.
konzentriert|Sie arbeitet ruhig und konzentriert.|Она работает спокойно и сосредоточенно.
langfristig|Langfristig wollen wir mehr Stellen schaffen.|В долгосрочной перспективе мы хотим создать больше рабочих мест.
messbar|Ein gutes Ziel ist klar und messbar.|Хорошая цель ясна и измерима.
motiviert|Das Team ist sehr motiviert.|Команда очень мотивирована.
ohnehin|Ich fahre ohnehin in die Stadt, ich nehme dich mit.|Я всё равно еду в город, захвачу тебя.
regelrecht|Nach der Prüfung war ich regelrecht erschöpft.|После экзамена я был буквально без сил.
rutschen|Im Winter rutscht man leicht auf dem Eis.|Зимой легко поскользнуться на льду.
rückgängig|Kann man den Kauf noch rückgängig machen?|Можно ли ещё отменить покупку?
sachlich|Bitte bleiben Sie sachlich.|Пожалуйста, говорите по существу.
schockiert|Wir waren über die Nachricht schockiert.|Мы были шокированы новостью.
solch|Solche Fehler passieren jedem.|Такие ошибки случаются с каждым.
telefonisch|Sie erreichen uns telefonisch von 8 bis 16 Uhr.|С нами можно связаться по телефону с 8 до 16 часов.
verfolgen|Ich verfolge die Nachrichten jeden Tag.|Я слежу за новостями каждый день.
verpflichten|Der Vertrag verpflichtet beide Seiten.|Договор обязывает обе стороны.
verschlechtern|Das Wetter hat sich verschlechtert.|Погода ухудшилась.
verschwimmen|Bei Homeoffice verschwimmen Arbeit und Freizeit.|При работе из дома работа и свободное время смешиваются.
vielseitig|Der Beruf ist sehr vielseitig.|Профессия очень разносторонняя.
vorbeikommen|Komm doch morgen bei mir vorbei!|Заходи ко мне завтра!
vormerken|Ich habe das Buch für Sie vorgemerkt.|Я зарезервировал для вас книгу.
vorsehen|Der Plan sieht drei Pausen vor.|План предусматривает три перерыва.
wegfahren|Am Wochenende fahren wir weg.|На выходных мы уезжаем.
weggefahren|Als ich kam, war der Bus schon weggefahren.|Когда я пришёл, автобус уже уехал.
wodurch|Er hat viel geübt, wodurch er sicherer geworden ist.|Он много тренировался, благодаря чему стал увереннее.
zurückkehren|Nach dem Studium kehrt sie in ihre Heimat zurück.|После учёбы она возвращается на родину.
zurücktreten|Sie können innerhalb von 14 Tagen vom Vertrag zurücktreten.|Вы можете отказаться от договора в течение 14 дней.
zwanzigst|Wir waren zu zwanzigst auf der Party.|На вечеринке нас было двадцать человек.
überwachen|Kameras überwachen den Bahnhof.|Камеры наблюдают за вокзалом.
AGG|Das AGG schützt Beschäftigte vor Diskriminierung.|Закон о равном обращении защищает работников от дискриминации.
Abgabetermin|Der Abgabetermin für die Hausarbeit ist der 30. Juni.|Срок сдачи курсовой — 30 июня.
Abwanderung|Die Abwanderung junger Menschen ist ein Problem für die Dörfer.|Отток молодёжи — проблема для деревень.
Akademikerfamilie|Sie kommt aus einer Akademikerfamilie.|Она из семьи с высшим образованием.
Akku|Der Akku meines Handys ist fast leer.|Аккумулятор моего телефона почти разряжен.
Alleinlebende|Immer mehr Alleinlebende wohnen in Großstädten.|Всё больше одиноко живущих людей живут в больших городах.
Alterskontrolle|An der Kasse gibt es eine Alterskontrolle.|На кассе проверяют возраст.
Antidiskriminierungsstelle|Bei Benachteiligung können Sie sich an die Antidiskriminierungsstelle wenden.|При дискриминации можно обратиться в антидискриминационное ведомство.
Anwesenheitspflicht|In diesem Seminar gibt es keine Anwesenheitspflicht.|На этом семинаре посещение не обязательно.
Apposition|In „Anna, meine Nachbarin“ ist „meine Nachbarin“ eine Apposition.|В «Анна, моя соседка» слова «моя соседка» — приложение.
Arbeitgeberzuschuss|Für das Ticket gibt es einen Arbeitgeberzuschuss.|На проездной работодатель даёт доплату.
Audimax|Die Vorlesung findet im Audimax statt.|Лекция проходит в главной аудитории.
Beschluss|Der Beschluss wurde einstimmig gefasst.|Решение было принято единогласно.
Betriebsklima|Das Betriebsklima in unserer Abteilung ist sehr gut.|Климат в нашем отделе очень хороший.
Betrug|Die Polizei sucht die Täter wegen Betrugs.|Полиция ищет преступников по делу о мошенничестве.
Bewerberin|Die Bewerberin hat viel Erfahrung.|У кандидатки большой опыт.
Bewerbungsverfahren|Das Bewerbungsverfahren dauert etwa sechs Wochen.|Процедура отбора кандидатов длится около шести недель.
Datenschützer|Datenschützer kritisieren die neue App.|Специалисты по защите данных критикуют новое приложение.
Deutung|Für dieses Gedicht gibt es verschiedene Deutungen.|У этого стихотворения разные толкования.
Einkaufsleiter|Der Einkaufsleiter spricht mit den Lieferanten über die Preise.|Руководитель отдела закупок обсуждает цены с поставщиками.
Elterngeld|Nach der Geburt bekommen die Eltern Elterngeld.|После рождения ребёнка родители получают родительское пособие.
Erkrankung|Die Erkrankung kann man gut behandeln.|Это заболевание хорошо лечится.
Ethikrat|Der Ethikrat diskutiert über künstliche Intelligenz.|Совет по этике обсуждает искусственный интеллект.
Fernwartung|Per Fernwartung kann der Techniker das Problem lösen.|Через удалённое обслуживание техник может решить проблему.
Fleiß|Mit Fleiß hat sie die Prüfung bestanden.|Благодаря прилежанию она сдала экзамен.
Forschende|Forschende haben eine neue Methode entwickelt.|Исследователи разработали новый метод.
Forschungsfrage|Am Anfang der Arbeit steht die Forschungsfrage.|В начале работы стоит исследовательский вопрос.
Geburtenrückgang|Der Geburtenrückgang verändert die Gesellschaft.|Снижение рождаемости меняет общество.
Gefühlsregulation|Kinder lernen die Gefühlsregulation erst nach und nach.|Дети учатся регулировать эмоции лишь постепенно.
Gehaltsüberprüfung|Nach einem Jahr gibt es eine Gehaltsüberprüfung.|Через год зарплату пересматривают.
Gleichbehandlungsgesetz|Das Gleichbehandlungsgesetz verbietet Diskriminierung im Beruf.|Закон о равном обращении запрещает дискриминацию на работе.
Graduierung|Die Graduierung zeigt, wie stark etwas ist.|Градация показывает, насколько сильно что-то выражено.
Grundwert|Freiheit ist ein Grundwert unserer Gesellschaft.|Свобода — базовая ценность нашего общества.
Handlungsaufforderung|Der Text endet mit einer klaren Handlungsaufforderung.|Текст заканчивается чётким призывом к действию.
Haushaltsform|Die häufigste Haushaltsform ist heute der Haushalt mit einer Person.|Самая частая форма домохозяйства сегодня — из одного человека.
Hitzesommer|Nach dem Hitzesommer waren viele Bäume krank.|После жаркого лета многие деревья болели.
IT-Support|Wenn der Laptop nicht funktioniert, hilft der IT-Support.|Если ноутбук не работает, помогает ИТ-поддержка.
Initiative|Die Initiative kam von den Studierenden.|Инициатива исходила от студентов.
Intranet|Die Formulare finden Sie im Intranet.|Бланки вы найдёте в интранете.
Jahresvertrag|Ich habe nur einen Jahresvertrag bekommen.|Я получил договор только на год.
Kassensystem|Das Kassensystem ist heute Morgen ausgefallen.|Сегодня утром отказала кассовая система.
Klimaoase|Der begrünte Hof ist eine kleine Klimaoase.|Озеленённый двор — маленький климатический оазис.
Kohle|Deutschland will aus der Kohle aussteigen.|Германия хочет отказаться от угля.
Kondition|Zu diesen Konditionen nehmen wir das Angebot an.|На этих условиях мы принимаем предложение.
Konfliktsituation|In einer Konfliktsituation sollte man ruhig bleiben.|В конфликтной ситуации надо сохранять спокойствие.
Krankenversicherung|In Deutschland ist die Krankenversicherung Pflicht.|В Германии медицинское страхование обязательно.
Krankmeldung|Die Krankmeldung muss am dritten Tag beim Arbeitgeber sein.|Больничный должен быть у работодателя на третий день.
Lastenroller|Mit dem Lastenroller liefert er Waren in der Innenstadt.|На грузовом самокате он развозит товары в центре.
Lernförderung|Die Schule bietet kostenlose Lernförderung an.|Школа предлагает бесплатную учебную поддержку.
Lizenzschlüssel|Nach dem Kauf bekommen Sie einen Lizenzschlüssel per E-Mail.|После покупки вы получите лицензионный ключ по почте.
Logistikunternehmen|Das Logistikunternehmen sucht Fahrer.|Логистическая компания ищет водителей.
Maß|In hohem Maß hängt der Erfolg von der Planung ab.|Успех в большой степени зависит от планирования.
Nahverkehr|Der Nahverkehr soll billiger werden.|Местный общественный транспорт должен подешеветь.
Nebelmeer|Vom Berg aus sieht man ein Nebelmeer.|С горы видно море тумана.
Nettoeinkommen|Das Nettoeinkommen ist nach Steuern deutlich niedriger.|Доход нетто после налогов заметно ниже.
Nützlichkeit|Über die Nützlichkeit der Regel kann man streiten.|О полезности этого правила можно спорить.
Onlineschulung|Die Onlineschulung dauert zwei Stunden.|Онлайн-тренинг длится два часа.
Personalverwaltung|Die Personalverwaltung erledigt die Verträge.|Кадровый отдел оформляет договоры.
Persönlichkeitsprofil|Der Test erstellt ein Persönlichkeitsprofil.|Тест составляет профиль личности.
Pflichtfach|Mathematik ist ein Pflichtfach.|Математика — обязательный предмет.
Projektleitung|Sie hat die Projektleitung übernommen.|Она взяла на себя руководство проектом.
Prokrastination|Gegen Prokrastination helfen kleine Ziele.|Против прокрастинации помогают маленькие цели.
Schlafproblem|Viele Studierende haben Schlafprobleme.|У многих студентов проблемы со сном.
Social-Media-Verbot|Die Schule diskutiert ein Social-Media-Verbot für Kinder.|Школа обсуждает запрет соцсетей для детей.
Sprachassistent|Der Sprachassistent schaltet das Licht ein.|Голосовой помощник включает свет.
Supermarktkette|Die Supermarktkette eröffnet eine neue Filiale.|Сеть супермаркетов открывает новый филиал.
Ticketnummer|Bitte nennen Sie immer Ihre Ticketnummer.|Пожалуйста, всегда называйте номер заявки.
Transplantationsmediziner|Transplantationsmediziner warten oft lange auf ein Organ.|Трансплантологи часто долго ждут орган.
Urlaubsantrag|Ich habe meinen Urlaubsantrag schon abgegeben.|Я уже подал заявление на отпуск.
Wandel|Die Arbeitswelt ist im Wandel.|Мир труда меняется.
Warenschaden|Den Warenschaden melden Sie bitte sofort.|Об ущербе товару сообщите, пожалуйста, сразу.
Wissenschaftsredaktion|Die Wissenschaftsredaktion prüft alle Zahlen.|Научная редакция проверяет все цифры.
Zwischenziel|Setz dir für jede Woche ein Zwischenziel.|Ставь себе промежуточную цель на каждую неделю.
absolvieren|Sie hat ein Praktikum in Wien absolviert.|Она прошла практику в Вене.
achttausend|Das Dorf hat achttausend Einwohner.|В деревне восемь тысяч жителей.
anonymisieren|Vor der Studie werden alle Namen anonymisiert.|Перед исследованием все имена анонимизируют.
aufkommen|Die Versicherung kommt für den Schaden auf.|Страховка покрывает ущерб.
aufschieben|Ich schiebe unangenehme Aufgaben gern auf.|Я люблю откладывать неприятные задачи.
aufteilen|Wir teilen die Kosten gerecht auf.|Мы делим расходы честно.
aufzeichnen|Die Vorlesung wird aufgezeichnet.|Лекцию записывают.
ausgrenzen|Niemand sollte wegen seiner Herkunft ausgegrenzt werden.|Никого нельзя изолировать из-за происхождения.
auswerten|Wir werten die Umfrage nächste Woche aus.|Мы проанализируем опрос на следующей неделе.
befürworten|Die meisten Eltern befürworten den Plan.|Большинство родителей одобряют план.
begrünt|Das Dach ist begrünt.|Крыша озеленена.
beitragsfrei|Kinder sind in der Krankenversicherung beitragsfrei.|Дети в медицинской страховке без взносов.
benachteiligen|Das Gesetz darf niemanden benachteiligen.|Закон не должен никого дискриминировать.
berufsbegleitend|Sie studiert berufsbegleitend.|Она учится без отрыва от работы.
bestimmen|Wer bestimmt die Regeln?|Кто определяет правила?
betrieblich|Es gibt eine betriebliche Altersvorsorge.|Есть корпоративное пенсионное обеспечение.
chaotisch|Der erste Tag war ziemlich chaotisch.|Первый день был довольно хаотичным.
detailliert|Bitte beschreiben Sie den Fehler detailliert.|Пожалуйста, подробно опишите ошибку.
dreieinhalb|Die Fahrt dauert dreieinhalb Stunden.|Поездка длится три с половиной часа.
einstimmig|Der Vorschlag wurde einstimmig angenommen.|Предложение было принято единогласно.
empfinden|Viele empfinden den Lärm als Stress.|Многие воспринимают шум как стресс.
empirisch|Die Studie ist empirisch gut belegt.|Исследование хорошо подтверждено эмпирически.
erfreulich|Das ist eine erfreuliche Nachricht.|Это отрадная новость.
fachgerecht|Das Gerät muss fachgerecht entsorgt werden.|Прибор нужно утилизировать надлежащим образом.
fehlerhaft|Die Lieferung war fehlerhaft.|Поставка была с ошибками.
fünfjährig|Ihr fünfjähriger Sohn geht in den Kindergarten.|Её пятилетний сын ходит в детский сад.
heilen|Die Wunde heilt langsam.|Рана заживает медленно.
heutig|In der heutigen Zeit braucht fast jeder ein Handy.|В наше время почти каждому нужен телефон.
inakzeptabel|Dieses Verhalten ist inakzeptabel.|Такое поведение неприемлемо.
jahrelang|Sie hat jahrelang im Ausland gelebt.|Она годами жила за границей.
kommunizieren|Im Team kommunizieren wir offen.|В команде мы общаемся открыто.
langwierig|Die Verhandlungen waren langwierig.|Переговоры были затяжными.
lauten|Die Frage lautet: Was ist gerecht?|Вопрос звучит так: что справедливо?
lebenswichtig|Wasser ist lebenswichtig.|Вода жизненно важна.
leidenschaftlich|Er ist ein leidenschaftlicher Koch.|Он страстный повар.
lieferbar|Das Modell ist erst ab März lieferbar.|Модель будет доступна только с марта.
logisch|Deine Begründung ist logisch.|Твоё обоснование логично.
mangelnd|Das Projekt hatte wegen mangelnder Planung keinen Erfolg.|Проект не удался из-за недостаточного планирования.
medizinethisch|Das ist eine schwierige medizinethische Frage.|Это сложный медико-этический вопрос.
nachfragen|Wenn du etwas nicht verstehst, frag einfach nach.|Если что-то не понимаешь, просто переспроси.
nachsehen|Ich sehe im Kalender nach.|Я посмотрю в календаре.
neunte|Wir wohnen im neunten Stock.|Мы живём на девятом этаже.
neunundfünfzig|Das Buch kostet neunundfünfzig Euro.|Книга стоит пятьдесят девять евро.
nächstmöglich|Wir suchen zum nächstmöglichen Termin eine Sekretärin.|Мы ищем секретаря с ближайшей возможной даты.
personell|Die Abteilung ist personell gut aufgestellt.|В отделе хорошая кадровая ситуация.
plädieren|Sie plädiert für mehr Homeoffice.|Она выступает за больше удалённой работы.
problematisch|Diese Lösung finde ich problematisch.|Это решение я считаю проблематичным.
qualifiziert|Wir suchen qualifizierte Fachkräfte.|Мы ищем квалифицированных специалистов.
rechtfertigen|Nichts kann Gewalt rechtfertigen.|Ничто не может оправдать насилие.
relevant|Diese Information ist für uns nicht relevant.|Эта информация для нас не важна.
restlich|Den restlichen Kuchen nehme ich mit.|Оставшийся пирог я возьму с собой.
schwerbehindert|Schwerbehinderte Menschen haben Anspruch auf mehr Urlaub.|Люди с тяжёлой инвалидностью имеют право на больший отпуск.
senken|Die Firma will die Kosten senken.|Фирма хочет снизить расходы.
sexuell|Sexuelle Gewalt ist verboten.|Сексуальное насилие запрещено.
sich erweisen|Die Entscheidung hat sich als richtig erwiesen.|Решение оказалось верным.
skeptisch|Ich bin skeptisch, ob das funktioniert.|Я сомневаюсь, что это сработает.
soziologisch|Die Untersuchung ist soziologisch interessant.|Исследование интересно с социологической точки зрения.
stabilisieren|Die Preise haben sich stabilisiert.|Цены стабилизировались.
starr|Die Arbeitszeiten sind zu starr.|Рабочее время слишком негибкое.
superleicht|Das Zelt ist superleicht.|Палатка сверхлёгкая.
systematisch|Wir müssen systematisch arbeiten.|Нам нужно работать систематически.
tiefgreifend|Die Veränderungen durch die Reform sind tiefgreifend.|Изменения из-за реформы глубокие.
umfassen|Der Kurs umfasst zehn Termine.|Курс включает десять занятий.
umwandeln|Die alte Fabrik wurde in Wohnungen umgewandelt.|Старую фабрику превратили в квартиры.
unangenehm|Das Gespräch war mir unangenehm.|Разговор был мне неприятен.
ungeklärt|Die Ursache ist noch ungeklärt.|Причина пока не выяснена.
ungerecht|Das finde ich ungerecht.|Я считаю это несправедливым.
ungern|Ich fahre ungern nachts Auto.|Я неохотно езжу на машине ночью.
ungültig|Ihr Ausweis ist ungültig.|Ваше удостоверение недействительно.
unverändert|Die Preise bleiben unverändert.|Цены остаются неизменными.
unzulässig|Diese Frage im Vorstellungsgespräch ist unzulässig.|Этот вопрос на собеседовании недопустим.
verkleinern|Wir verkleinern das Büro.|Мы уменьшаем офис.
vermitteln|Die Lehrerin vermittelt den Stoff sehr gut.|Учительница очень хорошо объясняет материал.
vermögen|Niemand vermag die Zukunft zu kennen.|Никто не в состоянии знать будущее.
verpflichtend|Der Kurs ist für alle verpflichtend.|Курс обязателен для всех.
verringern|Wir wollen den Verbrauch verringern.|Мы хотим уменьшить потребление.
verschaffen|Der Spaziergang verschafft mir Ruhe.|Прогулка приносит мне покой.
versiegelt|Versiegelte Flächen speichern kein Wasser.|Запечатанные поверхности не удерживают воду.
vollzeitnah|Die Stelle ist vollzeitnah, mit 35 Stunden pro Woche.|Ставка почти полная — 35 часов в неделю.
vorab|Vielen Dank vorab für Ihre Hilfe.|Заранее спасибо за помощь.
voran|Das Projekt kommt gut voran.|Проект хорошо продвигается.
wartungsfrei|Die Batterie ist wartungsfrei.|Аккумулятор не требует обслуживания.
wendig|Das kleine Auto ist sehr wendig.|Маленькая машина очень манёвренная.
widersprüchlich|Die Aussagen der Zeugen sind widersprüchlich.|Показания свидетелей противоречивы.
wiedergeben|Geben Sie den Text mit eigenen Worten wieder.|Перескажите текст своими словами.
wirksam|Das Medikament ist sehr wirksam.|Лекарство очень эффективно.
zuspitzen|Die Lage hat sich zugespitzt.|Ситуация обострилась.
zweierlei|Das sind zweierlei Dinge.|Это две разные вещи.
zweifellos|Das ist zweifellos die beste Lösung.|Это несомненно лучшее решение.
überfällig|Die Reform ist längst überfällig.|Реформа давно назрела.
übertreffen|Das Ergebnis hat alle Erwartungen übertroffen.|Результат превзошёл все ожидания.
überwinden|Sie hat ihre Angst überwunden.|Она преодолела свой страх.
Abfallprodukt|Wärme ist oft ein Abfallprodukt der Industrie.|Тепло часто — побочный продукт промышленности.
Abnehmer|Für das neue Produkt gibt es noch keine Abnehmer.|Для нового продукта пока нет покупателей.
Absolventin|Die Absolventin hat sofort eine Stelle gefunden.|Выпускница сразу нашла работу.
Abteilungsleiterin|Die Abteilungsleiterin leitet die Sitzung.|Начальница отдела ведёт заседание.
Achillesferse|Die Verwaltung ist die Achillesferse des Landes.|Бюрократия — ахиллесова пята страны.
Achtzigerjahre|In den Achtzigerjahren gab es noch kein Internet.|В восьмидесятые годы ещё не было интернета.
Agenda|Klimaschutz steht ganz oben auf der Agenda.|Защита климата стоит на первом месте в повестке.
Akt|Die Hochzeit war ein schöner Akt.|Свадьба была красивым актом.
Aktenordner|Die Rechnungen liegen im blauen Aktenordner.|Счета лежат в синей папке-регистраторе.
Aktivitätsmuster|Im Schlaf zeigt das Gehirn bestimmte Aktivitätsmuster.|Во сне мозг показывает определённые паттерны активности.
Alarmsignal|Starke Kopfschmerzen sind ein Alarmsignal.|Сильные головные боли — сигнал тревоги.
Alarmzentrale|Der Anruf geht direkt an die Alarmzentrale.|Звонок идёт прямо в центр тревоги.
Alkoholabhängigkeit|Alkoholabhängigkeit ist eine Krankheit.|Алкогольная зависимость — это болезнь.
Alzheimer-Krankheit|Die Alzheimer-Krankheit beginnt oft langsam.|Болезнь Альцгеймера часто начинается медленно.
Anachronismus|Viele halten das Fax für einen Anachronismus.|Многие считают факс анахронизмом.
Ankereffekt|Der erste Preis wirkt durch den Ankereffekt.|Первая цена действует благодаря эффекту якоря.
Anklägerin|Die Anklägerin fordert drei Jahre Haft.|Обвинительница требует три года заключения.
Antibiotikaresistenz|Antibiotikaresistenz ist ein großes Problem.|Устойчивость к антибиотикам — большая проблема.
Arbeitgeberbescheinigung|Für den Antrag brauchen Sie eine Arbeitgeberbescheinigung.|Для заявления вам нужна справка от работодателя.
Arbeitsmarktservice|In Österreich hilft der Arbeitsmarktservice bei der Jobsuche.|В Австрии служба занятости помогает в поиске работы.
Auffassung|Ich bin der Auffassung, dass wir mehr Zeit brauchen.|Я считаю, что нам нужно больше времени.
Augenbewegung|Im Traumschlaf sind die Augenbewegungen schnell.|В фазе сновидений движения глаз быстрые.
Ausbruch|Nach dem Ausbruch der Krankheit wurden die Schulen geschlossen.|После вспышки болезни школы закрыли.
Auslandsnachfrage|Die Auslandsnachfrage nach deutschen Autos sinkt.|Внешний спрос на немецкие машины падает.
Auslaufmodell|Das Bargeld ist kein Auslaufmodell.|Наличные — не уходящая модель.
Austriazismus|„Paradeiser“ ist ein Austriazismus für Tomate.|«Paradeiser» — австрицизм, означающий помидор.
Autokonzern|Der Autokonzern baut Stellen ab.|Автоконцерн сокращает рабочие места.
Außenstehender|Als Außenstehender versteht man den Streit kaum.|Постороннему этот спор едва понятен.
Basar|Auf dem Basar kann man handeln.|На базаре можно торговаться.
Beantragung|Die Beantragung dauert etwa zwei Wochen.|Подача заявления занимает около двух недель.
Bearbeitungszeit|Die Bearbeitungszeit beträgt sechs Wochen.|Срок обработки — шесть недель.
Befolgung|Die Befolgung der Regeln wird kontrolliert.|Соблюдение правил контролируется.
Begehrlichkeit|Hohe Gewinne wecken Begehrlichkeiten.|Высокие прибыли пробуждают желание ими завладеть.
Behandlungskosten|Die Versicherung übernimmt die Behandlungskosten.|Страховка берёт на себя расходы на лечение.
Behandlungstisch|Der Hund liegt ruhig auf dem Behandlungstisch.|Собака спокойно лежит на смотровом столе.
Behäbigkeit|Die Behäbigkeit der Behörden ärgert viele.|Неторопливость ведомств раздражает многих.
Behördenbrief|Einen Behördenbrief versteht man oft nicht beim ersten Lesen.|Письмо ведомства часто не понимаешь с первого прочтения.
Behördengang|Für die Anmeldung ist ein Behördengang nötig.|Для регистрации нужно сходить в учреждение.
Behördenkontakt|Der Behördenkontakt läuft heute meist online.|Общение с ведомствами сегодня идёт в основном онлайн.
Behördenwochen|Nach dem Umzug kamen meine Behördenwochen.|После переезда наступили мои недели хождения по инстанциям.
Belastung|Die Pflege der Eltern ist eine große Belastung.|Уход за родителями — большая нагрузка.
Belastungsprobe|Der Umzug war eine Belastungsprobe für die Beziehung.|Переезд стал испытанием для отношений.
Bereitschaftspotenzial|Das Bereitschaftspotenzial entsteht vor der bewussten Entscheidung.|Потенциал готовности возникает до осознанного решения.
Berliner|Die Berliner Luft ist berühmt.|Берлинский воздух знаменит.
Berufsalltag|Im Berufsalltag spreche ich viel Englisch.|В профессиональные будни я много говорю по-английски.
Berufsfeld|Die Pflege ist ein Berufsfeld mit Zukunft.|Уход за больными — профессиональная сфера с будущим.
Berufsrichter|Neben dem Berufsrichter sitzen zwei Schöffen.|Рядом с профессиональным судьёй сидят два заседателя.
Berufsstand|Der Berufsstand der Ärzte ist gut organisiert.|Врачебное сословие хорошо организовано.
Bestandsregulierung|Die Behörde spricht von Bestandsregulierung.|Ведомство говорит о регулировании поголовья.
Bestsellerliste|Der Roman steht auf der Bestsellerliste.|Роман в списке бестселлеров.
Besucherliebling|Das kleine Tier ist der Besucherliebling im Zoo.|Этот маленький зверёк — любимец публики в зоопарке.
Betriebsfeier|Die Betriebsfeier findet im Dezember statt.|Корпоратив проходит в декабре.
Betriebskindergarten|Die Firma hat einen Betriebskindergarten.|У фирмы есть детский сад при предприятии.
Beweisaufnahme|Die Beweisaufnahme dauert mehrere Tage.|Исследование доказательств длится несколько дней.
Bewohnerparkausweis|Mit dem Bewohnerparkausweis darf ich hier parken.|С парковочным разрешением для жителей я могу парковаться здесь.
Bewältigungsstrategie|Sport ist eine gute Bewältigungsstrategie bei Stress.|Спорт — хорошая стратегия совладания со стрессом.
Beziehungsebene|Auf der Beziehungsebene gibt es Probleme.|На уровне отношений есть проблемы.
Bildungsangebot|Das Bildungsangebot der Stadt ist groß.|Образовательное предложение города большое.
Bildungsvoraussetzung|Das Abitur ist die Bildungsvoraussetzung für das Studium.|Аттестат зрелости — образовательная предпосылка для учёбы.
Blauzungenkrankheit|Die Blauzungenkrankheit ist vor allem für Schafe gefährlich.|Болезнь синего языка опасна прежде всего для овец.
Blutwert|Ihre Blutwerte sind normal.|Ваши показатели крови в норме.
Bodenbildung|Experten erwarten bald eine Bodenbildung am Markt.|Эксперты ожидают, что рынок скоро достигнет дна.
Borreliose|Borreliose wird durch Zecken übertragen.|Боррелиоз переносится клещами.
Brainstorming|Wir beginnen mit einem Brainstorming.|Начнём с мозгового штурма.
Buchumschlag|Der Buchumschlag ist sehr schön gestaltet.|Обложка книги очень красиво оформлена.
Bundesforschungsinstitut|Das Bundesforschungsinstitut untersucht die Krankheit.|Федеральный научный институт исследует болезнь.
Busverkehr|Am Sonntag ist der Busverkehr eingeschränkt.|В воскресенье автобусное сообщение ограничено.
Chefarzt|Der Chefarzt hat die Operation selbst gemacht.|Главный врач сам сделал операцию.
Chemieriese|Der Chemieriese verlegt seine Produktion ins Ausland.|Химический гигант переносит производство за границу.
Cybermobbing|Viele Jugendliche erleben Cybermobbing.|Многие подростки сталкиваются с кибертравлей.
Datenschutzrecht|Das Datenschutzrecht ist in der EU streng.|Право о защите данных в ЕС строгое.
Datensysteme|Die alten Datensysteme sind nicht miteinander verbunden.|Старые системы данных не связаны друг с другом.
Debütroman|Ihr Debütroman wurde sofort ein Erfolg.|Её дебютный роман сразу стал успешным.
Deflation|Bei einer Deflation sinken die Preise.|При дефляции цены падают.
Demenzrisiko|Bewegung senkt das Demenzrisiko.|Движение снижает риск деменции.
Deutschlernende|Für Deutschlernende sind die Artikel schwer.|Для изучающих немецкий артикли сложны.
Deutschprüfung|Ich habe die Deutschprüfung bestanden.|Я сдал экзамен по немецкому.
Dialektsprecher|In der Schweiz sind fast alle Dialektsprecher.|В Швейцарии почти все — носители диалекта.
Diglossie|In der Schweiz herrscht Diglossie.|В Швейцарии царит диглоссия.
Diplomatin|Die Diplomatin spricht fünf Sprachen.|Дипломат говорит на пяти языках.
Direktheit|Die deutsche Direktheit überrascht viele.|Немецкая прямота удивляет многих.
Dorfunternehmen|Das Dorfunternehmen gibt vielen Familien Arbeit.|Сельское предприятие даёт работу многим семьям.
ETF-Sparplan|Mit einem ETF-Sparplan spart sie jeden Monat fünfzig Euro.|С планом накоплений в ETF она откладывает каждый месяц пятьдесят евро.
EU-Rechtstext|Jeder EU-Rechtstext erscheint in allen Amtssprachen.|Каждый правовой текст ЕС выходит на всех официальных языках.
Einarbeitung|Die Einarbeitung dauert drei Monate.|Введение в должность длится три месяца.
Einheitslösung|Eine Einheitslösung für alle gibt es nicht.|Единого решения для всех нет.
Einspänner|In Wien bestelle ich gern einen Einspänner.|В Вене я люблю заказывать айншпеннер.
Einstufungstest|Vor dem Kurs machen alle einen Einstufungstest.|Перед курсом все проходят тест на определение уровня.
Einzelfallprüfung|Bei Ausnahmen gibt es eine Einzelfallprüfung.|При исключениях проводится проверка каждого случая.
Eiweiß|Bohnen enthalten viel Eiweiß.|Фасоль содержит много белка.
Elitarismus|Kritiker sprechen von Elitarismus an der Universität.|Критики говорят об элитарности в университете.
Enddatum|Bitte schreiben Sie das Enddatum auf das Formular.|Пожалуйста, напишите дату окончания в бланке.
Erdbeere|Im Juni gibt es frische Erdbeeren.|В июне есть свежая клубника.
Erfolgsrezept|Was ist Ihr Erfolgsrezept?|Каков ваш рецепт успеха?
Erholungswert|Kurze Pausen haben einen hohen Erholungswert.|Короткие перерывы хорошо восстанавливают силы.
Ermächtigungsgesetz|Das Ermächtigungsgesetz von 1933 beendete die Demokratie.|Закон о чрезвычайных полномочиях 1933 года положил конец демократии.
Erzählperspektive|Die Erzählperspektive wechselt in jedem Kapitel.|Повествовательная перспектива меняется в каждой главе.
Euroraum|Im Euroraum steigen die Preise langsamer.|В еврозоне цены растут медленнее.
Eventualität|Wir müssen auf jede Eventualität vorbereitet sein.|Мы должны быть готовы к любой случайности.
Exportanteil|Der Exportanteil der Firma liegt bei 70 Prozent.|Доля экспорта фирмы составляет 70 процентов.
Exportnation|Deutschland gilt als Exportnation.|Германия считается страной-экспортёром.
Exportspezialisten|Die Firma sucht Exportspezialisten.|Фирма ищет специалистов по экспорту.
Extraklasse|Das Konzert war Extraklasse.|Концерт был высшего класса.
Fachklinik|Er wird in einer Fachklinik behandelt.|Его лечат в специализированной клинике.
Fachkreis|In Fachkreisen ist das Problem bekannt.|В профессиональных кругах эта проблема известна.
Fahrt|Gute Fahrt!|Счастливого пути!
Fahrzeugregister|Das Auto steht im Fahrzeugregister.|Машина значится в реестре транспортных средств.
Fairness|Im Sport ist Fairness wichtig.|В спорте важна справедливость.
Familienroman|Der Familienroman erzählt von drei Generationen.|Семейный роман рассказывает о трёх поколениях.
Faustregel|Als Faustregel gilt: viel Wasser trinken.|Эмпирическое правило: пить много воды.
Feilschen|Feilschen ist auf dem Markt normal.|Торг на рынке — нормальное дело.
Ferienhaus|Wir mieten ein Ferienhaus am Meer.|Мы снимаем дом на море.
Fernsehkrimi|Am Sonntag schauen wir einen Fernsehkrimi.|В воскресенье мы смотрим телевизионный детектив.
Fernsehnachricht|Die Fernsehnachricht kam um acht Uhr.|Теленовость передали в восемь часов.
Festgeld|Sie hat ihr Geld als Festgeld angelegt.|Она положила деньги на срочный вклад.
Finanzverfassung|Die Finanzverfassung regelt die Steuern zwischen Bund und Ländern.|Финансовое устройство регулирует налоги между федерацией и землями.
Firmenübernahme|Nach der Firmenübernahme gab es viele Änderungen.|После поглощения фирмы было много изменений.
Fitnessprogramm|Das Fitnessprogramm dauert zwölf Wochen.|Фитнес-программа длится двенадцать недель.
Forenbeitrag|Ihr Forenbeitrag hat viele Antworten bekommen.|Её сообщение на форуме получило много ответов.
Freikaufen|Das Freikaufen von Menschen war ein Geschäft.|Выкуп людей был сделкой.
Fressfeind|Der Wolf hat hier keinen Fressfeind.|У волка здесь нет естественного врага.
Friseurbesuch|Nach dem Friseurbesuch fühle ich mich wie neu.|После похода к парикмахеру я чувствую себя как новый.
Fruchtfleisch|Das Fruchtfleisch der Birne ist weich.|Мякоть груши мягкая.
Frühaufsteher|Ich bin ein Frühaufsteher.|Я жаворонок.
Frühwarnsystem|Ein Frühwarnsystem meldet Hochwasser rechtzeitig.|Система раннего оповещения вовремя сообщает о наводнении.
Fußnote|Die Quelle steht in der Fußnote.|Источник указан в сноске.
Fußstapfen|Sie tritt in die Fußstapfen ihres Vaters.|Она идёт по стопам отца.
Fächergrenzen|Das Projekt geht über die Fächergrenzen hinaus.|Проект выходит за границы дисциплин.
Füllwort|„Eigentlich“ ist oft nur ein Füllwort.|«Eigentlich» часто просто слово-паразит.
Gartenzaun|Die Nachbarn reden über den Gartenzaun.|Соседи разговаривают через садовый забор.
Gebrauchstext|Ein Rezept ist ein Gebrauchstext.|Рецепт — утилитарный текст.
Gebührenordnung|Die Gebührenordnung legt die Preise für Ärzte fest.|Тарифная сетка устанавливает цены для врачей.
Gedächtniskonsolidierung|Schlaf ist wichtig für die Gedächtniskonsolidierung.|Сон важен для консолидации памяти.
Geflügelbestand|Der Geflügelbestand musste getötet werden.|Поголовье птицы пришлось уничтожить.
Geflügelbetrieb|In dem Geflügelbetrieb leben 20.000 Hühner.|На птицефабрике живут 20 000 кур.
Gegenbeispiel|Kannst du ein Gegenbeispiel nennen?|Можешь привести контрпример?
Gehirndoping|Gehirndoping mit Medikamenten ist gefährlich.|Допинг для мозга с помощью лекарств опасен.
Gehirnjogging|Rätsel sind gutes Gehirnjogging.|Головоломки — хорошая тренировка мозга.
Geldwert|Bei Inflation sinkt der Geldwert.|При инфляции стоимость денег падает.
Genderstern|Der Genderstern ist umstritten.|Гендерная звёздочка вызывает споры.
Genehmigungsverfahren|Das Genehmigungsverfahren dauert Jahre.|Процедура согласования длится годами.
Generationenvertrag|Die Rente beruht auf dem Generationenvertrag.|Пенсия основана на договоре поколений.
Gerechtigkeitsproblem|Unterschiedliche Löhne sind ein Gerechtigkeitsproblem.|Разные зарплаты — проблема справедливости.
Gerichtsfilmen|In Gerichtsfilmen sieht ein Prozess oft anders aus.|В фильмах о суде процесс часто выглядит иначе.
Geringverdiener|Geringverdiener zahlen weniger Steuern.|Малооплачиваемые работники платят меньше налогов.
Gipfeli|In Zürich frühstücke ich ein Gipfeli.|В Цюрихе я завтракаю круассаном.
Goethe-Prüfung|Sie bereitet sich auf die Goethe-Prüfung vor.|Она готовится к экзамену Гёте-института.
Großkonzern|Er arbeitet lieber im Start-up als im Großkonzern.|Он предпочитает работать в стартапе, а не в крупном концерне.
Großraumbüro|Im Großraumbüro ist es oft laut.|В опен-спейсе часто шумно.
Großteil|Den Großteil der Arbeit haben wir geschafft.|Большую часть работы мы сделали.
Grundproblem|Das Grundproblem ist, dass wir zu wenig Zeit haben.|Основная проблема в том, что у нас слишком мало времени.
Grundsatzfrage|Das ist eine Grundsatzfrage.|Это принципиальный вопрос.
Gruppentherapie|Die Gruppentherapie findet einmal pro Woche statt.|Групповая терапия проходит раз в неделю.
Gründer|Der Gründer der Firma ist erst 25.|Основателю фирмы всего 25 лет.
Halbkreis|Die Stühle stehen im Halbkreis.|Стулья стоят полукругом.
Halbschlaf|Im Halbschlaf hörte ich das Telefon.|В полусне я услышал телефон.
Hauptverfahren|Das Hauptverfahren beginnt im Herbst.|Основное производство начинается осенью.
Hauptverhandlung|In der Hauptverhandlung werden die Zeugen gehört.|В основном судебном разбирательстве заслушивают свидетелей.
Heimtier|Die Katze ist das beliebteste Heimtier.|Кошка — самое популярное домашнее животное.
Herablassung|Er spricht mit Herablassung über seine Kollegen.|Он говорит о коллегах снисходительно.
Herdenschutzhund|Ein Herdenschutzhund schützt die Schafe vor dem Wolf.|Пастушья собака защищает овец от волка.
Herrin|Der Hund wartet vor der Tür auf seine Herrin.|Собака ждёт хозяйку у двери.
Hintergrundrauschen|Ein leises Hintergrundrauschen hilft mir beim Konzentrieren.|Тихий фоновый шум помогает мне сосредоточиться.
Hirnaktivität|Die Forscher messen die Hirnaktivität.|Исследователи измеряют активность мозга.
Hirnforscher|Hirnforscher untersuchen das Gedächtnis.|Исследователи мозга изучают память.
Hirnforschung|Die Hirnforschung hat große Fortschritte gemacht.|Исследование мозга сильно продвинулось.
Hirnregion|Diese Hirnregion ist für die Sprache zuständig.|Эта область мозга отвечает за речь.
Hirsch|Im Wald haben wir einen Hirsch gesehen.|В лесу мы видели оленя.
Hocker|Der Film hat mich nicht vom Hocker gerissen.|Фильм меня не впечатлил.
Hoheitsrecht|Das Hoheitsrecht liegt beim Staat.|Суверенное право принадлежит государству.
Humanmedizin|Sie studiert Humanmedizin.|Она изучает медицину.
Hundesteuer|Für den Hund zahlen wir Hundesteuer.|За собаку мы платим налог.
Hyperinflation|1923 erlebte Deutschland eine Hyperinflation.|В 1923 году Германия пережила гиперинфляцию.
Hörtraining|Podcasts sind ein gutes Hörtraining.|Подкасты — хорошая тренировка аудирования.
Hörverstehen|Im Test gibt es einen Teil zum Hörverstehen.|В тесте есть часть на аудирование.
IT-Fachleute|IT-Fachleute werden überall gesucht.|IT-специалистов ищут повсюду.
IT-System|Das IT-System der Klinik ist ausgefallen.|IT-система клиники отказала.
Illegalität|Ohne Visum lebt er in der Illegalität.|Без визы он живёт нелегально.
Ingenieursstellen|Viele Ingenieursstellen bleiben unbesetzt.|Многие вакансии инженеров остаются незанятыми.
Inhaberin|Die Inhaberin des Geschäfts begrüßt jeden Kunden.|Владелица магазина приветствует каждого покупателя.
Inhalt|Fassen Sie den Inhalt kurz zusammen.|Кратко изложите содержание.
Inhibition|Alkohol senkt die Inhibition.|Алкоголь снижает торможение.
Insellösung|Jedes Amt hat eine eigene Insellösung.|У каждого ведомства своё изолированное решение.
Internationalität|Die Internationalität der Stadt gefällt mir.|Мне нравится интернациональность города.
Jahresgebühr|Die Karte kostet keine Jahresgebühr.|За карту нет годового взноса.
Jahrhundert|Das Schloss stammt aus dem 18. Jahrhundert.|Замок относится к XVIII веку.
Jobangebot|Ich habe ein Jobangebot aus München bekommen.|Я получил предложение работы из Мюнхена.
Kaffeeküche|In der Kaffeeküche trifft man die Kollegen.|На кухне для сотрудников встречаешь коллег.
Kanton|Die Schweiz besteht aus 26 Kantonen.|Швейцария состоит из 26 кантонов.
Kartenterminal|Das Kartenterminal funktioniert gerade nicht.|Платёжный терминал сейчас не работает.
Kartenzahlung|Ist Kartenzahlung möglich?|Можно оплатить картой?
Katastrophenschutz|Der Katastrophenschutz warnt vor dem Sturm.|Служба защиты от катастроф предупреждает о буре.
Kater|Unser Kater schläft den ganzen Tag.|Наш кот спит весь день.
Kauf|Der Kauf einer Wohnung ist teuer.|Покупка квартиры стоит дорого.
Kennnummer|Jedes Gerät hat eine Kennnummer.|У каждого прибора есть идентификационный номер.
Kernaussage|Die Kernaussage des Textes ist einfach.|Главное утверждение текста простое.
Kernthese|Die Kernthese des Buches ist umstritten.|Главный тезис книги спорный.
Kfz-Zulassung|Für die Kfz-Zulassung brauchen Sie die Versicherung.|Для регистрации автомобиля нужна страховка.
Kleinstadt|Ich bin in einer Kleinstadt aufgewachsen.|Я вырос в маленьком городе.
Kleintierpraxis|Mit der Katze gehen wir in die Kleintierpraxis.|С кошкой мы идём в ветклинику для мелких животных.
Know-how|Der Firma fehlt das technische Know-how.|Фирме не хватает технического ноу-хау.
Kompatibilismus|Der Kompatibilismus verbindet freien Willen und die Gesetze der Natur.|Компатибилизм совмещает свободу воли и законы природы.
Kontaktstelle|Die Kontaktstelle hilft bei Fragen zum Aufenthalt.|Контактный пункт помогает с вопросами о пребывании.
Kontoführungsgebühr|Die Bank verlangt eine Kontoführungsgebühr.|Банк берёт плату за обслуживание счёта.
Konzentrationsstörung|Schlafmangel führt zu Konzentrationsstörungen.|Недосып ведёт к нарушениям концентрации.
Kortex|Der Kortex verarbeitet die Informationen.|Кора мозга обрабатывает информацию.
Kreuzband|Er hat sich beim Fußball das Kreuzband gerissen.|Он порвал крестообразную связку, играя в футбол.
Krieg|Der Krieg dauerte sechs Jahre.|Война длилась шесть лет.
Kriminologe|Der Kriminologe erklärt die Ursachen der Gewalt.|Криминолог объясняет причины насилия.
Krisensicherheit|Viele wählen den Beruf wegen der Krisensicherheit.|Многие выбирают профессию из-за устойчивости к кризисам.
Kuhstall|Im Kuhstall stehen vierzig Kühe.|В коровнике стоят сорок коров.
Kulturbetrieb|Im Kulturbetrieb sind die Löhne oft niedrig.|В культурной индустрии зарплаты часто низкие.
Kulturpessimist|Als Kulturpessimist sieht er im Internet nur Gefahren.|Как культурный пессимист он видит в интернете одни опасности.
Kursort|Der Kursort ist das Gebäude am Markt.|Место проведения курса — здание на рынке.
Kursverlust|Die Aktie hatte einen starken Kursverlust.|Акция сильно потеряла в курсе.
Landmaschinenbau|Die Region ist bekannt für Landmaschinenbau.|Регион известен сельхозмашиностроением.
Landtierärzte|Landtierärzte werden immer seltener.|Сельских ветеринаров становится всё меньше.
Lebensgewohnheit|Er hat seine Lebensgewohnheiten geändert.|Он изменил свой образ жизни.
Lebenszufriedenheit|Gute Freunde erhöhen die Lebenszufriedenheit.|Хорошие друзья повышают удовлетворённость жизнью.
Legalitätsprinzip|Nach dem Legalitätsprinzip muss die Polizei ermitteln.|По принципу законности полиция обязана расследовать.
Leidwesen|Zu meinem Leidwesen war das Konzert ausverkauft.|К моему сожалению, билеты на концерт были распроданы.
Leistungsbereitschaft|Die Firma erwartet hohe Leistungsbereitschaft.|Фирма ожидает высокой готовности к работе.
Leistungsdenken|Das Leistungsdenken in der Schule setzt Kinder unter Druck.|Мышление категориями результата в школе давит на детей.
Leitzins|Die Zentralbank erhöht den Leitzins.|Центробанк повышает ключевую ставку.
Lerninhalt|Die Lerninhalte sind gut organisiert.|Учебное содержание хорошо организовано.
Lernschwierigkeit|Bei Lernschwierigkeiten hilft eine Förderung.|При трудностях в обучении помогает поддержка.
Lerntyp|Welcher Lerntyp bist du?|Какой у тебя тип восприятия?
Leseförderung|Die Bibliothek macht viel für die Leseförderung.|Библиотека много делает для поддержки чтения.
Lesegerät|Ich lese Bücher auf einem Lesegerät.|Я читаю книги на устройстве для чтения.
Lesekenntnissen|Mit guten Lesekenntnissen versteht man auch Zeitungen.|С хорошими навыками чтения понимаешь и газеты.
Lesekultur|Die Lesekultur verändert sich durch das Handy.|Культура чтения меняется из-за телефона.
Leserschicht|Die Zeitung erreicht eine junge Leserschicht.|Газета охватывает молодой слой читателей.
Lesevergnügen|Der Roman ist ein echtes Lesevergnügen.|Роман — настоящее удовольствие от чтения.
Lichtpunkt|Der einzige Lichtpunkt des Tages war das Abendessen.|Единственной светлой точкой дня был ужин.
Liefertermin|Der Liefertermin wurde verschoben.|Срок поставки перенесли.
Literaturkritik|Die Literaturkritik lobt den neuen Roman.|Литературная критика хвалит новый роман.
Literaturkritiker|Der Literaturkritiker schreibt für eine große Zeitung.|Литературный критик пишет для большой газеты.
Liveübertragung|Die Liveübertragung beginnt um acht.|Прямая трансляция начинается в восемь.
Lohn-Preis-Spirale|Ökonomen warnen vor einer Lohn-Preis-Spirale.|Экономисты предупреждают о спирали зарплат и цен.
Lohnanpassung|Die Gewerkschaft fordert eine Lohnanpassung.|Профсоюз требует корректировки зарплат.
Londoner|Die Londoner U-Bahn ist sehr alt.|Лондонское метро очень старое.
Luxusgut|Früher war Kaffee ein Luxusgut.|Раньше кофе был предметом роскоши.
Läsion|Eine Läsion im Gehirn kann die Sprache stören.|Поражение мозга может нарушить речь.
Machtunterschiede|In jeder Organisation gibt es Machtunterschiede.|В каждой организации есть различия во власти.
Magistrat|Der Magistrat der Stadt Wien hat entschieden.|Магистрат города Вены принял решение.
Management-Buy-out|Durch ein Management-Buy-out blieb die Firma erhalten.|Благодаря выкупу менеджментом фирма сохранилась.
Managementseminaren|In Managementseminaren lernt man Führung.|На семинарах для менеджеров учатся руководить.
Marktposition|Die Firma hat ihre Marktposition gestärkt.|Фирма укрепила свою позицию на рынке.
Mathearbeit|Morgen schreiben wir eine Mathearbeit.|Завтра пишем контрольную по математике.
Mathenoten|Seine Mathenoten sind besser geworden.|Его оценки по математике улучшились.
Maus|Die Katze fängt eine Maus.|Кошка ловит мышь.
Maßstab|Die Karte hat einen Maßstab von 1 zu 50.000.|Масштаб карты — один к пятидесяти тысячам.
Medienerziehung|Medienerziehung beginnt schon im Kindergarten.|Медиаобразование начинается уже в детском саду.
Melange|Eine Melange, bitte!|Меланж, пожалуйста!
Melderegister|Ihre Adresse steht im Melderegister.|Ваш адрес внесён в регистр населения.
Messenger|Wir schreiben uns über einen Messenger.|Мы переписываемся в мессенджере.
Milchkuh|Eine Milchkuh gibt jeden Tag viel Milch.|Дойная корова каждый день даёт много молока.
Millisekunde|Das Gehirn reagiert in wenigen Millisekunden.|Мозг реагирует за несколько миллисекунд.
Mindestalter|Das Mindestalter für den Führerschein ist 18.|Минимальный возраст для водительских прав — 18 лет.
Mindestanlage|Die Mindestanlage beträgt tausend Euro.|Минимальный вклад составляет тысячу евро.
Mindestmaß|Ein Mindestmaß an Respekt erwarte ich schon.|Минимум уважения я всё-таки ожидаю.
Minenfeld|Das Thema ist ein politisches Minenfeld.|Эта тема — политическое минное поле.
Mittagsschlaf|Nach dem Essen mache ich einen Mittagsschlaf.|После еды я ложусь вздремнуть.
Mitwirkungspflicht|Wer einen Antrag stellt, hat eine Mitwirkungspflicht.|У того, кто подаёт заявление, есть обязанность содействия.
Modellprojekt|Das Modellprojekt läuft zwei Jahre.|Пилотный проект идёт два года.
Multitasking|Multitasking macht uns weniger produktiv.|Многозадачность делает нас менее продуктивными.
Mündlichkeit|Im Dialekt zeigt sich die Mündlichkeit der Sprache.|В диалекте проявляется устность языка.
Nachbarschaftsfest|Im Juli gibt es ein Nachbarschaftsfest.|В июле будет соседский праздник.
Nachbarstadt|Ich arbeite in der Nachbarstadt.|Я работаю в соседнем городе.
Nachfolgegesetz|Das Nachfolgegesetz tritt im Januar in Kraft.|Закон-преемник вступает в силу в январе.
Nachrichtensprecher|Der Nachrichtensprecher spricht sehr deutlich.|Диктор новостей говорит очень чётко.
Nassreinigung|Für die Jacke ist eine Nassreinigung möglich.|Для куртки возможна влажная чистка.
Nebenkostenabrechnung|Die Nebenkostenabrechnung kam im März.|Расчёт коммунальных платежей пришёл в марте.
Nerz|Ein Mantel aus Nerz ist sehr teuer.|Норковая шуба очень дорогая.
Neurobiologe|Der Neurobiologe erforscht das Lernen.|Нейробиолог исследует обучение.
Neurogenese|Neurogenese findet auch bei Erwachsenen statt.|Нейрогенез происходит и у взрослых.
Neuroplastizität|Neuroplastizität bedeutet, dass sich das Gehirn verändern kann.|Нейропластичность означает, что мозг способен меняться.
Neurowissenschaftler|Neurowissenschaftler untersuchen den Schlaf.|Нейробиологи исследуют сон.
Nierenerkrankung|Eine Nierenerkrankung merkt man oft lange nicht.|Заболевание почек часто долго не замечаешь.
Nischentechnologie|Die Firma lebt von einer Nischentechnologie.|Фирма живёт за счёт нишевой технологии.
Nominalstil|Der Nominalstil ist typisch für Texte von Behörden.|Именной стиль типичен для текстов ведомств.
Normenkontrollrat|Der Normenkontrollrat prüft die Kosten neuer Gesetze.|Совет по контролю за нормами проверяет стоимость новых законов.
Novellierung|Die Novellierung des Gesetzes ist geplant.|Поправка к закону запланирована.
Nutzerin|Jede Nutzerin kann ihre Daten löschen.|Каждая пользовательница может удалить свои данные.
Nutztierärzte|Nutztierärzte arbeiten vor allem auf dem Land.|Ветеринары сельхозживотных работают в основном в деревне.
Onkologe|Der Onkologe bespricht die Therapie.|Онколог обсуждает терапию.
Online-Funktion|Die Online-Funktion meiner Karte nutze ich selten.|Онлайн-функцией своей карты я пользуюсь редко.
Online-Händler|Der Online-Händler liefert in zwei Tagen.|Онлайн-ретейлер доставляет за два дня.
Onlinehändler|Viele Onlinehändler bieten eine kostenlose Rückgabe.|Многие онлайн-продавцы предлагают бесплатный возврат.
Organchip|Auf einem Organchip testet man Medikamente.|На органе-на-чипе тестируют лекарства.
Pachteinnahmen|Der Bauer lebt von Pachteinnahmen.|Фермер живёт на доходы от аренды.
Papierform|Den Antrag gibt es auch in Papierform.|Заявление есть и в бумажной форме.
Parkgebiet|In diesem Parkgebiet dürfen nur Anwohner parken.|В этой зоне парковки могут парковаться только жители.
Passagierflugzeug|Das Passagierflugzeug landet in Frankfurt.|Пассажирский самолёт приземляется во Франкфурте.
Personenkennziffer|In Deutschland gibt es keine einheitliche Personenkennziffer.|В Германии нет единого личного идентификационного номера.
Physiologe|Der Physiologe untersucht die Muskeln.|Физиолог исследует мышцы.
Praxisschild|Auf dem Praxisschild stehen die Öffnungszeiten.|На табличке практики указаны часы работы.
Preisdruck|Der Preisdruck im Handel ist hoch.|Ценовое давление в торговле высокое.
Preisniveau|Das Preisniveau in der Schweiz ist hoch.|Уровень цен в Швейцарии высокий.
Problemwolf|Der Problemwolf darf jetzt geschossen werden.|«Проблемного волка» теперь можно отстрелять.
Prüferin|Die Prüferin stellt freundliche Fragen.|Экзаменатор задаёт доброжелательные вопросы.
Prüfgruppe|Die Prüfgruppe kommt nächste Woche.|Группа проверки придёт на следующей неделе.
R-Prinzip|Das 3R-Prinzip soll Tierversuche reduzieren.|Принцип 3R должен сократить опыты на животных.
Radiobeitrag|Ich habe einen Radiobeitrag über Schlaf gehört.|Я слышал радиосюжет о сне.
Reisepass|Für die Reise brauchen Sie einen gültigen Reisepass.|Для поездки вам нужен действующий загранпаспорт.
Rekordumsatz|Die Firma meldet einen Rekordumsatz.|Фирма сообщает о рекордной выручке.
Reserveantibiotikum|Ein Reserveantibiotikum nutzt man nur im Notfall.|Резервный антибиотик используют только в крайнем случае.
Rückzugsort|Der Garten ist mein Rückzugsort.|Сад — моё убежище.
Sachfrage|Bleiben wir bei der Sachfrage.|Давайте держаться сути вопроса.
Schlafdaten|Die Uhr sammelt meine Schlafdaten.|Часы собирают данные о моём сне.
Schlafforscher|Schlafforscher empfehlen acht Stunden Schlaf.|Сомнологи рекомендуют восемь часов сна.
Schlafrhythmus|Die Arbeit in der Nacht stört den Schlafrhythmus.|Работа по ночам нарушает ритм сна.
Schnauze|Die Berliner Schnauze ist direkt und frech.|Берлинская манера говорить прямая и дерзкая.
Schulbeginn|Der Schulbeginn ist um acht Uhr.|Уроки начинаются в восемь часов.
Schultag|Der erste Schultag ist für Kinder wichtig.|Первый школьный день важен для детей.
Schutzstatus|Der Wolf hat einen hohen Schutzstatus.|У волка высокий охранный статус.
Schweinebetrieb|Der Schweinebetrieb hat sehr viele Tiere.|На свиноферме очень много животных.
Schweinepest|Die Schweinepest ist für Menschen nicht gefährlich.|Чума свиней не опасна для людей.
Schweizerdeutsch|Schweizerdeutsch ist für Deutsche schwer zu verstehen.|Швейцарский немецкий немцам трудно понять.
Schäferhund|Der Schäferhund arbeitet bei der Polizei.|Овчарка работает в полиции.
Schöffin|Die Schöffin hat im Prozess eine Frage gestellt.|Заседательница задала на процессе вопрос.
Sekundenhäppchen|Viele Videos bestehen nur aus Sekundenhäppchen.|Многие видео состоят лишь из секундных кусочков.
Sensationsgier|Die Sensationsgier der Medien ist ein Problem.|Жажда сенсаций у СМИ — проблема.
Sonderzeichen|Das Passwort braucht ein Sonderzeichen.|В пароле нужен специальный символ.
Sozialstandard|Die Firma achtet auf hohe Sozialstandards.|Фирма следит за высокими социальными стандартами.
Sprachpolitik|Die Sprachpolitik der Schweiz schützt vier Sprachen.|Языковая политика Швейцарии защищает четыре языка.
Sprachreinheit|Manche kämpfen für Sprachreinheit.|Некоторые борются за чистоту языка.
Sprachwitz|Der Autor ist bekannt für seinen Sprachwitz.|Автор известен своей языковой игрой.
Staatsziel|Umweltschutz ist ein Staatsziel.|Защита окружающей среды — государственная цель.
Stadtführung|Wir machen morgen eine Stadtführung.|Завтра у нас экскурсия по городу.
Steuermarke|Der Hund trägt eine Steuermarke.|Собака носит налоговый жетон.
Stresssituation|In einer Stresssituation atme ich tief.|В стрессовой ситуации я глубоко дышу.
Stuhlkreis|Die Kinder sitzen im Stuhlkreis.|Дети сидят в кругу на стульях.
Tagesgeldkonto|Auf dem Tagesgeldkonto bekommt man kleine Zinsen.|На счёте до востребования получаешь небольшие проценты.
Tarifstreit|Der Tarifstreit dauert schon Wochen.|Тарифный спор длится уже несколько недель.
Teamtag|Am Teamtag kochen wir zusammen.|В командный день мы вместе готовим.
Tierfabrik|Kritiker nennen den Betrieb eine Tierfabrik.|Критики называют предприятие «фабрикой животных».
Tierschutzverband|Der Tierschutzverband kritisiert das Gesetz.|Зоозащитный союз критикует закон.
Tierschützer|Tierschützer protestieren vor dem Labor.|Защитники животных протестуют перед лабораторией.
Totalverbot|Ein Totalverbot ist nicht realistisch.|Полный запрет нереалистичен.
Ummeldung|Nach dem Umzug ist eine Ummeldung nötig.|После переезда нужна перерегистрация.
Urteilsfähigkeit|Kinder entwickeln ihre Urteilsfähigkeit langsam.|Дети развивают способность к суждению медленно.
Urteilsverkündung|Die Urteilsverkündung ist am Freitag.|Оглашение приговора в пятницу.
Verarbeitung|Die Verarbeitung der Daten ist sicher.|Обработка данных безопасна.
Verfälschung|Das ist eine Verfälschung der Geschichte.|Это искажение истории.
Verkostung|Bei der Verkostung probieren wir fünf Weine.|На дегустации мы пробуем пять вин.
Verlängerung|Ich brauche eine Verlängerung für meine Arbeit.|Мне нужно продление срока для моей работы.
Verneinung|„Nicht“ und „kein“ dienen zur Verneinung.|«Nicht» и «kein» служат для отрицания.
Versuchstier|Die Maus ist das häufigste Versuchstier.|Мышь — самое частое подопытное животное.
Vertragslaufzeit|Die Vertragslaufzeit beträgt zwei Jahre.|Срок действия договора — два года.
Vertrauensfrage|Der Kanzler stellt die Vertrauensfrage.|Канцлер ставит вопрос о доверии.
Vier-Tage-Woche|Die Firma testet die Vier-Tage-Woche.|Фирма тестирует четырёхдневную неделю.
Vorwissen|Für den Kurs braucht man kein Vorwissen.|Для курса не нужны предварительные знания.
Wahlebene|Auf jeder Wahlebene gelten andere Regeln.|На каждом уровне выборов действуют другие правила.
Wahlmöglichkeit|Die Kunden haben keine Wahlmöglichkeit.|У клиентов нет возможности выбора.
Weidetierhalter|Weidetierhalter haben Angst vor dem Wolf.|Владельцы пастбищного скота боятся волка.
Wildbestand|Der Wildbestand im Wald ist zu hoch.|Популяция диких животных в лесу слишком велика.
Willensstärke|Für so eine lange Strecke braucht man Willensstärke.|Для такой длинной дистанции нужна сила воли.
Wohneigentum|In Deutschland ist Wohneigentum seltener als in Spanien.|В Германии жильё в собственности встречается реже, чем в Испании.
Wohnungsgeberbestätigung|Für die Anmeldung brauchen Sie eine Wohnungsgeberbestätigung.|Для регистрации нужно подтверждение арендодателя.
Zellkultur|Medikamente testet man zuerst an einer Zellkultur.|Лекарства сначала тестируют на клеточной культуре.
Zeugenschutz|Die Zeugin steht unter Zeugenschutz.|Свидетельница находится под защитой.
Zinswende|Nach der Zinswende wurden Kredite teurer.|После разворота процентной политики кредиты подорожали.
Zaun|Der Hund springt über den Zaun.|Собака прыгает через забор.
Produktionsstandort|Der Produktionsstandort bleibt in Deutschland.|Производственная площадка остаётся в Германии.
Protokollierung|Die Protokollierung der Sitzung ist Pflicht.|Протоколирование заседания обязательно.
Prägnanz|Gute Titel haben Prägnanz.|У хороших заголовков есть ёмкость.
Prüfungspraxis|In der Prüfungspraxis ist das anders.|На экзаменационной практике это иначе.
Publikumsliebling|Der Schauspieler ist ein Publikumsliebling.|Этот актёр — любимец публики.
Punktabzug|Für jeden Fehler gibt es Punktabzug.|За каждую ошибку снимают баллы.
Ratenzahlung|Den Fernseher kann man auch per Ratenzahlung kaufen.|Телевизор можно купить и в рассрочку.
Rechtmäßigkeit|Das Gericht prüft die Rechtmäßigkeit der Entscheidung.|Суд проверяет законность решения.
Regelbruch|Ein Regelbruch hat Folgen.|Нарушение правила имеет последствия.
Reichstag|Im Reichstag sitzt der Bundestag.|В Рейхстаге заседает бундестаг.
Resistenzgene|Bakterien können Resistenzgene weitergeben.|Бактерии могут передавать гены устойчивости.
Röntgengerät|Das Röntgengerät ist kaputt.|Рентгеновский аппарат сломан.
Sachtext|Ein Sachtext informiert über ein Thema.|Научно-популярный текст информирует о теме.
Salmonelle|Rohe Eier können Salmonellen enthalten.|Сырые яйца могут содержать сальмонеллы.
Schattenwurf|Der Schattenwurf der Windräder stört die Nachbarn.|Тень от ветряков мешает соседям.
Schichtsystem|Im Krankenhaus gibt es ein Schichtsystem.|В больнице сменная система.
Schlagobers|Den Kaffee trinkt man in Wien mit Schlagobers.|В Вене кофе пьют со взбитыми сливками.
Schraubenhersteller|Der Schraubenhersteller ist Weltmarktführer.|Производитель винтов — мировой лидер рынка.
Schuldenstand|Der Schuldenstand des Staates steigt.|Уровень государственного долга растёт.
Schuldfähigkeit|Ein Gutachter prüft die Schuldfähigkeit.|Эксперт проверяет вменяемость.
Schuldprinzip|Im Strafrecht gilt das Schuldprinzip.|В уголовном праве действует принцип вины.
Schwanz|Die Katze hat einen langen Schwanz.|У кошки длинный хвост.
Schweinestall|Im Schweinestall ist es warm.|В свинарнике тепло.
Schwellenwert|Ab diesem Schwellenwert muss man Steuern zahlen.|Начиная с этого порогового значения нужно платить налоги.
Selbstbehauptung|Der Kurs trainiert Selbstbehauptung.|Курс тренирует самоутверждение.
Seniorchef|Der Seniorchef kommt noch jeden Tag ins Büro.|Старший шеф всё ещё каждый день приходит в офис.
Siebzigerjahre|Die Musik der Siebzigerjahre ist wieder modern.|Музыка семидесятых снова в моде.
Sonntagsrede|Das war nur eine Sonntagsrede.|Это была лишь красивая пустая речь.
Spezialschrauben|Die Firma produziert Spezialschrauben.|Фирма производит специальные винты.
Spielprogramm|Das Spielprogramm der Bühne ist neu.|Репертуар сцены новый.
Sprachform|Der Dialekt ist eine eigene Sprachform.|Диалект — особая языковая форма.
Sprachkompetenz|Ihre Sprachkompetenz ist sehr hoch.|Её языковая компетенция очень высокая.
Sprachpfleger|Sprachpfleger kritisieren die vielen englischen Wörter.|Блюстители языка критикуют обилие английских слов.
Sprachunterricht|Der Sprachunterricht beginnt im September.|Обучение языку начинается в сентябре.
Sprachverwirrung|Im Büro herrscht Sprachverwirrung.|В офисе царит смешение языков.
Spruch|Auf der Karte steht ein schöner Spruch.|На открытке написано красивое изречение.
Stadtrand|Wir wohnen am Stadtrand.|Мы живём на окраине.
Stammhaus|Das Stammhaus der Firma steht in Stuttgart.|Головная компания фирмы находится в Штутгарте.
Standarddeutsch|Im Radio spricht man Standarddeutsch.|По радио говорят на литературном немецком.
Standardform|Die Standardform steht im Wörterbuch.|Стандартная форма указана в словаре.
Startrecht|Der Verein hat kein Startrecht mehr.|У клуба больше нет права на старт.
Stechmücke|Eine Stechmücke hat mich gestochen.|Меня укусил комар.
Steueridentifikationsnummer|Die Steueridentifikationsnummer bekommt man per Post.|Налоговый номер приходит по почте.
Steuerungsfähigkeit|Alkohol senkt die Steuerungsfähigkeit.|Алкоголь снижает способность к самоконтролю.
Stromvertrag|Ich habe meinen Stromvertrag gekündigt.|Я расторг договор на электричество.
Substantiv|Im Deutschen schreibt man jedes Substantiv groß.|В немецком каждое существительное пишут с большой буквы.
Subtyp|Dieser Subtyp des Virus ist neu.|Этот подтип вируса новый.
Suchtklinik|Nach dem Unfall ging er in eine Suchtklinik.|После аварии он лёг в наркологическую клинику.
Suchtverhalten|Manche Spiele fördern Suchtverhalten.|Некоторые игры способствуют зависимому поведению.
Supermarktkasse|An der Supermarktkasse ist eine lange Schlange.|На кассе супермаркета длинная очередь.
Säumnisgebühr|Bei später Zahlung kommt eine Säumnisgebühr dazu.|При поздней оплате добавляется пеня.
Tagessatz|Die Strafe beträgt dreißig Euro pro Tagessatz.|Штраф составляет тридцать евро за дневную ставку.
Tarifverhandlung|Die Tarifverhandlung ist gescheitert.|Тарифные переговоры провалились.
Tatverdacht|Gegen ihn besteht Tatverdacht.|Он подозревается в преступлении.
Teuerungswelle|Die Teuerungswelle trifft vor allem arme Familien.|Волна подорожания бьёт прежде всего по бедным семьям.
Textnachricht|Schick mir eine Textnachricht.|Пришли мне сообщение.
Tierarztbesuch|Der Tierarztbesuch war teuer.|Визит к ветеринару был дорогим.
Tiergesundheit|Die Behörde achtet auf die Tiergesundheit.|Ведомство следит за здоровьем животных.
Tierkrankenversicherung|Eine Tierkrankenversicherung kann sinnvoll sein.|Страховка для животных может быть разумной.
Tiermarkt|Auf dem Tiermarkt werden Hühner verkauft.|На рынке животных продают кур.
Tierpopulation|Die Tierpopulation wird jedes Jahr gezählt.|Популяцию животных считают каждый год.
Tierseuche|Eine Tierseuche kann große Schäden machen.|Эпизоотия может нанести большой ущерб.
Totgesagter|Das Radio ist ein Totgesagter, der noch lebt.|Радио — похороненный заживо, который всё ещё жив.
Trainings-App|Die Trainings-App zählt meine Schritte.|Приложение для тренировок считает мои шаги.
Trampelpfad|Über die Wiese führt ein Trampelpfad.|Через луг ведёт протоптанная тропа.
Transportbox|Die Katze reist in einer Transportbox.|Кошка путешествует в переноске.
Traumschlaf|Im Traumschlaf ist das Gehirn sehr aktiv.|В фазе быстрого сна мозг очень активен.
Trefferquote|Die Trefferquote des Tests ist hoch.|Процент попаданий теста высокий.
Umweltwissenschaft|Sie studiert Umweltwissenschaft.|Она изучает науку об окружающей среде.
Umzugskarton|Wir brauchen noch zehn Umzugskartons.|Нам нужно ещё десять коробок для переезда.
Universitätsstadt|Unsere Stadt ist eine alte Universitätsstadt.|Наш город — старый университетский город.
Unterhaltungsliteratur|Im Urlaub lese ich gern Unterhaltungsliteratur.|В отпуске я люблю читать развлекательную литературу.
Untersuchungshäftling|Der Untersuchungshäftling wartet auf seinen Prozess.|Подследственный ждёт процесса.
Unverständlichkeit|Die Unverständlichkeit der Briefe ärgert viele.|Непонятность писем раздражает многих.
Varietät|Das österreichische Deutsch ist eine eigene Varietät.|Австрийский немецкий — отдельная разновидность языка.
Verdrängungseffekten|Ökonomen warnen vor Verdrängungseffekten.|Экономисты предупреждают об эффектах вытеснения.
Verfassungsrechtler|Der Verfassungsrechtler hält das Gesetz für falsch.|Специалист по конституционному праву считает закон неверным.
Verflechtung|Die Verflechtung der Märkte ist groß.|Переплетение рынков велико.
Vergleichspersonen|Die Vergleichspersonen bekamen kein Medikament.|Контрольная группа не получала лекарства.
Verhaltensänderung|Eine Verhaltensänderung braucht Zeit.|Изменение поведения требует времени.
Verhaltensökonomie|Die Verhaltensökonomie untersucht Entscheidungen.|Поведенческая экономика изучает решения.
Verhandler|Er ist ein harter Verhandler.|Он жёсткий переговорщик.
Verhandlungsmacht|Die Gewerkschaft hat viel Verhandlungsmacht.|У профсоюза большая переговорная сила.
Verhandlungspartner|Der Verhandlungspartner kommt aus Japan.|Партнёр по переговорам из Японии.
Verhandlungsvereinbarung|Beide Seiten haben eine Verhandlungsvereinbarung unterschrieben.|Обе стороны подписали соглашение о переговорах.
Verstimmung|Nach dem Streit gab es eine Verstimmung.|После спора возникла размолвка.
Versuchsanordnung|Die Versuchsanordnung ist einfach.|План эксперимента простой.
Verteuerung|Die Verteuerung der Energie trifft alle.|Подорожание энергии касается всех.
Verwaltungsbeschäftigten|Viele Verwaltungsbeschäftigten arbeiten von zu Hause.|Многие сотрудники администрации работают из дома.
Verwaltungsinformatiker|Die Stadt sucht Verwaltungsinformatiker.|Город ищет ИТ-специалистов для госуправления.
Verwurzelung|Die Verwurzelung in der Region ist ihr wichtig.|Укоренённость в регионе для неё важна.
Veterinärbehörden|Die Veterinärbehörden kontrollieren den Betrieb.|Ветеринарные ведомства проверяют предприятие.
Videoplattform|Er lädt seine Videos auf eine Videoplattform hoch.|Он загружает свои видео на видеоплатформу.
Virologe|Der Virologe erklärt das neue Virus.|Вирусолог объясняет новый вирус.
Vorerkrankter|Ein Vorerkrankter sollte vorsichtig sein.|Человеку с хроническим заболеванием стоит быть осторожным.
Vormerkung|Für das Buch gibt es eine Vormerkung.|На книгу есть предварительная запись.
Vorprodukt|Die Firma kauft Vorprodukte aus China.|Фирма покупает полуфабрикаты из Китая.
Wachbleiben|Kaffee hilft beim Wachbleiben.|Кофе помогает не заснуть.
Wahrheitsfindung|Der Prozess dient der Wahrheitsfindung.|Процесс служит установлению истины.
Warenkorb|Legen Sie das Buch in den Warenkorb.|Положите книгу в корзину.
Weltmarktführer|Viele kleine Firmen in Deutschland sind Weltmarktführer.|Многие маленькие фирмы в Германии — мировые лидеры рынка.
West-Nil-Virus|Das West-Nil-Virus wird von Mücken übertragen.|Вирус Западного Нила переносится комарами.
Wiederholungsstudien|Wiederholungsstudien bestätigen das Ergebnis.|Повторные исследования подтверждают результат.
Wienbesuch|Bei meinem Wienbesuch war ich im Kaffeehaus.|Во время поездки в Вену я был в кофейне.
Wildvogel|Ein toter Wildvogel wurde untersucht.|Мёртвую дикую птицу исследовали.
Wirtschaftsstrafverfahren|Das Wirtschaftsstrafverfahren dauert Jahre.|Процесс по экономическим преступлениям длится годами.
Wissensstand|Nach aktuellem Wissensstand ist das sicher.|По современному уровню знаний это безопасно.
Wissensvorsprung|Die Firma hat einen Wissensvorsprung.|У фирмы есть преимущество в знаниях.
Wortpaar|„Kommen und gehen“ ist ein Wortpaar.|«Kommen und gehen» — пара слов.
Zahlenrätsel|Am Wochenende löse ich Zahlenrätsel.|На выходных я решаю числовые головоломки.
Zahnspezialisten|Für die Operation gehe ich zu Zahnspezialisten.|Для операции я иду к стоматологам.
Zecke|Nach dem Spaziergang im Wald hatte ich eine Zecke.|После прогулки в лесу у меня был клещ.
Zeitraffer|Im Zeitraffer sieht man die Blume wachsen.|В ускоренной съёмке видно, как растёт цветок.
Zielkonflikt|Hier gibt es einen Zielkonflikt.|Здесь есть конфликт целей.
Zielwert|Der Zielwert liegt bei zwei Prozent.|Целевое значение — два процента.
Zufall|Das war reiner Zufall.|Это была чистая случайность.
Zusammengesetzt|Das Wort „Haustür“ ist zusammengesetzt.|Слово «Haustür» сложное.
Zweitausenderjahre|Die Zweitausenderjahre waren die Zeit des Smartphones.|Двухтысячные годы были временем смартфона.
Ökologe|Der Ökologe untersucht den Wald.|Эколог исследует лес.
Schoß|Die Katze sitzt auf meinem Schoß.|Кошка сидит у меня на коленях.
Kitaplatz|Es ist schwer, einen Kitaplatz zu finden.|Трудно найти место в детском саду.
Ausmaß|Das Ausmaß der Katastrophe ist groß.|Масштаб катастрофы велик.
Kampagne|Die Kampagne soll die Menschen zu mehr Bewegung motivieren.|Кампания должна мотивировать людей больше двигаться.
Autoverkehr|Der Autoverkehr in der Stadt nimmt ab.|Автомобильное движение в городе снижается.
Deutschlandticket|Mit dem Deutschlandticket fahre ich mit Bus und Bahn.|С «Deutschlandticket» я езжу на автобусе и поезде.
Infinitiv|„Gehen“ ist der Infinitiv.|«Gehen» — это инфинитив.
Kinderarmut|Kinderarmut ist auch in reichen Ländern ein Problem.|Детская бедность — проблема и в богатых странах.
Umweltbundesamt|Das Umweltbundesamt misst die Qualität der Luft.|Федеральное ведомство по охране окружающей среды измеряет качество воздуха.
Büroraum|Der Büroraum ist hell und ruhig.|Офисное помещение светлое и тихое.
Carsharing|In der Stadt nutze ich Carsharing.|В городе я пользуюсь каршерингом.
Niederlande|In den Niederlanden fahren viele Menschen Rad.|В Нидерландах многие ездят на велосипеде.
Tempolimit|Auf der Autobahn gibt es oft kein Tempolimit.|На автобане часто нет ограничения скорости.
Haken|Das Angebot hat einen Haken.|У предложения есть подвох.
Lehrende|Die Lehrenden treffen sich jeden Montag.|Преподаватели встречаются каждый понедельник.
Online-Kurs|Ich mache einen Online-Kurs in Deutsch.|Я прохожу онлайн-курс немецкого.
Kinobesucher|Die Kinobesucher haben laut gelacht.|Зрители в кинотеатре громко смеялись.
Tiefstand|Die Zinsen sind auf einem Tiefstand.|Процентные ставки на минимуме.
Internetanschluss|Die Wohnung hat einen schnellen Internetanschluss.|В квартире быстрое подключение к интернету.
IT|In der IT fehlen Fachkräfte.|В ИТ не хватает специалистов.
Park|Am Sonntag gehen wir in den Park.|В воскресенье мы идём в парк.
Recycling|Recycling spart Energie.|Переработка отходов экономит энергию.
Ökostrom|Wir beziehen Ökostrom.|Мы получаем «зелёную» электроэнергию.
Verbrauch|Der Verbrauch von Wasser ist gestiegen.|Потребление воды выросло.
Rekordgewinn|Die Bank meldet einen Rekordgewinn.|Банк сообщает о рекордной прибыли.
Rentensystem|Das Rentensystem muss reformiert werden.|Пенсионную систему нужно реформировать.
abfressen|Die Schafe fressen das Gras ab.|Овцы объедают траву.
ablegen|Sie können Ihre Jacke hier ablegen.|Вы можете оставить куртку здесь.
abschießen|Darf man den Wolf abschießen?|Можно ли отстрелить волка?
abgewöhnen|Ich will mir das Rauchen abgewöhnen.|Я хочу отучить себя курить.
anbahnen|Zwischen den Firmen bahnt sich eine Zusammenarbeit an.|Между фирмами налаживается сотрудничество.
ansetzen|Wo sollen wir mit der Reform ansetzen?|С чего нам начать реформу?
aufbauen|Sie will eine eigene Firma aufbauen.|Она хочет создать собственную фирму.
ausbreiten|Das Virus kann sich schnell ausbreiten.|Вирус может быстро распространиться.
ausrufen|Die Stadt will den Notfall ausrufen.|Город хочет объявить чрезвычайную ситуацию.
ausräumen|Wir müssen das Zimmer ausräumen.|Нам нужно освободить комнату.
aussprechen|Der Minister will sich für das Gesetz aussprechen.|Министр хочет высказаться в поддержку закона.
auslegen|Man kann das Gesetz unterschiedlich auslegen.|Закон можно толковать по-разному.
ausprobieren|Ich möchte das neue Rezept ausprobieren.|Я хочу попробовать новый рецепт.
ausschütten|Die Firma will viel Geld ausschütten.|Фирма хочет выплатить много денег.
aushalten|Ich kann die Hitze nicht mehr aushalten.|Я больше не могу выдерживать жару.
beherrschen|Sie beherrscht drei Sprachen.|Она владеет тремя языками.
bekämpfen|Die Regierung will die Armut bekämpfen.|Правительство хочет бороться с бедностью.
bereitstehen|Für Notfälle muss ein Arzt bereitstehen.|На случай экстренных ситуаций врач должен быть наготове.
bewirken|Kleine Schritte können viel bewirken.|Маленькие шаги могут многого добиться.
bezweifeln|Ich bezweifle, dass das stimmt.|Я сомневаюсь, что это правда.
dopen|Manche Sportler dopen sich.|Некоторые спортсмены применяют допинг.
drängen|Die Zeit drängt.|Время поджимает.
einbringen|Jeder kann seine Ideen einbringen.|Каждый может внести свои идеи.
eingraben|Der Hund will den Knochen eingraben.|Собака хочет закопать кость.
eingreifen|Die Polizei musste eingreifen.|Полиции пришлось вмешаться.
einhergehen|Der Erfolg geht mit viel Arbeit einher.|Успех сопровождается большим трудом.
einlassen|Auf so ein Risiko will ich mich nicht einlassen.|На такой риск я не хочу соглашаться.
entfalten|Kinder sollen ihre Talente entfalten.|Дети должны раскрывать свои таланты.
entfallen|Die Gebühr entfällt für Studenten.|Для студентов сбор отпадает.
entgegenwirken|Sport kann dem Stress entgegenwirken.|Спорт может противодействовать стрессу.
entlasten|Die neue Regel soll die Familien entlasten.|Новое правило должно разгрузить семьи.
entlaufen|Unsere Katze ist entlaufen.|Наша кошка сбежала.
entnehmen|Dem Brief kann man nichts Neues entnehmen.|Из письма ничего нового не почерпнёшь.
entsprechen|Das Ergebnis entspricht nicht meinen Erwartungen.|Результат не соответствует моим ожиданиям.
erhitzen|Man muss die Milch langsam erhitzen.|Молоко нужно нагревать медленно.
ernten|Im Herbst ernten wir die Äpfel.|Осенью мы собираем яблоки.
festschreiben|Die Regel will man im Vertrag festschreiben.|Это правило хотят закрепить в договоре.
feuern|Die Nervenzellen feuern sehr schnell.|Нервные клетки разряжаются очень быстро.
bündeln|Wir müssen unsere Kräfte bündeln.|Нам нужно объединить силы.
chippen|Man muss den Hund chippen lassen.|Собаку нужно чипировать.
impfen|Lassen Sie sich gegen Grippe impfen.|Сделайте прививку от гриппа.
kapern|Diebe können ein Konto kapern.|Воры могут захватить аккаунт.
küren|Die Jury will den besten Film küren.|Жюри хочет выбрать лучший фильм.
lockern|Die Regierung will die Regeln lockern.|Правительство хочет ослабить правила.
reißen|Der Wolf hat ein Schaf gerissen.|Волк задрал овцу.
töten|Das Gift kann kleine Tiere töten.|Яд может убивать мелких животных.
gewähren|Die Bank will ihm keinen Kredit gewähren.|Банк не хочет давать ему кредит.
grüßen|Grüßen Sie Ihre Frau von mir!|Передайте привет вашей жене!
halbieren|Wir wollen den Verbrauch halbieren.|Мы хотим сократить потребление вдвое.
herrschen|Im Büro herrscht eine gute Stimmung.|В офисе царит хорошее настроение.
hinken|Der Vergleich hinkt.|Сравнение хромает.
identifizieren|Die Polizei konnte den Mann identifizieren.|Полиция смогла опознать мужчину.
konsolidieren|Der Staat will sein Budget konsolidieren.|Государство хочет укрепить свой бюджет.
lindern|Das Medikament kann die Schmerzen lindern.|Лекарство может облегчить боль.
loslassen|Du musst die Vergangenheit loslassen.|Тебе нужно отпустить прошлое.
mangeln|Es mangelt an Fachkräften.|Не хватает специалистов.
mitentscheiden|Die Mitarbeiter wollen mitentscheiden.|Сотрудники хотят участвовать в решении.
mitbekommen|Hast du das mitbekommen?|Ты это заметил?
nachweisen|Man konnte das Virus im Wasser nachweisen.|Вирус удалось обнаружить в воде.
nachziehen|Andere Firmen werden bald nachziehen.|Другие фирмы скоро последуют примеру.
narkotisieren|Der Tierarzt muss den Hund narkotisieren.|Ветеринару нужно дать собаке наркоз.
anordnen|Der Arzt kann eine Pause anordnen.|Врач может предписать перерыв.
quellen|Die Augen quellen ihm fast aus dem Kopf.|У него глаза чуть не вылезают из орбит.
registrieren|Sie müssen sich online registrieren.|Вам нужно зарегистрироваться онлайн.
regulieren|Der Staat will den Markt regulieren.|Государство хочет регулировать рынок.
sorgen|Die Eltern sorgen für ihre Kinder.|Родители заботятся о своих детях.
stärken|Sport kann die Gesundheit stärken.|Спорт может укрепить здоровье.
teilhaben|Alle sollen am Erfolg teilhaben.|Все должны участвовать в успехе.
umgehen|Sie kann gut mit Kindern umgehen.|Она хорошо обращается с детьми.
verbergen|Er kann seine Angst nicht verbergen.|Он не может скрыть свой страх.
verdichten|Man will die Stadt verdichten.|Город хотят уплотнить.
verdrahten|Das Gehirn kann sich neu verdrahten.|Мозг может перестраивать свои связи.
vereinfachen|Die Regierung will die Steuern vereinfachen.|Правительство хочет упростить налоги.
verkürzen|Wir wollen die Arbeitszeit verkürzen.|Мы хотим сократить рабочее время.
verlagern|Die Firma will die Produktion ins Ausland verlagern.|Фирма хочет перенести производство за границу.
verlegen|Wir müssen das Treffen verlegen.|Нам нужно перенести встречу.
verplempern|Ich will meine Zeit nicht verplempern.|Я не хочу тратить время впустую.
verstreichen|Die Frist ist verstrichen.|Срок истёк.
verzögern|Der Regen kann die Arbeiten verzögern.|Дождь может задержать работы.
voranschreiten|Die Arbeiten sollen schnell voranschreiten.|Работы должны быстро продвигаться.
vorlegen|Sie müssen Ihren Pass vorlegen.|Вам нужно предъявить паспорт.
vornehmen|Ich habe mir viel vorgenommen.|Я наметил себе много дел.
wahrnehmen|Viele Menschen nehmen den Lärm nicht mehr wahr.|Многие люди больше не замечают шума.
wegdiskutieren|Das Problem kann man nicht wegdiskutieren.|От этой проблемы не отмахнёшься в споре.
widmen|Sie will ihre Zeit der Familie widmen.|Она хочет посвятить своё время семье.
weisen|Das Schild weist den Weg zum Bahnhof.|Указатель показывает дорогу к вокзалу.
zerkratzen|Die Katze hat das Sofa zerkratzt.|Кошка исцарапала диван.
zerlegen|Wir müssen den Schrank zerlegen.|Нам нужно разобрать шкаф.
zuschneiden|Der Kurs ist auf Anfänger zugeschnitten.|Курс рассчитан на начинающих.
zurückfinden|Der Hund kann allein nach Hause zurückfinden.|Собака может сама найти дорогу домой.
zusammensetzen|Wir wollen das Team neu zusammensetzen.|Мы хотим заново составить команду.
zwischenspeichern|Das Programm kann den Text zwischenspeichern.|Программа может временно сохранить текст.
überbewerten|Man sollte Noten nicht überbewerten.|Не стоит переоценивать оценки.
überlassen|Die Entscheidung überlasse ich dir.|Решение я оставляю тебе.
überstürzen|Wir sollten nichts überstürzen.|Нам не стоит ничего торопить.
ermitteln|Die Polizei ermittelt gegen den Chef.|Полиция ведёт расследование против шефа.
fertigen|Die Firma fertigt Möbel aus Holz.|Фирма изготавливает мебель из дерева.
reformieren|Man muss das System reformieren.|Систему нужно реформировать.
schwanken|Die Preise schwanken stark.|Цены сильно колеблются.
abgleichen|Wir müssen die Daten abgleichen.|Нам нужно сверить данные.
ablesen|Ich muss den Strom ablesen.|Мне нужно снять показания электросчётчика.
absichern|Man sollte sich gegen Risiken absichern.|Стоит застраховаться от рисков.
abspringen|Ein Kunde will abspringen.|Один клиент хочет отказаться.
abtippen|Kannst du den Text abtippen?|Можешь перепечатать текст?
abtransportieren|Man will den Müll morgen abtransportieren.|Мусор хотят вывезти завтра.
abweichen|Wir dürfen nicht vom Plan abweichen.|Нам нельзя отклоняться от плана.
anführen|Sie führt die Liste an.|Она возглавляет список.
anmaßen|Ich will mir kein Urteil anmaßen.|Я не хочу брать на себя право судить.
anmuten|Die Idee kann seltsam anmuten.|Идея может показаться странной.
anstoßen|Wir wollen eine Diskussion anstoßen.|Мы хотим дать толчок дискуссии.
anstreichen|Bitte streichen Sie die Fehler an.|Пожалуйста, отметьте ошибки.
asphaltieren|Die Stadt will die Straße asphaltieren.|Город хочет заасфальтировать дорогу.
aufholen|Ich muss den Stoff aufholen.|Мне нужно наверстать материал.
aufschlagen|Schlagen Sie das Buch auf Seite zehn auf.|Откройте книгу на десятой странице.
auseinandersetzen|Wir müssen uns mit dem Problem auseinandersetzen.|Нам нужно разобраться с проблемой.
auskennen|Ich kenne mich in der Stadt gut aus.|Я хорошо ориентируюсь в городе.
ausliefern|Die Ware wird morgen ausgeliefert.|Товар будет доставлен завтра.
auslösen|Der Artikel hat eine Diskussion ausgelöst.|Статья вызвала дискуссию.
ausrechnen|Kannst du die Kosten ausrechnen?|Можешь подсчитать расходы?
ausschöpfen|Wir müssen alle Möglichkeiten ausschöpfen.|Нам нужно использовать все возможности.
aussetzen|Man sollte die Haut nicht zu lange der Sonne aussetzen.|Не стоит слишком долго подвергать кожу солнцу.
ausverkaufen|Das Konzert ist ausverkauft.|Билеты на концерт распроданы.
avancieren|Das Buch konnte zum Erfolg avancieren.|Книга смогла стать успешной.
bannen|Die Kinder schauen gebannt zu.|Дети смотрят как заворожённые.
beanstanden|Der Kunde beanstandet die Rechnung.|Клиент оспаривает счёт.
bedingen|Hohe Preise können Armut bedingen.|Высокие цены могут обусловливать бедность.
befinden|Das Büro befindet sich im ersten Stock.|Офис находится на втором этаже.
begreifen|Ich kann das nicht begreifen.|Я не могу этого понять.
beisteuern|Jeder kann etwas zum Fest beisteuern.|Каждый может внести что-то в праздник.
beitreten|Ich möchte dem Verein beitreten.|Я хочу вступить в клуб.
beliefern|Die Firma will viele Geschäfte beliefern.|Фирма хочет снабжать многие магазины.
bemessen|Die Strafe wird nach dem Einkommen bemessen.|Размер штрафа определяется по доходу.
bereithalten|Bitte die Fahrkarte bereithalten.|Пожалуйста, держите билет наготове.
bergen|Der Plan birgt Risiken.|План таит риски.
berühren|Bitte nichts berühren!|Пожалуйста, ничего не трогайте!
beschaffen|Wir müssen das Geld beschaffen.|Нам нужно достать деньги.
beschwören|Der Politiker will die Zusammenarbeit beschwören.|Политик хочет призвать к сотрудничеству.
beseitigen|Wir müssen den Fehler beseitigen.|Нам нужно устранить ошибку.
beurteilen|Das kann ich nicht beurteilen.|Об этом я не могу судить.
bevormunden|Ich lasse mich nicht bevormunden.|Я не позволю собой командовать.
bevorzugen|Viele Menschen bevorzugen Tee.|Многие люди предпочитают чай.
bewahren|Bewahren Sie Ruhe!|Сохраняйте спокойствие!
bewähren|Die Methode hat sich bewährt.|Метод оправдал себя.
bilden|Die Kinder bilden einen Kreis.|Дети образуют круг.
billigen|Ich kann das nicht billigen.|Я не могу этого одобрить.
binden|Der Vertrag bindet uns zwei Jahre.|Договор связывает нас на два года.
blicken|Wir müssen nach vorn blicken.|Нам нужно смотреть вперёд.
bluffen|Ich glaube, er blufft nur.|Думаю, он просто блефует.
büffeln|Vor der Prüfung muss ich viel büffeln.|Перед экзаменом мне нужно много зубрить.
dagegensprechen|Was kann dagegensprechen?|Что может говорить против?
dastehen|Ohne Job will ich nicht dastehen.|Я не хочу остаться без работы.
destillieren|Aus Wein kann man Alkohol destillieren.|Из вина можно дистиллировать спирт.
dringen|Kein Wasser darf in den Keller dringen.|Ни капли воды не должно проникнуть в подвал.
durchlaufen|Jeder Antrag muss mehrere Stellen durchlaufen.|Каждое заявление должно пройти через несколько инстанций.
durchlernen|Vor der Prüfung will ich die Nacht durchlernen.|Перед экзаменом я хочу учить всю ночь.
durchschauen|Ich kann seinen Plan durchschauen.|Я вижу его план насквозь.
durchspielen|Wir sollten alle Möglichkeiten durchspielen.|Нам стоит проиграть все варианты.
einleuchten|Das leuchtet mir ein.|Это мне понятно.
einreden|Lass dir nichts einreden!|Не позволяй ничего себе внушить!
einsehen|Er will seinen Fehler nicht einsehen.|Он не хочет признать свою ошибку.
einstellen|Die Firma will zehn Leute einstellen.|Фирма хочет нанять десять человек.
entbinden|Man kann den Arzt von der Pflicht entbinden.|Врача можно освободить от обязанности.
entgegenbringen|Man sollte allen Menschen Respekt entgegenbringen.|Всем людям стоит проявлять уважение.
entgegennehmen|Können Sie das Paket entgegennehmen?|Можете принять посылку?
entlarven|Der Journalist hat die Lüge entlarvt.|Журналист разоблачил ложь.
erbringen|Sie müssen einen Nachweis erbringen.|Вам нужно предоставить подтверждение.
erfragen|Die Adresse können Sie im Büro erfragen.|Адрес вы можете узнать в офисе.
ergreifen|Wir müssen Maßnahmen ergreifen.|Нам нужно принять меры.
erkranken|Viele Menschen erkranken im Winter an Grippe.|Многие люди болеют гриппом зимой.
erkundigen|Ich möchte mich nach dem Weg erkundigen.|Я хочу спросить дорогу.
erschweren|Der Regen erschwert die Arbeit.|Дождь затрудняет работу.
erwidern|Sie wusste nichts zu erwidern.|Ей нечего было ответить.
etablieren|Die Firma will sich am Markt etablieren.|Фирма хочет закрепиться на рынке.
experimentieren|In der Küche will ich experimentieren.|На кухне я хочу экспериментировать.
fauchen|Die Katze faucht den Hund an.|Кошка шипит на собаку.
fernhalten|Halten Sie Kinder vom Feuer fern.|Держите детей подальше от огня.
freilassen|Man muss die Tiere freilassen.|Животных нужно выпустить на волю.
gegensteuern|Die Regierung muss gegensteuern.|Правительству нужно противодействовать.
gegenüberstehen|Viele werden dem Plan kritisch gegenüberstehen.|Многие будут относиться к плану критически.
geradebiegen|Das kann man noch geradebiegen.|Это ещё можно исправить.
gewichten|Wie soll man die Argumente gewichten?|Как расставить приоритеты среди аргументов?
gliedern|Gliedern Sie den Text in drei Teile.|Разделите текст на три части.
herankommen|Ich kann nicht an das Regal herankommen.|Я не могу дотянуться до полки.
heranziehen|Für die Studie wurden Experten herangezogen.|Для исследования привлекли экспертов.
herausfordern|Diese Aufgabe kann mich herausfordern.|Эта задача может бросить мне вызов.
hervorgehen|Das muss aus dem Text hervorgehen.|Это должно следовать из текста.
hervorragen|Das Hotel ist hervorragend.|Отель превосходный.
hinausgehen|Das darf nicht über das Budget hinausgehen.|Это не должно выходить за рамки бюджета.
hinzufügen|Fügen Sie etwas Salz hinzu.|Добавьте немного соли.
hinzuziehen|Wir sollten einen Anwalt hinzuziehen.|Нам стоит привлечь адвоката.
illustrieren|Ein Beispiel soll das illustrieren.|Пример должен это проиллюстрировать.
infizieren|Man kann sich leicht infizieren.|Можно легко заразиться.
innehalten|Manchmal muss man kurz innehalten.|Иногда нужно ненадолго остановиться.
jonglieren|Er kann sehr gut jonglieren.|Он очень хорошо умеет жонглировать.
kalkulieren|Wir müssen die Kosten genau kalkulieren.|Нам нужно точно рассчитать расходы.
konzentrieren|Ich kann mich nicht konzentrieren.|Я не могу сосредоточиться.
kühlen|Man muss die Butter kühlen.|Масло нужно охлаждать.
locken|Gutes Wetter kann viele Menschen in den Park locken.|Хорошая погода может заманить многих людей в парк.
lotsen|Die App soll mich durch die Stadt lotsen.|Приложение должно вести меня по городу.
mitreißen|Gute Musik kann alle mitreißen.|Хорошая музыка может всех увлечь.
nachprüfen|Das kann man leicht nachprüfen.|Это легко перепроверить.
nachwirken|Der Film wirkt lange nach.|Фильм долго не отпускает.
nahelegen|Die Daten können nahelegen, dass Schlaf wichtig ist.|Данные могут навести на мысль, что сон важен.
neigen|Ich neige zu Kopfschmerzen.|Я склонен к головным болям.
opfern|Für die Karriere will sie nicht alles opfern.|Ради карьеры она не хочет жертвовать всем.
optimieren|Wir wollen den Prozess optimieren.|Мы хотим оптимизировать процесс.
pressen|Aus Orangen kann man Saft pressen.|Из апельсинов можно выжать сок.
rasten|Nach zwei Stunden rasten wir.|Через два часа мы делаем привал.
reaktivieren|Ich möchte mein altes Konto reaktivieren.|Я хочу снова активировать свой старый аккаунт.
reiben|Er reibt sich die Augen.|Он трёт глаза.
reinvestieren|Die Firma will den Gewinn reinvestieren.|Фирма хочет реинвестировать прибыль.
richten|Richten Sie die Frage an den Chef.|Адресуйте вопрос шефу.
roden|Für die Straße wurde ein Wald gerodet.|Для дороги вырубили лес.
rosten|Das alte Fahrrad rostet im Keller.|Старый велосипед ржавеет в подвале.
sehnen|Nach der Arbeit kann man sich nur nach Ruhe sehnen.|После работы можно только мечтать о покое.
staunen|Die Kinder staunen über den Schnee.|Дети удивляются снегу.
strapazieren|Du sollst meine Geduld nicht strapazieren.|Не испытывай моё терпение.
streuen|Im Winter muss man Salz streuen.|Зимой нужно посыпать солью.
trauen|Man kann ihm nicht trauen.|Ему нельзя доверять.
trügen|Der Schein kann trügen.|Внешность может обманывать.
umschlagen|Das Wetter schlägt plötzlich um.|Погода внезапно меняется.
umsetzen|Wir wollen die Idee schnell umsetzen.|Мы хотим быстро реализовать идею.
unterschätzen|Man sollte die Gefahr nicht unterschätzen.|Не стоит недооценивать опасность.
unterstehen|Die Behörde soll dem Ministerium unterstehen.|Ведомство должно подчиняться министерству.
veranstalten|Die Stadt will ein Konzert veranstalten.|Город хочет устроить концерт.
verbeißen|Ein Hund kann sich in einen Ball verbeißen.|Собака может вцепиться зубами в мяч.
verblüffen|Das Ergebnis kann alle verblüffen.|Результат может всех поразить.
vereinzeln|Es gibt nur vereinzelt Regen.|Местами идёт дождь.
verfälschen|Man darf die Daten nicht verfälschen.|Нельзя искажать данные.
verhaken|Das Kabel kann sich leicht verhaken.|Кабель может легко зацепиться.
verhandeln|Wir verhandeln über den Preis.|Мы ведём переговоры о цене.
verknüpfen|Man sollte Neues mit Bekanntem verknüpfen.|Новое стоит связывать с известным.
verleihen|Die Stadt will einen Preis verleihen.|Город хочет вручить премию.
verlesen|Der Richter muss das Urteil verlesen.|Судья должен зачитать приговор.
verlocken|Das Angebot klingt verlockend.|Предложение звучит соблазнительно.
vermindern|Bewegung kann das Risiko vermindern.|Движение может уменьшить риск.
versachlichen|Wir sollten die Diskussion versachlichen.|Нам стоит вернуть дискуссию к фактам.
verschweigen|Man darf die Wahrheit nicht verschweigen.|Нельзя умалчивать правду.
versetzen|Sie wird nach Berlin versetzt.|Её переводят в Берлин.
verteidigen|Der Anwalt muss den Angeklagten verteidigen.|Адвокат должен защищать обвиняемого.
verunsichern|Die Nachricht kann viele verunsichern.|Новость может многих обеспокоить.
verwischen|Die Grenzen verwischen.|Границы размываются.
veröden|Ohne Geschäfte kann die Innenstadt veröden.|Без магазинов центр города может опустеть.
voranstellen|Ich will eine Frage voranstellen.|Я хочу сначала задать вопрос.
voraussetzen|Der Kurs kann nichts voraussetzen.|Курс не может ничего предполагать заранее.
vorbehalten|Änderungen vorbehalten.|Возможны изменения.
vordringen|Der Wolf kann in neue Gebiete vordringen.|Волк может продвигаться на новые территории.
vorhersagen|Niemand kann die Zukunft vorhersagen.|Никто не может предсказать будущее.
vorliegen|Die Ergebnisse liegen noch nicht vor.|Результатов пока нет.
vorwiegen|Im Kurs sind vorwiegend Frauen.|На курсе преимущественно женщины.
wachhalten|Kaffee kann mich wachhalten.|Кофе может не давать мне уснуть.
wandeln|Die Stadt hat sich stark gewandelt.|Город сильно изменился.
weglassen|Diesen Satz kann man weglassen.|Это предложение можно опустить.
wehen|Der Wind weht stark.|Ветер дует сильно.
weitergeben|Bitte die Information weitergeben.|Пожалуйста, передайте информацию дальше.
weitergehen|So kann es nicht weitergehen.|Так не может продолжаться.
werben|Die Firma will für ihr Produkt werben.|Фирма хочет рекламировать свой продукт.
werten|Wie soll man das werten?|Как это расценивать?
zeitigen|Die Reform zeitigt erste Erfolge.|Реформа приносит первые успехи.
zementieren|Das Gesetz kann die Ungleichheit zementieren.|Закон может закрепить неравенство.
zersplittern|Die Partei darf nicht zersplittern.|Партия не должна раздробиться.
zirkulieren|Im Internet zirkulieren viele falsche Nachrichten.|В интернете циркулирует много ложных новостей.
zugehen|Auf der Party ging es lustig zu.|На вечеринке было весело.
zugreifen|Bitte greifen Sie zu!|Пожалуйста, угощайтесь!
zuhören|Hör mir bitte zu!|Послушай меня, пожалуйста!
zuordnen|Ordnen Sie die Wörter den Bildern zu.|Соотнесите слова с картинками.
zurückdrehen|Man kann die Zeit nicht zurückdrehen.|Время нельзя повернуть вспять.
zurückhalten|Ich konnte mein Lachen nicht zurückhalten.|Я не смог сдержать смех.
zusammenführen|Wir wollen die beiden Teams zusammenführen.|Мы хотим объединить обе команды.
zustellen|Der Brief wurde gestern zugestellt.|Письмо доставили вчера.
überblicken|Vom Turm kann man die ganze Stadt überblicken.|С башни видно весь город.
überdehnen|Beim Sport kann man einen Muskel überdehnen.|На тренировке можно потянуть мышцу.
übergehen|Wir können jetzt zum nächsten Punkt übergehen.|Теперь можно перейти к следующему пункту.
überlagern|Die Geräusche überlagern sich.|Звуки накладываются друг на друга.
überlasten|Zu viel Arbeit kann einen Menschen überlasten.|Слишком много работы может перегрузить человека.
überschlafen|Ich möchte das noch einmal überschlafen.|Я хочу ещё раз переспать с этой мыслью.
hüten|Hüte dich vor dem Hund!|Остерегайся собаки!
räumen|Bitte räumen Sie das Zimmer bis zehn Uhr.|Пожалуйста, освободите номер до десяти часов.
stiften|Der Verein will einen Preis stiften.|Клуб хочет учредить премию.
umbauen|Wir wollen die Küche umbauen.|Мы хотим перестроить кухню.
verhalten|Wie soll ich mich verhalten?|Как мне себя вести?
schmelzen|Der Schnee schmilzt.|Снег тает.
befassen|Die Studie befasst sich mit Schlaf.|Исследование занимается сном.
zugutekommen|Das Geld soll den Kindern zugutekommen.|Деньги должны пойти на пользу детям.
aufdecken|Der Journalist hat den Skandal aufgedeckt.|Журналист раскрыл скандал.
beipflichten|Da muss ich dir beipflichten.|Тут я должен с тобой согласиться.
zuteilwerden|Ihm wurde eine große Ehre zuteil.|Ему выпала большая честь.
rücken|Kannst du ein bisschen zur Seite rücken?|Можешь немного подвинуться?
schnellen|Die Preise sind in die Höhe geschnellt.|Цены резко взлетели.
afrikanisch|Ich koche gern afrikanisch.|Я люблю готовить по-африкански.
alarmierend|Die Zahlen sind alarmierend.|Цифры тревожные.
allemal|Das ist allemal besser als nichts.|Это в любом случае лучше, чем ничего.
alltäglich|Stau ist hier alltäglich.|Пробки здесь — обычное дело.
ambitioniert|Der Plan ist sehr ambitioniert.|План очень амбициозный.
amtlich|Das ist jetzt amtlich.|Теперь это официально.
angeblich|Er ist angeblich krank.|Он якобы болен.
antragsberechtigt|Wer ist antragsberechtigt?|Кто имеет право подать заявление?
arbeitsmarktpolitisch|Die Reform ist arbeitsmarktpolitisch wichtig.|Реформа важна с точки зрения политики на рынке труда.
asiatisch|Heute essen wir asiatisch.|Сегодня мы едим азиатскую кухню.
ausnahmsweise|Heute darfst du ausnahmsweise länger spielen.|Сегодня в виде исключения тебе можно поиграть подольше.
autoritär|Der Chef ist sehr autoritär.|Шеф очень авторитарный.
belastbar|Die Daten sind nicht belastbar.|Данные ненадёжны.
beliebig|Sie können die Farbe beliebig wählen.|Вы можете выбрать цвет по желанию.
bildgebend|Bildgebende Verfahren zeigen das Gehirn.|Методы визуализации показывают мозг.
biologisch|Das Gemüse ist biologisch.|Овощи биологические.
britisch|Er spricht britisches Englisch.|Он говорит на британском английском.
bundesweit|Das Ticket gilt bundesweit.|Билет действует по всей стране.
ca|Die Fahrt dauert ca. zwei Stunden.|Поездка длится около двух часов.
daheim|Am Sonntag bleibe ich daheim.|В воскресенье я остаюсь дома.
derzeit|Der Chef ist derzeit im Urlaub.|Шеф сейчас в отпуске.
durchwacht|Nach der durchwachten Nacht war ich müde.|После бессонной ночи я был уставшим.
einst|Hier stand einst eine Burg.|Здесь некогда стоял замок.
erkennbar|Der Fehler ist kaum erkennbar.|Ошибка едва заметна.
erwünscht|Fragen sind ausdrücklich erwünscht.|Вопросы очень приветствуются.
exekutiv|Die Regierung hat die exekutive Macht.|Правительство обладает исполнительной властью.
flächendeckend|Das Netz ist noch nicht flächendeckend.|Сеть пока не повсеместная.
fortgeschritten|Der Kurs ist für Fortgeschrittene.|Курс для продвинутых.
gemäß|Gemäß dem Vertrag zahlen Sie jeden Monat.|Согласно договору вы платите каждый месяц.
generell|Generell bin ich einverstanden.|В целом я согласен.
gestaffelt|Die Preise sind nach Alter gestaffelt.|Цены дифференцированы по возрасту.
grenzüberschreitend|Das ist ein grenzüberschreitendes Problem.|Это трансграничная проблема.
gängig|Das ist eine gängige Meinung.|Это распространённое мнение.
Wiener|Ein Wiener Schnitzel, bitte!|Шницель по-венски, пожалуйста!
notfalls|Notfalls fahren wir mit dem Taxi.|В крайнем случае поедем на такси.
harmlos|Der Hund ist harmlos.|Собака безобидная.
hartnäckig|Die Erkältung ist hartnäckig.|Простуда никак не проходит.
hinweg|Über viele Jahre hinweg war sie Lehrerin.|На протяжении многих лет она была учительницей.
hygienisch|Die Küche ist nicht hygienisch.|Кухня негигиеничная.
icke|„Icke“ sagt man in Berlin für „ich“.|«Icke» в Берлине говорят вместо «ich».
insofern|Insofern hast du recht.|В этом смысле ты прав.
jeweilig|Die Regeln hängen vom jeweiligen Land ab.|Правила зависят от соответствующей страны.
juristisch|Das ist ein juristisches Problem.|Это юридическая проблема.
jährlich|Die Gebühr wird jährlich bezahlt.|Сбор платится ежегодно.
kognitiv|Schlaf ist wichtig für die kognitive Leistung.|Сон важен для когнитивных способностей.
kräftig|Es regnet kräftig.|Идёт сильный дождь.
kund|Der Minister tut seine Meinung kund.|Министр оглашает своё мнение.
lediglich|Das kostet lediglich fünf Euro.|Это стоит всего пять евро.
massiert|Es gab massierte Kritik.|Была массированная критика.
mittlere|Sie ist die mittlere von drei Schwestern.|Она средняя из трёх сестёр.
nachhaltig|Wir wollen nachhaltig leben.|Мы хотим жить экологично.
national|Das ist ein nationaler Feiertag.|Это национальный праздник.
nationalsozialistisch|Das Museum zeigt die nationalsozialistische Zeit.|Музей показывает национал-социалистический период.
organisatorisch|Es gibt noch organisatorische Fragen.|Ещё есть организационные вопросы.
paradox|Das klingt paradox.|Это звучит парадоксально.
plastisch|Das Gehirn ist plastisch.|Мозг пластичен.
politisch|Sie ist politisch aktiv.|Она политически активна.
präfrontal|Der präfrontale Kortex plant unsere Handlungen.|Префронтальная кора планирует наши действия.
prägend|Die Kindheit ist prägend.|Детство формирует личность.
psychologisch|Das ist ein psychologisches Problem.|Это психологическая проблема.
qualitativ|Die Produkte sind qualitativ gut.|Продукты качественные.
rasend|Die Zeit geht rasend schnell vorbei.|Время пролетает бешено быстро.
rechtsverbindlich|Der Vertrag ist rechtsverbindlich.|Договор юридически обязателен.
schwäbisch|Sie spricht schwäbisch.|Она говорит по-швабски.
sechzehnjährig|Die sechzehnjährige Schülerin hat gewonnen.|Шестнадцатилетняя школьница победила.
seuchenhygienisch|Die Maßnahmen sind seuchenhygienisch nötig.|Меры необходимы с эпидемиологической точки зрения.
soweit|Soweit ich weiß, kommt er morgen.|Насколько я знаю, он придёт завтра.
tierwohlgerecht|Der Stall ist tierwohlgerecht gebaut.|Хлев построен с учётом благополучия животных.
umkämpft|Der Markt ist stark umkämpft.|На рынке жёсткая конкуренция.
unbefangen|Kinder fragen ganz unbefangen.|Дети спрашивают совершенно непринуждённо.
ungefährlich|Das Medikament ist ungefährlich.|Лекарство безопасное.
unklar|Die Lage ist noch unklar.|Ситуация пока неясна.
unproblematisch|Die Anmeldung war unproblematisch.|Регистрация прошла без проблем.
unstrittig|Das ist unstrittig.|Это бесспорно.
unveränderlich|Die Regeln sind nicht unveränderlich.|Правила не неизменны.
unvollständig|Ihr Antrag ist unvollständig.|Ваше заявление неполное.
unwirksam|Die Klausel ist unwirksam.|Пункт недействителен.
ursächlich|Der Stress ist ursächlich für die Krankheit.|Стресс — причина болезни.
variabel|Der Preis ist variabel.|Цена переменная.
verantwortungsvoll|Sie hat eine verantwortungsvolle Aufgabe.|У неё ответственная задача.
verteilt|Die Arbeit ist gut verteilt.|Работа хорошо распределена.
verwirrend|Die Regeln sind verwirrend.|Правила запутанные.
visuell|Ich lerne visuell.|Я учусь визуально.
vorzeitig|Er hat den Vertrag vorzeitig gekündigt.|Он досрочно расторг договор.
wechselnd|Das Wetter ist morgen wechselnd.|Погода завтра переменчивая.
wienerisch|Er spricht wienerisch.|Он говорит по-венски.
zehntausend|Zehntausend Menschen kamen zum Konzert.|На концерт пришли десять тысяч человек.
zinsgünstig|Die Bank bietet einen zinsgünstigen Kredit.|Банк предлагает кредит под низкий процент.
zuagrast|In Bayern gilt er immer noch als zuagrast.|В Баварии он всё ещё считается приезжим.
zweistündig|Es gibt eine zweistündige Pause.|Будет двухчасовой перерыв.
ökologisch|Wir kaufen ökologisch.|Мы покупаем экологичные продукты.
überdurchschnittlich|Ihre Noten sind überdurchschnittlich.|Её оценки выше среднего.
überflüssig|Das ist völlig überflüssig.|Это совершенно лишнее.
überwiegend|Das Wetter ist überwiegend sonnig.|Погода преимущественно солнечная.
grippal|Er hat einen grippalen Infekt.|У него гриппозная инфекция.
plump|Das war ein plumper Versuch.|Это была топорная попытка.
riskant|Das ist zu riskant.|Это слишком рискованно.
mühelos|Sie spricht mühelos Deutsch.|Она без усилий говорит по-немецки.
mitenand|In der Schweiz sagt man „mitenand“ für „miteinander“.|В Швейцарии говорят «mitenand» вместо «miteinander».
abgesagt|Das Konzert ist abgesagt.|Концерт отменён.
abgewogen|Ihre Meinung ist gut abgewogen.|Её мнение хорошо взвешено.
abstrakt|Das ist mir zu abstrakt.|Для меня это слишком абстрактно.
absurd|Die Idee ist absurd.|Идея абсурдная.
akzentfrei|Sie spricht akzentfrei Deutsch.|Она говорит по-немецки без акцента.
alljährlich|Das Fest findet alljährlich statt.|Праздник проходит ежегодно.
allmählich|Es wird allmählich dunkel.|Постепенно темнеет.
alltagstauglich|Die Schuhe sind alltagstauglich.|Обувь подходит на каждый день.
allwissend|Ich bin nicht allwissend.|Я не всезнающий.
altertümlich|Das Wort klingt altertümlich.|Слово звучит архаично.
amerikanisch|Sie spricht amerikanisch.|Она говорит с американским произношением.
anerkannt|Der Abschluss ist in Deutschland anerkannt.|Диплом признан в Германии.
angehend|Der Kurs ist für angehende Lehrer.|Курс для будущих учителей.
anhaltend|Die Hitze ist anhaltend.|Жара не спадает.
anregend|Das Gespräch war sehr anregend.|Разговор был очень интересным.
anschaulich|Die Lehrerin erklärt sehr anschaulich.|Учительница объясняет очень наглядно.
anspruchsvoll|Der Job ist anspruchsvoll.|Работа требовательная.
ausgeprägt|Sie hat einen ausgeprägten Sinn für Humor.|У неё ярко выраженное чувство юмора.
auswendig|Ich kenne das Gedicht auswendig.|Я знаю стихотворение наизусть.
außergewöhnlich|Ihr Talent ist außergewöhnlich.|Её талант исключительный.
bedauerlicherweise|Bedauerlicherweise kann ich nicht kommen.|К сожалению, я не могу прийти.
bedenklich|Die Entwicklung ist bedenklich.|Развитие вызывает опасения.
begrifflich|Der Unterschied ist rein begrifflich.|Разница чисто понятийная.
begründet|Die Kritik ist begründet.|Критика обоснованна.
behutsam|Sie geht behutsam mit dem Baby um.|Она бережно обращается с малышом.
bekanntlich|Bekanntlich ist Zeit Geld.|Как известно, время — деньги.
belesen|Er ist sehr belesen.|Он очень начитан.
benachbart|Die beiden Dörfer sind benachbart.|Эти две деревни соседние.
besondere|Das Besondere an der Stadt ist der Fluss.|Особенность этого города — река.
bestenfalls|Bestenfalls sind wir um acht fertig.|В лучшем случае мы закончим в восемь.
betagt|Meine Großmutter ist schon betagt.|Моя бабушка уже в преклонном возрасте.
bundesdeutsch|Das Wort ist typisch bundesdeutsch.|Это слово типично для немецкого в Германии.
dahinter|Was steckt dahinter?|Что за этим стоит?
dahinterliegend|Die dahinterliegende Idee ist gut.|Стоящая за этим идея хорошая.
damalig|Der damalige Chef war sehr streng.|Тогдашний шеф был очень строгим.
daraufhin|Daraufhin hat er gekündigt.|После этого он уволился.
darunter|Es kamen viele Gäste, darunter auch Kinder.|Пришло много гостей, среди них и дети.
dazugehörig|Das Handy und das dazugehörige Kabel liegen hier.|Телефон и кабель к нему лежат здесь.
demnach|Demnach ist er unschuldig.|Следовательно, он невиновен.
demokratisch|Die Wahl war demokratisch.|Выборы были демократическими.
denkbar|Das ist durchaus denkbar.|Это вполне возможно.
derart|Ich war derart müde, dass ich sofort schlafen ging.|Я так устал, что сразу пошёл спать.
deutschsprachig|Die Schweiz ist teilweise deutschsprachig.|Швейцария частично немецкоязычная.
dreitausend|Die Stadt hat dreitausend Einwohner.|В городе три тысячи жителей.
drittens|Drittens ist es zu teuer.|В-третьих, это слишком дорого.
durchschaut|Sein Plan ist durchschaut.|Его план разгадан.
ehrgeizig|Sie ist sehr ehrgeizig.|Она очень честолюбива.
einander|Die beiden helfen einander.|Они помогают друг другу.
eindrucksvoll|Die Aussicht ist eindrucksvoll.|Вид впечатляет.
einfühlsam|Die Ärztin ist sehr einfühlsam.|Врач очень чуткая.
eingebürgert|Das Wort hat sich eingebürgert.|Слово прижилось.
eingezogen|Sein Führerschein wurde eingezogen.|У него изъяли права.
einzig|Das ist die einzige Lösung.|Это единственное решение.
empfindlich|Meine Haut ist empfindlich.|У меня чувствительная кожа.
entführt|Das Flugzeug wurde entführt.|Самолёт был угнан.
entlastend|Die Aussage war entlastend.|Показание было оправдывающим.
entsprechend|Er hat sich entsprechend verhalten.|Он вёл себя соответственно.
erfunden|Die Geschichte ist erfunden.|История выдуманная.
ergänzend|Ergänzend möchte ich etwas sagen.|В дополнение я хочу кое-что сказать.
ermutigend|Die ersten Ergebnisse sind ermutigend.|Первые результаты обнадёживают.
erstbeste|Nimm nicht das erstbeste Angebot!|Не бери первое попавшееся предложение!
erstens|Erstens habe ich keine Zeit.|Во-первых, у меня нет времени.
erwidert|„Nein“, erwidert sie.|«Нет», — возражает она.
erzählend|Der Text ist erzählend.|Текст повествовательный.
experimentell|Die Methode ist noch experimentell.|Метод пока экспериментальный.
fairerweise|Fairerweise muss man sagen, dass er viel arbeitet.|Справедливости ради нужно сказать, что он много работает.
feierlich|Die Stimmung war feierlich.|Настроение было торжественным.
fein|Das Mehl ist sehr fein.|Мука очень тонкого помола.
finanzstark|Die Firma ist finanzstark.|Фирма финансово сильная.
fraglich|Es ist fraglich, ob er kommt.|Сомнительно, что он придёт.
freigeschaltet|Ihr Konto ist jetzt freigeschaltet.|Ваш аккаунт теперь активирован.
frühmorgens|Frühmorgens gehe ich joggen.|Рано утром я бегаю.
fünfeinhalb|Die Fahrt dauert fünfeinhalb Stunden.|Поездка длится пять с половиной часов.
fünftens|Fünftens fehlt uns das Geld.|В-пятых, нам не хватает денег.
geballt|Hier gibt es geballtes Wissen.|Здесь сконцентрированы знания.
gedanklich|Gedanklich bin ich schon im Urlaub.|Мысленно я уже в отпуске.
geduldig|Die Lehrerin ist sehr geduldig.|Учительница очень терпеливая.
geformt|Das Brot ist rund geformt.|Хлеб круглой формы.
gefühlt|Gefühlt war es eine Stunde.|По ощущениям прошёл час.
gegenseitig|Wir helfen uns gegenseitig.|Мы помогаем друг другу.
gelassen|Sie bleibt immer gelassen.|Она всегда остаётся спокойной.
gelebt|Hier wird Respekt gelebt.|Здесь уважение — на практике.
gelegentlich|Gelegentlich trinke ich Wein.|Иногда я пью вино.
geläufig|Das Wort ist mir nicht geläufig.|Это слово мне незнакомо.
gemeinnützig|Der Verein ist gemeinnützig.|Клуб некоммерческий.
genügend|Wir haben genügend Zeit.|У нас достаточно времени.
geopolitisch|Die Lage ist geopolitisch schwierig.|Ситуация геополитически сложная.
gequält|Er lächelt gequält.|Он вымученно улыбается.
geregelt|Ihr Alltag ist geregelt.|Её быт упорядочен.
gereizt|Er ist heute gereizt.|Он сегодня раздражён.
geringfügig|Der Preis ist geringfügig gestiegen.|Цена незначительно выросла.
geschädigt|Das Auto ist geschädigt.|Машина повреждена.
gestört|Die Verbindung ist gestört.|Связь нарушена.
getrost|Du kannst getrost Nein sagen.|Ты можешь смело сказать «нет».
gewachsen|Der Aufgabe bin ich gewachsen.|Я справлюсь с этой задачей.
gewichtig|Das ist ein gewichtiges Argument.|Это весомый аргумент.
gewiss|Das ist gewiss richtig.|Это, безусловно, верно.
gewissenhaft|Sie arbeitet sehr gewissenhaft.|Она работает очень добросовестно.
gleichermaßen|Das gilt für alle gleichermaßen.|Это касается всех в равной мере.
gleichgültig|Das ist mir gleichgültig.|Мне это безразлично.
grob|Das ist nur grob geschätzt.|Это лишь грубая оценка.
großzügig|Er ist sehr großzügig.|Он очень щедрый.
gänzlich|Das ist gänzlich falsch.|Это совершенно неверно.
heftig|Es regnet heftig.|Идёт сильный дождь.
heikel|Das Thema ist heikel.|Тема щекотливая.
heroisch|Seine Tat war heroisch.|Его поступок был героическим.
hinnehmbar|Das ist nicht hinnehmbar.|Это неприемлемо.
hinreichend|Die Beweise sind nicht hinreichend.|Доказательств недостаточно.
hitzebedingt|Die Schule schließt hitzebedingt früher.|Школа закрывается раньше из-за жары.
hochgebildet|Sie ist hochgebildet.|Она высокообразованная.
hochgerüstet|Das Labor ist technisch hochgerüstet.|Лаборатория технически отлично оснащена.
händeringend|Die Firma sucht händeringend Mitarbeiter.|Фирма отчаянно ищет сотрудников.
inner|Ich habe eine innere Stimme.|У меня есть внутренний голос.
insbesondere|Insbesondere Kinder sind gefährdet.|Особенно в опасности дети.
instinktiv|Sie hat instinktiv richtig reagiert.|Она инстинктивно отреагировала правильно.
irgend|Wenn irgend möglich, komme ich.|Если хоть как-то будет возможно, я приду.
irgendwie|Irgendwie schaffen wir das.|Как-нибудь мы справимся.
irgendwo|Mein Schlüssel muss irgendwo sein.|Мой ключ должен быть где-то здесь.
ironischerweise|Ironischerweise kam der Arzt zu spät.|По иронии судьбы врач опоздал.
italienisch|Wir gehen italienisch essen.|Мы идём есть в итальянский ресторан.
jener|Jener Tag war besonders schön.|Тот день был особенно прекрасным.
kanadisch|Ihr Pass ist kanadisch.|Её паспорт канадский.
keineswegs|Das ist keineswegs sicher.|Это ни в коем случае не точно.
kindlich|Ihre Freude ist kindlich.|Её радость детская.
klassisch|Ich höre gern klassische Musik.|Я люблю слушать классическую музыку.
knallhart|Der Chef ist knallhart.|Шеф очень жёсткий.
kommunistisch|Das Land war früher kommunistisch.|Страна раньше была коммунистической.
kompatibel|Das Kabel ist nicht kompatibel.|Кабель несовместим.
kompetent|Die Beratung war sehr kompetent.|Консультация была очень компетентной.
kontinuierlich|Die Preise steigen kontinuierlich.|Цены непрерывно растут.
koreanisch|Ich esse gern koreanisch.|Я люблю корейскую кухню.
kosteninduziert|Die Inflation ist kosteninduziert.|Инфляция вызвана издержками.
kostspielig|Das Hobby ist kostspielig.|Это хобби дорогостоящее.
kulinarisch|Die Stadt ist kulinarisch interessant.|Город интересен с кулинарной точки зрения.
lebendig|Die Altstadt ist sehr lebendig.|Старый город очень живой.
lebensfremd|Die Regel ist lebensfremd.|Это правило оторвано от жизни.
legal|Ist das legal?|Это законно?
literarisch|Sie ist literarisch sehr aktiv.|Она очень активна в литературе.
logisch-argumentierend|Der Text ist logisch-argumentierend.|Текст логико-аргументирующий.
lächerlich|Das ist lächerlich.|Это смешно.
ländlich|Sie wohnt in einer ländlichen Gegend.|Она живёт в сельской местности.
lückenlos|Der Lebenslauf muss lückenlos sein.|Резюме должно быть без пробелов.
mancher|Mancher Student arbeitet neben dem Studium.|Некоторые студенты работают во время учёбы.
massiv|Die Probleme sind massiv.|Проблемы серьёзные.
maßlos|Er ist maßlos enttäuscht.|Он безмерно разочарован.
mehrfach|Ich habe mehrfach angerufen.|Я звонил несколько раз.
merklich|Es ist merklich kälter geworden.|Стало заметно холоднее.
metaphysisch|Die Frage ist metaphysisch.|Вопрос метафизический.
mithilfe|Mithilfe einer App lerne ich Wörter.|С помощью приложения я учу слова.
mitleidig|Sie sieht ihn mitleidig an.|Она смотрит на него с сочувствием.
mittelständisch|Der Betrieb ist mittelständisch.|Предприятие относится к среднему бизнесу.
mitunter|Mitunter ist das schwierig.|Порой это сложно.
monatelang|Er war monatelang krank.|Он болел много месяцев.
moralisch|Das ist moralisch falsch.|Это морально неправильно.
möglicherweise|Möglicherweise regnet es morgen.|Возможно, завтра будет дождь.
möglichst|Kommen Sie möglichst früh.|Приходите по возможности рано.
mühsam|Die Arbeit ist mühsam.|Работа кропотливая.
nachfrageinduziert|Die Inflation ist nachfrageinduziert.|Инфляция вызвана спросом.
nachträglich|Alles Gute nachträglich zum Geburtstag!|Запоздалые поздравления с днём рождения!
naheliegend|Die Lösung ist naheliegend.|Решение очевидное.
naturgemäß|Naturgemäß ist das schwierig.|Естественно, это сложно.
naturnah|Der Garten ist naturnah gestaltet.|Сад оформлен близко к природе.
nennenswert|Die Probleme waren nicht nennenswert.|Проблемы не стоили упоминания.
neuartig|Das ist eine neuartige Methode.|Это новаторский метод.
neunzehnte|Das Haus stammt aus dem neunzehnten Jahrhundert.|Дом относится к девятнадцатому веку.
neurobiologisch|Das ist neurobiologisch interessant.|Это интересно с нейробиологической точки зрения.
niedergelegt|Die Regeln sind im Gesetz niedergelegt.|Правила зафиксированы в законе.
normativ|Das ist eine normative Frage.|Это нормативный вопрос.
näher|Können Sie das näher erklären?|Можете объяснить подробнее?
pathologisch|Das ist schon pathologisch.|Это уже патология.
produktiv|Heute war ich sehr produktiv.|Сегодня я был очень продуктивным.
präzis|Bitte antworten Sie präzis.|Пожалуйста, отвечайте точно.
psychisch|Stress ist eine psychische Belastung.|Стресс — психическая нагрузка.
rau|Das Klima hier ist rau.|Климат здесь суровый.
reflexhaft|Er hat reflexhaft Nein gesagt.|Он рефлекторно сказал «нет».
reiflich|Nach reiflicher Überlegung sage ich ja.|После тщательного размышления я говорю «да».
ruhiggestellt|Der Arm muss ruhiggestellt werden.|Руку нужно обездвижить.
rätselhaft|Das ist mir rätselhaft.|Это для меня загадка.
räumlich|Wir sind räumlich getrennt.|Мы разделены расстоянием.
sachbezogen|Bitte bleiben Sie sachbezogen.|Пожалуйста, говорите по существу.
schattig|Hier ist es schön schattig.|Здесь приятно тенисто.
schlafend|Das schlafende Kind ist süß.|Спящий ребёнок милый.
schonend|Das Gemüse wird schonend gekocht.|Овощи готовят щадящим способом.
schroff|Seine Antwort war schroff.|Его ответ был резким.
schuldhaft|Er hat schuldhaft gehandelt.|Он действовал виновно.
schutzlos|Die Tiere sind schutzlos.|Животные беззащитны.
schwerlich|Das wird schwerlich klappen.|Это вряд ли получится.
sechshundertseitig|Sie hat einen sechshundertseitigen Roman geschrieben.|Она написала роман на шестьсот страниц.
sechstens|Sechstens ist das Wetter schlecht.|В-шестых, погода плохая.
sechzigmal|Ich habe das sechzigmal geübt.|Я тренировал это шестьдесят раз.
seither|Seither wohnt sie in Berlin.|С тех пор она живёт в Берлине.
sensibel|Das Thema ist sensibel.|Тема деликатная.
servus|Servus, wie geht's?|Привет, как дела?
sklavisch|Er folgt den Regeln sklavisch.|Он рабски следует правилам.
somit|Somit ist alles klar.|Таким образом, всё ясно.
souverän|Sie hat die Prüfung souverän bestanden.|Она уверенно сдала экзамен.
sparsam|Wir müssen sparsam sein.|Нам нужно быть экономными.
spektakulär|Die Aussicht ist spektakulär.|Вид потрясающий.
sperrig|Der Schrank ist sperrig.|Шкаф громоздкий.
spöttisch|Er lächelt spöttisch.|Он насмешливо улыбается.
spürbar|Die Preise sind spürbar gestiegen.|Цены ощутимо выросли.
strikt|Rauchen ist strikt verboten.|Курение строго запрещено.
sträflich|Das ist sträflich dumm.|Это непростительно глупо.
tiefgehend|Das Gespräch war tiefgehend.|Разговор был глубоким.
umfangreich|Die Arbeit ist sehr umfangreich.|Работа очень обширная.
umfassend|Wir informieren Sie umfassend.|Мы информируем вас всесторонне.
umrissen|Die Aufgabe ist klar umrissen.|Задача чётко очерчена.
unausgesprochen|Die Regel bleibt unausgesprochen.|Правило остаётся невысказанным.
unberechtigt|Die Kritik ist unberechtigt.|Критика необоснованна.
unbeschadet|Alle sind unbeschadet nach Hause gekommen.|Все невредимыми вернулись домой.
unbewusst|Das passiert oft unbewusst.|Это часто происходит неосознанно.
undemokratisch|Die Entscheidung war undemokratisch.|Решение было недемократичным.
uneinig|Die Parteien sind sich uneinig.|Партии не согласны друг с другом.
unempfindlich|Der Stoff ist unempfindlich.|Ткань неприхотливая.
unerheblich|Der Unterschied ist unerheblich.|Разница несущественна.
unerschöpflich|Ihre Energie ist unerschöpflich.|Её энергия неисчерпаема.
unfrei|Ohne Geld fühlt man sich unfrei.|Без денег чувствуешь себя несвободным.
ungenau|Die Angaben sind ungenau.|Данные неточные.
ungenutzt|Viele Räume bleiben ungenutzt.|Многие помещения остаются неиспользованными.
ungeschrieben|Diese Regel ist ungeschrieben.|Это правило неписаное.
unhöflich|Das war sehr unhöflich.|Это было очень невежливо.
unkompliziert|Die Anmeldung ist unkompliziert.|Регистрация несложная.
unmittelbar|Die Haltestelle ist unmittelbar vor dem Haus.|Остановка прямо перед домом.
unrealistisch|Der Plan ist unrealistisch.|План нереалистичный.
unschuldig|Der Angeklagte ist unschuldig.|Обвиняемый невиновен.
untereinander|Die Kinder teilen das Essen untereinander.|Дети делят еду между собой.
unterschätzend|Er spricht unterschätzend über die Gefahr.|Он говорит об опасности, недооценивая её.
untrennbar|Sprache und Kultur sind untrennbar.|Язык и культура неотделимы.
unumstritten|Ihr Talent ist unumstritten.|Её талант бесспорен.
unverhohlen|Er zeigt unverhohlen seine Freude.|Он не скрывает радости.
unverkennbar|Ihr Akzent ist unverkennbar.|Её акцент невозможно спутать.
unverständlich|Der Brief ist unverständlich.|Письмо непонятное.
unverzüglich|Bitte melden Sie sich unverzüglich.|Пожалуйста, свяжитесь незамедлительно.
unzählig|Es gibt unzählige Möglichkeiten.|Есть бесчисленные возможности.
verbracht|Wir haben den Abend zu Hause verbracht.|Мы провели вечер дома.
verdienend|Gut verdienend ist er nicht.|Хорошо зарабатывающим его не назовёшь.
verfassunggebend|Die Versammlung ist verfassunggebend.|Это собрание учредительное.
verfassungsfeindlich|Die Gruppe gilt als verfassungsfeindlich.|Группа считается антиконституционной.
verfassungswidrig|Das Gesetz ist verfassungswidrig.|Закон неконституционный.
vergleichsweise|Die Wohnung ist vergleichsweise billig.|Квартира сравнительно дешёвая.
verlängert|Die Frist wurde verlängert.|Срок продлили.
vernommen|Der Zeuge wurde vernommen.|Свидетеля допросили.
verschleiert|Die Kosten sind verschleiert.|Расходы завуалированы.
verstummt|Die Musik ist verstummt.|Музыка смолкла.
verwundbar|Jeder Mensch ist verwundbar.|Каждый человек уязвим.
vielbeachtet|Das Buch war vielbeachtet.|Книга широко обсуждалась.
vielerorts|Vielerorts gibt es Schnee.|Во многих местах лежит снег.
vielfältig|Das Angebot ist vielfältig.|Предложение разнообразное.
vierbeinig|Mein bester Freund ist vierbeinig.|Мой лучший друг — четвероногий.
viertens|Viertens ist es zu spät.|В-четвёртых, уже слишком поздно.
vollwertig|Das ist eine vollwertige Mahlzeit.|Это полноценный приём пищи.
vorgesehen|Das ist so nicht vorgesehen.|Так это не предусмотрено.
vorhanden|Sind noch Plätze vorhanden?|Ещё есть места?
vorschnell|Das Urteil war vorschnell.|Суждение было поспешным.
vorsorglich|Vorsorglich nehme ich einen Schirm mit.|На всякий случай я беру зонт.
wasserdicht|Die Uhr ist wasserdicht.|Часы водонепроницаемые.
wechselseitig|Die Abhängigkeit ist wechselseitig.|Зависимость взаимная.
wehrhaft|Die Demokratie muss wehrhaft sein.|Демократия должна уметь защищаться.
Weimarer|Die Weimarer Republik dauerte von 1919 bis 1933.|Веймарская республика существовала с 1919 по 1933 год.
weitaus|Das ist weitaus besser.|Это гораздо лучше.
weitreichend|Die Entscheidung hat weitreichende Folgen.|Решение имеет далеко идущие последствия.
weltweit|Das Produkt wird weltweit verkauft.|Продукт продаётся по всему миру.
wenngleich|Er kam, wenngleich er krank war.|Он пришёл, хотя был болен.
wiederholt|Ich habe ihn wiederholt gewarnt.|Я неоднократно его предупреждал.
wiederum|Das wiederum ist ein anderes Problem.|Это, в свою очередь, другая проблема.
willkürlich|Die Auswahl war willkürlich.|Выбор был произвольным.
wochenlang|Es hat wochenlang geregnet.|Неделями шёл дождь.
wohltuend|Die Ruhe ist wohltuend.|Тишина благотворна.
wolfssicher|Der Zaun ist wolfssicher.|Забор защищён от волков.
wonach|Es gibt eine Regel, wonach Rauchen verboten ist.|Есть правило, согласно которому курить запрещено.
zeitweise|Zeitweise regnet es.|Временами идёт дождь.
zirkuliert|Im Netz zirkuliert ein falsches Foto.|В сети циркулирует фальшивое фото.
zugegebenermaßen|Zugegebenermaßen war das mein Fehler.|Надо признать, это была моя ошибка.
zumal|Ich bleibe zu Hause, zumal es regnet.|Я останусь дома, тем более что идёт дождь.
zurückhaltend|Sie ist eher zurückhaltend.|Она скорее сдержанная.
zusehends|Es wird zusehends dunkel.|На глазах темнеет.
zwangsläufig|Das führt zwangsläufig zu Streit.|Это неизбежно приводит к ссоре.
zweitens|Zweitens ist es zu weit.|Во-вторых, это слишком далеко.
zögerlich|Die Antwort kam zögerlich.|Ответ прозвучал нерешительно.
überdies|Überdies ist das Hotel teuer.|Кроме того, отель дорогой.
übergreifend|Das ist ein übergreifendes Thema.|Это сквозная тема.
überlang|Der Film ist überlang.|Фильм слишком длинный.
überregional|Die Zeitung erscheint überregional.|Газета выходит за пределами региона.
überzufällig|Das Ergebnis ist überzufällig.|Результат неслучаен.
umgehend|Wir antworten umgehend.|Мы ответим незамедлительно.
selbe|Wir wohnen im selben Haus.|Мы живём в одном и том же доме.
eigens|Das Kleid wurde eigens für sie gemacht.|Платье сшили специально для неё.
aufs|Ich freue mich aufs Wochenende.|Я жду выходных.
durchschlagend|Das war ein durchschlagender Erfolg.|Это был оглушительный успех.
hervor|Aus dem Text geht klar hervor, wer recht hat.|Из текста ясно следует, кто прав.
drastisch|Die Preise sind drastisch gestiegen.|Цены резко выросли.
ferner|Ferner brauchen wir mehr Zeit.|Кроме того, нам нужно больше времени.
unterm|Die Katze schläft unterm Tisch.|Кошка спит под столом.
zehnte|Heute ist der zehnte Mai.|Сегодня десятое мая.
`);
