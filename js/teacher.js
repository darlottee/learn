/* =====================================================================
   ZHI 中 — кабинет преподавателя.
   С сервером: классы по коду, сводка по каждому ученику онлайн.
   Без сервера: преподаватель загружает файлы прогресса учеников.
   ===================================================================== */

const TeacherFiles = []; // [{name, data}] — файлы, загруженные в этой вкладке

const skillCell = s => s && s.p != null ? `<td class="${s.p < 60 ? 'bad' : s.p < 80 ? 'mid' : 'ok'}">${s.p}%<small>${s.t}</small></td>` : '<td class="muted">—</td>';
const dateRu = t => t ? new Date(t).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }) : '—';

function summaryTable(rows, linkOf) {
  if (!rows.length) return '<p class="muted">Учеников пока нет.</p>';
  return `<div class="tbl-wrap"><table class="tbl teach"><tr><th>Ученик</th><th>Уроки</th><th>Сейчас</th>${Object.keys(SKILLS).map(k => `<th>${SKILLS[k].ru}</th>`).join('')}<th>Грамм.</th><th>Слова</th><th>Экзамены</th><th>Слабое место</th><th>Активность</th></tr>
    ${rows.map(r => { const s = r.summary; if (!s) return `<tr><td><a href="${linkOf(r)}">${esc(r.name)}</a></td><td colspan="${Object.keys(SKILLS).length + 7}" class="muted">ещё не занимался(лась) с этого аккаунта</td></tr>`;
      return `<tr><td><a href="${linkOf(r)}">${esc(r.name)}</a>${r.login ? `<small>${esc(r.login)}</small>` : ''}</td>
      <td>${s.lessonsDone}/${s.lessonsTotal}${s.testAvg != null ? `<small>тест ${s.testAvg}%</small>` : ''}</td>
      <td>${s.next ? `урок ${lessonNo(s.next)}` : 'всё пройдено'}</td>
      ${Object.keys(SKILLS).map(k => skillCell(s.skills[k])).join('')}${skillCell(s.skills.grammar)}
      <td>${s.deck}<small>выучено ${s.learned}</small></td>
      <td>${Object.entries(s.exams).map(([lv, sc]) => `<span class="${sc >= 80 ? 'ok' : 'bad'}">HSK${lv} ${sc}%</span>`).join(' ') || '—'}</td>
      <td>${s.weakest ? `<b class="bad">${SKILLS[s.weakest].ru}</b>` : '—'}</td>
      <td>${s.lastDay ? dateRu(s.lastDay) : '—'}<small>${s.active7}/7 дней</small></td></tr>`; }).join('')}</table></div>`;
}

function studentDetail(name, d, back) {
  const s = progressSummary(d);
  const order = lessonOrder();
  return `<section class="page-head"><span class="eyebrow"><a href="${back}">← к классу</a></span><h1>${esc(name)}</h1>
    <p class="lead">Пройдено уроков: ${s.lessonsDone} из ${s.lessonsTotal}. ${s.next ? `Сейчас: урок ${lessonNo(s.next)} «${LESSONS[s.next].title}».` : ''} ${s.weakest ? `Больше всего трудностей — «${SKILLS[s.weakest].ru}».` : ''} Ответов всего: ${s.answers}, активных дней за неделю: ${s.active7}.</p></section>
    <section class="bars">${Object.keys({ ...SKILLS, ...EXTRA_SKILLS }).map(k => { const v = s.skills[k]; return `<div class="sbar ${s.weakest === k ? 'weak' : ''}"><span>${SKILLS[k] ? `${SKILLS[k].zh} ${SKILLS[k].ru}` : EXTRA_SKILLS[k]}</span><div class="track"><i style="width:${v.p || 0}%"></i></div><b>${pctLabel(v.p)}</b><small>${v.t} отв.</small><span></span></div>`; }).join('')}</section>
    <section class="today-grid">
      <div class="tile"><span class="muted">Слова в повторении</span><b>${s.deck}</b><span>выучено ${s.learned} · к повторению ${s.due}</span></div>
      <div class="tile"><span class="muted">Словарь HSK</span><b>${Object.values(s.words).reduce((a, b) => a + b, 0)}</b><span>${LEVELS.map(l => `HSK${l.id}: ${s.words[l.id]}/${HSK[l.id].length}`).join(' · ')}</span></div>
      <div class="tile"><span class="muted">Экзамены</span><b>${Object.values(s.exams).filter(x => x >= 80).length}</b><span>${Object.entries(s.exams).map(([lv, sc]) => `HSK ${lv}: ${sc}%`).join(' · ') || 'пока не сдавались'}</span></div>
      <div class="tile"><span class="muted">Ошибки в работе</span><b>${s.mistakes}</b><span>заданий в «Работе над ошибками»</span></div>
    </section>
    <section><h4 class="label">Проблемная грамматика</h4>${s.grammarTop.length ? `<div class="glist">${s.grammarTop.map(([g, n]) => { const G = GRAMMAR.find(x => x.id === g); return G ? `<a class="gitem err" href="#/grammar/${g}"><b class="zh">${esc(G.title)}</b><i>ошибок: ${n}</i></a>` : ''; }).join('')}</div>` : '<p class="muted">Ошибок по грамматике нет.</p>'}</section>
    <section><h4 class="label">По урокам</h4><table class="tbl"><tr><th>Урок</th>${Object.keys(SKILLS).map(k => `<th>${SKILLS[k].ru}</th>`).join('')}<th>Тест</th></tr>
      ${order.map(l => { const st = (d.lessons || {})[l] || { sections: {} }; return `<tr><td>${lessonNo(l)} <span class="zh">${LESSONS[l].title}</span></td>${Object.keys(SKILLS).map(k => `<td>${pctLabel(st.sections[k])}</td>`).join('')}<td>${pctLabel(st.test)}${st.done ? ' ✓' : ''}</td></tr>`; }).join('')}</table></section>`;
}

Object.assign(PAGES, {
  teacher(a, b) {
    if (Sync.available && Sync.user && Sync.user.role === 'teacher') {
      if (a && b) return '<section id="tBox"><p class="muted">Загружаю…</p></section>';
      if (a) return '<section id="tBox"><p class="muted">Загружаю класс…</p></section>';
      return `<section class="page-head"><span class="eyebrow">Кабинет преподавателя</span><h1>Мои классы</h1>
        <p class="lead">Создайте класс и раздайте ученикам код: они вводят его в разделе «Аккаунт». Вы увидите прогресс каждого по навыкам, урокам, словам и экзаменам.</p></section>
        <section class="row"><input class="field" id="cName" placeholder="Название класса, например «Группа 1, вечер»"><button class="btn pill" id="cNew">Создать класс</button></section>
        <section id="tBox"><p class="muted">Загружаю…</p></section>`;
    }
    if (a === 'file' && TeacherFiles[+b]) return studentDetail(TeacherFiles[+b].name, TeacherFiles[+b].data, '#/teacher');
    return `<section class="page-head"><span class="eyebrow">Кабинет преподавателя</span><h1>Ученики</h1>
      <p class="lead">${Sync.available ? 'Войдите как преподаватель, чтобы создавать классы и видеть прогресс учеников онлайн. ' : ''}Без аккаунта можно загрузить файлы прогресса, которые прислали ученики (Профиль → «Скачать прогресс») — сводка откроется прямо здесь, файлы никуда не отправляются.</p>
      ${Sync.available ? `<div class="row"><a class="btn pill" href="#/account">Войти или зарегистрироваться ${arrow}</a></div>` : ''}</section>
      <section class="row"><label class="btn pill ghost">Загрузить файлы учеников<input type="file" id="tFiles" accept=".json" multiple hidden></label>${TeacherFiles.length ? '<button class="btn pill ghost" id="tClear">Очистить список</button>' : ''}</section>
      <section>${summaryTable(TeacherFiles.map((f, i) => ({ name: f.name, summary: progressSummary(f.data), i })), r => `#/teacher/file/${r.i}`)}</section>`;
  },
});

Object.assign(AFTER, {
  async teacher(a, b) {
    const files = $('#tFiles');
    if (files) {
      files.onchange = async e => {
        for (const f of e.target.files) {
          try { const d = Object.assign(Store.defaults(), JSON.parse(await f.text())); TeacherFiles.push({ name: (d.profile && d.profile.name) || f.name, data: d }); }
          catch (err) { toast('Не удалось прочитать ' + f.name); }
        }
        route();
      };
      const c = $('#tClear'); if (c) c.onclick = () => { TeacherFiles.length = 0; route(); };
      return;
    }
    const box = $('#tBox'); if (!box) return;
    try {
      if (a && b) {
        const st = await Sync.call(`classes/${a}/students/${b}`);
        box.outerHTML = st.data ? studentDetail(st.name, Object.assign(Store.defaults(), st.data), '#/teacher/' + a) : `<section class="page-head"><a href="#/teacher/${a}">← к классу</a><h1>${esc(st.name)}</h1><p class="lead">Ученик ещё не занимался с этого аккаунта.</p></section>`;
        return;
      }
      if (a) {
        const c = await Sync.call('classes/' + a);
        box.innerHTML = `<div class="page-head"><span class="eyebrow"><a href="#/teacher">← все классы</a></span><h1>${esc(c.name)}</h1>
          <p class="lead">Код для учеников: <b class="code">${c.code}</b> — ученик вводит его в разделе «Аккаунт». Учеников: ${c.students.length}.</p></div>
          ${summaryTable(c.students, r => `#/teacher/${a}/${r.id}`)}
          <p class="small muted">Красным — навык ниже 60%, жёлтым — ниже 80%. Маленькие цифры — число ответов. Нажмите на имя, чтобы открыть подробности.</p>
          <div class="row"><button class="btn pill ghost danger" id="cDel">Удалить класс</button></div>`;
        $('#cDel').onclick = async () => { if (!(await ask('Удалить класс? Прогресс учеников сохранится в их аккаунтах.', 'Удалить'))) return; await Sync.call('classes/' + a, 'DELETE'); location.hash = '#/teacher'; };
        return;
      }
      const draw = async () => {
        const { classes } = await Sync.call('classes');
        box.innerHTML = classes.length ? `<div class="acc">${classes.map((c, k) => `<div class="acc-item"><a class="acc-head" href="#/teacher/${c.code}"><span class="num grad">${pad2(k + 1)}</span><span class="label-sm">код ${c.code}</span><h3>${esc(c.name)} <small>учеников: ${c.students}</small></h3>${arrow}</a></div>`).join('')}</div>` : '<p class="muted">Классов пока нет — создайте первый.</p>';
      };
      $('#cNew').onclick = async () => { try { const r = await Sync.call('classes', 'POST', { name: $('#cName').value }); toast('Класс создан, код ' + r.code); $('#cName').value = ''; draw(); } catch (e) { toast(e.message); } };
      await draw();
    } catch (e) { box.innerHTML = `<p class="bad">${esc(e.message)}</p>`; }
  },
});
