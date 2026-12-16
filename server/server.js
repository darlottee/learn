#!/usr/bin/env node
/* =====================================================================
   ZHI 中 — сервер: раздаёт сайт и хранит аккаунты, прогресс учеников
   и классы преподавателей. Без внешних зависимостей (нужен Node.js 18+).

   Запуск:  node server/server.js
   Переменные окружения:
     PORT      — порт (по умолчанию 8080)
     HOST      — адрес (по умолчанию 0.0.0.0)
     ZHI_DATA  — папка для базы (по умолчанию server/data)
   ===================================================================== */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.resolve(process.env.ZHI_DATA || path.join(__dirname, 'data'));
const DB_FILE = path.join(DATA_DIR, 'db.json');
const PORT = +process.env.PORT || 8080;
const HOST = process.env.HOST || '0.0.0.0';
const SESSION_DAYS = 90;
const MAX_BODY = 8 * 1024 * 1024;

/* ---------------- хранилище: один JSON-файл, атомарная запись ---------------- */
fs.mkdirSync(DATA_DIR, { recursive: true });
let db = { users: {}, logins: {}, sessions: {}, progress: {}, classes: {} };
if (fs.existsSync(DB_FILE)) db = Object.assign(db, JSON.parse(fs.readFileSync(DB_FILE, 'utf8')));
let saveTimer = null;
function persist() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    const tmp = DB_FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(db));
    fs.renameSync(tmp, DB_FILE);
  }, 200);
}
function flushSync() { clearTimeout(saveTimer); const tmp = DB_FILE + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(db)); fs.renameSync(tmp, DB_FILE); }
process.on('SIGINT', () => { flushSync(); process.exit(0); });
process.on('SIGTERM', () => { flushSync(); process.exit(0); });

/* ---------------- пароли и сессии ---------------- */
function hashPassword(pw, salt = crypto.randomBytes(16).toString('hex')) {
  return { salt, hash: crypto.scryptSync(pw, salt, 64).toString('hex') };
}
function checkPassword(pw, user) {
  const h = crypto.scryptSync(pw, user.salt, 64);
  return crypto.timingSafeEqual(h, Buffer.from(user.hash, 'hex'));
}
function newToken(uid) {
  const t = crypto.randomBytes(32).toString('hex');
  db.sessions[sha(t)] = { uid, exp: Date.now() + SESSION_DAYS * 864e5 };
  persist(); return t;
}
const sha = s => crypto.createHash('sha256').update(s).digest('hex');
function auth(req) {
  const m = /^Bearer ([a-f0-9]{64})$/.exec(req.headers.authorization || '');
  if (!m) return null;
  const s = db.sessions[sha(m[1])];
  if (!s || s.exp < Date.now()) return null;
  return db.users[s.uid] || null;
}
function publicUser(u) { return { id: u.id, login: u.login, name: u.name, role: u.role, classes: u.role === 'student' ? (u.joined || []).filter(c => db.classes[c]).map(c => ({ code: c, name: db.classes[c].name })) : undefined }; }

/* ---------------- ограничение частоты входа ---------------- */
const hits = new Map();
function limited(ip, key, max = 20, windowMs = 10 * 60e3) {
  const k = ip + '|' + key; const now = Date.now();
  const arr = (hits.get(k) || []).filter(t => now - t < windowMs);
  arr.push(now); hits.set(k, arr);
  return arr.length > max;
}

/* ---------------- HTTP ---------------- */
const SEC_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'X-Frame-Options': 'SAMEORIGIN',
};
function send(res, code, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...SEC_HEADERS });
  res.end(body);
}
const fail = (res, code, msg) => send(res, code, { error: msg });
function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > MAX_BODY) { reject(Object.assign(new Error('too large'), { code: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => { try { resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {}); } catch (e) { reject(Object.assign(new Error('bad json'), { code: 400 })); } });
    req.on('error', reject);
  });
}
const str = (v, max) => typeof v === 'string' ? v.trim().slice(0, max) : '';

function classCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let c;
  do { c = Array.from(crypto.randomBytes(6), b => A[b % A.length]).join(''); } while (db.classes[c]);
  return c;
}

/* ---------------- API ---------------- */
async function api(req, res, url) {
  const ip = req.socket.remoteAddress || '';
  const p = url.pathname.replace(/^\/api/, '');
  const method = req.method;
  const user = auth(req);

  if (p === '/health') return send(res, 200, { ok: true, app: 'zhi', version: 1 });

  if (p === '/register' && method === 'POST') {
    if (limited(ip, 'register', 10)) return fail(res, 429, 'Слишком много попыток, подождите несколько минут');
    const b = await readBody(req);
    const login = str(b.login, 80).toLowerCase(); const name = str(b.name, 80); const pw = typeof b.password === 'string' ? b.password : '';
    const role = b.role === 'teacher' ? 'teacher' : 'student';
    if (!/^[a-z0-9._@+-]{3,80}$/.test(login)) return fail(res, 400, 'Логин: 3–80 символов — латиница, цифры, точка, @, дефис');
    if (pw.length < 8 || pw.length > 200) return fail(res, 400, 'Пароль должен быть не короче 8 символов');
    if (!name) return fail(res, 400, 'Укажите имя');
    if (db.logins[login]) return fail(res, 409, 'Такой логин уже занят');
    const id = crypto.randomUUID();
    db.users[id] = { id, login, name, role, ...hashPassword(pw), created: Date.now(), joined: [], owns: [] };
    db.logins[login] = id; persist();
    return send(res, 200, { token: newToken(id), user: publicUser(db.users[id]) });
  }

  if (p === '/login' && method === 'POST') {
    const b = await readBody(req);
    const login = str(b.login, 80).toLowerCase();
    if (limited(ip, 'login:' + login, 10) || limited(ip, 'login', 50)) return fail(res, 429, 'Слишком много попыток, подождите несколько минут');
    const u = db.users[db.logins[login]];
    if (!u || typeof b.password !== 'string' || !checkPassword(b.password, u)) return fail(res, 401, 'Неверный логин или пароль');
    return send(res, 200, { token: newToken(u.id), user: publicUser(u) });
  }

  if (!user) return fail(res, 401, 'Нужно войти в аккаунт');

  if (p === '/logout' && method === 'POST') {
    const m = /^Bearer (.+)$/.exec(req.headers.authorization || ''); if (m) delete db.sessions[sha(m[1])];
    persist(); return send(res, 200, { ok: true });
  }
  if (p === '/me' && method === 'GET') return send(res, 200, { user: publicUser(user) });
  if (p === '/me' && method === 'PATCH') {
    const b = await readBody(req);
    if (b.name) user.name = str(b.name, 80);
    if (b.newPassword) {
      if (typeof b.password !== 'string' || !checkPassword(b.password, user)) return fail(res, 401, 'Текущий пароль неверный');
      if (b.newPassword.length < 8) return fail(res, 400, 'Новый пароль должен быть не короче 8 символов');
      Object.assign(user, hashPassword(b.newPassword));
    }
    persist(); return send(res, 200, { user: publicUser(user) });
  }

  /* прогресс ученика */
  if (p === '/progress' && method === 'GET') return send(res, 200, db.progress[user.id] || { data: null, rev: 0, updated: 0 });
  if (p === '/progress' && method === 'PUT') {
    const b = await readBody(req);
    const cur = db.progress[user.id] || { rev: 0 };
    if (typeof b.baseRev !== 'number' || b.baseRev !== cur.rev) return send(res, 409, { error: 'conflict', ...cur });
    if (!b.data || typeof b.data !== 'object') return fail(res, 400, 'Нет данных');
    db.progress[user.id] = { data: b.data, summary: b.summary && typeof b.summary === 'object' ? b.summary : null, rev: cur.rev + 1, updated: Date.now() };
    persist(); return send(res, 200, { rev: cur.rev + 1, updated: db.progress[user.id].updated });
  }

  /* ученик: вступить в класс / выйти */
  if (p === '/join' && method === 'POST') {
    const b = await readBody(req); const code = str(b.code, 12).toUpperCase();
    if (!db.classes[code]) return fail(res, 404, 'Класс с таким кодом не найден');
    user.joined = Array.from(new Set([...(user.joined || []), code]));
    const c = db.classes[code]; c.students = Array.from(new Set([...c.students, user.id]));
    persist(); return send(res, 200, { user: publicUser(user) });
  }
  let m = /^\/join\/([A-Z0-9]{4,12})$/.exec(p);
  if (m && method === 'DELETE') {
    const c = db.classes[m[1]]; user.joined = (user.joined || []).filter(x => x !== m[1]);
    if (c) c.students = c.students.filter(x => x !== user.id);
    persist(); return send(res, 200, { user: publicUser(user) });
  }

  /* преподаватель: классы */
  if (p.startsWith('/classes')) {
    if (user.role !== 'teacher') return fail(res, 403, 'Только для преподавателей');
    if (p === '/classes' && method === 'GET') return send(res, 200, { classes: (user.owns || []).filter(c => db.classes[c]).map(c => ({ code: c, name: db.classes[c].name, students: db.classes[c].students.length, created: db.classes[c].created })) });
    if (p === '/classes' && method === 'POST') {
      const b = await readBody(req); const name = str(b.name, 80) || 'Мой класс';
      const code = classCode(); db.classes[code] = { name, owner: user.id, students: [], created: Date.now() };
      user.owns = [...(user.owns || []), code]; persist();
      return send(res, 200, { code, name });
    }
    m = /^\/classes\/([A-Z0-9]{4,12})(?:\/students\/([a-f0-9-]{36}))?$/.exec(p);
    const c = m && db.classes[m[1]];
    if (!c || c.owner !== user.id) return fail(res, 404, 'Класс не найден');
    if (!m[2] && method === 'GET') {
      return send(res, 200, {
        code: m[1], name: c.name,
        students: c.students.filter(id => db.users[id]).map(id => { const u = db.users[id]; const pr = db.progress[id] || {}; return { id, name: u.name, login: u.login, updated: pr.updated || 0, summary: pr.summary || null }; }),
      });
    }
    if (!m[2] && method === 'DELETE') { c.students.forEach(id => { const u = db.users[id]; if (u) u.joined = (u.joined || []).filter(x => x !== m[1]); }); delete db.classes[m[1]]; user.owns = (user.owns || []).filter(x => x !== m[1]); persist(); return send(res, 200, { ok: true }); }
    if (m[2] && !c.students.includes(m[2])) return fail(res, 404, 'Ученик не найден в классе');
    if (m[2] && method === 'GET') { const u = db.users[m[2]]; const pr = db.progress[m[2]] || {}; return send(res, 200, { id: u.id, name: u.name, login: u.login, updated: pr.updated || 0, data: pr.data || null }); }
    if (m[2] && method === 'DELETE') { c.students = c.students.filter(x => x !== m[2]); const u = db.users[m[2]]; if (u) u.joined = (u.joined || []).filter(x => x !== m[1]); persist(); return send(res, 200, { ok: true }); }
  }
  return fail(res, 404, 'Нет такого метода');
}

/* ---------------- статические файлы ---------------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8' };
const PUBLIC = ['index.html', 'certificate.html', 'manifest.webmanifest', 'sw.js', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'css/', 'js/', 'docs/', 'vendor/'];
function serveStatic(req, res, url) {
  let rel;
  try { rel = decodeURIComponent(url.pathname).replace(/^\/+/, '') || 'index.html'; }
  catch (e) { res.writeHead(400, SEC_HEADERS); return res.end('Bad request'); }
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.resolve(ROOT, rel);
  const safe = path.relative(ROOT, file).split(path.sep).join('/'); // путь уже после разрешения «..»
  if (rel.includes('\0') || !file.startsWith(ROOT + path.sep) || !PUBLIC.some(pfx => safe === pfx || (pfx.endsWith('/') && safe.startsWith(pfx)))) { res.writeHead(404, SEC_HEADERS); return res.end('Not found'); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, SEC_HEADERS); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache', ...SEC_HEADERS });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    let url;
    try { url = new URL(req.url.replace(/^\/+/, '/'), 'http://localhost'); }
    catch (e) { res.writeHead(400, SEC_HEADERS); return res.end('Bad request'); }
    if (url.pathname.startsWith('/api/')) return await api(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, SEC_HEADERS); return res.end(); }
    serveStatic(req, res, url);
  } catch (e) {
    if (e.code === 413 || e.code === 400) return fail(res, e.code, e.code === 413 ? 'Слишком большой запрос' : 'Неверный запрос');
    console.error(e);
    if (!res.headersSent) fail(res, 500, 'Ошибка сервера'); else res.end();
  }
});
if (require.main === module) server.listen(PORT, HOST, () => console.log(`ZHI 中: http://localhost:${PORT}  (данные: ${DATA_DIR})`));
module.exports = { server };
