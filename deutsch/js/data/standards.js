/* =====================================================================
   KLAR — реестр официальных требований по уровням (что должно быть пройдено).
   Источники:
   A1 — Goethe-Zertifikat A1 (Start Deutsch 1 / Fit in Deutsch 1): Prüfungsziele, Testbeschreibung, Inventare; Wortliste.
   A2 — Goethe-Zertifikat A2 (Start Deutsch 2): Prüfungsziele, Testbeschreibung, Inventare; Wortliste.
   B1 — Deutsch-Test für Zuwanderer (A2–B1), Prüfungshandbuch, Kap. 8 «Sprachliche Inventare»; Goethe-Zertifikat B1 Wortliste.
   B2 — Goethe-Zertifikat B2: Prüfungsziele, Testbeschreibung (Kann-Beschreibungen, Textsorten); TestDaF.
   C1 — Goethe-Zertifikat C1: Prüfungsziele, Testbeschreibung (официальных перечней грамматики и слов нет); TestDaF.
   Строка: ключ | категория | пункт (нем.) | по-русски | чем закрыто
   Категории: gr грамматика · sh речевые действия · th темы · kl/kh/ks/km навыки (Lesen/Hören/Schreiben/mündlich)
              tl/th2/ts тексты для чтения/слушания/письма
   «Чем закрыто»: g:id — грамматика (с уроком и заданиями); урок:"фраза" — фраза есть в уроке;
              r:id — текст для чтения; task:урок.n — задание урока; tdf:часть — тренажёр TestDaF. Пусто = пробел.
   ===================================================================== */
const STD = {};
function STDL(lv, src, text) {
  STD[lv] = { src, items: text.trim().split('\n').filter(l => l.trim() && !l.trim().startsWith('#')).map(l => {
    const [key, cat, de, ru, refs = ''] = l.split('|').map(x => x.trim());
    return { key, cat, de, ru, refs: refs ? refs.split(/\s*,\s*(?=(?:[^"]*"[^"]*")*[^"]*$)/).filter(Boolean) : [] };
  }) };
}
function STDX(lv, src, text) { // добавочный источник: пункты дописываются к реестру уровня
  const add = { items: [] }; const keep = STD[lv]; STDL(lv, src, text); add.items = STD[lv].items;
  STD[lv] = keep ? { src: keep.src + ' + ' + src, items: [...keep.items, ...add.items] } : STD[lv];
}
const STD_CAT = { gr: 'Грамматика', sh: 'Речевые действия', th: 'Темы', kl: 'Навыки: чтение', kh: 'Навыки: слушание', ks: 'Навыки: письмо', km: 'Навыки: говорение', tl: 'Тексты: читать', tt: 'Тексты: слушать', ts: 'Тексты: писать' };

STDL('A1', 'Goethe-Zertifikat A1 · Start Deutsch 1 / Fit in Deutsch 1 — Prüfungsziele, Inventare', `
# --- Grammatik (Inventar A1) ---
a1g1|gr|Präsens aller Verben der Wortliste|Настоящее время всех глаголов|g:praesens, g:sein-haben
a1g2|gr|Präteritum haben/sein (ausgewählte Formen)|Прошедшее haben/sein: hatte, war|g:praet-sein
a1g3|gr|Konjunktiv II: möchte|Вежливое «хотел бы»: möchte|g:moechte
a1g4|gr|Imperativ du/ihr (Sie)|Повелительное наклонение|g:imperativ
a1g5|gr|Modalverben Präsens: können, wollen, müssen, möchten|Модальные глаголы|g:modal
a1g6|gr|Verben mit trennbarem Präfix|Глаголы с отделяемой приставкой|g:trennbar
a1g7|gr|Genus der/die/das|Род существительных|g:artikel, g:genus-intro
a1g8|gr|Singular/Plural|Множественное число|g:plural
a1g9|gr|Kasus: Nominativ, Akkusativ|Именительный и винительный падеж|g:akkusativ
a1g10|gr|Dativ (danken, helfen, geben, es geht, schenken, zeigen)|Дательный падеж при частых глаголах|g:dativ
a1g11|gr|Genitiv bei Eigennamen (Gerdas)|Притяжательная форма имён|g:genitiv-namen
a1g12|gr|Artikel definit/indefinit, Nullartikel|Определённый, неопределённый, нулевой артикль|g:artikel
a1g13|gr|Demonstrativ dieser/diese/dieses|Указательное dieser|g:demonstrativ
a1g14|gr|Possessiv mein, dein, sein, ihr, Ihr, unser|Притяжательные местоимения|g:possessiv
a1g15|gr|Negation kein/nicht|Отрицание kein / nicht|g:negation
a1g16|gr|Indefinitpronomen man, etwas, nichts, mehr, alles|man, etwas, nichts, alles|g:man-etwas
a1g17|gr|Personalpronomen Nom./Akk./Dat.|Личные местоимения в падежах|g:pronomen
a1g18|gr|Reziprokpronomen sich/uns (Wir sehen uns)|Взаимные местоимения|g:reziprok
a1g19|gr|Fragepronomen wer, was, mit wem|Вопросительные слова|g:fragen
a1g20|gr|Adjektiv prädikativ und adverbial|Прилагательное после sein и как наречие|g:adj-praed
a1g21|gr|Komparation gern/lieber|Степени: gern – lieber|g:adj-praed, a1-5:"lieber"
a1g22|gr|Präpositionen temporal: an, bis, in, nach, um, von…bis, vor, zu|Предлоги времени|g:praep-zeit
a1g23|gr|Präpositionen lokal: an, auf, aus, bei, in, nach, von…nach, zu|Предлоги места|g:praep-ort
a1g24|gr|Präpositionen modal: für, mit, ohne|Предлоги для, с, без|g:praep-modal
a1g25|gr|Verbzweitstellung|Глагол на втором месте|g:verbzweit
a1g26|gr|Verbergänzungen (Nom., Akk., Dat., lokal, qualitativ)|Дополнения глагола|g:akkusativ, g:dativ
a1g27|gr|Satzklammer|Рамочная конструкция|g:satzklammer
a1g28|gr|Fragesatz: Entscheidungs- und Ergänzungsfrage|Вопросы с вопросительным словом и без|g:fragen
a1g29|gr|Satzverbindungen und, oder, aber, deshalb, dann|Союзы und, oder, aber, deshalb, dann|g:konnektoren
a1g30|gr|Wortbildung: -er, -ung, -in; un-, -los|Словообразование A1|g:wortbildung-a1
a1g31|gr|Zahlen, Uhrzeit, Datum (Ordinalzahlen)|Числа, время, даты|g:zahlen, g:zeit, g:ordinal
# --- Sprachhandlungen ---
a1s1|sh|benennen, identifizieren (Wer/Was ist das?)|называть: «Кто/что это?»|a0-5:"Das ist der Tisch"
a1s2|sh|beschreiben|описывать|a1-2:"Der Balkon ist klein"
a1s3|sh|berichten (Ich war im Sommer in …)|рассказывать о прошлом|a1-10:"Ich war in Italien"
a1s4|sh|Mitteilung/Ankündigung|сообщать, анонсировать|a1-14:"ich ziehe am Samstag um"
a1s5|sh|Wissen/Unwissen|знаю / не знаю|a1-7:"das weiß ich nicht"
a1s6|sh|Zweck angeben (für)|назначение: «это для…»|a1-12:"ein Geschenk für meine Mutter"
a1s7|sh|Zufriedenheit/Unzufriedenheit|доволен / недоволен|a1-10:"Das Wetter war super"
a1s8|sh|Gefallen/Missfallen|нравится / не нравится|a1-12:"Der Tarif gefällt ihm"
a1s9|sh|Interesse, Vorlieben (gern, lieber)|интересы и предпочтения|a1-6:"was machst du gern"
a1s10|sh|Zustimmung/Ablehnung|согласие / несогласие|a1-6:"Gute Idee"
a1s11|sh|Wunsch (möchte, will)|желание|a1-4:"Ich möchte einen Kaffee"
a1s12|sh|Wichtigkeit|важность|a1-11:"sehr wichtig"
a1s13|sh|Beschwerde (Das ist zu teuer)|жалоба|a1-12:"zu teuer"
a1s14|sh|Begründung (deshalb, denn)|обоснование|a1-11:"denn ich möchte hier arbeiten"
a1s15|sh|Freude/Bedauern (leider, schade)|радость / сожаление|a1-6:"muss ich leider arbeiten"
a1s16|sh|Schmerz (Mein Kopf tut weh)|боль|a1-9:"tut mir weh"
a1s17|sh|Mitgefühl, gute Wünsche (Gute Besserung)|сочувствие, пожелания|a1-9:"Gute Besserung"
a1s18|sh|Hoffnung, Sorge|надежда, беспокойство|a1-9:"Hoffentlich", a1-9:"Ich habe Angst"
a1s19|sh|Bitte/Aufforderung|просьба, требование|a1-9:"Bring mir bitte"
a1s20|sh|Hilfe anbieten/annehmen|предложить помощь|a1-9:"Kann ich dir helfen"
a1s21|sh|Erlaubnis/Verbot|разрешение / запрет|a1-8:"Kann ich hier parken"
a1s22|sh|Rat/Empfehlung|совет|a1-7:"fahren Sie nicht mit dem Taxi"
a1s23|sh|Vorschlag, Einladung, Verabredung|предложение, приглашение, договорённость|a1-6:"Kommst du mit", a1-6:"Wann treffen wir uns"
a1s24|sh|Kontakt aufnehmen, ansprechen (Entschuldigung, …)|обратиться к незнакомому|a1-7:"Entschuldigung, wie komme ich"
a1s25|sh|grüßen, sich verabschieden|приветствие и прощание|a0-2:"Guten Morgen", a0-2:"Auf Wiedersehen"
a1s26|sh|sich/jemanden vorstellen|представиться и представить|a0-2:"Ich heiße", a1-1:"Er heißt Tom"
a1s27|sh|über das Befinden sprechen|«Как дела?»|a0-2:"Wie geht’s dir"
a1s28|sh|Dank|благодарность|a0-1:"danke schön"
a1s29|sh|Entschuldigung|извинение|a1-6:"Das tut mir leid"
a1s30|sh|Kompliment|комплимент|a1-5:"steht dir gut"
a1s31|sh|nachfragen, buchstabieren (Wie bitte?)|переспросить, продиктовать по буквам|a0-1:"Wie bitte? Buchstabieren Sie"
# --- Themen (Wortliste A1) ---
a1t1|th|Person: Name, Adresse, Alter, Herkunft, Familie|Личные данные, семья|l:a1-1, l:a0-2
a1t2|th|Wohnen: Wohnung, Räume, Möbel, Miete|Жильё|l:a1-2
a1t3|th|Tagesablauf|Распорядок дня|l:a1-3
a1t4|th|Essen und Trinken|Еда и напитки|l:a1-4
a1t5|th|Einkaufen, Kleidung, Preise|Покупки|l:a1-5
a1t6|th|Freizeit, Hobbys|Досуг|l:a1-6
a1t7|th|Stadt, Verkehr, Wege|Город и транспорт|l:a1-7
a1t8|th|Reisen, Hotel, Bahn|Путешествия|l:a1-8
a1t9|th|Körper und Gesundheit|Тело и здоровье|l:a1-9
a1t10|th|Arbeit und Beruf|Работа|l:a1-10
a1t11|th|Schule, Kurs, Sprachen|Учёба и языки|l:a1-11
a1t12|th|Dienstleistungen: Post, Bank, Telefon, Polizei|Услуги|l:a1-12
a1t13|th|Umwelt: Wetter, Tiere, Pflanzen|Погода и природа|l:a1-13
a1t14|th|Medien, Umzug|Медиа, переезд|l:a1-14
a1t15|th|Zeit: Tage, Monate, Jahreszeiten, Uhrzeit|Время и даты|l:a0-4
a1t16|th|Zahlen, Preise, Mengen|Числа, цены, количества|l:a0-3, l:a1-5
# --- Kann-Beschreibungen ---
a1k1|kl|kurze einfache Texte Satz für Satz verstehen|понимать короткие тексты по предложениям|l:a1-1
a1k2|kl|konkrete Informationen in Anzeigen, Prospekten finden|находить информацию в объявлениях, проспектах|r:wg-zimmer
a1k3|kl|kurze Mitteilungen, Postkarten, E-Mails verstehen|понимать записки, открытки, письма|l:a1-13, l:a1-14
a1k4|kh|Anweisungen verstehen, die langsam an einen gerichtet sind|понимать указания|l:a1-7
a1k5|kh|wichtige Informationen in langsamen Texten verstehen|понимать главное на слух|l:a1-8
a1k6|kh|Uhrzeit, Zahlen, Mengen und Preise verstehen|понимать на слух время, числа, цены|l:a0-3, l:a0-4
a1k7|ks|Formulare mit persönlichen Daten ausfüllen|заполнять анкеты|task:a1-12.0
a1k8|ks|einfache Sätze über sich und andere schreiben|писать о себе и других|task:a1-1.2
a1k9|ks|kurze Mitteilungen schreiben (Informationen erfragen/weitergeben)|писать короткие сообщения|task:a1-6.1, task:a1-3.1
a1k10|km|sich vorstellen, Fragen zur Person stellen und beantworten|представиться, спросить о человеке|task:a1-1.0, task:a1-1.1
a1k11|km|um etwas bitten, auf Bitten reagieren|попросить о чём-то и ответить на просьбу|task:a1-4.0
a1k12|km|mit Zahlen, Preisen, Uhrzeiten zurechtkommen; Zeitangaben machen|числа, цены, время в разговоре|task:a1-5.0
a1k13|km|verständliche Aussprache|понятное произношение|l:a0-1
# --- Textsorten ---
a1x1|tl|kurze Zeitungsmeldung|короткая заметка|task:a1-13.0
a1x2|tl|Kleinanzeige|частное объявление|r:wg-zimmer
a1x3|tl|Mitteilung, Notiz|записка|task:a1-3.0
a1x4|tl|kurzer Brief, E-Mail, Postkarte|письмо, e-mail, открытка|l:a1-13, l:a1-14
a1x5|tt|Mitteilung, Anweisung|сообщение, указание|l:a1-7
a1x6|tt|Nachricht auf dem Anrufbeantworter|сообщение на автоответчике|task:a1-6.0
a1x7|tt|Face-to-face-Gespräch|разговор лицом к лицу|l:a1-4
a1x8|ts|Formular|анкета|task:a1-12.0
a1x9|ts|Postkarte, kurzer Brief, E-Mail|открытка, короткое письмо|task:a1-13.1, task:a1-6.1
a1x10|ts|kurze Notiz, Mitteilung|записка|task:a1-3.1
`);

STDL('A2', 'Goethe-Zertifikat A2 · Start Deutsch 2 — Prüfungsziele, Testbeschreibung, Inventare (Einträge mit *); Wortliste A2', `
# --- Grammatik (Inventar, Strukturen für Start Deutsch 2) ---
a2g1|gr|Perfekt aller Verben der Wortliste|Перфект всех глаголов|g:perfekt
a2g2|gr|Präteritum: haben, sein, kommen, sagen|Претерит: hatte, war, kam, sagte|a2-1:"Wir kamen 2015 nach Deutschland", a2-1:"Meine Mutter sagte", a2-1:"Wo wart ihr gestern"
a2g3|gr|Präteritum der Modalverben|Претерит модальных глаголов|g:praet-modal
a2g4|gr|Konjunktiv II: hätte, könnte, würde (höflich)|Сослагательное для вежливости|g:konj2-hoeflich
a2g5|gr|Imperativ du/ihr/Sie|Повелительное наклонение во всех формах|g:imperativ, a2-4:"Pass auf dich auf"
a2g6|gr|Modalverben dürfen, sollen|Модальные dürfen, sollen|g:duerfen-sollen
a2g7|gr|Passiv Präsens (rezeptiv): Das Auto wird repariert|Пассив — понимать|g:passiv-a2, a2-14:"Die Geschenke werden am Abend geöffnet"
a2g8|gr|werden als Vollverb|werden — становиться|g:werden
a2g9|gr|Dativ aller Nomen der Wortliste|Дательный падеж|g:dativ, l:a2-2
a2g10|gr|Genitiv (rezeptiv), Ersatzform mit von|Родительный падеж и замена с von|g:genitiv
a2g11|gr|Interrogativartikel welch-|Вопросительное welcher|g:welcher
a2g12|gr|Possessiv unser, euer|Притяжательные unser, euer|g:possessiv, l:a2-2
a2g13|gr|Indefinitpronomen jemand, niemand, welch-|jemand, niemand, welche|g:indefinit, a2-13:"Hat jemand meinen Schirm gesehen", a2-6:"Hast du welche"
a2g14|gr|Reflexivpronomen (Akkusativ)|Возвратные местоимения|g:reflexiv
a2g15|gr|Adjektiv attributiv nach definitem/indefinitem Artikel|Склонение прилагательных|g:adjdekl
a2g16|gr|Komparation (als, am meisten, besser)|Степени сравнения|g:komparation, a2-5:"jünger als ich"
a2g17|gr|Präpositionen temporal: bis, seit, vom … an, während, zu|Предлоги времени A2|g:zeitangaben, a2-3:"Vom ersten Mai an", a2-7:"Während der Reise", a2-3:"Seit gestern"
a2g18|gr|Präpositionen lokal: hinter, neben, unter, über, zwischen (Wechselpräpositionen)|Предлоги места с Dat./Akk.|g:wechselpraep, g:stellen-stehen, a2-3:"zwischen dem Fenster", a2-3:"Hinter dem Haus"
a2g19|gr|gegenüber + Dativ, von + Dativ|напротив, от|a2-2:"gegenüber dem Bahnhof", a2-3:"Supermarkt gegenüber"
a2g20|gr|Satzverbindungen deshalb, weil, wenn|Союзы deshalb, weil, wenn|g:nebensatz, g:wenn-ob, a2-7:"deshalb komme ich zu spät"
a2g21|gr|Nebensatz mit dass, ob|Придаточные с dass и ob|g:nebensatz, g:wenn-ob
a2g22|gr|Verben mit Präpositionen|Глаголы с предлогами|g:verb-praep
a2g23|gr|lassen|Глагол lassen|g:lassen
a2g24|gr|Wortbildung: Komposita|Сложные слова|g:komposita
a2g25|gr|Wortbildung Adjektive: un-, -los, -bar; hell-/dunkel-|Приставки и суффиксы прилагательных|a2-9:"erreichbar", a2-9:"arbeitslos", a2-9:"unbekannt", a2-5:"hellblaue", a2-5:"dunkelblaue"
a2g26|gr|Partizip als Nomen: Reisender|Причастие как существительное|a2-7:"Liebe Reisende"
a2g27|gr|Ordinalzahlen, Datum|Порядковые числа и даты|g:ordinal
# --- Sprachhandlungen (Start Deutsch 2) ---
a2s1|sh|benennen, definieren (Was ist der Unterschied …?)|называть, определять|a2-8:"Was ist der Unterschied"
a2s2|sh|beschreiben|описывать|a2-3:"Hinter dem Haus ist ein kleiner Garten"
a2s3|sh|erklären (Wie geht das?)|объяснять, как это работает|a2-4:"Drücken Sie kurz auf den Knopf"
a2s4|sh|berichten (Was ist passiert?)|рассказывать о событии|a2-1:"Was ist passiert"
a2s5|sh|Mitteilung, Ankündigung|сообщение, анонс|a2-7:"Liebe Reisende, eine Information"
a2s6|sh|Nachfrage (Bist du sicher?)|переспросить, уточнить|a2-3:"Ab wann ist die Wohnung frei"
a2s7|sh|Zweck angeben (Wozu brauchst du das?)|назначение|a2-8:"Wozu brauchst du das Wörterbuch", a2-4:"hilft gegen Kopfschmerzen"
a2s8|sh|Wissen/Unwissen|знание / незнание|a2-9:"war mir unbekannt"
a2s9|sh|Meinung, Ansicht (Ich glaube …)|мнение|a2-8:"Ich glaube, eine Ausbildung", a2-11:"Also ich glaube"
a2s10|sh|Zufriedenheit/Unzufriedenheit|довольство / недовольство|a2-8:"Bist du mit deinem Zeugnis zufrieden"
a2s11|sh|Gefallen/Missfallen|нравится / не нравится|a2-5:"gefällt mir besser als", a2-5:"nicht so schön"
a2s12|sh|Interesse/Desinteresse|интерес / безразличие|a2-11:"Interessiert dich Politik"
a2s13|sh|Billigung/Missbilligung (Das ist doch Unsinn!)|одобрение / неодобрение|a2-11:"Das ist doch Unsinn"
a2s14|sh|Zustimmung/Ablehnung (Ich bin dafür/dagegen)|согласие / несогласие|a2-10:"Ich bin dafür. / Ich bin dagegen"
a2s15|sh|Wunsch|желание|a2-6:"Ich hätte gern eine Portion"
a2s16|sh|Vorlieben (am liebsten)|предпочтения|a2-10:"Am liebsten male ich", a2-6:"Am liebsten esse ich Fisch"
a2s17|sh|Wichtigkeit|важность|a2-1:"das ist wichtig"
a2s18|sh|verneinen, Widerspruch|возражение|a2-11:"Also, ich weiß nicht"
a2s19|sh|Beschwerde|жалоба|a2-6:"das Essen ist kalt", a2-12:"Ich möchte mich beschweren"
a2s20|sh|Begründung (weil, deshalb)|обоснование|a2-7:"Mein Zug hatte Verspätung, deshalb"
a2s21|sh|Freude/Bedauern|радость / сожаление|a2-14:"Ich freue mich so", a2-2:"Das tut mir wirklich leid"
a2s22|sh|Neigung/Abneigung (keine Lust)|желание / нежелание|a2-10:"ich habe keine Lust"
a2s23|sh|Gelassenheit, Gleichgültigkeit (Das ist mir egal)|безразличие|a2-2:"Das ist mir egal"
a2s24|sh|Mitgefühl|сочувствие|a2-4:"Gute Besserung"
a2s25|sh|Erstaunen, Überraschung|удивление|a2-11:"Das ist ja eine Überraschung", a2-14:"Das ist ja komisch"
a2s26|sh|Hoffnung|надежда|a2-13:"Ich hoffe, dass"
a2s27|sh|Sorge, Befürchtung|беспокойство, опасение|a2-13:"Ich habe Angst, dass", a2-4:"Ich mache mir Sorgen"
a2s28|sh|Enttäuschung|разочарование|a2-13:"enttäuschend"
a2s29|sh|Bitte, Aufforderung|просьба|a2-9:"Gib mir bitte Bescheid"
a2s30|sh|Bestätigung (Doch, du hast recht)|подтверждение|a2-11:"Doch, du hast recht"
a2s31|sh|Hilfe anbieten/annehmen/ablehnen|предложить помощь|a2-3:"Kann ich dir beim Umzug helfen"
a2s32|sh|Bestellung|заказ|a2-6:"Ich hätte gern eine Portion"
a2s33|sh|Rat, Empfehlung, Warnung|совет, предупреждение|a2-4:"Du solltest zum Arzt gehen", a2-4:"Pass auf dich auf"
a2s34|sh|Erlaubnis, Verbot|разрешение / запрет|a2-12:"Darf ich hier rauchen", a2-12:"nicht erlaubt"
a2s35|sh|Vorschlag (Wie wäre es mit …?)|предложение|a2-10:"wie wäre es mit Sonntag"
a2s36|sh|Versprechung|обещание|a2-14:"Ich verspreche dir"
a2s37|sh|Einladung annehmen/absagen|приглашение: принять / отказаться|a2-2:"Vielen Dank für die Einladung", a2-2:"Leider kann ich nicht kommen"
a2s38|sh|Verabredung|договорённость о встрече|a2-10:"Treffen wir uns um sieben vor dem Kino"
a2s39|sh|Kontaktaufnahme, ansprechen|обратиться к человеку|a2-7:"Entschuldigung, wie komme ich zum Bahnhof"
a2s40|sh|grüßen, sich verabschieden|приветствие, прощание|a2-2:"Tschüs"
a2s41|sh|sich/jemanden vorstellen|представиться|a2-1:"Ich heiße Elif"
a2s42|sh|über das Befinden sprechen|о самочувствии|l:a2-4
a2s43|sh|gute Wünsche|пожелания|a2-2:"Ich wünsche euch viel Glück", a2-14:"Ein gutes neues Jahr"
a2s44|sh|Gratulation|поздравление|a2-2:"Herzlichen Glückwunsch zum Geburtstag", a2-14:"Gratuliere"
a2s45|sh|Anerkennung, Kompliment|похвала, комплимент|a2-2:"Das Kleid steht dir super", a2-14:"Das hast du toll gemacht"
a2s46|sh|Dank|благодарность|a2-2:"Danke, das ist nett"
a2s47|sh|Entschuldigung|извинение|a2-14:"es tut mir leid, ich komme heute später"
a2s48|sh|Weg erfragen und beschreiben|спросить и объяснить дорогу|a2-7:"Gehen Sie über die Brücke"
a2s49|sh|Rede wiedergeben (Er hat erzählt, dass …)|передать чужие слова|a2-1:"Er hat erzählt, dass"
# --- Themen (Inventar Themen, Stufe A2) ---
a2t1|th|Person: Familie, Beziehungen, Herkunft, Beruf, Aussehen|Человек: семья, происхождение, внешность|l:a2-1, l:a2-2, l:a2-5
a2t2|th|Gewohnheiten, Tagesablauf|Привычки, распорядок|l:a2-1, a2-14:"Wir feiern meistens"
a2t3|th|Körper, Gesundheit, Krankheit, Unfall, ärztliche Versorgung|Тело, здоровье, врач|l:a2-4
a2t4|th|Wohnen: Wohnung, Einrichtung, Miete, Wohnungswechsel|Жильё, мебель, аренда, переезд|l:a2-3
a2t5|th|Umwelt: Stadt/Land, Pflanzen, Tiere, Klima, Wetter|Природа, погода|l:a2-13
a2t6|th|Reisen, Verkehr, Unterkunft, Gepäck|Путешествия и транспорт|l:a2-7
a2t7|th|Essen und Trinken, Lokale|Еда, рестораны|l:a2-6
a2t8|th|Einkaufen, Kleidung, Preise, Haushaltsartikel|Покупки, одежда|l:a2-5
a2t9|th|Dienstleistungen: Post, Bank, Versicherung, Polizei, Ämter|Услуги, ведомства, банк|l:a2-12
a2t10|th|Ausbildung, Schule, Studium, Sprachen, Prüfungen|Образование|l:a2-8
a2t11|th|Arbeit, Beruf, Arbeitsplatz, Gehalt, Arbeitszeit|Работа|l:a2-9
a2t12|th|Freizeit, Kultur, Sport, Feste|Досуг, культура, праздники|l:a2-10, l:a2-14
a2t13|th|Medien: Radio, Fernsehen, Internet, Presse|Медиа|l:a2-11
# --- Kann-Beschreibungen (Start Deutsch 2) ---
a2k1|kl|kurze einfache Texte zu vertrauten Themen verstehen|понимать короткие тексты на знакомые темы|task:a2-11.0
a2k2|kl|Informationen in Anzeigen, Prospekten, Verzeichnissen finden|находить информацию в объявлениях и списках|task:a2-3.0, task:a2-8.0, task:a2-6.0
a2k3|kl|persönliche Briefe und Routinebriefe verstehen|понимать личные и стандартные письма|l:a2-9, l:a2-12
a2k4|kl|Vorschriften und einfache Anleitungen verstehen|понимать правила и инструкции|task:a2-4.1, task:a2-12.1, task:a2-13.0
a2k5|kh|das Wesentliche von Durchsagen und Mitteilungen erfassen|понимать главное в объявлениях|task:a2-7.0, task:a2-5.1
a2k6|kh|Ansagen auf dem Anrufbeantworter die wesentliche Information entnehmen|понимать автоответчик|task:a2-4.0, task:a2-2.1
a2k7|kh|Wegerklärungen verstehen|понимать объяснение дороги|l:a2-7
a2k8|kh|das Thema von Gesprächen erkennen; Interviews folgen|понимать тему разговора, интервью|task:a2-10.1
a2k9|ks|kurze Notizen und Mitteilungen schreiben|писать записки и SMS|task:a2-3.1, task:a2-14.0
a2k10|ks|einen persönlichen Brief schreiben, sich bedanken/entschuldigen|личное письмо с благодарностью/извинением|task:a2-2.0
a2k11|ks|halbformelle/formelle E-Mail schreiben|формальное письмо|task:a2-9.0
a2k12|ks|über Ereignisse, Erfahrungen, Familie, Beruf schreiben|писать о событиях, семье, работе|task:a2-1.2
a2k13|km|Fragen zur Person stellen und beantworten|вопросы о человеке|task:a2-1.0
a2k14|km|über Leben, Ausbildung, Beruf, Gewohnheiten berichten|рассказывать о себе|task:a2-1.1, task:a2-8.1, task:a2-14.1
a2k15|km|Vorschläge machen, sich verabreden, gemeinsam planen|предлагать, договариваться, планировать|task:a2-10.0
a2k16|km|Dinge beschreiben und vergleichen|описывать и сравнивать|a2-5:"gefällt mir besser als"
# --- Textsorten ---
a2x1|tl|kurze Zeitungsmeldung|короткая газетная заметка|task:a2-11.0
a2x2|tl|Kleinanzeige|объявление|task:a2-3.0
a2x3|tl|Informations-Broschüre, Werbeprospekt, Plakat|брошюра, рекламный проспект|task:a2-8.0, task:a2-13.0
a2x4|tl|Hinweisschild, Etagen im Kaufhaus|указатель, этажи универмага|task:a2-5.0, task:a2-12.1
a2x5|tl|kurze Anleitung, Gebrauchsanweisung|инструкция|task:a2-4.1
a2x6|tl|tabellarisches Verzeichnis (Speisekarte, Arbeitsplan)|таблица: меню, график|task:a2-6.0, task:a2-9.1
a2x7|tl|Brief, E-Mail, Postkarte, Mitteilung|письмо, открытка, записка|task:a2-9.0, task:a2-2.0
a2x8|tt|Lautsprecherdurchsage|объявление по громкой связи|task:a2-7.0, task:a2-5.1
a2x9|tt|automatische Telefonansage|автоответчик|task:a2-4.0
a2x10|tt|Meldung im Rundfunk (Wetter, Verkehr)|радио: погода, дороги|task:a2-7.1, task:a2-11.1
a2x11|tt|Mitteilung aus dem persönlichen Umfeld|личное голосовое сообщение|task:a2-2.1
a2x12|tt|Face-to-face-Gespräch, Interview|диалог, интервью|task:a2-10.1, l:a2-9
a2x13|ts|Formular (Überweisung)|бланк: банковский перевод|task:a2-12.0
a2x14|ts|Karte, persönlicher Brief, E-Mail|личное письмо|task:a2-2.0
a2x15|ts|Notiz, Mitteilung (SMS)|записка, SMS|task:a2-3.1, task:a2-14.0
a2x16|ts|kurze einfache Beschreibung|короткое описание|task:a2-1.2
`);

STDL('B1', 'Deutsch-Test für Zuwanderer (A2–B1) — Prüfungshandbuch Kap. 8 (Themen, Sprachhandlungen, Strukturen); Goethe-Zertifikat B1 — Prüfungsziele, Testbeschreibung; Wortliste B1', `
# --- Grammatik (DTZ 8.4 Strukturen) ---
b1g1|gr|Präteritum aller Verben (schriftliches Erzählen)|Претерит всех глаголов|g:praeteritum
b1g2|gr|Plusquamperfekt|Плюсквамперфект|g:plusquam, b1-1:"Wir hatten gerade gegessen, als"
b1g3|gr|Futur I (Zukunft, Vermutung)|Futur I|g:futur1, b1-10:"In Zukunft wird es wahrscheinlich"
b1g4|gr|Konjunktiv II: Wünsche, Ratschläge, irreale Bedingungen|Konjunktiv II|g:konj2, b1-4:"Wenn ich du wäre"
b1g5|gr|Konjunktiv II höflich / Vorschlag: Könnten Sie …? Wir könnten …|вежливая просьба и предложение|b1-2:"Könnten Sie die Musik", b1-7:"Wir könnten den Zug nehmen"
b1g6|gr|Passiv Präsens (Vorgangspassiv)|Пассив настоящего времени|g:passiv
b1g7|gr|Passiv mit Modalverb|Пассив с модальным глаголом|b1-3:"muss bis Freitag geschrieben werden", b1-5:"muss jede Woche geputzt werden"
b1g8|gr|Passiv Präteritum und Perfekt|Пассив в прошедшем|b1-1:"wurde vor fünf Jahren renoviert", b1-13:"ist noch nicht genehmigt worden"
b1g9|gr|lassen + Infinitiv|lassen + инфинитив|g:lassen, b1-5:"reparieren zu lassen"
b1g10|gr|Verben mit Präpositionen, Präpositionaladverbien da(r)-/wo(r)-|глаголы с предлогами, darauf/worauf|g:da-wo, g:verb-praep, b1-8:"Worauf achtest du"
b1g11|gr|Stellung Dativ-/Akkusativpronomen|порядок местоимений|b1-3:"Ich gebe ihn ihr morgen", b1-14:"ich gebe es dir"
b1g12|gr|n-Deklination, auch Genitiv|n-склонение|g:n-dekl, b1-11:"Rede des Präsidenten"
b1g13|gr|Genitiv-Präpositionen wegen, trotz, während, statt, innerhalb, außerhalb|предлоги с родительным|g:genitiv-praep, b1-7:"außerhalb der Stadt"
b1g14|gr|Artikelwörter derselbe, jeder, einige, manche, ein paar, wenige|местоимённые слова|b1-1:"in derselben Stadt", b1-3:"Jeder Mitarbeiter", b1-6:"Einige Kunden", b1-6:"manche vergleichen", b1-3:"ein paar Monate"
b1g15|gr|Indefinitpronomen jemand, irgendjemand|неопределённые местоимения|b1-2:"Hat irgendjemand meinen Schlüssel"
b1g16|gr|Adjektive/Partizipien als Nomen (Teilnehmende)|прилагательные как существительные|g:adj-nomen, b1-9:"Die Teilnehmenden bekommen"
b1g17|gr|Partizip I/II als Adjektiv|причастия как прилагательные|g:partizip-adj
b1g18|gr|Wortbildung Adjektiv: un-, -los, -bar, -lich, -ig, -wert|словообразование прилагательных|g:wortbildung-b1, b1-6:"lesenswert", b1-6:"recycelbar", b1-3:"arbeitslos", b1-4:"ungesund"
b1g19|gr|Wortbildung Nomen: -heit, -keit, -ung, Diminutiv -chen|словообразование существительных|g:wortbildung-b1, b1-12:"Kännchen"
b1g20|gr|Richtungsadverbien her-/hin-: herein, hinaus, herauf, hinunter|her-/hin-|b1-5:"Kommen Sie doch herein", b1-5:"bring ihn bitte hinaus", b1-14:"hinunter in den Keller"
b1g21|gr|Konnektoren deshalb, deswegen, darum, daher, trotzdem|союзные наречия|b1-1:"Darum lerne ich Deutsch", b1-3:"deswegen habe ich", b1-4:"daher trinke ich", g:obwohl
b1g22|gr|Temporalsätze: als, wenn, nachdem, bevor, seitdem, während, bis|временные придаточные|g:als-wenn, g:temporal
b1g23|gr|Kausalsätze mit da; Konzessivsätze mit obwohl|причина (da), уступка (obwohl)|b1-3:"Da ich Erfahrung im Verkauf habe", g:obwohl
b1g24|gr|Finalsätze um … zu, damit; (an)statt … zu|цель и замена|g:umzu, b1-5:"Anstatt den Müll", b1-5:"Statt immer zu streiten"
b1g25|gr|Konsekutivsätze so … dass|следствие|b1-2:"so laut, dass ich nicht schlafen kann", b1-10:"so heiß, dass"
b1g26|gr|Vergleichssätze genauso … wie, je … desto|сравнение|b1-10:"genauso besorgt wie du", g:je-desto
b1g27|gr|Indirekte Fragesätze mit ob und W-Wort|косвенные вопросы|g:indirekte-fragen
b1g28|gr|Relativsätze: der/die/das, mit Präposition, mit wo und was|относительные придаточные|g:relativ, b1-12:"in dem ihr gestern wart", b1-5:"wo ich früher gewohnt habe", b1-1:"alles, was ich noch"
b1g29|gr|Infinitivsätze mit zu, nicht brauchen zu, haben/sein zu|инфинитив с zu|g:zu-inf, g:brauchen-zu
b1g30|gr|Zweiteilige Konnektoren entweder … oder, weder … noch, sowohl … als auch, nicht nur … sondern auch|двойные союзы|g:zweiteilig
# --- Sprachhandlungen (DTZ 8.2) ---
b1s1|sh|über Herkunft und Migration berichten, Gründe nennen|рассказывать о происхождении и переезде|b1-1:"Meine Eltern kommen aus Kasachstan", b1-1:"weil mein Mann hier eine Stelle gefunden hat"
b1s2|sh|Erfahrungen im neuen Land beschreiben|опыт жизни в новой стране|b1-1:"Das Leben hier gefällt mir"
b1s3|sh|Gewohnheiten vergleichen (interkulturelle Begegnung)|сравнивать обычаи разных стран|b1-11:"Bei uns macht man das so", task:b1-4.1
b1s4|sh|eigene Kompetenzen und Ausbildung darstellen|представлять свои компетенции|b1-3:"Ich habe als Krankenschwester gearbeitet", b1-3:"Da ich Erfahrung im Verkauf habe"
b1s5|sh|Freude ausdrücken, gratulieren|радость, поздравление|b1-2:"Herzlichen Glückwunsch zur Hochzeit"
b1s6|sh|Sorge, Unsicherheit ausdrücken|беспокойство, неуверенность|b1-4:"Ich mache mir Sorgen", b1-1:"fühle ich mich unsicher"
b1s7|sh|Ärger ausdrücken|раздражение|b1-2:"Es ärgert mich"
b1s8|sh|Mitgefühl ausdrücken|сочувствие|b1-2:"Das tut mir wirklich leid"
b1s9|sh|Wünsche äußern|выражать желания|b1-12:"Ich wäre jetzt gern im Theater"
b1s10|sh|Meinung äußern und begründen|высказать и обосновать мнение|b1-8:"Ich halte es für wichtig", task:b1-11.1
b1s11|sh|zustimmen, widersprechen|согласие, возражение|b1-2:"Das sehe ich anders", task:b1-11.1
b1s12|sh|Vor- und Nachteile abwägen|взвешивать за и против|task:b1-10.1, task:b1-6.1
b1s13|sh|sich auf Quellen beziehen|ссылаться на источник|b1-8:"Laut einer Umfrage"
b1s14|sh|sich beschweren, reklamieren|жаловаться, рекламация|b1-6:"Ich möchte die Jacke umtauschen", task:b1-5.1
b1s15|sh|Konflikte ansprechen und lösen, Kompromiss finden|решать конфликты|b1-2:"Lass uns in Ruhe darüber reden", task:b1-2.1
b1s16|sh|sich entschuldigen, rechtfertigen|извиниться, оправдаться|b1-2:"Entschuldige bitte, das war nicht so gemeint", b1-13:"Ich habe die Hausarbeit nicht abgegeben, weil ich krank war"
b1s17|sh|Kontakt aufnehmen, sich duzen|установить контакт|b1-2:"Wollen wir uns duzen"
b1s18|sh|einladen, sich verabreden|пригласить, договориться|task:b1-12.1, task:b1-1.1
b1s19|sh|von Vergangenem erzählen|рассказ о прошлом|b1-1:"Als ich Kind war", task:b1-1.1
b1s20|sh|nachfragen, Verständnis sichern|переспросить, уточнить|b1-3:"Habe ich Sie richtig verstanden", b1-9:"Können Sie mir das bitte noch einmal erklären"
b1s21|sh|Informationen erfragen (indirekt, höflich)|запросить информацию|b1-13:"Könnten Sie mir sagen, bis wann"
b1s22|sh|Abläufe und Funktionen erklären|объяснять порядок действий|b1-14:"Zuerst drücken Sie hier"
b1s23|sh|Wege beschreiben|объяснить дорогу|b1-7:"Gehen Sie um die Ecke"
b1s24|sh|Ratschläge geben|давать советы|b1-4:"Wenn ich du wäre"
b1s25|sh|Vorschläge machen, auf Vorschläge reagieren|предлагать и реагировать|task:b1-7.1
b1s26|sh|um etwas bitten, auffordern|просить|b1-14:"Gib mir bitte das Ladekabel", task:b1-3.0
b1s27|sh|Regeln, Verbote, Erlaubnis verstehen|понимать правила и запреты|task:b1-5.0
b1s28|sh|Hilfe anbieten|предложить помощь|b1-2:"Wenn ich dir helfen kann"
b1s29|sh|Prognosen und Vermutungen äußern|прогнозы и предположения|b1-10:"In Zukunft wird es wahrscheinlich"
b1s30|sh|Anliegen bei Behörden, Bank, Polizei vorbringen|дела в ведомствах, банке, полиции|b1-11:"Ich möchte meinen Aufenthaltstitel verlängern", b1-11:"bei der Polizei anzeigen", task:b1-11.2
b1s31|sh|eine Präsentation halten und Rückfragen beantworten|презентация и ответы на вопросы|task:b1-4.1, task:b1-9.1
# --- Themen (DTZ 8.1, Goethe B1) ---
b1t1|th|Person, Herkunft, Migration|личность, происхождение, миграция|l:b1-1
b1t2|th|persönliche Beziehungen|личные отношения|l:b1-2
b1t3|th|Arbeit und Beruf|работа и профессия|l:b1-3
b1t4|th|Gesundheit und Körper|здоровье|l:b1-4
b1t5|th|Wohnen und Nachbarschaft|жильё и соседи|l:b1-5
b1t6|th|Einkaufen und Konsum|покупки и потребление|l:b1-6
b1t7|th|Reisen und Verkehr|путешествия и транспорт|l:b1-7
b1t8|th|Medien und Kommunikation|медиа|l:b1-8
b1t9|th|Aus- und Weiterbildung, Schule, Sprachen lernen|образование|l:b1-9
b1t10|th|Umwelt|экология|l:b1-10
b1t11|th|Gesellschaft, Staat, Ämter und Behörden|общество и государство|l:b1-11
b1t12|th|Freizeit, Kultur, Essen und Trinken|досуг, культура, еда|l:b1-12
b1t13|th|Studium|учёба в вузе|l:b1-13
b1t14|th|Technik, Dienstleistungen|техника и услуги|l:b1-14, task:b1-11.2
# --- Kann-Beschreibungen (Goethe-Zertifikat B1) ---
b1k1|kl|Blogs und persönliche Texte über Erlebnisse verstehen|понимать блоги и личные тексты|task:b1-1.0
b1k2|kl|Hauptaussagen in Zeitungsartikeln verstehen|понимать главное в газетной статье|task:b1-8.0, task:b1-10.0
b1k3|kl|in Anzeigen gezielt Informationen finden|находить информацию в объявлениях|task:b1-6.0, task:b1-12.0
b1k4|kl|Meinungen in Leserbriefen erkennen|распознавать мнения|task:b1-2.0
b1k5|kl|Regeln, Hausordnungen, Anleitungen verstehen|понимать правила и инструкции|task:b1-5.0, task:b1-14.0
b1k6|kh|Durchsagen und Ansagen verstehen|понимать объявления|task:b1-7.0, task:b1-3.1, task:b1-4.0
b1k7|kh|Führungen und Vorträgen folgen|понимать экскурсию, доклад|task:b1-9.0
b1k8|kh|Alltagsgesprächen Detailinformationen entnehmen|детали в разговоре|task:b1-14.1, task:b1-11.2
b1k9|kh|Meinungen in einer Radiodiskussion verstehen|мнения в радиодискуссии|task:b1-8.1, task:b1-11.0
b1k10|ks|persönliche E-Mail über Erlebnisse schreiben|личное письмо|task:b1-1.1, task:b1-12.1
b1k11|ks|Meinung in einem Forumsbeitrag äußern|мнение на форуме|task:b1-6.1, task:b1-10.1
b1k12|ks|formelle E-Mail: Bitte, Entschuldigung, Beschwerde|формальное письмо|task:b1-3.0, task:b1-5.1, task:b1-13.0
b1k13|km|gemeinsam etwas planen|планировать вместе|task:b1-7.1
b1k14|km|ein Thema präsentieren|представить тему|task:b1-4.1
b1k15|km|auf Fragen zur Präsentation reagieren, Rückmeldung geben|отвечать на вопросы, давать отзыв|task:b1-9.1
b1k16|km|diskutieren, Konflikte lösen|дискутировать, решать конфликты|task:b1-11.1, task:b1-2.1
# --- Textsorten ---
b1x1|tl|Blogeintrag|запись в блоге|task:b1-1.0
b1x2|tl|Zeitungsartikel, Zeitungsmeldung|газетная статья, заметка|task:b1-8.0, task:b1-10.0
b1x3|tl|Anzeigen|объявления|task:b1-6.0, task:b1-12.0
b1x4|tl|Meinungsäußerungen, Leserbriefe|мнения|task:b1-2.0
b1x5|tl|Hausordnung, Regeln|правила дома|task:b1-5.0
b1x6|tl|Gebrauchsanweisung|инструкция|task:b1-14.0
b1x7|tt|Durchsagen, Ansagen, Telefonansage|объявления, автоответчик|task:b1-7.0, task:b1-4.0
b1x8|tt|Führung|экскурсия|task:b1-9.0
b1x9|tt|Alltagsgespräch, Beratungsgespräch|бытовой разговор|task:b1-14.1, task:b1-11.2
b1x10|tt|Radiodiskussion, Radiobericht|радиодискуссия, радиосообщение|task:b1-8.1, task:b1-11.0
b1x11|ts|persönliche E-Mail|личное письмо|task:b1-1.1
b1x12|ts|Forumsbeitrag|сообщение на форуме|task:b1-6.1
b1x13|ts|formelle E-Mail, Beschwerde|формальное письмо, жалоба|task:b1-3.0, task:b1-5.1
`);

/* --- второй независимый источник: программа курсов VHS-Lernportal (DVV), Themen und Grammatik A1–B1 --- */
STDX('A1', 'VHS-Lernportal A1 — Themen und Grammatik (DVV)', `
a1v1|gr|Präsens, Vokalwechsel (sprechen, nehmen, essen, schlafen, lesen)|настоящее время, смена гласной|g:praesens
a1v2|gr|Personalpronomen ich … sie, du/Sie, dir/Ihnen|личные местоимения|g:pronomen, g:anrede
a1v3|gr|Satzbau: Verbstellung, Inversion, W-Fragen, Ja/Nein-Fragen|порядок слов, вопросы|g:verbzweit, g:fragen
a1v4|gr|Possessivartikel mein, dein, Ihr, sein, ihr, unser, euer|притяжательные|g:possessiv, a1-9:"wo sind eure Jacken"
a1v5|gr|Artikel definit, indefinit, Negationsartikel; nicht/kein|артикли, отрицание|g:artikel, g:negation
a1v6|gr|Adjektive prädikativ|прилагательное после sein|g:adj-praed
a1v7|gr|Komposita Nomen + Nomen, Verb + Nomen|сложные слова|g:wortbildung-a1, a1-3:"Kantine"
a1v8|gr|Temporalangaben: heute, morgen, übermorgen, gestern, vorgestern, mittags, immer … nie|указания времени|g:praep-zeit, a1-3:"Vorgestern war ich krank, übermorgen", a1-3:"Mittags esse ich"
a1v9|gr|Plural, Nullartikel|множественное число|g:plural
a1v10|gr|Akkusativ|винительный падеж|g:akkusativ
a1v11|gr|Demonstrativpronomen der/das/die, dies-; Fragepronomen welch-|указательные, welch-|g:demonstrativ, a1-5:"Welche Jacke ist größer"
a1v12|gr|trennbare Verben|отделяемые приставки|g:trennbar
a1v13|gr|Dativ nach Präpositionen; Personalpronomen Dativ (gefallen, passen, helfen)|дательный падеж|g:dativ, g:praep-ort
a1v14|gr|Imperativ Sie, du, ihr|повелительное наклонение|g:imperativ, a1-9:"Zieht sie bitte an"
a1v15|gr|Modalverben können, müssen, möchten, wollen, sollen, dürfen|модальные глаголы|g:modal, g:moechte
a1v16|gr|haben/sein Präteritum|прошедшее haben/sein|g:praet-sein
a1v17|gr|Perfekt (erstes Kennenlernen)|первое знакомство с перфектом|a1-10:"Gestern habe ich lange gearbeitet", a1-10:"Wir sind nach Hamburg gefahren"
a1v18|gr|Komparativ / Superlativ|сравнение|g:adj-praed, a1-5:"Der Mantel ist teurer", a1-5:"am besten"
a1v19|gr|Ordinalzahlen, Datum|порядковые числа|g:ordinal
`);
STDX('A2', 'VHS-Lernportal A2 — Themen und Grammatik (DVV)', `
a2v1|gr|Pronomen man; Indefinitpronomen ein-, alles, etwas, nichts, jed-|man, einer, alles, nichts, jeder|g:man-etwas, g:indefinit, a2-12:"ich habe nichts verstanden"
a2v2|gr|Personalpronomen Akkusativ/Dativ|местоимения в Akk/Dat|g:pronomen, g:dativ
a2v3|gr|Sätze mit deshalb, aber, denn, trotzdem|сочинительные связи|g:konnektoren, a2-4:"trotzdem gehe ich zur Arbeit", a2-2:"denn Kuchen gefällt ihr"
a2v4|gr|Wechselpräpositionen, liegen/legen, stehen/stellen|предлоги места|g:wechselpraep, g:stellen-stehen
a2v5|gr|Temporalangaben zuerst, dann, danach, schließlich, zuletzt|порядок действий|a2-3:"Zuerst streichen wir die Wände"
a2v6|gr|Nebensätze mit wenn, weil, dass, damit|придаточные|g:nebensatz, g:wenn-ob, a2-4:"damit ich schnell gesund werde"
a2v7|gr|Genitiv bei Namen|родительный у имён|g:genitiv-namen, a2-1:"Annas Bruder"
a2v8|gr|Präpositionen temporal vor, seit, von … bis, ab, für|предлоги времени|g:zeitangaben
a2v9|gr|Perfekt: Mischverben, trennbare und untrennbare Verben|перфект всех типов глаголов|g:perfekt, a2-1:"habe an dich gedacht", a2-1:"mitgebracht"
a2v10|gr|Reflexive Verben (mit Präpositionen)|возвратные глаголы с предлогами|g:reflexiv, g:verb-praep, a2-10:"Ich freue mich schon auf"
a2v11|gr|Adjektivdeklination|окончания прилагательных|g:adjdekl
a2v12|gr|Konjunktiv II: Ich hätte gern, Ratschläge, Bitten|вежливые формы|g:konj2-hoeflich
a2v13|gr|Verbergänzungen Dativ und Akkusativ|глаголы с Dat и Akk|g:dat-akk
a2v14|gr|Modalverben Präteritum; dürfen vs. müssen|модальные в прошедшем|g:praet-modal, g:duerfen-sollen
a2v15|gr|Relativsätze (erstes Kennenlernen)|первое знакомство с относительными|a2-11:"die ich im Internet kennengelernt habe"
a2v16|gr|Indirekte W-Fragen|косвенные вопросы|g:wenn-ob
a2v17|gr|Passiv Präsens|пассив настоящего времени|g:passiv-a2
a2v18|gr|Komparativ / Superlativ|сравнение|g:komparation
`);
STDX('B1', 'VHS-Lernportal B1 — Themen und Grammatik (DVV)', `
b1v1|gr|Adjektivdeklination im Dativ; Genitiv der Artikel|окончания в Dat, Genitiv|g:adjdekl, g:genitiv-praep
b1v2|gr|zweiteilige Konjunktionen entweder … oder, zwar … aber, sowohl … als auch, weder … noch, nicht nur … sondern auch|двойные союзы|g:zweiteilig, b1-1:"Zwar war das Leben auf dem Land einfach"
b1v3|gr|Infinitiv mit zu; um … zu, ohne … zu, (an)statt … zu|инфинитивные обороты|g:zu-inf, g:umzu, g:indem
b1v4|gr|Gradpartikeln (ziemlich, ganz, besonders)|усилительные частицы|b1-12:"ziemlich laut, aber ganz besonders"
b1v5|gr|Nebensätze mit obwohl, da, falls, als, wenn, bevor, während, seitdem, nachdem, indem|придаточные B1|g:obwohl, g:als-wenn, g:temporal, g:indem, b1-7:"Falls der Zug Verspätung hat", b1-3:"Da ich Erfahrung"
b1v6|gr|Futur|будущее время|g:futur1
b1v7|gr|Stellung der Personalpronomen als Verbergänzungen|порядок местоимений|b1-3:"Ich gebe ihn ihr morgen"
b1v8|gr|Passiv Präsens mit Modalverben, Passiv Präteritum|пассив с модальными и в прошедшем|g:passiv, g:passiv-perfekt
b1v9|gr|Wortbildung Adjektiv + Nomen, Nomen + Adjektiv; un-, -lich, -reich|словообразование|g:wortbildung-b1, b1-10:"umweltfreundlich", b1-3:"erfolgreich"
b1v10|gr|Relativsätze mit was, mit Präpositionen|относительные с was и предлогами|g:relativ
b1v11|gr|Präteritum aller Verben|претерит|g:praeteritum
b1v12|gr|indirekte Ja/Nein- und W-Fragen|косвенные вопросы|g:indirekte-fragen
b1v13|gr|Verb lassen|lassen|g:lassen
b1v14|gr|Konjunktiv II: Wünsche, Ratschläge, irreale Bedingungen, wissen und müssen|Konjunktiv II|g:konj2, b1-4:"Ich wüsste gern", b1-4:"müssten mehr trinken"
b1v15|gr|Präpositionen trotz, statt, wegen|предлоги с Genitiv|g:genitiv-praep
b1v16|gr|Verben mit Präpositionen, Präpositionaladverbien (wofür)|глаголы с предлогами|g:verb-praep, g:da-wo
b1v17|gr|nicht / nur brauchen zu|brauchen zu|g:brauchen-zu
b1v18|gr|Konjunktiv II Vergangenheit, irreale Wunschsätze mit Verberststellung|Konjunktiv II в прошлом|g:konj2-verg, b1-4:"Hätte ich doch mehr geschlafen"
b1v19|gr|Indefinitpronomen jemand, niemand, irgend-|неопределённые местоимения|g:indefinit, b1-2:"irgendjemand"
b1v20|gr|Partizip Perfekt als Adjektiv|причастие как прилагательное|g:partizip-adj
b1v21|gr|je … desto / umso|je … desto|g:je-desto
b1v22|gr|Plusquamperfekt|плюсквамперфект|g:plusquam
`);

STDX('A2', 'VHS-Lernportal A2 — Themen', `
a2v19|th|Bankgeschäfte, Geld, Konto|банк, счёт|task:a2-12.2
a2v20|th|Gesundheit: Krankenkasse, Medikamente|больничная касса|a2-4:"Versichertenkarte"
a2v21|th|Kinderbetreuung|присмотр за детьми|a2-8:"Kita"
a2v22|th|Ämter und Behörden, Formulare|ведомства и формуляры|l:a2-12
a2v23|th|Jobsuche, Bewerbung, Lebenslauf|поиск работы, резюме|l:a2-9, l:a2-1
`);
STDX('B1', 'VHS-Lernportal B1 — Themen', `
b1v23|th|Bewerbung, Vorstellungsgespräch, Arbeitsvertrag, Kündigungsfrist|собеседование, трудовой договор|task:b1-3.2
b1v24|th|Versicherungen, Verkehrsunfälle|страховки, аварии|task:b1-7.2
b1v25|th|ehrenamtlich arbeiten|волонтёрство|b1-12:"ehrenamtlich"
b1v26|th|Ernährung und Bewegung|питание и движение|b1-4:"gesunde Ernährung", l:b1-4
b1v27|th|Migrationsbiografien, Anerkennung von Ausbildungen|миграция, признание дипломов|l:b1-1, b1-9:"anerkannt werden"
b1v28|th|Zur Miete wohnen, Konflikte mit Nachbarn|аренда, соседи|l:b1-5, task:b1-2.1
b1v29|th|Energie sparen, Arbeitnehmerrechte|экономия энергии, права работника|b1-14:"Man spart Energie", task:b1-3.2
b1v30|th|Bankkonto kündigen|закрыть счёт|b1-11:"mein Konto kündigen"
`);

/* ===== B2 ===== */
STDL('B2', 'Goethe-Zertifikat B2 — Prüfungsziele, Testbeschreibung (Kann-Beschreibungen, Textsorten, Sprachhandlungen); telc Deutsch B2 — Prüfungsformat; TestDaF (TDN 3–4)', `
# --- Grammatik (Goethe B2 / Profile deutsch B2) ---
b2g1|gr|Zustandspassiv, unpersönliches Passiv|пассив состояния, безличный пассив|g:zustandspassiv
b2g2|gr|erweiterte Partizipialattribute (Partizip I und II)|распространённые причастные определения|g:partizipattr
b2g3|gr|Nominalisierung, Nominalstil ↔ Verbalstil|номинализация|g:nominalisierung
b2g4|gr|Nomen-Verb-Verbindungen|устойчивые сочетания сущ. + глагол|g:nvv
b2g5|gr|Passiversatzformen: sein + zu, sich lassen, -bar|замена пассива|g:passiversatz
b2g6|gr|irreale Vergleichssätze: als ob, als wenn, als + Konj. II|нереальное сравнение|g:als-ob
b2g7|gr|Konjunktiv I, indirekte Rede|Konjunktiv I, косвенная речь|g:konj1
b2g8|gr|konzessive und adversative Konnektoren: während, wohingegen, dennoch, zwar … aber|уступка и противопоставление|g:konzessiv
b2g9|gr|Präpositionen mit Genitiv: aufgrund, infolge, angesichts, bezüglich|предлоги с Genitiv|g:gen-praep-b2
b2g10|gr|finale, kausale, konditionale Präpositionen: zur, aus, bei, im Falle|предлоги цели, причины, условия|g:praep-fkk
b2g11|gr|Futur II; subjektiver Gebrauch der Modalverben (Vermutung)|Futur II, модальные глаголы предположения|g:futur2
b2g12|gr|Konsekutiv- und Konditionalsätze: sodass, so … dass, sofern, vorausgesetzt, dass|следствие и условие|g:konsekutiv
b2g13|gr|Satzbau: Wortstellung im Mittelfeld|порядок слов в середине предложения|g:mittelfeld
b2g14|gr|Funktionen von „es“ (Platzhalter, Korrelat, unpersönlich)|функции es|g:es
b2g15|gr|Infinitiv Perfekt Aktiv und Passiv, erweiterte Infinitivsätze|инфинитив прошедшего времени|g:inf-perfekt
b2g16|gr|Modalpartikeln: doch, ja, mal, eben, halt, wohl|модальные частицы|g:modalpartikel
b2g17|gr|Redemittel zur Grafikbeschreibung (Zahlen, Anteile, Entwicklungen)|описание графиков|g:grafik
# --- Sprachhandlungen ---
b2s1|sh|Meinung äußern und begründen|высказывать и обосновывать мнение|b2-3:"Meiner Ansicht nach überwiegen die Vorteile."
b2s2|sh|Argumente für und gegen anführen, abwägen|аргументы за и против|b2-3:"Ein wichtiges Argument dafür ist, dass", b2-3:"Dagegen spricht allerdings"
b2s3|sh|widersprechen, zustimmen, teilweise zustimmen|возражать, соглашаться|b2-4:"Da muss ich Ihnen widersprechen.", b2-4:"Das sehe ich ähnlich, allerdings"
b2s4|sh|Kompromiss vorschlagen, Lösungen aushandeln|предложить компромисс|b2-4:"Wie wäre es mit einem Kompromiss"
b2s5|sh|Rat geben, Möglichkeiten abwägen|давать совет|b2-1:"An deiner Stelle würde ich"
b2s6|sh|Hypothesen formulieren, Folgen einschätzen|формулировать гипотезы|b2-9:"Wenn es keine Autos mehr gäbe", b2-9:"Das dürfte zur Folge haben"
b2s7|sh|Vermutungen über Gegenwart und Vergangenheit äußern|предположения|b2-9:"Er wird wohl im Stau gestanden haben."
b2s8|sh|Aussagen anderer wiedergeben, sich auf Quellen beziehen|передавать чужие слова, ссылаться на источники|b2-6:"Wie die Zeitung berichtet", b2-2:"Den Forschern zufolge"
b2s9|sh|Ergebnisse einer Studie zusammenfassen und bewerten|резюмировать исследование|b2-2:"Die Studie kommt zu dem Ergebnis", b2-2:"Allerdings ist die Aussagekraft der Studie begrenzt."
b2s10|sh|Vortrag strukturieren: einleiten, gliedern, abschließen|структурировать доклад|b2-7:"In meinem Vortrag geht es um", b2-7:"Damit komme ich zum Schluss."
b2s11|sh|mit dem eigenen Land vergleichen|сравнивать со своей страной|b2-7:"In meinem Heimatland ist die Situation ganz anders"
b2s12|sh|Grafiken beschreiben und Entwicklungen erklären|описывать графики|b2-12:"Die Grafik gibt Auskunft über", b2-12:"Ein möglicher Grund dafür könnte sein"
b2s13|sh|sich beschweren, Forderungen stellen|жаловаться, требовать|b2-10:"Ich erwarte, dass Sie mir einen Teil der Kursgebühr erstatten.", b2-8:"Leider müssen wir die Lieferung vom 3. März reklamieren."
b2s14|sh|höflich um Auskunft bitten (formell)|вежливо запрашивать информацию|b2-5:"Ich wäre Ihnen dankbar, wenn Sie mir mitteilen könnten"
b2s15|sh|gemeinsam planen, Aufgaben verteilen, Ergebnis festhalten|планировать, распределять задачи|b2-11:"Wer kümmert sich um", b2-11:"Dann halten wir fest"
b2s16|sh|über Erfahrungen berichten (Buch, Film, Reise) und bewerten|рассказывать об опыте|b2-14:"Ich möchte euch von einem Buch erzählen", b2-14:"Besonders gut gefallen hat mir, dass"
b2s17|sh|Bedingungen nennen, Folgen ankündigen|ставить условия|b2-10:"Sofern Sie keine Lösung anbieten"
b2s18|sh|Bewerbung und Vorstellungsgespräch: sich präsentieren, nachfragen|собеседование|b2-13:"Mit großem Interesse habe ich Ihre Anzeige gelesen.", b2-13:"Darf ich nach den Arbeitszeiten fragen?"
b2s19|sh|Konflikte ansprechen (Ich-Botschaften), Vereinbarungen treffen|затрагивать конфликты, договариваться|b2-3:"Ich habe das Gefühl, dass", b2-3:"Bis zum nächsten Gespräch vereinbaren wir"
b2s20|sh|Probleme und Störungen melden, um Hilfe bitten|сообщать о сбоях|b2-9:"Das Gerät funktioniert nicht mehr.", task:b2-9.2
b2s21|sh|Gefühle und Eindrücke beschreiben, Vergleiche ziehen|описывать впечатления|b2-5:"Ich fühle mich, als hätte ich Fieber."
b2s22|sh|zusammenfassen und Schlussfolgerungen ziehen|подводить итог|b2-12:"Zusammenfassend lässt sich sagen", b2-3:"Abschließend möchte ich betonen"
b2s23|sh|Ursachen und Folgen darstellen|причины и следствия|b2-8:"Aufgrund der hohen Kosten", b2-8:"Infolgedessen stiegen die Preise."
# --- Themen ---
b2t1|th|Studium, Hochschule, Prüfungen|учёба в вузе|l:b2-1
b2t2|th|Wissenschaft und Forschung|наука|l:b2-2
b2t3|th|Arbeitswelt, Arbeitsformen, Homeoffice|мир труда|l:b2-3, r:homeoffice
b2t4|th|Umwelt, Energie, Nachhaltigkeit|экология и энергия|l:b2-4, r:plastik
b2t5|th|Gesundheit, Prävention, Gesundheitssystem|здоровье и профилактика|l:b2-5
b2t6|th|Medien, Digitalisierung, Datenschutz|медиа и цифровизация|l:b2-6
b2t7|th|Migration, Integration, Demografie|миграция и демография|l:b2-7
b2t8|th|Wirtschaft, Handel, Konsum|экономика и торговля|l:b2-8
b2t9|th|Technik, künstliche Intelligenz|техника и ИИ|l:b2-9
b2t10|th|Sprachen, Mehrsprachigkeit, Bildung|языки и образование|l:b2-10
b2t11|th|Wohnen, Stadt und Land|жильё, город и деревня|l:b2-11, r:wohnungsnot
b2t12|th|Statistik, gesellschaftliche Entwicklungen|статистика|l:b2-12
b2t13|th|Beruf, Bewerbung, Arbeitsrecht|профессия, заявление, трудовое право|l:b2-13
b2t14|th|Kultur, Literatur, Film, Erlebnisse|культура|l:b2-14
# --- Kann-Beschreibungen Lesen ---
b2k1|kl|Meinungen und Standpunkte in Texten erkennen und zuordnen|распознавать мнения|task:b2-3.0, task:b2-7.0
b2k2|kl|Zeitungsartikel im Detail verstehen|понимать газетную статью детально|task:b2-5.0, task:b2-8.2
b2k3|kl|Textzusammenhang erkennen (Sätze einsetzen)|понимать связность текста|task:b2-8.0
b2k4|kl|Global verstehen: Hauptaussage / Überschrift zuordnen|глобальное понимание|task:b2-10.0
b2k5|kl|Regeln, Vorschriften, Verträge verstehen|понимать правила и договоры|task:b2-1.0, task:b2-13.2
b2k6|kl|wissenschaftliche/populärwissenschaftliche Texte verstehen|научно-популярные тексты|task:b2-2.0
b2k7|kl|grammatische und lexikalische Strukturen im Text erkennen (Sprachbausteine)|Sprachbausteine|task:b2-6.0, task:b2-13.1
# --- Hören ---
b2k8|kh|kurze Mitteilungen, Nachrichten, Radiotipps verstehen|короткие сообщения|task:b2-9.0, task:b2-14.1
b2k9|kh|Interviews verstehen|понимать интервью|task:b2-6.1
b2k10|kh|Gesprächsrunden und Radiodiskussionen folgen, Positionen zuordnen|дискуссии|task:b2-4.0, task:b2-11.0
b2k11|kh|Vorträgen folgen|понимать доклад|task:b2-2.1
b2k12|kh|Beratungs- und Dienstgespräche im Detail verstehen|консультации и служебные разговоры|task:b2-1.2, task:b2-13.3, task:b2-3.2
# --- Schreiben ---
b2k13|ks|Forumsbeitrag: Meinung argumentativ darstellen|сообщение на форуме с аргументами|task:b2-3.1, task:b2-8.1
b2k14|ks|formelle Nachricht: Anfrage, Bitte um Information|формальное письмо|task:b2-5.1, task:b2-13.0
b2k15|ks|halbformelle E-Mail: Beschwerde, Reklamation|жалоба, рекламация|task:b2-10.1, task:b2-8.3
b2k16|ks|Grafik schriftlich beschreiben (TestDaF)|описать график письменно|task:b2-12.0
b2k17|ks|Bericht (Unfallbericht, Protokoll)|отчёт, протокол|task:b2-13.4
# --- Sprechen ---
b2k18|km|Vortrag halten (Goethe B2 Teil 1)|доклад|task:b2-7.1
b2k19|km|diskutieren, Gegenargumente aufnehmen (Goethe B2 Teil 2 / telc Teil 2)|дискуссия|task:b2-4.1
b2k20|km|gemeinsam planen (telc Teil 3)|совместное планирование|task:b2-11.1
b2k21|km|über Erfahrungen berichten (telc Teil 1)|рассказ об опыте|task:b2-14.0
b2k22|km|Rat geben, Hypothesen formulieren, Grafik mündlich beschreiben (TestDaF)|совет, гипотеза, график устно|task:b2-1.1, task:b2-9.1, task:b2-12.1
b2k23|km|berufliche Gespräche: Mitarbeitergespräch, Störung melden|служебные разговоры|task:b2-3.3, task:b2-9.2
# --- Textsorten ---
b2x1|tl|Blog- und Forumsbeiträge|блоги и форумы|task:b2-3.0
b2x2|tl|Zeitungs- und Zeitschriftenartikel|статьи|task:b2-5.0, task:b2-8.0
b2x3|tl|Leserbriefe|письма читателей|task:b2-7.0
b2x4|tl|Ordnungen, Vorschriften, Benutzungsordnungen|правила, регламенты|task:b2-1.0
b2x5|tl|populärwissenschaftliche Texte|научно-популярные тексты|task:b2-2.0
b2x6|tl|Informationstexte für Beruf und Verwaltung|служебные информационные тексты|task:b2-8.2, task:b2-13.2
b2x7|tl|formelle Briefe (Absage)|деловые письма|task:b2-13.1
b2x8|tt|Nachrichten, Kurzmeldungen, Kulturtipps|новости, анонсы|task:b2-9.0, task:b2-14.1
b2x9|tt|Interview|интервью|task:b2-6.1
b2x10|tt|Radiodiskussion, Gesprächsrunde|радиодискуссия|task:b2-4.0, task:b2-11.0
b2x11|tt|Vortrag|доклад|task:b2-2.1
b2x12|tt|Beratungsgespräch, Teambesprechung, Smalltalk|консультация, планёрка, смолтолк|task:b2-1.2, task:b2-3.2, task:b2-14.2
b2x13|ts|Forumsbeitrag|сообщение на форуме|task:b2-3.1
b2x14|ts|formelle Nachricht, halbformelle E-Mail|формальное письмо|task:b2-5.1, task:b2-10.1
b2x15|ts|Grafikbeschreibung|описание графика|task:b2-12.0
b2x16|ts|Bericht, Reklamation|отчёт, рекламация|task:b2-13.4, task:b2-8.3
`);

STDX('B2', 'DVV «Themen und Grammatik B2» (Berufssprachkurs)', `
# --- Grammatik: alle Punkte der Liste; frühere Stufen über g:-Verweise ---
b2v1|gr|Indirekte Fragen|косвенные вопросы|g:indirekte-fragen
b2v2|gr|Konjunktiv II Gegenwart und Vergangenheit|Konjunktiv II настоящего и прошедшего|g:konj2, g:konj2-verg
b2v3|gr|Perfekt, Präteritum, Plusquamperfekt|прошедшие времена|g:perfekt, g:praeteritum, g:plusquam
b2v4|gr|Futur I und Futur II|Futur I и II|g:futur1, g:futur2
b2v5|gr|Pronomen „es“|местоимение es|g:es
b2v6|gr|Präpositionen mit Akkusativ, Dativ, Wechselpräpositionen|предлоги с Akk, Dat, двойного управления|g:praep-modal, g:praep-ort, g:wechselpraep
b2v7|gr|Präpositionen mit Genitiv|предлоги с Genitiv|g:genitiv-praep, g:gen-praep-b2
b2v8|gr|temporale Präpositionen|временные предлоги|g:praep-zeit, g:zeitangaben
b2v9|gr|finale, kausale, konditionale Präpositionen|предлоги цели, причины, условия|g:praep-fkk
b2v10|gr|Verben mit Präpositionen|глаголы с предлогами|g:verb-praep
b2v11|gr|Relativsätze|относительные придаточные|g:relativ
b2v12|gr|Finalsätze|придаточные цели|g:umzu
b2v13|gr|Kausalsätze|придаточные причины|g:nebensatz, b2-10:"Da ich mich gezielt auf die Goethe-Prüfung vorbereite"
b2v14|gr|Konditionalsätze|условные придаточные|g:konsekutiv, g:konj2
b2v15|gr|Konsekutivsätze|придаточные следствия|g:konsekutiv
b2v16|gr|Konzessiv- und Adversativsätze|уступительные и противительные|g:obwohl, g:konzessiv
b2v17|gr|Modalsätze: indem, dadurch dass, ohne dass|придаточные образа действия|g:indem, b2-13:"erklärt sich dadurch, dass"
b2v18|gr|doppelte Konjunktionen|двойные союзы|g:zweiteilig
b2v19|gr|Adjektivdeklination|склонение прилагательных|g:adjdekl
b2v20|gr|Nomen-Verb-Verbindungen; Nominalisierung|NVV, номинализация|g:nvv, g:nominalisierung
b2v21|gr|Passiv Präsens, Präteritum, Perfekt|пассив во всех временах|g:passiv, g:passiv-perfekt
b2v22|gr|Zustandspassiv|пассив состояния|g:zustandspassiv
b2v23|gr|Passiversatzformen|замена пассива|g:passiversatz
b2v24|gr|Modalpartikel|модальные частицы|g:modalpartikel
b2v25|gr|Konjunktiv I und indirekte Rede|Konjunktiv I|g:konj1
b2v26|gr|Irreale Vergleichssätze|нереальное сравнение|g:als-ob
b2v27|gr|Erweiterte Infinitivsätze|распространённые инфинитивные обороты|g:inf-perfekt, g:zu-inf
b2v28|gr|Partizip I|Partizip I|g:partizipattr
b2v29|gr|Subjektive Modalverben|субъективные модальные глаголы|g:futur2
b2v30|gr|Satzbau|порядок слов|g:mittelfeld
# --- Themen (Beruf) ---
b2v31|th|Berufliche Orientierung, Beratungsgespräch, Fort- und Weiterbildung, Anerkennung von Berufsabschlüssen|профориентация, повышение квалификации, признание дипломов|task:b2-1.2
b2v32|th|Arbeitsagentur und Jobcenter: sich arbeitssuchend/arbeitslos melden, Eingliederungsvereinbarung|агентство по труду|task:b2-13.3
b2v33|th|Wirtschaft und Unternehmen: Existenzgründung, Unternehmensformen, IHK/Handwerkskammer|основание бизнеса, формы предприятий|task:b2-8.2
b2v34|th|Bewerbung: Anschreiben, Lebenslauf, Lücken, Vorstellungsgespräch, Absagen und Zusagen|заявление, резюме, собеседование|l:b2-13, task:b2-13.1, b2-13:"Die Lücke im Lebenslauf erklärt sich dadurch"
b2v35|th|Arbeitsverhältnisse: Arbeitsvertrag, Gehaltsabrechnung, Steuern, Sozialversicherung|договор, зарплата, налоги, соцстрахование|task:b2-13.2, task:b2-13.0
b2v36|th|Rechte und Pflichten: Kündigungsarten, Urlaubsantrag|права и обязанности: виды увольнения, отпуск|b2-13:"ordentliche und die fristlose Kündigung", b2-13:"Hiermit beantrage ich Urlaub"
b2v37|th|Smalltalk und Betriebsfeiern, Duzen und Siezen, Tabuthemen|смолтолк, «ты» и «вы»|task:b2-14.2, b2-14:"Über Gehalt, Politik und Religion"
b2v38|th|Teambesprechung, Protokoll, Arbeitsaufträge, Urlaubsplanung|планёрка, протокол|task:b2-3.2
b2v39|th|Konflikte am Arbeitsplatz, Ich-Botschaften, Mitarbeitergespräch, Vereinbarkeit von Familie und Beruf|конфликты, беседа с сотрудником|task:b2-3.3
b2v40|th|Materialbeschaffung: Bestellung, Lieferung, Reklamation; Kundenkommunikation, Entschädigung|заказ, поставка, рекламация, клиенты|task:b2-8.3, b2-8:"Als Entschädigung bieten wir Ihnen"
b2v41|th|Störung der Arbeitsabläufe: Störungen melden, Betriebsanleitung, um Hilfe bitten|сбои в работе|task:b2-9.2
b2v42|th|Arbeitsschutz und Sicherheit: Unfälle, Unfallbericht|охрана труда, отчёт о несчастном случае|task:b2-13.4
`);

/* ===== C1 ===== */
STDL('C1', 'Goethe-Zertifikat C1 — Prüfungsziele, Testbeschreibung (Kann-Beschreibungen, Textsorten); TestDaF (TDN 4–5)', `
# --- Grammatik (Goethe C1 / Profile deutsch C1) ---
c1g1|gr|Wissenschaftssprache: unpersönliche Konstruktionen, Hedging|научный стиль: безличность, осторожность|g:wiss-stil
c1g2|gr|komplexe Attribute, Gerundiv (zu + Partizip I)|сложные определения, Gerundiv|g:erw-partizip
c1g3|gr|Vergleichskonstruktionen, absoluter Komparativ|сравнения, абсолютный компаратив|g:vergleiche
c1g4|gr|Argumentationskonnektoren|связки аргументации|g:argument
c1g5|gr|präzisierende Verbindungsadverbien|уточняющие связки|g:verbindungsadv
c1g6|gr|Textgliederungssignale|сигналы структуры|g:gliederung
c1g7|gr|subjektiver Gebrauch der Modalverben (sollen/wollen; Vermutung über Vergangenes)|субъективные модальные глаголы|g:modal-subj
c1g8|gr|Redewiedergabe ohne Konjunktiv; Verben des Sagens|передача чужой речи|g:redewiedergabe
c1g9|gr|indirekte Rede: Fragen und Aufforderungen|косвенная речь: вопросы и просьбы|g:indirekt-c1
c1g10|gr|Funktionsverbgefüge und Aktionsarten|функциональные глагольные сочетания|g:fvg
c1g11|gr|Alternativen zu Modalverben|альтернативы модальным глаголам|g:modal-alt
c1g12|gr|uneingeleitete Konditionalsätze|условие без wenn|g:uneingeleitet
c1g13|gr|zweiteilige konzessive und restriktive Konnektoren|двойные связки уступки и ограничения|g:konn-c1
c1g14|gr|Passivvarianten: bekommen-Passiv, Gerundiv, Passivwahl im Text|варианты пассива|g:passiv-c1
c1g15|gr|irreale Folgesätze: zu …, als dass|нереальное следствие|g:irreal-folge
c1g16|gr|gehobene Präpositionen mit Dativ und Genitiv|книжные предлоги|g:praep-c1
c1g17|gr|Adjektive und Partizipien mit Präpositionen|прилагательные с предлогами|g:adj-praep
c1g18|gr|Textkohärenz: Verweismittel|связность: отсылки|g:kohaerenz
c1g19|gr|Verbpräfixe und ihre Bedeutung|приставки глаголов|g:vorsilben
c1g20|gr|Graduierung, Adjektivsuffixe|степень и суффиксы прилагательных|g:graduierung
c1g21|gr|Adjektivdeklination nach Artikelwörtern (sämtliche, etliche, mehrere)|окончания после артиклевых слов|g:artikelwoerter
c1g22|gr|Verben mit Genitiv und mit zwei Akkusativen|глаголы с Genitiv и двумя Akk|g:genitiv-verben
c1g23|gr|Ersatzinfinitiv|Ersatzinfinitiv|g:ersatzinf
c1g24|gr|Partizipialsätze|причастные обороты|g:partizipialsatz
c1g25|gr|Variationen der Satzstellung, Apposition|порядок слов, приложения|g:satzstellung
c1g26|gr|Umformung: Konnektor – Adverb – Präposition|союз — наречие — предлог|g:umformung
c1g27|gr|Nomensuffixe und Genus|суффиксы существительных|g:nachsilben
# --- Sprachhandlungen ---
c1s1|sh|wissenschaftlich formulieren, vorsichtig behaupten|формулировать научно и осторожно|c1-1:"Es ist davon auszugehen, dass", c1-1:"Die Befunde legen nahe, dass"
c1s2|sh|Daten präzise vergleichen und Entwicklungen erklären|точно сравнивать данные|c1-2:"Auffällig ist, dass sich der Anteil", c1-2:"Diese Entwicklung lässt sich vermutlich darauf zurückführen"
c1s3|sh|eine These aufstellen, Gegenargumente entkräften|выдвигать тезис, опровергать|c1-3:"Zunächst ist festzuhalten, dass", c1-3:"Dem ist entgegenzuhalten, dass"
c1s4|sh|präzisieren, korrigieren, veranschaulichen|уточнять, исправлять, иллюстрировать|c1-3:"Dies lässt sich am Beispiel", c1-3:"vielmehr eines für"
c1s5|sh|sich von fremden Behauptungen distanzieren|дистанцироваться от чужих утверждений|c1-4:"Der Studie soll ein methodischer Fehler zugrunde liegen.", c1-4:"Die Autorin will die Daten selbst erhoben haben."
c1s6|sh|Aussagen, Fragen und Forderungen anderer wiedergeben|передавать слова, вопросы, требования|c1-5:"Auf die Frage, ob", c1-5:"Er forderte, man möge"
c1s7|sh|verhandeln, Forderungen begründen, Kompromisse schließen|вести переговоры|c1-6:"halte ich ein Gehalt von", task:c1-6.1, task:c1-9.1
c1s8|sh|Register wechseln (informell → formell)|менять регистр|task:c1-6.0
c1s9|sh|Bedingungen und Einschränkungen formulieren|формулировать условия и ограничения|c1-7:"es sei denn, die Politik handelt", c1-7:"Sollte sich nichts ändern"
c1s10|sh|ethisch abwägen, Stellung beziehen|этически взвешивать|c1-8:"Aus ethischer Sicht ist zu bedenken", c1-8:"Ich halte die Widerspruchslösung für vertretbar"
c1s11|sh|in Diskussionen Einigung herbeiführen|приходить к согласию|c1-9:"Könnten wir uns darauf einigen"
c1s12|sh|technische Probleme präzise schildern|описывать технические проблемы|c1-10:"folgende Fehlermeldung", task:c1-10.1
c1s13|sh|Produkte präsentieren, Kunden beraten|презентовать продукт, консультировать|c1-11:"Darf ich Ihnen kurz unser brandneues Modell vorstellen?", task:c1-11.2
c1s14|sh|auf Beschwerden eingehen, Entgegenkommen zeigen|реагировать на жалобы|c1-11:"Wir bedauern die Unannehmlichkeiten", c1-11:"Als Zeichen unseres Entgegenkommens"
c1s15|sh|mit Kritik umgehen, Fehler einräumen|реагировать на критику|c1-12:"Den Fehler hätte ich früher bemerken müssen", task:c1-12.1
c1s16|sh|ein Kunstwerk beschreiben und deuten|описывать и толковать произведение|c1-13:"Im Vordergrund sieht man", task:c1-13.2
c1s17|sh|Ursachen, Folgen und Lösungen differenziert darstellen|причины, следствия, решения|c1-14:"Aufgrund der demografischen Entwicklung", c1-14:"Durch die Einführung einer Bürgerversicherung"
c1s18|sh|einen Vortrag strukturiert halten|структурированный доклад|task:c1-7.0, c1-4:"Ich möchte heute auf drei Aspekte eingehen."
# --- Themen ---
c1t1|th|Wissenschaft und Studium|наука и учёба|l:c1-1, l:c1-4
c1t2|th|Gesellschaft und Demografie|общество и демография|l:c1-2
c1t3|th|Bildung und Chancengleichheit|образование и равенство|l:c1-7, l:c1-3
c1t4|th|Medien und Öffentlichkeit|медиа и общественность|l:c1-5
c1t5|th|Arbeitswelt, Karriere, Arbeitsrecht|мир труда, карьера, трудовое право|l:c1-6, l:c1-12
c1t6|th|Medizin und Ethik|медицина и этика|l:c1-8
c1t7|th|Klima, Umwelt, Energie|климат и энергия|l:c1-9
c1t8|th|Technik, KI, Datenschutz|техника, ИИ, защита данных|l:c1-10
c1t9|th|Wirtschaft, Handel, Kunden|экономика, торговля, клиенты|l:c1-11
c1t10|th|Psychologie, Glück, Kunst und Kultur|психология, счастье, искусство|l:c1-13
c1t11|th|Sozialstaat und Zukunft der Arbeit|социальное государство|l:c1-14
# --- Kann-Beschreibungen Lesen ---
c1k1|kl|komplexe Sachtexte global und im Detail verstehen (Zusammenfassung)|понимать сложные тексты|task:c1-1.0, task:c1-9.0
c1k2|kl|Standpunkte in mehreren Texten erkennen und vergleichen|сравнивать позиции в нескольких текстах|task:c1-5.0, task:c1-13.0
c1k3|kl|Textzusammenhänge rekonstruieren (Lückentext)|восстанавливать связи текста|task:c1-3.1, task:c1-10.0
c1k4|kl|Fach- und Verwaltungstexte, Verträge, Protokolle verstehen|служебные и правовые тексты|task:c1-7.1, task:c1-12.0, task:c1-14.2, task:c1-6.2
# --- Hören ---
c1k5|kh|Vorlesungen folgen und Notizen machen|понимать лекцию, конспектировать|task:c1-1.1
c1k6|kh|Radiointerviews und Diskussionen: Hauptaussagen und Haltungen|интервью и дискуссии|task:c1-4.0, task:c1-8.0
c1k7|kh|berufliche Gespräche (Messe, Support, Beratung) im Detail verstehen|служебные разговоры|task:c1-11.0, task:c1-10.1, task:c1-14.0
c1k8|kh|Führungen und Präsentationen folgen|экскурсии и презентации|task:c1-13.1
# --- Schreiben ---
c1k9|ks|zu einem Thema argumentativ Stellung nehmen (ca. 200 Wörter)|аргументированный текст|task:c1-3.0, task:c1-8.1, task:c1-14.1, task:c1-10.2
c1k10|ks|Grafiken präzise beschreiben und deuten (TestDaF)|описание графика|task:c1-2.0
c1k11|ks|Texte vom informellen ins formelle Register übertragen|смена регистра|task:c1-6.0
c1k12|ks|formelle Schreiben: Beschwerdeantwort, Kündigung|деловые письма|task:c1-11.1, task:c1-12.2
c1k13|ks|Berichte mit Redewiedergabe verfassen|отчёт с косвенной речью|task:c1-5.1
# --- Sprechen ---
c1k14|km|Vortrag halten (Goethe C1 Aufgabe 1)|доклад|task:c1-7.0, task:c1-13.2
c1k15|km|diskutieren und gemeinsam entscheiden (Aufgabe 2)|дискуссия и решение|task:c1-9.1
c1k16|km|verhandeln|переговоры|task:c1-6.1
c1k17|km|Stellung nehmen, Grafik mündlich (TestDaF)|позиция, график устно|task:c1-4.1, task:c1-2.1
c1k18|km|berufliche Gespräche: Kritikgespräch, Präsentation|служебные разговоры|task:c1-12.1, task:c1-11.2
# --- Textsorten ---
c1x1|tl|wissenschaftliche und populärwissenschaftliche Texte|научные тексты|task:c1-1.0, l:c1-1
c1x2|tl|Kommentare, Stellungnahmen, Meinungstexte|комментарии и мнения|task:c1-5.0, task:c1-13.0
c1x3|tl|Gesetzes- und Informationstexte|правовые и информационные тексты|task:c1-7.1
c1x4|tl|Stellenanzeigen, Arbeitszeugnisse, Protokolle|вакансии, характеристики, протоколы|task:c1-6.2, task:c1-12.0, task:c1-14.2
c1x5|tt|Vorlesung|лекция|task:c1-1.1
c1x6|tt|Radiointerview, Radiodiskussion|интервью, радиодискуссия|task:c1-4.0, task:c1-8.0
c1x7|tt|Kunden-, Beratungs- und Servicegespräche|разговоры с клиентами|task:c1-11.0, task:c1-10.1, task:c1-14.0
c1x8|tt|Führung|экскурсия|task:c1-13.1
c1x9|ts|Erörterung / argumentativer Text|аргументированный текст|task:c1-3.0, task:c1-14.1
c1x10|ts|Grafikbeschreibung|описание графика|task:c1-2.0
c1x11|ts|formelle Briefe und E-Mails|деловые письма|task:c1-6.0, task:c1-11.1, task:c1-12.2
c1x12|ts|Bericht, Forumsbeitrag|отчёт, сообщение на форуме|task:c1-5.1, task:c1-10.2
`);

STDX('C1', 'Hueber «Sicher! C1» — Grammatikübersicht', `
c1h1|gr|Subjektive Bedeutung der Modalverben|субъективные модальные глаголы|g:modal-subj
c1h2|gr|Vorsilben miss-, zer-, ent-, de-|приставки miss-, zer-, ent-, de-|g:vorsilben
c1h3|gr|Zweiteilige Konnektoren|двойные связки|g:konn-c1
c1h4|gr|Feste Nomen-Verb-Verbindungen|устойчивые сочетания|g:fvg, g:nvv
c1h5|gr|Modalverben und ihre Alternativen|альтернативы модальным глаголам|g:modal-alt
c1h6|gr|Irreale Folgesätze|нереальное следствие|g:irreal-folge
c1h7|gr|Adjektivendungen nach Artikelwörtern|окончания после артиклевых слов|g:artikelwoerter
c1h8|gr|Funktionen des Pronomens es|функции es|g:es
c1h9|gr|Graduierung von Adjektiven|степень прилагательных|g:graduierung
c1h10|gr|Vorsilben be- und ver-|приставки be-, ver-|g:vorsilben
c1h11|gr|Indirekte Rede: Fragen und Imperativ|косвенная речь: вопросы и императив|g:indirekt-c1
c1h12|gr|Redewiedergabe mit nach, laut, zufolge, wie|передача речи с nach, laut, zufolge, wie|g:redewiedergabe
c1h13|gr|Präpositionen mit Dativ|предлоги с Dativ|g:praep-c1
c1h14|gr|Nachsilben bei Nomen|суффиксы существительных|g:nachsilben
c1h15|gr|Verweiswörter|слова-отсылки|g:kohaerenz
c1h16|gr|Verbalstil – Nominalstil|глагольный и именной стиль|g:umformung, g:nominalisierung
c1h17|gr|Satzstrukturen: kausal|причинные связи|g:umformung
c1h18|gr|Wortbildung Adjektive; Nachsilben bei Adjektiven|словообразование прилагательных|g:graduierung
c1h19|gr|Rund um das Passiv|всё о пассиве|g:passiv-c1, g:passiversatz
c1h20|gr|Satzstrukturen: konditional und konzessiv|условие и уступка|g:umformung, g:konn-c1, g:uneingeleitet
c1h21|gr|Adjektive und Partizipien mit Präpositionen|прилагательные с предлогами|g:adj-praep
c1h22|gr|Präzisierende Verbindungsadverbien|уточняющие связки|g:verbindungsadv
c1h23|gr|Variationen der Satzstellung|вариации порядка слов|g:satzstellung
c1h24|gr|Satzstrukturen: temporal und final|время и цель|g:umformung
c1h25|gr|Satzstrukturen: konsekutiv und modal|следствие и способ|g:umformung
c1h26|gr|Vergleiche|сравнения|g:vergleiche
c1h27|gr|Vorsilben er- und re-|приставки er-, re-|g:vorsilben
c1h28|gr|Präpositionen mit Genitiv|предлоги с Genitiv|g:praep-c1
c1h29|gr|Partizipialsätze|причастные обороты|g:partizipialsatz
c1h30|gr|Vorsilben durch-, über-, um-, unter-|приставки durch-, über-, um-, unter-|g:vorsilben
c1h31|th|Kunst und Kultur|искусство и культура|task:c1-13.1, task:c1-13.2
c1h32|th|Glück und Psychologie|счастье и психология|l:c1-13, task:c1-13.0
`);

STDX('C1', 'DVV «Themen und Grammatik C1» (Beruf)', `
# --- Grammatik ---
c1d1|gr|N-Deklination|n-склонение|g:n-dekl
c1d2|gr|Tempora; Futur I und II für Vermutungen|времена; Futur для предположений|g:plusquam, g:futur2
c1d3|gr|Verbvalenz; Verben mit Präpositionen|валентность, глаголы с предлогами|g:dat-akk, g:verb-praep, g:genitiv-verben
c1d4|gr|definite und indefinite Artikelwörter|определённые и неопределённые артиклевые слова|g:artikelwoerter
c1d5|gr|Modalpartikel|модальные частицы|g:modalpartikel
c1d6|gr|„sprechende“ Präpositionen, Präpositionen der Referenz|«говорящие» предлоги, предлоги отсылки|g:praep-c1
c1d7|gr|Konjunktiv II; Konjunktiv I und indirekte Rede|Konjunktiv II и I|g:konj2-verg, g:konj1, g:indirekt-c1
c1d8|gr|Passiversatzformen|замена пассива|g:passiversatz
c1d9|gr|Wortbildung Adjektive; Graduierung|словообразование прилагательных, степень|g:graduierung
c1d10|gr|Nomen-Verb-Verbindungen; Nominalisierung|NVV, номинализация|g:fvg, g:nominalisierung
c1d11|gr|Präpositionaladverbien|местоименные наречия|g:da-wo, g:kohaerenz
c1d12|gr|Pronomen „es“|местоимение es|g:es
c1d13|gr|Zweiteilige Konnektoren; Konjunktionen; Konjunktionaladverbien|двойные связки, союзы, наречия-связки|g:konn-c1, g:umformung, g:verbindungsadv
c1d14|gr|Subjektive Modalverben|субъективные модальные глаголы|g:modal-subj
c1d15|gr|Ersatzinfinitive|Ersatzinfinitiv|g:ersatzinf
c1d16|gr|Adjektive/Partizipien mit Präpositionen|прилагательные с предлогами|g:adj-praep
c1d17|gr|Absoluter Komparativ|абсолютный компаратив|g:vergleiche
c1d18|gr|Verben mit Genitiv; Verben mit zwei Akkusativen|глаголы с Genitiv и двумя Akk|g:genitiv-verben
c1d19|gr|Partizipialkonstruktionen; Attribute|причастные конструкции, определения|g:partizipialsatz, g:erw-partizip
c1d20|gr|Syntax; Appositionen|синтаксис, приложения|g:satzstellung
c1d21|gr|Kohärenzstiftende Mittel|средства связности|g:kohaerenz
# --- Themen (Beruf) ---
c1d22|th|Berufliche Orientierung, Arbeitssuche, Anerkennung, Beratungsgespräch|профориентация, поиск работы, признание дипломов|l:c1-6, task:b2-1.2, task:b2-13.3
c1d23|th|Stellenangebote, Arbeitsmodelle, gendergerechte Sprache, Inklusion und Diskriminierung|вакансии, гендерно-нейтральный язык, инклюзия|task:c1-6.2, task:c1-7.1
c1d24|th|Kontaktanfragen in beruflichen Netzwerken; Existenzgründung|запросы в профессиональных сетях, основание бизнеса|c1-6:"Gern würde ich mich mit Ihnen über", task:b2-8.2
c1d25|th|Bewerbung, Gehaltsverhandlung, Vorstellungsgespräch|заявление, переговоры о зарплате|task:c1-6.1, l:c1-6
c1d26|th|Arbeitsantritt: Datenschutz, adressatengerechte Kommunikation, Smalltalk|начало работы: защита данных, адресная коммуникация|task:c1-10.0, task:c1-6.0, task:b2-14.2
c1d27|th|Arbeitsabläufe und Störungen: Support, Fehlermeldungen, Instruktionen|рабочие процессы и сбои|task:c1-10.1
c1d28|th|Arbeitsübergabe, Teamgespräch, Tagesordnung und Protokoll|передача дел, планёрка, протокол|task:c1-14.2, task:b2-3.2
c1d29|th|Konflikte, Mitarbeitergespräch, Umgang mit Fehlern und Kritik|конфликты, критика|task:c1-12.1, task:b2-3.3
c1d30|th|Produkte und Dienstleistungen: Angebote, Kundenanfragen, Präsentation|продукты и услуги|task:c1-11.0, task:c1-11.2
c1d31|th|Kommunikation mit Kunden: Beschwerdemanagement, Reklamation|работа с жалобами|task:c1-11.1, task:b2-8.3
c1d32|th|Messe: Messegespräche, Verkaufsverhandlung, interkulturelle Missverständnisse|ярмарка, переговоры о продаже|task:c1-11.0, l:c1-11
c1d33|th|Kündigung und Arbeitszeugnis|увольнение и характеристика|task:c1-12.0, task:c1-12.2
c1d34|th|Berufliche Weiterbildung, Onlineschulung|повышение квалификации, онлайн-тренинг|task:c1-6.0, task:c1-14.2
c1d35|th|Sozialversicherungssystem: Rente, Elternzeit/Mutterschutz, Gehaltsabrechnung, Steuern|соцстрахование: пенсия, отпуск по уходу за ребёнком, налоги|task:c1-14.0, task:c1-14.1, task:b2-13.2
c1d36|th|Digitalisierung in der Arbeitswelt|цифровизация труда|l:c1-10, task:c1-14.2
`);

STDL('C2', 'Goethe-Zertifikat C2: GDS — Prüfungsziele/Testbeschreibung (Kann-Beschreibungen, Textsorten, Wortschatz); GeR/CEFR Begleitband C2', `
# --- Sprachliche Mittel: Wortschatz, Stil, Register (GDS: keine Grammatik- und Themenliste, Schwerpunkt Wortschatz und Stil) ---
c2g1|gr|Wirtschaftssprache: Nominalstil, Kennzahlen, Bilanzvokabular|язык экономики|g:wirtschaftssprache
c2g2|gr|Pressesprache: Schlagzeilen, Ellipse, Nominalisierung|язык заголовков|g:schlagzeilen
c2g3|gr|Kollokationen und feste Verb-Nomen-Verbindungen|коллокации|g:kollokationen
c2g4|gr|Fachsprache und Fremdwörter mit deutschen Entsprechungen|терминология|g:fachsprache
c2g5|gr|Wortfamilien und Wortbildung: Bedeutung erschließen|словообразовательные гнёзда|g:wortfamilie
c2g6|gr|Metaphern und bildhafte Sprache|метафоры|g:metaphern
c2g7|gr|Konjunktiv in gehobener Sprache (Wunsch, Einräumung, Konzession)|конъюнктив в книжной речи|g:konj-c2
c2g8|gr|Amts- und Verwaltungssprache|канцелярский стиль|g:amtsdeutsch
c2g9|gr|Komposita: Bildung und Auflösung|сложные слова|g:komposita-c2
c2g10|gr|Rechtssprache|юридический язык|g:rechtssprache
c2g11|gr|Satzperioden, komplexe Satzgefüge|сложные периоды|g:satzperioden
c2g12|gr|Fremdwortplural und Fremdwortflexion|множественное число заимствований|g:fremdwortplural
c2g13|gr|Konnotation, wertende Sprache, Euphemismus|коннотация и оценочность|g:wertung
c2g14|gr|Sprachvarietäten: Österreich, Schweiz, Dialekt|национальные варианты|g:varietaeten
c2g15|gr|Stilmittel (Ironie, Litotes, Anapher, Chiasmus)|стилистические средства|g:stilmittel
c2g16|gr|Rhetorik: Redeaufbau und Überzeugungsmittel|риторика|g:rhetorik
c2g17|gr|Register: neutral, gehoben, umgangssprachlich, salopp|регистры|g:register
c2g18|gr|Paronyme und Bedeutungsnuancen|паронимы и оттенки значения|g:paronyme
# --- Sprachhandlungen ---
c2s1|sh|Geschäftszahlen und Unternehmensentwicklung darstellen|излагать показатели компании|c2-1:"und steigerte den Gewinn um", c2-1:"hält an ihrer Prognose fest"
c2s2|sh|Wirtschaftsnachrichten wiedergeben und einordnen|передавать экономические новости|c2-2:"Analysten warnen vor verfrühter Entwarnung", c2-2:"Die Teuerung hat sich"
c2s3|sh|verhandeln, Bedenken aufnehmen, Bedingungen stellen|вести переговоры|c2-3:"Wären Sie unter der Bedingung bereit, dass", c2-3:"Lassen Sie uns festhalten, worauf wir uns geeinigt haben"
c2s4|sh|wissenschaftliche Befunde differenziert darstellen, Irrtümer richtigstellen|излагать данные, опровергать заблуждения|c2-4:"Neuere Befunde deuten darauf hin, dass", c2-4:"Das ist ein weitverbreiteter Irrtum"
c2s5|sh|höflich, aber deutlich widersprechen; ironisch-distanziert formulieren|вежливо и твёрдо возражать|c2-5:"Ich kann mich des Eindrucks nicht erwehren, dass", c2-5:"Mit Verlaub"
c2s6|sh|Schlussfolgerungen prüfen, vor voreiligen Schlüssen warnen|проверять выводы|c2-6:"wäre voreilig", c2-6:"Man muss zwischen"
c2s7|sh|sich auf Rechtsgrundlagen beziehen, Einwände würdigen|ссылаться на правовую основу|c2-7:"Laut Artikel 20 des Grundgesetzes", c2-7:"Bei aller Kritik darf nicht übersehen werden, dass"
c2s8|sh|Widerspruch einlegen, mit Behörden schriftlich verhandeln|подавать возражение в ведомство|c2-8:"Widerspruch ein", c2-8:"Ich bitte um Fristverlängerung"
c2s9|sh|Rechtslagen erläutern und Interessen abwägen|разъяснять правовое положение|c2-9:"Nach geltendem Recht", c2-9:"Hier gilt es abzuwägen zwischen"
c2s10|sh|Befunde erklären, schlechte Nachrichten taktvoll übermitteln|сообщать диагноз и плохие новости|c2-10:"Ich muss Ihnen leider mitteilen, dass", c2-10:"Die Symptome deuten auf"
c2s11|sh|Wortwahl und Wertungen in Texten entlarven|распознавать оценочность|c2-11:"Die Wortwahl verrät, dass der Autor", c2-11:"ist im Grunde"
c2s12|sh|regionale Varianten erkennen, bei Nichtverstehen nachfragen|распознавать варианты, переспрашивать|c2-12:"In Österreich sagt man dazu", c2-12:"Ich bin mit dem Dialekt nicht vertraut"
c2s13|sh|ein literarisches Werk beurteilen und empfehlen|оценивать и рекомендовать книгу|c2-13:"Der Roman besticht durch", c2-13:"dem sei dieses Buch empfohlen"
c2s14|sh|umformulieren, präzisieren, Missverständnisse ausräumen|перефразировать, уточнять|c2-14:"Anders formuliert", c2-14:"Um Missverständnissen vorzubeugen"
# --- Themen (C2: offen; Schwerpunkte der Plattform) ---
c2t1|th|Wirtschaft: Unternehmen, Märkte, Finanzen|экономика и финансы|l:c2-1, l:c2-2, r:bilanz
c2t2|th|Arbeitswelt, Führung, Verhandlung|управление и переговоры|l:c2-3
c2t3|th|Neurobiologie: Lernen, Gedächtnis, Schlaf, Bewusstsein|нейробиология|l:c2-4, l:c2-5, l:c2-6, r:schlaf-gedaechtnis
c2t4|th|Staat, Verfassung, Föderalismus, Wahlen|государство и конституция|l:c2-7, r:foederalismus
c2t5|th|Verwaltung und Behörden|администрация и ведомства|l:c2-8
c2t6|th|Recht und Justiz|право и правосудие|l:c2-9
c2t7|th|Tiermedizin, Tierschutz, One Health|ветеринария и защита животных|l:c2-10, l:c2-11, r:one-health
c2t8|th|Sprache: Varietäten, Sprachpolitik, Sprachwandel|язык: варианты и политика|l:c2-12, l:c2-14
c2t9|th|Literatur, Übersetzung, Kritik|литература и критика|l:c2-13
# --- Kann-Beschreibungen Lesen ---
c2k1|kl|Meinungstexte: Standpunkte, implizite Bedeutungen und Ironie erschließen (Lesen T1)|мнения, скрытые смыслы, ирония|task:c2-1.0, task:c2-5.0, task:c2-9.0, task:c2-13.0
c2k2|kl|Hauptaussagen komplexer Sachtexte Abschnitten zuordnen (Lesen T2)|главные мысли абзацев|task:c2-4.0, task:c2-7.0, task:c2-11.0
c2k3|kl|Aufbau einer Reportage rekonstruieren (Lesen T3)|восстановить структуру репортажа|task:c2-3.0, task:c2-6.0, task:c2-10.0, task:c2-14.0
c2k4|kl|mehrere Texte selektiv und schnell nach Informationen durchsuchen (Lesen T4)|выборочное чтение|task:c2-2.0, task:c2-8.0, task:c2-12.0
c2k5|kl|unbekannten Wortschatz aus dem Kontext und der Wortbildung erschließen (ohne Wörterbuch)|понимать лексику из контекста|task:c2-1.1, task:c2-2.1, task:c2-3.1, task:c2-4.1, task:c2-5.1, task:c2-6.1, task:c2-7.1, task:c2-8.1, task:c2-9.1, task:c2-10.1, task:c2-11.1, task:c2-12.1, task:c2-13.1, task:c2-14.1
c2k6|kl|lange authentische Texte aus Fachgebieten verstehen (Leselektüre)|длинные аутентичные тексты|r:bilanz, r:schlaf-gedaechtnis, r:foederalismus, r:one-health
# --- Hören ---
c2k7|kh|kurze Radiomeldungen im Detail verstehen (Hören T1)|короткие радиосообщения|task:c2-2.2, task:c2-5.2, task:c2-8.2, task:c2-11.2, task:c2-14.2
c2k8|kh|Positionen zweier Sprecher in einem Gespräch unterscheiden (Hören T2)|различать позиции собеседников|task:c2-3.2, task:c2-6.2, task:c2-9.2, task:c2-12.2
c2k9|kh|längeren Experteninterviews folgen (Hören T3)|экспертное интервью|task:c2-1.2, task:c2-4.2, task:c2-7.2, task:c2-10.2, task:c2-13.2
c2k10|kh|regionale Färbungen und Varietäten verstehen|понимать региональную речь|task:c2-12.2, l:c2-12
# --- Schreiben ---
c2k11|ks|einen Text unter Verwendung vorgegebener Wörter umformulieren (Schreiben T1)|перефразировать текст|task:c2-3.3, task:c2-8.3, task:c2-12.3
c2k12|ks|einen Artikel oder Leserbrief zu kontroversen Aussagen schreiben (Schreiben T2)|статья, письмо читателя|task:c2-1.3, task:c2-5.3, task:c2-7.3, task:c2-10.3
c2k13|ks|eine Buchbesprechung verfassen|рецензия на книгу|task:c2-13.3
c2k14|ks|Amtssprache in verständliche Sprache übertragen (Mediation)|медиация: канцелярит → ясный язык|task:c2-8.3, task:c2-14.0
# --- Sprechen ---
c2k15|km|einen Vortrag halten, Positionen abwägen, Fragen beantworten (Sprechen T1)|доклад с вопросами|task:c2-2.3, task:c2-6.3, task:c2-11.3
c2k16|km|in einer Diskussion überzeugen, widersprechen, Kompromisse finden (Sprechen T2)|дискуссия|task:c2-4.3, task:c2-9.3, task:c2-14.3
c2k17|km|vor Publikum flüssig und rhetorisch wirksam sprechen|выступать перед аудиторией|g:rhetorik, task:c2-6.3
# --- Textsorten ---
c2x1|tl|Kommentar, Essay, Meinungsbeitrag|комментарий, эссе|task:c2-1.0, task:c2-5.0, task:c2-9.0, task:c2-13.0
c2x2|tl|populärwissenschaftlicher Sachtext|научно-популярный текст|task:c2-4.0, task:c2-7.0, task:c2-11.0
c2x3|tl|Reportage|репортаж|task:c2-3.0, task:c2-6.0, task:c2-10.0, task:c2-14.0
c2x4|tl|Angebots- und Informationstexte, Behördenseiten|информационные тексты, сайты ведомств|task:c2-2.0, task:c2-8.0, task:c2-12.0
c2x5|tl|Geschäftsbericht, Bescheid, Urteil, Gesetzestext|отчёт, решение ведомства, закон|r:bilanz, l:c2-8, l:c2-9, l:c2-7
c2x6|tt|Radiomeldung|радионовость|task:c2-2.2, task:c2-5.2, task:c2-8.2
c2x7|tt|Gespräch, Streitgespräch|беседа, спор|task:c2-3.2, task:c2-6.2, task:c2-9.2, task:c2-12.2
c2x8|tt|Experteninterview|экспертное интервью|task:c2-1.2, task:c2-4.2, task:c2-13.2
c2x9|ts|Zusammenfassung / Umformulierung eines Kurzreferats|перефразирование доклада|task:c2-3.3, task:c2-12.3
c2x10|ts|Artikel, Leserbrief|статья, письмо в редакцию|task:c2-1.3, task:c2-5.3, task:c2-10.3
c2x11|ts|Buchbesprechung|рецензия|task:c2-13.3
`);

STDX('C2', 'GeR/CEFR Begleitband — Deskriptoren C2', `
c2c1|kl|implizite Einstellungen, Andeutungen und Untertöne erschließen|выводить скрытые установки и подтексты|task:c2-5.0, task:c2-11.1
c2c2|kl|Ironie, Understatement und Stilmittel erkennen|распознавать иронию и стилистику|g:stilmittel, task:c2-13.0
c2c3|kl|literarische Texte und Kritiken verstehen|понимать литературу и критику|task:c2-13.0, task:c2-13.1
c2c4|kh|Sprecher mit regionalen Varietäten und Akzenten verstehen|понимать акценты и варианты|task:c2-12.2
c2c5|km|Bedeutungsnuancen präzise ausdrücken, Register sicher wechseln|точно передавать оттенки, менять регистр|g:register, g:paronyme
c2c6|ks|Wortschatz durchgehend korrekt und angemessen verwenden|точное употребление лексики|task:c2-14.1, g:kollokationen
c2c7|km|Mediation: Fachinhalte für Laien verständlich machen|медиация: объяснять неспециалистам|task:c2-8.3, task:c2-14.0
`);

/* проверка ссылки: закрыт ли пункт реальным материалом */
function stdLessonText(id) { const L = LESSONS[id]; if (!L) return ''; return [...L.text.map(t => t.t), ...(L.tr || []).map(t => t.de), ...(L.gap || []).map(g => g.q.replace('___', g.o[g.a])), ...(L.rm || []).map(r => r.de), ...(L.tasks || []).flatMap(t => [...(t.model || []), ...(t.text || [])].map(l => l.t))].join(' \n '); }
function stdResolve(ref) {
  let m;
  if ((m = ref.match(/^g:(.+)$/))) { const G = GRAMMAR.find(g => g.id === m[1]); const ok = !!G && !!LESSONS[G.in] && LESSONS[G.in].grammar.includes(G.id); return { ok, href: '#/grammar/' + m[1], label: G ? G.title : m[1], why: ok ? '' : G ? `урок ${G.in} не написан` : 'нет такой темы' }; }
  if ((m = ref.match(/^l:(.+)$/))) { const L = LESSONS[m[1]]; return { ok: !!L, href: '#/lesson/' + m[1], label: L ? `${m[1]} ${L.title}` : m[1], why: L ? '' : 'урок не написан' }; }
  if ((m = ref.match(/^r:(.+)$/))) { const T = READER.find(r => r.id === m[1]); return { ok: !!T, href: '#/reader/' + m[1], label: T ? T.title : m[1], why: T ? '' : 'нет текста' }; }
  if ((m = ref.match(/^tdf:(.+)$/))) { return { ok: typeof TDF === 'undefined' || !!TDF.parts.find(p => p.id === m[1]), href: '#/testdaf/' + m[1], label: 'TestDaF ' + m[1] }; }
  if ((m = ref.match(/^task:([a-z0-9-]+)\.(\d+)$/))) { const L = LESSONS[m[1]]; const t = L && (L.tasks || [])[+m[2]]; return { ok: !!t, href: '#/lesson/' + m[1], label: t ? `${m[1]}: ${t.title}` : ref, why: t ? '' : 'нет задания' }; }
  if ((m = ref.match(/^([a-z0-9-]+):"(.+)"$/))) { const ok = stdLessonText(m[1]).includes(m[2]); return { ok, href: '#/lesson/' + m[1], label: `${m[1]}: «${m[2]}»`, why: ok ? '' : 'фразы нет в уроке' }; }
  return { ok: false, label: ref, why: 'непонятная ссылка' };
}
function stdStatus(lv) { const S = STD[lv]; if (!S) return null; return S.items.map(it => { const rs = it.refs.map(stdResolve); return { ...it, rs, ok: rs.some(r => r.ok), bad: rs.filter(r => !r.ok) }; }); }
