/* =====================================================================
   KLAR — словарь: lemma: [перевод, род/часть речи, пояснение, 'формы', пример]
   Формы правильных глаголов и прилагательных строятся автоматически.
   Отделяемые глаголы (aufstehen) распознаются по приставке в конце фразы.
   ===================================================================== */
const V_ = (inf, more = '') => { // правильный глагол: все формы Präsens/Präteritum/Partizip
  const s = inf.replace(/e?n$/, ''); const e = /([td]|chn|[^aeioulrhmn][mn])$/.test(s) ? 'e' : ''; const sz = /[sßxz]$/.test(s);
  const pp = /ieren$/.test(inf) || /^(be|ver|er|ent|ge|zer|über)/.test(inf) ? s + e + 't' : 'ge' + s + e + 't';
  return [s + 'e', s + (sz ? '' : e + 's') + 't', s + e + 't', inf, s, s + e + 'te', s + e + 'test', s + e + 'ten', s + e + 'tet', pp, 'zu' + inf, more].join(' ');
};
const A_ = (a, comp, sup) => { // прилагательное: окончания + степени
  const f = w => { const b = /e$/.test(w) ? w.slice(0, -1) : w; return [w, b + 'e', b + 'en', b + 'er', b + 'es', b + 'em']; };
  return [...f(a), ...(comp ? f(comp) : []), ...(sup ? [...f(sup), 'am ' + sup + 'en'] : [])].join(' ');
};
const N_ = 'N'; // имя собственное

const DICT = {
  /* --- служебные слова --- */
  der: ['определённый артикль м.р. (тот самый)', '', 'der · den · dem · des', 'den dem des'],
  die: ['определённый артикль ж.р. и мн.ч.', '', 'die · der · den (Dat мн.)', ''],
  das: ['определённый артикль ср.р.; «это»', '', 'Das ist … — это …', ''],
  ein: ['неопределённый артикль (один, какой-то)', '', 'ein · eine · einen · einem · einer · eines', 'eine einen einem einer eines'],
  eins: ['один (при счёте)', '', '', ''],
  kein: ['не, ни одного (отрицание сущ.)', '', 'kein · keine · keinen · keinem · keiner', 'keine keinen keinem keiner keines keins'],
  ich: ['я', '', 'mich · mir', ''], mich: ['меня', '', 'Akk от ich', ''], mir: ['мне', '', 'Dat от ich', ''],
  du: ['ты', '', 'dich · dir', ''], dich: ['тебя', '', 'Akk от du', ''], dir: ['тебе', '', 'Dat от du', ''],
  er: ['он', '', 'ihn · ihm', ''], ihn: ['его', '', 'Akk от er', ''], ihm: ['ему', '', 'Dat от er / es', ''],
  sie: ['она; они; Sie — Вы (вежливо)', '', 'sie · ihr · ihnen / Ihnen', ''], es: ['оно; формальное подлежащее (es regnet)', '', '', ''],
  wir: ['мы', '', 'uns', ''], uns: ['нас, нам; друг друга', '', '', ''], ihr: ['вы (мн.); её, их; ей', '', 'ihr — вы · ihr / ihre — её, их · ihr — ей', 'ihre ihren ihrem ihrer'],
  euch: ['вас, вам', '', '', ''], ihnen: ['им; Ihnen — Вам', '', '', ''], sich: ['себя, -ся; друг друга', '', '', ''],
  man: ['люди вообще (безлично)', '', 'man spricht = говорят', ''],
  mein: ['мой', '', '', 'meine meinen meinem meiner meines'], dein: ['твой', '', '', 'deine deinen deinem deiner'], sein: ['быть; его (притяж.)', 'V', 'bin · bist · ist · sind · seid · war · ist gewesen', 'bin bist ist sind seid war warst waren wart sei seien gewesen seine seinen seinem seiner seines wäre wären'],
  unser: ['наш', '', '', 'unsere unseren unserem unserer'], euer: ['ваш', '', '', 'eure euren eurem eurer'],
  dieser: ['этот', '', 'dieser · diese · dieses · diesen', 'diese dieses diesen diesem'],
  alle: ['все', '', 'alles — всё', ''], alles: ['всё', '', 'alles Gute — всего хорошего', ''],
  etwas: ['что-то, что-нибудь', '', '', ''], nichts: ['ничего', '', '', ''], mehr: ['больше', '', 'viel → mehr → am meisten', ''],
  wer: ['кто', '', 'wen · wem', 'wen'], wem: ['кому; mit wem — с кем', '', '', ''], was: ['что', '', 'Was kostet das? — Сколько стоит?', ''],
  wo: ['где', '', '', ''], woher: ['откуда', '', '', ''], wohin: ['куда', '', '', ''], wann: ['когда', '', '', ''], wie: ['как', '', 'wie viel — сколько; Wie bitte? — Простите?', ''], warum: ['почему', '', '', ''],
  welcher: ['какой (из)', '', '', 'welche welches welchen welchem'],
  und: ['и', '', '', ''], oder: ['или', '', '', ''], aber: ['но', '', '', ''], denn: ['потому что; же (в вопросе)', '', 'порядок слов обычный', ''],
  deshalb: ['поэтому', '', 'после него глагол сразу', ''], dann: ['потом, тогда', '', '', ''], danach: ['после этого', '', '', ''], zuerst: ['сначала', '', '', ''], trotzdem: ['всё равно, тем не менее', '', '', ''], also: ['итак, то есть', '', '', ''],
  als: ['как (в роли); чем (при сравнении)', '', 'als Koch — поваром; billiger als — дешевле, чем', ''],
  nicht: ['не', '', '', ''], ja: ['да; ведь', '', '', ''], nein: ['нет', '', '', ''], doch: ['да нет же; же', '', 'ответ «нет, наоборот» на отрицательный вопрос', ''],
  in: ['в', '', 'im = in dem · ins = in das', 'im ins'], an: ['на, у (вертикально); в (день)', '', 'am = an dem', 'am'], auf: ['на (поверхности)', '', '', ''],
  aus: ['из', '', '+ Dativ', ''], bei: ['у, при', '', 'beim = bei dem', 'beim'], mit: ['с; на (транспорте)', '', '+ Dativ', ''],
  nach: ['в (город, страну); после', '', 'nach Hause — домой', ''], von: ['от, из, с', '', 'vom = von dem', 'vom'], zu: ['к; слишком', '', 'zum = zu dem · zur = zu der', 'zum zur'],
  für: ['для', '', '+ Akkusativ', ''], ohne: ['без', '', '+ Akkusativ', ''], um: ['в (час); вокруг', '', 'um 8 Uhr', ''],
  bis: ['до', '', 'bis morgen — до завтра', ''], seit: ['с (какого-то времени)', '', '+ Dativ; seit drei Tagen', ''], vor: ['перед; назад', '', 'vor dem Essen · vor zwei Tagen', ''],
  neben: ['рядом с', '', '', ''], gegenüber: ['напротив', '', '+ Dativ', ''], über: ['над; о; через', '', '', ''], ab: ['от, с (времени); прочь', '', '', ''],
  hier: ['здесь', '', '', ''], da: ['там, вот', '', '', ''], jetzt: ['сейчас', '', '', ''], heute: ['сегодня', '', '', ''], morgen: ['завтра; утро', '', 'der Morgen — утро', ''], gestern: ['вчера', '', '', ''],
  auch: ['тоже, также', '', '', ''], noch: ['ещё', '', '', ''], nur: ['только', '', '', ''], erst: ['только (не раньше)', '', '', ''], schon: ['уже', '', '', ''], sehr: ['очень', '', '', ''], so: ['так', '', '', ''], oft: ['часто', '', '', ''], manchmal: ['иногда', '', '', ''], gerade: ['как раз, сейчас', '', '', ''],
  bitte: ['пожалуйста', '', 'Wie bitte? — Простите?', ''], danke: ['спасибо', '', 'danke schön · vielen Dank', ''], mal: ['-ка (смягчает просьбу); раз', '', '', ''],
  gern: ['охотно; любить делать', '', 'gern → lieber → am liebsten', 'lieber liebsten'],
  viel: ['много', '', 'viel → mehr → am meisten', 'viele vielen meisten'],

  /* --- приветствие, вежливость --- */
  hallo: ['привет', '', '', ''], hi: ['привет', '', '', ''], tschüss: ['пока', '', '', ''], wiedersehen: ['Auf Wiedersehen — до свидания', 'das', '', ''],
  gut: ['хороший, хорошо', '', 'besser · am besten', A_('gut', 'besser', 'best')], tag: ['день', 'der', 'мн. ч. die Tage · Guten Tag! — Добрый день!', 'tage tagen'],
  dank: ['благодарность', 'der', 'Vielen Dank! — Большое спасибо!', ''], entschuldigung: ['извините; извинение', 'die', '', ''],
  freuen: ['радовать(ся)', 'V', 'Freut mich! — Очень приятно!', V_('freuen')], super: ['супер', '', '', ''], toll: ['здорово', '', '', A_('toll')], okay: ['окей', '', '', ''], oh: ['ой, о', '', '', ''], genau: ['точно', '', '', ''], natürlich: ['конечно', '', '', ''], leider: ['к сожалению', '', '', ''],
  besserung: ['выздоровление', 'die', 'Gute Besserung! — Поправляйтесь!', ''], idee: ['идея', 'die', '', 'ideen'], problem: ['проблема', 'das', 'Kein Problem — не проблема', 'probleme'],
  buchstabieren: ['произносить по буквам', 'V', '', V_('buchstabieren')], name: ['имя', 'der', '', 'namen'],

  /* --- имена и места --- */
  anna: ['Анна', N_, '', 'annas'], paul: ['Пауль', N_, '', 'pauls'], lena: ['Лена', N_, '', ''], jonas: ['Йонас', N_, '', ''], mia: ['Мия', N_, '', ''], ben: ['Бен', N_, '', 'bens'], elif: ['Элиф', N_, '', ''], daria: ['Дарья', N_, '', ''], lukas: ['Лукас', N_, '', ''], sofia: ['София', N_, '', ''], tom: ['Том', N_, '', ''], max: ['Макс', N_, '', ''], klara: ['Клара', N_, '', ''], emma: ['Эмма', N_, '', ''],
  schmidt: ['Шмидт (фамилия)', N_, '', ''], weber: ['Вебер (фамилия)', N_, '', ''], müller: ['Мюллер (фамилия)', N_, '', ''], wagner: ['Вагнер (фамилия)', N_, '', ''],
  frau: ['женщина; жена; госпожа', 'die', 'мн. ч. die Frauen', 'frauen'], herr: ['господин; мужчина', 'der', 'n-склонение: den/dem Herrn', 'herrn herren'],
  deutschland: ['Германия', 'L', '', ''], österreich: ['Австрия', 'L', '', ''], russland: ['Россия', 'L', '', ''], spanien: ['Испания', 'L', '', ''], italien: ['Италия', 'L', '', ''], türkei: ['Турция', 'die', 'aus der Türkei', ''],
  berlin: ['Берлин', N_, '', ''], leipzig: ['Лейпциг', N_, '', ''], hamburg: ['Гамбург', N_, '', ''], münchen: ['Мюнхен', N_, '', ''], wien: ['Вена', N_, '', ''], stuttgart: ['Штутгарт', N_, '', ''], schwarzwald: ['Шварцвальд (горы)', 'der', '', ''],
  bergstraße: ['Бергштрассе (улица)', N_, '', ''], schillerstraße: ['Шиллерштрассе (улица)', N_, '', ''],
  deutsch: ['немецкий (язык)', 'das', '', 'deutsche deutschen'], deutscher: ['немец', 'der', 'die Deutsche — немка', 'deutsche'], englisch: ['английский', 'das', '', ''], russisch: ['русский (язык)', 'das', '', ''], spanisch: ['испанский', 'das', '', ''],
  norden: ['север', 'der', 'im Norden', ''], süden: ['юг', 'der', '', ''], osten: ['восток', 'der', '', ''], westen: ['запад', 'der', '', ''],

  /* --- числа --- */
  null: ['ноль', '', '', ''], zwei: ['два', '', '', ''], drei: ['три', '', '', ''], vier: ['четыре', '', '', ''], fünf: ['пять', '', '', ''], sechs: ['шесть', '', '', ''], sieben: ['семь', '', '', ''], acht: ['восемь', '', '', ''], neun: ['девять', '', '', ''], zehn: ['десять', '', '', ''], elf: ['одиннадцать', '', '', ''], zwölf: ['двенадцать', '', '', ''],
  dreizehn: ['тринадцать', '', '', ''], vierzehn: ['четырнадцать', '', '', ''], sechzehn: ['шестнадцать', '', '', ''], siebzehn: ['семнадцать', '', '', ''], neunzehn: ['девятнадцать', '', '', ''],
  zwanzig: ['двадцать', '', '', ''], dreißig: ['тридцать', '', '', ''], vierzig: ['сорок', '', '', ''], fünfzig: ['пятьдесят', '', '', ''], siebzig: ['семьдесят', '', '', ''], neunzig: ['девяносто', '', '', ''], hundert: ['сто', '', '', ''], zweihundert: ['двести', '', '', ''], dreihundert: ['триста', '', '', ''], achtzehn: ['восемнадцать', '', '', ''], deutschkurs: ['курс немецкого', 'der', '', ''], tausend: ['тысяча', '', '', ''],
  einundzwanzig: ['двадцать один', '', '', ''], zweiundzwanzig: ['двадцать два', '', '', ''], dreiundzwanzig: ['двадцать три', '', '', ''], einunddreißig: ['тридцать один', '', '', ''], sechshundert: ['шестьсот', '', '', ''], dreihundertfünfundvierzig: ['триста сорок пять', '', '', ''],
  erste: ['первый', '', 'am ersten — первого (числа)', 'erster ersten'], dritte: ['третий', '', '', 'dritten'], vierte: ['четвёртый', '', '', 'vierten'], siebte: ['седьмой', '', '', 'siebten'], achte: ['восьмой', '', '', 'achten'], zwölfte: ['двенадцатый', '', '', 'zwölften'], zwanzigste: ['двадцатый', '', '', 'zwanzigsten'], dreißigste: ['тридцатый', '', '', 'dreißigsten'],
  dreimal: ['три раза', '', '', ''], kilo: ['килограмм', 'das', '', ''], euro: ['евро', 'der', '', ''], grad: ['градус', 'das', '', ''], nummer: ['номер', 'die', '', 'nummern'], telefonnummer: ['номер телефона', 'die', '', ''],

  /* --- время --- */
  zeit: ['время', 'die', '', ''], uhr: ['час; часы', 'die', 'um acht Uhr — в восемь часов', 'uhren'], halb: ['половина', '', 'halb neun = 8:30', ''], viertel: ['четверть', 'das', 'Viertel nach / vor', ''], minute: ['минута', 'die', '', 'minuten'], spät: ['поздно', '', 'Wie spät ist es? — Который час?', A_('spät', 'später')], früh: ['рано', '', '', A_('früh', 'früher')], früher: ['раньше', '', '', ''], bald: ['скоро', '', 'Bis bald!', ''], lange: ['долго', '', '', ''],
  woche: ['неделя', 'die', '', 'wochen'], wochenende: ['выходные', 'das', 'am Wochenende', ''], jahr: ['год', 'das', 'мн. ч. die Jahre', 'jahre jahren'], letzte: ['последний, прошлый', '', 'letzte Woche — на прошлой неделе', 'letzten letzter letztes'], jeden: ['каждый', '', '', 'jede jeder jedes'],
  montag: ['понедельник', 'der', '', ''], dienstag: ['вторник', 'der', '', ''], mittwoch: ['среда', 'der', '', ''], donnerstag: ['четверг', 'der', '', ''], freitag: ['пятница', 'der', '', ''], samstag: ['суббота', 'der', '', ''], sonntag: ['воскресенье', 'der', '', ''],
  mai: ['май', 'der', '', ''], juni: ['июнь', 'der', '', ''], juli: ['июль', 'der', '', ''], oktober: ['октябрь', 'der', '', ''], dezember: ['декабрь', 'der', '', ''],
  frühling: ['весна', 'der', '', ''], sommer: ['лето', 'der', '', ''], herbst: ['осень', 'der', '', ''], winter: ['зима', 'der', '', ''],
  abend: ['вечер', 'der', 'am Abend; abends — по вечерам', 'abends'], nachmittag: ['вторая половина дня', 'der', '', ''], nacht: ['ночь', 'die', 'мн. ч. die Nächte', 'nächte nachts'], geburtstag: ['день рождения', 'der', '', ''], weihnachten: ['Рождество', 'das', '', ''],

  /* --- цвета --- */
  schwarz: ['чёрный', '', '', A_('schwarz')], rot: ['красный', '', '', A_('rot')], gold: ['золотой; золото', '', '', ''], gelb: ['жёлтый', '', '', A_('gelb')], blau: ['синий', '', '', A_('blau')], braun: ['коричневый', '', '', A_('braun')], weiß: ['белый', '', '', A_('weiß')], grün: ['зелёный', '', '', A_('grün')], flagge: ['флаг', 'die', '', ''],

  /* --- люди, семья, работа --- */
  familie: ['семья', 'die', '', 'familien'], vater: ['отец', 'der', 'мн. ч. die Väter', 'väter'], mutter: ['мать', 'die', 'мн. ч. die Mütter', 'mütter'], eltern: ['родители', 'die (Pl.)', 'только мн. ч.', ''], bruder: ['брат', 'der', 'мн. ч. die Brüder', 'brüder'], schwester: ['сестра', 'die', '', 'schwestern'],
  kind: ['ребёнок', 'das', 'мн. ч. die Kinder', 'kinder kindern'], sohn: ['сын', 'der', 'мн. ч. die Söhne', 'söhne'], tochter: ['дочь', 'die', 'мн. ч. die Töchter', 'töchter'], mann: ['мужчина; муж', 'der', 'мн. ч. die Männer', 'männer'], mädchen: ['девочка', 'das', '-chen → всегда das', ''],
  freund: ['друг; парень', 'der', '', 'freunde freunden'], freundin: ['подруга; девушка', 'die', '', 'freundinnen'], kollege: ['коллега', 'der', 'n-склонение: den Kollegen', 'kollegen'],
  ledig: ['не женат / не замужем', '', '', ''], verheiratet: ['женат / замужем', '', '', ''], adresse: ['адрес', 'die', '', ''],
  student: ['студент', 'der', 'n-склонение: den Studenten', 'studenten'], studentin: ['студентка', 'die', '', 'studentinnen'], lehrer: ['учитель', 'der', '', 'lehrern'], lehrerin: ['учительница', 'die', 'мн. ч. die Lehrerinnen', 'lehrerinnen'],
  arzt: ['врач', 'der', 'мн. ч. die Ärzte', 'ärzte'], ärztin: ['врач (женщина)', 'die', '', ''], koch: ['повар', 'der', '', ''], ingenieurin: ['инженер (женщина)', 'die', 'der Ingenieur', 'ingenieur'], verkäufer: ['продавец', 'der', '', ''], verkäuferin: ['продавщица', 'die', '', ''], chefin: ['начальница', 'die', 'der Chef', 'chef'],
  polizist: ['полицейский', 'der', '', ''], spieler: ['игрок', 'der', '', ''], kellner: ['официант', 'der', '', ''], bankangestellter: ['служащий банка', 'der', '', ''], postbeamtin: ['служащая почты', 'die', '', ''],
  arbeit: ['работа', 'die', '', ''], arbeitsplatz: ['рабочее место', 'der', '', ''], firma: ['фирма', 'die', '', ''], büro: ['офис', 'das', '', ''], urlaub: ['отпуск', 'der', '', ''], arbeitslos: ['безработный', '', '', ''], spaß: ['удовольствие', 'der', 'Das macht Spaß — это интересно / нравится', ''],
  glücklich: ['счастливый', '', '', A_('glücklich')], nett: ['милый, приятный', '', '', A_('nett')], lieb: ['милый, дорогой', '', 'Liebe Mia — Дорогая Мия', A_('lieb')], krank: ['больной', '', '', A_('krank')], müde: ['уставший', '', '', A_('müde')],

  /* --- глаголы --- */
  heißen: ['называться, зваться', 'V', 'heißt · hieß · hat geheißen', 'heiße heißt heißen hieß geheißen'],
  kommen: ['приходить, прибывать', 'V', 'kam · ist gekommen', 'komme kommst kommt kommen komm kam kamen gekommen'],
  ankommen: ['прибывать', 'V', 'kommt … an · ist angekommen', 'ankommen angekommen anzukommen'], mitkommen: ['пойти вместе', 'V', 'kommt … mit', 'mitkommen mitgekommen'],
  wohnen: ['жить, проживать', 'V', 'hat gewohnt', V_('wohnen')], lernen: ['учить, учиться', 'V', 'hat gelernt', V_('lernen')], arbeiten: ['работать', 'V', 'hat gearbeitet', V_('arbeiten')],
  machen: ['делать', 'V', 'hat gemacht', V_('machen')], spielen: ['играть', 'V', 'hat gespielt', V_('spielen')], kochen: ['готовить', 'V', 'hat gekocht', V_('kochen')], kaufen: ['покупать', 'V', 'hat gekauft', V_('kaufen')],
  einkaufen: ['делать покупки', 'V', 'kauft … ein · hat eingekauft', 'einkaufen eingekauft einzukaufen'], suchen: ['искать', 'V', '', V_('suchen')], brauchen: ['нуждаться', 'V', 'brauchen + Akk', V_('brauchen')],
  sagen: ['сказать', 'V', '', V_('sagen')], fragen: ['спрашивать', 'V', '', V_('fragen')], hören: ['слушать, слышать', 'V', '', V_('hören')], kosten: ['стоить', 'V', '', V_('kosten')], zahlen: ['платить; числа', 'V', '', V_('zahlen')], bezahlen: ['оплачивать', 'V', '', V_('bezahlen')],
  besuchen: ['посещать, навещать', 'V', 'hat besucht', V_('besuchen')], lieben: ['любить', 'V', '', V_('lieben')], duschen: ['принимать душ', 'V', '', V_('duschen')], frühstücken: ['завтракать', 'V', '', V_('frühstücken')],
  klingeln: ['звонить (о звонке)', 'V', '', 'klingelt klingeln klingelte'], dauern: ['длиться', 'V', '', 'dauert dauerte'], regnen: ['идти (о дожде)', 'V', 'es regnet', V_('regnen')], schneien: ['идти (о снеге)', 'V', 'es schneit', V_('schneien')],
  wandern: ['ходить в походы', 'V', '', 'wandern wandere wanderst wandert'], tragen: ['носить; нести', 'V', 'trägt · hat getragen', 'trage trägst trägt tragen tragt getragen trug'],
  packen: ['паковать', 'V', '', V_('packen')], einpacken: ['упаковать', 'V', 'packt … ein', 'einpacken eingepackt'], schicken: ['отправлять', 'V', '', V_('schicken')], schenken: ['дарить', 'V', '+ Dativ + Akk', V_('schenken')],
  zeigen: ['показывать', 'V', '', V_('zeigen')], danken: ['благодарить', 'V', '+ Dativ', V_('danken')], gehören: ['принадлежать', 'V', '+ Dativ', V_('gehören')], schmecken: ['быть вкусным, нравиться на вкус', 'V', '+ Dativ', V_('schmecken')],
  reservieren: ['бронировать', 'V', '', V_('reservieren')], studieren: ['учиться в вузе', 'V', 'hat studiert', V_('studieren')], eröffnen: ['открывать (счёт)', 'V', '', V_('eröffnen')], treffen: ['встречать(ся)', 'V', 'trifft · traf · hat getroffen', 'treffe triffst trifft treffen trefft traf getroffen'],
  füllen: ['наполнять', 'V', '', V_('füllen')], ausfüllen: ['заполнять (форму)', 'V', 'füllt … aus', 'ausfüllen ausgefüllt auszufüllen'],
  haben: ['иметь', 'V', 'habe · hast · hat · hatte · hat gehabt', 'habe hast hat haben habt hatte hattest hatten hattet gehabt hätte'],
  werden: ['становиться; вспом. глагол', 'V', 'wird · wurde · ist geworden', 'werde wirst wird werdet wurde wurden geworden worden würde würden'],
  können: ['мочь, уметь', 'V', 'kann · konnte', 'kann kannst könnt konnte konnten könnte könnten'], müssen: ['быть должным', 'V', 'muss · musste', 'muss musst müsst musste mussten müsste'],
  wollen: ['хотеть', 'V', 'will · wollte', 'will willst wollt wollte wollten'], mögen: ['любить, нравиться', 'V', 'mag · möchte — хотел бы', 'mag magst mochte'],
  möchten: ['хотел бы (вежливо)', 'V', 'möchte · möchtest · möchten', 'möchte möchtest möchtet'], dürfen: ['мочь (разрешено)', 'V', 'darf · durfte', 'darf darfst dürft durfte'], sollen: ['следует (по чужой воле)', 'V', 'soll · sollte', 'soll sollst sollte'],
  gehen: ['идти', 'V', 'ging · ist gegangen', 'gehe gehst geht gehen ging gegangen'], losgehen: ['выходить, отправляться', 'V', '', 'losgehen losgegangen'],
  fahren: ['ехать', 'V', 'fährt · fuhr · ist gefahren', 'fahre fährst fährt fahren fahrt fahr fuhr gefahren'],
  sprechen: ['говорить', 'V', 'spricht · sprach · hat gesprochen', 'spreche sprichst spricht sprechen sprecht sprich sprach gesprochen'],
  sehen: ['видеть', 'V', 'sieht · sah · hat gesehen', 'sehe siehst sieht sehen seht sah gesehen'], fernsehen: ['смотреть телевизор', 'V', 'sieht … fern', 'fernsehen ferngesehen fernzusehen'],
  lesen: ['читать', 'V', 'liest · las · hat gelesen', 'lese liest lesen lest las gelesen'], essen: ['есть (пищу)', 'V', 'isst · aß · hat gegessen', 'esse isst essen esst aß gegessen'],
  nehmen: ['брать', 'V', 'nimmt · nahm · hat genommen', 'nehme nimmst nimmt nehmen nehmt nimm nahm genommen'], geben: ['давать', 'V', 'gibt · gab · hat gegeben', 'gebe gibst gibt geben gebt gib gab gegeben'],
  helfen: ['помогать', 'V', 'hilft · + Dativ', 'helfe hilfst hilft helfen helft hilf half geholfen'], trinken: ['пить', 'V', 'trank · hat getrunken', 'trinke trinkst trinkt trinken trinkt trank getrunken'],
  schlafen: ['спать', 'V', 'schläft · hat geschlafen', 'schlafe schläfst schläft schlafen schlaft schlief geschlafen'], schreiben: ['писать', 'V', 'schrieb · hat geschrieben', 'schreibe schreibst schreibt schreiben schreib schrieb geschrieben'],
  finden: ['находить; считать', 'V', 'fand · hat gefunden', 'finde findest findet finden fand gefunden'], bleiben: ['оставаться', 'V', 'blieb · ist geblieben', 'bleibe bleibst bleibt bleiben blieb geblieben'],
  bringen: ['приносить, отводить', 'V', 'brachte · hat gebracht', 'bringe bringst bringt bringen bring brachte gebracht'], kennen: ['знать (быть знакомым)', 'V', 'kannte · hat gekannt', 'kenne kennst kennt kennen kannte gekannt'],
  schwimmen: ['плавать', 'V', 'ist geschwommen', 'schwimme schwimmst schwimmt schwimmen schwamm geschwommen'], liegen: ['лежать; находиться', 'V', 'lag · hat gelegen', 'liege liegst liegt liegen lag gelegen'],
  stehen: ['стоять', 'V', 'stand · hat gestanden', 'stehe stehst steht stehen stand gestanden'], aufstehen: ['вставать', 'V', 'steht … auf · ist aufgestanden', 'aufstehen aufgestanden aufzustehen'],
  fangen: ['ловить', 'V', 'fängt', 'fange fängst fängt fangen fing gefangen'], anfangen: ['начинать(ся)', 'V', 'fängt … an · hat angefangen', 'anfangen angefangen anzufangen'],
  rufen: ['звать, кричать', 'V', '', 'rufe rufst ruft rufen ruf rief gerufen'], anrufen: ['звонить (по телефону)', 'V', 'ruft … an · + Akk', 'anrufen angerufen anzurufen'],
  beginnen: ['начинать(ся)', 'V', 'begann · hat begonnen', 'beginne beginnst beginnt beginnen begann begonnen'], gefallen: ['нравиться', 'V', 'gefällt · + Dativ', 'gefalle gefällst gefällt gefallen gefiel'],
  scheinen: ['светить; казаться', 'V', 'schien', 'scheint scheinen schien geschienen'], steigen: ['подниматься', 'V', '', 'steige steigst steigt steigen stieg gestiegen'], umsteigen: ['делать пересадку', 'V', 'steigt … um', 'umsteigen umgestiegen'], aussteigen: ['выходить (из транспорта)', 'V', 'steigt … aus', 'aussteigen ausgestiegen'],
  ziehen: ['тянуть', 'V', '', 'ziehe ziehst zieht ziehen zog gezogen'], umziehen: ['переезжать', 'V', 'zieht … um · ist umgezogen', 'umziehen umgezogen umzuziehen'],
  tun: ['делать', 'V', '', 'tue tust tut tun tat getan'], wehtun: ['болеть', 'V', 'Mir tut … weh — у меня болит …', 'wehtun wehgetan weh'], fehlen: ['не хватать', 'V', 'Was fehlt Ihnen? — Что с вами?', V_('fehlen')],
  verstehen: ['понимать', 'V', 'hat verstanden', 'verstehe verstehst versteht verstehen verstand verstanden'], verkaufen: ['продавать', 'V', '', V_('verkaufen')], wissen: ['знать', 'V', 'weiß · wusste', 'weiß weißt wissen wisst wusste gewusst'],

  /* --- квартира --- */
  wohnung: ['квартира', 'die', 'мн. ч. die Wohnungen', 'wohnungen'], zimmer: ['комната', 'das', '', ''], küche: ['кухня', 'die', '', ''], bad: ['ванная', 'das', '', ''], balkon: ['балкон', 'der', '', ''], wohnzimmer: ['гостиная', 'das', '', ''], garten: ['сад', 'der', '', ''], haus: ['дом', 'das', 'мн. ч. die Häuser · zu Hause — дома, nach Hause — домой', 'häuser hause'],
  miete: ['арендная плата', 'die', '', ''], warm: ['тёплый; с отоплением (о квартплате)', '', '', A_('warm', 'wärmer')], frei: ['свободный', '', '', A_('frei')], möbliert: ['меблированный', '', '', ''],
  herd: ['плита', 'der', '', ''], kühlschrank: ['холодильник', 'der', '', ''], möbel: ['мебель', 'die (Pl.)', 'только мн. ч.', ''], sofa: ['диван', 'das', '', ''], tisch: ['стол', 'der', 'мн. ч. die Tische', 'tische'], stuhl: ['стул', 'der', 'мн. ч. die Stühle', 'stühle'], bett: ['кровать', 'das', '', 'betten'], schrank: ['шкаф', 'der', '', 'schränke'], lampe: ['лампа', 'die', '', 'lampen'], tür: ['дверь', 'die', '', 'türen'], fernseher: ['телевизор', 'der', '', ''],
  kiste: ['ящик, коробка', 'die', '', 'kisten'], hell: ['светлый', '', '', A_('hell')], bequem: ['удобный', '', '', A_('bequem')], unbequem: ['неудобный', '', '', A_('unbequem')], schlüssel: ['ключ', 'der', '', ''], wecker: ['будильник', 'der', '', ''], stock: ['этаж', 'der', 'im dritten Stock', ''],

  /* --- еда, покупки --- */
  kaffee: ['кофе', 'der', '', ''], tee: ['чай', 'der', '', ''], milch: ['молоко', 'die', '', ''], wasser: ['вода', 'das', '', ''], bier: ['пиво', 'das', '', ''], kuchen: ['пирог', 'der', '', ''], apfelkuchen: ['яблочный пирог', 'der', '', ''], schokoladenkuchen: ['шоколадный пирог', 'der', '', ''],
  brötchen: ['булочка', 'das', '', ''], käse: ['сыр', 'der', '', ''], stück: ['кусок, штука', 'das', '', ''], pizza: ['пицца', 'die', '', ''], obst: ['фрукты', 'das', '', ''], zucker: ['сахар', 'der', '', ''], apfel: ['яблоко', 'der', 'мн. ч. die Äpfel', 'äpfel'], tomate: ['помидор', 'die', '', 'tomaten'], gurke: ['огурец', 'die', '', 'gurken'], orange: ['апельсин', 'die', '', 'orangen'], flasche: ['бутылка', 'die', '', 'flaschen'], frisch: ['свежий', '', '', A_('frisch')],
  zusammen: ['вместе', '', '', ''], getrennt: ['раздельно', '', '', ''], karte: ['карта; билет', 'die', 'mit Karte — картой', 'karten'], teuer: ['дорогой', '', 'teuer → teurer', 'teure teuren teurer teures'], billig: ['дешёвый', '', '', A_('billig', 'billiger', 'billigst')],
  jacke: ['куртка', 'die', '', 'jacken'], mantel: ['пальто', 'der', 'мн. ч. die Mäntel', 'mäntel'], pullover: ['свитер', 'der', '', ''], hemd: ['рубашка', 'das', '', 'hemden'], rock: ['юбка', 'der', '', ''], schuh: ['ботинок, туфля', 'der', '', 'schuhe'],
  geschäft: ['магазин', 'das', '', 'geschäfte'], supermarkt: ['супермаркет', 'der', '', ''], markt: ['рынок', 'der', '', ''], marktplatz: ['рыночная площадь', 'der', '', ''], buch: ['книга', 'das', 'мн. ч. die Bücher', 'bücher'], auto: ['машина', 'das', 'мн. ч. die Autos', 'autos'], handy: ['мобильный телефон', 'das', 'мн. ч. die Handys', 'handys'],

  /* --- свободное время --- */
  freizeit: ['свободное время', 'die', '', ''], gitarre: ['гитара', 'die', '', ''], fußball: ['футбол', 'der', '', ''], tennis: ['теннис', 'das', '', ''], sport: ['спорт', 'der', '', ''], schwimmbad: ['бассейн', 'das', '', ''], kino: ['кино', 'das', 'ins Kino — в кино', ''], film: ['фильм', 'der', '', 'filme'],
  radio: ['радио', 'das', '', ''], internet: ['интернет', 'das', '', ''], zeitung: ['газета', 'die', '', 'zeitungen'], nachricht: ['сообщение; новость', 'die', 'die Nachrichten — новости', 'nachrichten'], rad: ['велосипед', 'das', 'Rad fahren — кататься на велосипеде', ''], fahrrad: ['велосипед', 'das', '', ''],

  /* --- город, поездки --- */
  stadt: ['город', 'die', '', 'städte'], straße: ['улица', 'die', '', 'straßen'], bahnhof: ['вокзал', 'der', '', ''], hotel: ['гостиница', 'das', '', 'hotels'], post: ['почта', 'die', '', ''], kirche: ['церковь', 'die', '', ''], museum: ['музей', 'das', '', ''], rathaus: ['ратуша', 'das', '', ''], bank: ['банк; скамейка', 'die', '', ''], apotheke: ['аптека', 'die', '', ''], polizei: ['полиция', 'die', '', ''], haltestelle: ['остановка', 'die', '', ''],
  bus: ['автобус', 'der', '', ''], zug: ['поезд', 'der', '', 'züge'], taxi: ['такси', 'das', '', ''], gleis: ['путь (платформа)', 'das', '', ''], fahrkarte: ['билет', 'die', '', ''], einfach: ['простой; в одну сторону', '', '', A_('einfach')], hin: ['туда', '', 'hin und zurück — туда и обратно', ''], zurück: ['назад, обратно', '', '', ''], direkt: ['прямой, прямо', '', '', ''], nächste: ['следующий, ближайший', '', '', 'nächsten nächster nächstes'],
  geradeaus: ['прямо', '', '', ''], links: ['налево, слева', '', '', ''], rechts: ['направо, справа', '', '', ''], weit: ['далеко', '', '', A_('weit')], fuß: ['нога (ступня)', 'der', 'zu Fuß — пешком', ''],
  einzelzimmer: ['одноместный номер', 'das', '', ''], rezeption: ['ресепшен', 'die', '', ''], frühstück: ['завтрак', 'das', '', ''], gepäck: ['багаж', 'das', '', ''], koffer: ['чемодан', 'der', '', ''], schule: ['школа', 'die', '', ''], uni: ['университет (разг.)', 'die', '', ''], universität: ['университет', 'die', '', ''], mensa: ['студенческая столовая', 'die', '', ''], bibliothek: ['библиотека', 'die', '', ''], vorlesung: ['лекция', 'die', '', ''],

  /* --- здоровье --- */
  fieber: ['температура (жар)', 'das', '', ''], husten: ['кашель', 'der', '', ''], hals: ['горло, шея', 'der', '', ''], kopf: ['голова', 'der', '', ''], bauch: ['живот', 'der', '', ''], kopfschmerzen: ['головная боль', 'die (Pl.)', '', ''], grippe: ['грипп', 'die', '', ''], tablette: ['таблетка', 'die', '', 'tabletten'], rezept: ['рецепт', 'das', '', ''], täglich: ['ежедневно', '', '', ''],

  /* --- школа, сервисы --- */
  kindergarten: ['детский сад', 'der', '', ''], klasse: ['класс', 'die', '', ''], sprachkurs: ['языковой курс', 'der', '', ''], kurs: ['курс', 'der', '', 'kurse'], prüfung: ['экзамен', 'die', '', 'prüfungen'], grammatik: ['грамматика', 'die', '', ''], wort: ['слово', 'das', 'мн. ч. die Wörter', 'wörter'], schwer: ['тяжёлый, трудный', '', '', A_('schwer')],
  paket: ['посылка', 'das', '', ''], geschenk: ['подарок', 'das', '', ''], luftpost: ['авиапочта', 'die', '', ''], konto: ['банковский счёт', 'das', '', ''], pass: ['паспорт', 'der', '', ''], formular: ['бланк, форма', 'das', '', ''], kuli: ['шариковая ручка', 'der', '', ''], unterschrift: ['подпись', 'die', '', ''], handyladen: ['салон связи', 'der', '', ''], tarif: ['тариф', 'der', '', ''], geldbörse: ['кошелёк', 'die', '', ''],

  /* --- природа --- */
  wetter: ['погода', 'das', '', ''], sonne: ['солнце', 'die', '', ''], kalt: ['холодный', '', '', A_('kalt', 'kälter')], heiß: ['жаркий, горячий', '', '', A_('heiß')], windig: ['ветрено', '', '', ''], baum: ['дерево', 'der', 'мн. ч. die Bäume', 'bäume'], blume: ['цветок', 'die', '', 'blumen'], bauernhof: ['ферма', 'der', '', ''], kuh: ['корова', 'die', 'мн. ч. die Kühe', 'kühe'], pferd: ['лошадь', 'das', '', 'pferde'], katze: ['кошка', 'die', '', 'katzen'], schlimm: ['плохой, страшный', '', 'nicht schlimm — не страшно', ''],
  gruß: ['привет', 'der', 'viele Grüße — с приветом', 'grüße'],

  /* --- прилагательные и разное --- */
  alt: ['старый; … лет', '', 'Ich bin 20 Jahre alt — мне 20 лет', A_('alt', 'älter', 'ältest')], neu: ['новый', '', '', A_('neu', 'neuer')], groß: ['большой', '', '', A_('groß', 'größer', 'größt')], klein: ['маленький', '', '', A_('klein', 'kleiner', 'kleinst')], kurz: ['короткий', '', '', A_('kurz')], schön: ['красивый, прекрасный', '', '', A_('schön', 'schöner')],
  schlecht: ['плохой', '', '', A_('schlecht')], hoch: ['высокий', '', 'Wie hoch ist die Miete? — Какова аренда?', 'hohe hohen höher'], langsam: ['медленный, медленно', '', '', A_('langsam')], bisschen: ['ein bisschen — немного', '', '', ''], kostenlos: ['бесплатный', '', '', A_('kostenlos')],
  bestellen: ['заказывать', 'V', 'hat bestellt', V_('bestellen')], eintritt: ['вход; входной билет', 'der', '', ''], fern: ['далёкий; далеко', '', 'fernsehen — смотреть ТВ', ''], los: ['вперёд; Was ist los? — Что случилось?', '', '', ''],
  'U-Bahn': ['метро', 'die', '', ''], zentrum: ['центр', 'das', '', 'zentren'],
};

/* существительные и имена — с большой буквы (ключ = словарная форма) */
Object.keys(DICT).forEach(k => { const a = DICT[k][1]; if (/^(der|die|das|die \(Pl\.\)|N|L)$/.test(a) && k[0] !== k[0].toUpperCase()) { DICT[k[0].toUpperCase() + k.slice(1)] = DICT[k]; delete DICT[k]; } });

/* буквы алфавита — для урока A0.1 */
'abcdefghijklmnopqrstuvwxyz'.split('').forEach(b => { if (!DICT[b]) DICT[b] = ['буква ' + b.toUpperCase(), '', { a: '[а:]', b: '[бэ:]', c: '[цэ:]', d: '[дэ:]', e: '[э:]', f: '[эф]', g: '[гэ:]', h: '[ха:]', i: '[и:]', j: '[йот]', k: '[ка:]', l: '[эль]', m: '[эм]', n: '[эн]', o: '[о:]', p: '[пэ:]', q: '[ку:]', r: '[эр]', s: '[эс]', t: '[тэ:]', u: '[у:]', v: '[фау]', w: '[вэ:]', x: '[икс]', y: '[юпсилон]', z: '[цэт]' }[b], '']; });
DICT['ß'] = ['буква эсцет', '', '[эсцэт] = звук [с]', ''];

/* служебные слова: не попадают в «новые слова» и карточки */
const FUNC = new Set(['der', 'die', 'das', 'ein', 'kein', 'ich', 'mich', 'mir', 'du', 'dich', 'dir', 'er', 'ihn', 'ihm', 'sie', 'es', 'wir', 'uns', 'ihr', 'euch', 'ihnen', 'sich', 'man', 'mein', 'dein', 'unser', 'euer', 'und', 'oder', 'aber', 'in', 'an', 'auf', 'aus', 'bei', 'mit', 'nach', 'von', 'zu', 'für', 'ohne', 'um', 'bis', 'vor', 'über', 'ab', 'da', 'so', 'ja', 'nein', 'nicht', 'mal', 'oh', 'hi', 'als', 'also',
  ...'abcdefghijklmnopqrstuvwxyz'.split(''), 'ß']);

/* Компактный словарь уроков A2–C1: «слово;перевод;род;формы;пояснение»
   род: m/f/n/pl — der/die/das/мн.ч., v — глагол, N — имя; формы: R — правильный глагол,
   A — прилагательное (A:сравн:превосх), остальное — формы через пробел. */
const WORDS = {}; // тематический словарь урока: id → [леммы]
function WS(id, src) { // строки: слово;перевод;род/v;формы;Beispiel|Пример
  src.trim().split('\n').forEach(line => {
    const f = line.split(';').map(x => x.trim()); if (!f[0] || !f[1]) return;
    const ex = f.slice(4).join(';'); VOC(f.slice(0, 4).join(';'));
    const k = DICT[f[0]] ? f[0] : DICT[f[0][0].toUpperCase() + f[0].slice(1)] ? f[0][0].toUpperCase() + f[0].slice(1) : f[0].toLowerCase();
    const e = DICT[k]; if (!e) return;
    if (ex) { const [de, ru] = ex.split('|'); if (!e[4]) { e[4] = de.trim(); e[5] = (ru || '').trim(); } }
    (WORDS[id] = WORDS[id] || []).includes(k) || WORDS[id].push(k);
  });
}
function VOC(src) {
  const ART = { m: 'der', f: 'die', n: 'das', pl: 'die (Pl.)', v: 'V', N: 'N' };
  src.trim().split('\n').forEach(line => {
    let [k, ru, a = '', forms = '', info = ''] = line.split(';').map(x => x.trim()); if (!k || !ru) return;
    const art = ART[a] || a; if (/^(der|die|das|die \(Pl\.\)|N)$/.test(art)) k = k[0].toUpperCase() + k.slice(1);
    if (forms === 'R') forms = V_(k); else if (/^A(:|$)/.test(forms)) { const [, c, s] = forms.split(':'); forms = A_(k, c, s); }
    if (DICT[k] || DICT[k.toLowerCase()]) { const e = DICT[k] || DICT[k.toLowerCase()]; e[3] = (e[3] || '') + ' ' + forms; return; }
    DICT[k] = [ru, art, info, forms];
  });
}
