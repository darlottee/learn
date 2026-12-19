/* =====================================================================
   KLAR — «Свои слова»: слово с более высокого уровня раньше времени
   или своё слово (например, от преподавателя). Сразу идёт в карточки и повторение.
   own[l] = {ts, lv}           — слово курса, взятое заранее: на своём уровне помечено «взято»
   own[l] = {ts, ru, art}      — своё слово, которого нет в словаре курса
   ===================================================================== */
const LV_NAME = n => (LEVELS[n] && LEVELS[n].id) || 'вне уроков';
let OWN_LV = null; // слово → уровень словаря, где оно стоит (уроки и частотный словарь уровня)
const ownLv = l => {
  if (!OWN_LV) { OWN_LV = {}; LEVELS.filter(x => x.lessons.length).forEach(lv => levelWords(lv).forEach(g => [...g[1], ...g[2]].forEach(w => { if (!(w in OWN_LV)) OWN_LV[w] = LV_N(lv.id); }))); }
  return l in OWN_LV ? Math.min(OWN_LV[l], wordLv(l)) : wordLv(l);
};
const OWN = {
  get d() { return Store.data.own || (Store.data.own = {}); },
  isCustom(l) { const o = this.d[l]; return !!(o && o.ru); },
  inject() {
    const own = Store.data && Store.data.own; if (!own) return;
    Object.entries(own).forEach(([l, o]) => {
      if (!o.ru || (DICT[l] && !DICT[l]._own)) return;
      const e = [o.ru, o.art || '', '', '', '', '']; e._own = 1; DICT[l] = e;
      const k = l.toLowerCase(); (FORMS[k] = FORMS[k] || []).includes(l) || FORMS[k].push(l);
    });
  },
  lemma(w) { // форма → лемма курса: «Hunde» → Hund, «ging» → gehen
    if (DICT[w] && !DICT[w]._own) return w;
    const ls = FORMS[w.toLowerCase()] || []; return ls.find(l => DICT[l] && !DICT[l]._own) || null;
  },
  take(raw, ru) { // → ['course'|'custom'|'had'|'noru', лемма]
    let art = ''; let w = raw.trim().replace(/\s+/g, ' ');
    const m = w.match(/^(der|die|das)\s+(.+)$/i) || w.match(/^(.+?)\s*[,(]\s*(der|die|das)\)?$/i);
    if (m) { if (/^(der|die|das)$/i.test(m[1])) { art = m[1].toLowerCase(); w = m[2]; } else { w = m[1]; art = m[2].toLowerCase(); } }
    if (art) w = w[0].toUpperCase() + w.slice(1);
    const l = this.lemma(w);
    if (l) { const had = !!Store.data.srs[l]; if (!this.d[l]) this.d[l] = { ts: Date.now(), lv: ownLv(l) }; SRS.add(l, 'own'); return [had ? 'had' : 'course', l]; }
    const old = this.d[w]; ru = (ru || (old && old.ru) || '').trim(); if (!ru) return ['noru', (art ? art + ' ' : '') + w];
    this.d[w] = { ts: (old && old.ts) || Date.now(), ru, art: art || (old && old.art) || '' };
    if (DICT[w] && DICT[w]._own) delete DICT[w];
    this.inject(); SRS.add(w, 'own'); return ['custom', w];
  },
  remove(l) {
    const custom = this.isCustom(l); delete this.d[l];
    const c = Store.data.srs[l];
    if (custom) { delete DICT[l]; delete Store.data.srs[l]; } else if (c && c.src === 'own' && !c.reps) delete Store.data.srs[l];
    Store.save();
  },
  list() { return Object.entries(this.d).sort((a, b) => b[1].ts - a[1].ts).map(([l]) => l).filter(l => DICT[l]); },
  parse(text) { // «Hund» | «der Hund — собака» | «Fernweh — тяга к дальним странам» | «Hund, Katze, Maus»
    const lines = text.split(/\n/).flatMap(s => /[—–:=\t]| - /.test(s) ? [s] : s.split(/[,;]+/));
    return lines.map(s => s.trim()).filter(Boolean).map(s => { const m = s.match(/^(.+?)\s*(?:[—–:=\t]| - )\s*(.*)$/); return m ? { w: m[1], ru: m[2] } : { w: s, ru: '' }; })
      .filter(x => /[A-Za-zÄÖÜäöüß]/.test(x.w));
  },
};
(function () { // свои слова — в словаре сразу после загрузки и после синхронизации
  const load = Store.load.bind(Store); Store.load = function () { const d = load(); OWN.inject(); return d; };
  const save = Store.save.bind(Store); Store.save = function () { OWN.inject(); return save(); };
  const merge = mergeProgress; mergeProgress = function (a, b) { const out = merge(a, b); if (out && a && b) out.own = Object.assign({}, b.own || {}, a.own || {}); return out; };
})();

function ownBlockHtml() {
  const ws = OWN.list(); const fresh = ws.filter(l => Store.data.srs[l] && !Store.data.srs[l].reps);
  return `<section class="own" id="ownBlock"><h4 class="label">Свои слова</h4>
    <p class="muted">Нужно слово раньше его уровня или преподаватель дал своё? Впишите — оно сразу попадёт в карточки и повторение. Слово из курса будет отмечено «взято» на своём уровне; слово не из курса — добавится в ваш словарь (нужен перевод).</p>
    <textarea class="field" id="ownIn" rows="4" placeholder="По одному слову в строке или через запятую:&#10;Gelassenheit&#10;das Fernweh — тяга к дальним странам&#10;abschalten, verschlafen"></textarea>
    <div class="row"><button class="btn red" id="ownAdd">Добавить в изучение</button><span class="small muted" id="ownMsg"></span></div>
    ${ws.length ? `<div class="row"><b>Мои слова · ${ws.length}</b>${fresh.length ? `<button class="btn red" id="ownLearn">Карточки: новые · ${fresh.length} ${arrow}</button>` : ''}<button class="btn ghost" id="ownRev">Карточки: все мои слова</button></div>
    <div class="own-list">${ws.map(l => `<div class="own-row">${wordTable([l])}<span class="own-lv">${OWN.isCustom(l) ? 'своё' : LV_NAME(ownLv(l))}</span><button class="own-x" data-ownx="${esc(l)}" title="Убрать из моих слов" aria-label="Убрать">×</button></div>`).join('')}</div>
    <div class="cbox" id="ownBox"></div>` : ''}</section>`;
}
function ownBlockAfter() {
  const blk = $('#ownBlock'); if (!blk) return;
  const redraw = () => { const y = window.scrollY; route(); window.scrollTo(0, y); };
  $('#ownAdd').onclick = () => {
    const items = OWN.parse($('#ownIn').value); if (!items.length) return toast('Впишите слово');
    const r = { course: [], custom: [], had: [], noru: [] };
    items.forEach(x => { const [k, l] = OWN.take(x.w, x.ru); r[k].push(l); });
    Store.save(); updateBadge();
    const msg = [r.course.length && `из курса: ${r.course.map(l => `${lemmaLabel(l)} (${LV_NAME(ownLv(l))})`).join(', ')}`, r.custom.length && `свои: ${r.custom.join(', ')}`,
      r.had.length && `уже были в повторении: ${r.had.join(', ')}`, r.noru.length && `нет в словаре — добавьте перевод: ${r.noru.join(', ')}`].filter(Boolean).join(' · ');
    redraw(); $('#ownIn').value = r.noru.map(w => w + ' — ').join('\n'); $('#ownMsg').textContent = msg; if (r.noru.length) $('#ownIn').focus();
  };
  $$('[data-ownx]', blk).forEach(b => b.onclick = () => { OWN.remove(b.dataset.ownx); updateBadge(); redraw(); });
  const box = () => $('#ownBox');
  const go = list => { flashSession(box(), list); box().scrollIntoView({ behavior: 'smooth' }); };
  const l = $('#ownLearn'); if (l) l.onclick = () => go(OWN.list().filter(w => Store.data.srs[w] && !Store.data.srs[w].reps));
  const rv = $('#ownRev'); if (rv) rv.onclick = () => go(shuffle(OWN.list()));
}
(function () { // блок — вверху словаря; слово, взятое заранее, помечено в списке своего уровня
  const page = PAGES.dict; PAGES.dict = function (lvId) {
    const lv = dictLevel(lvId); const n = Object.entries(Store.data.own || {}).filter(([l, o]) => !o.ru && LV_NAME(ownLv(l)) === lv.id).length;
    const note = `<p class="small muted">${n ? `Взято заранее с этого уровня: ${n} ${plural(n, 'слово', 'слова', 'слов')} (помечены «взято»). ` : ''}Слово с другого уровня или своё — в «Своих словах» ниже.</p>`;
    return page(lvId).replace('</section>', note + '</section>' + ownBlockHtml());
  };
  const after = AFTER.dict; AFTER.dict = function (lv) { after(lv); ownBlockAfter(); };
  const table = wordTable; wordTable = function (ws, id, opts) {
    return table(ws, id, opts).replace(/<div class="wrow([^"]*)" data-w="([^"]+)">/g, (m, c, w) => { const o = Store.data.own && Store.data.own[w.replace(/&amp;/g, '&')]; return o && !o.ru ? `<div class="wrow${c} own" data-w="${w}" title="Взято заранее — в «Своих словах»">` : m; });
  };
})();
