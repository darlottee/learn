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
a2g7|gr|Passiv Präsens (rezeptiv): Das Auto wird repariert|Пассив — понимать|a2-12:"wird gerade repariert", a2-7:"wird gerade von der Straße geholt"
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
