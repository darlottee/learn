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
