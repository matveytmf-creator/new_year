// Сервер без внешних зависимостей: раздаёт игру, хранит профили и результаты,
// пересчитывает очки и принимает настройки из админ-панели.
import { createReadStream } from 'node:fs';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';
import { extname, join, resolve, sep } from 'node:path';
import { defaultConfig, sanitizeConfig } from '../shared/settings.js';
import { computeScore, validateRun } from '../shared/scoring.js';
import { TASK_BY_ID } from '../shared/tasks.js';

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.m4a': 'audio/mp4', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.webm': 'video/webm', '.gif': 'image/gif', '.woff2': 'font/woff2', '.woff': 'font/woff',
};
const UPLOAD_KINDS = { music: ['.mp3', '.ogg', '.m4a', '.wav'], sounds: ['.mp3', '.ogg', '.m4a', '.wav'], memes: ['.png', '.jpg', '.jpeg', '.webp', '.gif'], videos: ['.mp4', '.webm'], voices: ['.mp3'] };
/** Видео заметно тяжелее остального. */
const UPLOAD_LIMIT = { videos: 200_000_000 };

/** Та же база одной строкой в таблице Supabase (см. server/supabase.sql). */
async function supabaseStore({ url, key }, initial) {
  const endpoint = `${url.replace(/\/$/, '')}/rest/v1/m31_state`;
  const headers = { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json' };
  const request = async (query, options = {}) => {
    const res = await fetch(endpoint + query, { ...options, headers: { ...headers, ...options.headers }, signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`Supabase ответил ${res.status}: ${await res.text()}`);
    return res;
  };
  const rows = await (await request('?id=eq.1&select=data')).json();
  const db = { ...initial, ...rows[0]?.data };
  let queue = Promise.resolve();
  return {
    db,
    save() {
      // Неудачная запись не должна блокировать следующие.
      const write = queue.then(() => request('', { method: 'POST', headers: { prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ id: 1, data: db }) }));
      queue = write.catch((e) => console.error(e.message));
      return write;
    },
  };
}

/** Файловое хранилище по умолчанию; с ключами Supabase — облачное. */
async function createStore(dir, supabase) {
  await mkdir(dir, { recursive: true });
  const file = join(dir, 'db.json');
  let db = { profiles: {}, scores: [], config: defaultConfig(), rev: 1, history: [], registry: null };
  if (supabase) return supabaseStore(supabase, db);
  try { db = { ...db, ...JSON.parse(await readFile(file, 'utf8')) }; }
  catch (e) { if (e.code !== 'ENOENT') throw new Error(`Повреждён ${file}: ${e.message}. Переименуйте его, чтобы начать заново.`); }
  let queue = Promise.resolve();
  return {
    db,
    save() {
      // Запись через временный файл: обрыв питания не испортит базу.
      queue = queue.then(async () => { await writeFile(`${file}.tmp`, JSON.stringify(db)); await rename(`${file}.tmp`, file); });
      return queue;
    },
  };
}

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

async function readBody(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new HttpError(413, 'слишком большой запрос');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
const readJson = async (req) => {
  try { return JSON.parse((await readBody(req, 100_000)).toString() || '{}') ?? {}; }
  catch (e) { throw e instanceof HttpError ? e : new HttpError(400, 'неверный JSON'); }
};

const cleanName = (v) => {
  const name = String(v ?? '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 20);
  if (!name) throw new HttpError(400, 'нужен никнейм');
  return name;
};
const publicProfile = ({ secret, ...rest }) => rest;
const safeEqual = (a, b) => a.length === b.length && timingSafeEqual(a, b);

export async function createApp({ root, dataDir, password, supabase, now = () => Date.now() }) {
  const store = await createStore(dataDir, supabase);
  const { db } = store;
  const runs = new Map();
  const sessions = new Map();
  const logins = new Map();
  const hits = new Map();
  const salt = randomBytes(16);
  const passwordHash = scryptSync(password, salt, 32);
  const uploads = join(dataDir, 'uploads');
  const dist = join(root, 'dist');

  // Грубая защита от спама: не больше limit действий в минуту с одного адреса.
  const throttle = (req, bucket, limit, map = hits) => {
    const key = `${bucket}:${req.socket.remoteAddress}`;
    const list = (map.get(key) ?? []).filter((t) => now() - t < 60_000);
    if (list.length >= limit) throw new HttpError(429, 'слишком часто, подождите минуту');
    map.set(key, [...list, now()]);
  };

  const admin = (req) => {
    const expires = sessions.get(String(req.headers.authorization ?? '').replace('Bearer ', ''));
    if (!expires || expires < now()) throw new HttpError(401, 'нужен вход');
  };

  const owned = (id, secret) => {
    const p = Object.hasOwn(db.profiles, id) ? db.profiles[id] : null;
    if (!p || p.secret !== secret) throw new HttpError(403, 'чужой или неизвестный профиль');
    return p;
  };

  const shipped = async () => JSON.parse(await readFile(join(dist, 'assets/registry.json'), 'utf8').catch(() => readFile(join(root, 'public/assets/registry.json'), 'utf8')));
  // База могла остаться от прошлой версии: новые параметры берутся по умолчанию, трекам без файла — встроенный.
  db.config = sanitizeConfig(db.config).config;
  if (db.registry) {
    const base = await shipped();
    const own = db.registry.music ?? [];
    const music = [...own.map((t) => ({ ...base.music.find((b) => b.id === t.id), ...t })), ...base.music.filter((b) => !own.some((t) => t.id === b.id))];
    db.registry = { ...base, ...db.registry, music };
  }
  const registry = async () => db.registry ?? shipped();

  const applyConfig = async (config, note) => {
    db.history.unshift({ at: new Date(now()).toISOString(), note, config: db.config });
    db.history.length = Math.min(db.history.length, 30);
    db.config = config;
    db.rev++;
    await store.save();
    return { rev: db.rev, config };
  };

  const routes = {
    'GET config': async () => ({ rev: db.rev, config: db.config }),

    'POST profiles': async (req) => {
      throttle(req, 'profile', 20);
      const profile = { id: randomUUID(), secret: randomBytes(24).toString('hex'), nickname: cleanName((await readJson(req)).nickname), createdAt: new Date(now()).toISOString(), attempts: 0, best: 0, achievements: [] };
      db.profiles[profile.id] = profile;
      await store.save();
      return profile;
    },
    'PATCH profiles/:id': async (req, id) => {
      const body = await readJson(req);
      const p = owned(id, body.secret);
      p.nickname = cleanName(body.nickname);
      await store.save();
      return publicProfile(p);
    },
    'GET profiles/:id': async (_req, id) => {
      if (!Object.hasOwn(db.profiles, id)) throw new HttpError(404, 'нет такого профиля');
      return publicProfile(db.profiles[id]);
    },

    'POST runs/start': async (req) => {
      throttle(req, 'run', 30);
      const { profileId, secret } = await readJson(req);
      owned(profileId, secret);
      for (const [id, r] of runs) if (now() - r.started > 3 * 3600_000 || r.profileId === profileId) runs.delete(id);
      const runId = randomUUID(), token = randomBytes(24).toString('hex');
      runs.set(runId, { token, profileId, started: now(), config: structuredClone(db.config) });
      return { runId, token };
    },
    'POST runs/finish': async (req) => {
      const { runId, token, log } = await readJson(req);
      const run = runs.get(runId);
      if (!run || run.token !== token) throw new HttpError(409, 'раунд не найден или уже засчитан');
      runs.delete(runId);
      const reason = validateRun(log, run.config, (now() - run.started) / 1000);
      if (reason) throw new HttpError(422, reason);
      const p = db.profiles[run.profileId];
      // Очки считает сервер; присланное клиентом число не используется.
      const score = computeScore(log, run.config);
      const done = new Set(log.tasks.map((t) => t.id).filter((id) => TASK_BY_ID[id].kind !== 'hidden')).size;
      p.attempts++;
      p.best = Math.max(p.best, score);
      const earned = {
        newyear: log.outcome === 'win', quiet: log.bonus?.quiet > 0, catfriend: log.bonus?.catCalmed > 0, eggs: log.bonus?.egg >= 5,
        neighbor: log.outcome === 'neighbor', deaf: log.outcome === 'deaf', fast: log.outcome === 'win' && log.gameTime < run.config.values.roundSeconds * 0.7,
      };
      p.achievements = [...new Set([...p.achievements, ...Object.keys(earned).filter((k) => earned[k])])];
      const row = { profileId: p.id, score, done, time: log.gameTime, outcome: log.outcome, date: new Date(now()).toISOString() };
      db.scores.push(row);
      if (db.scores.length > 5000) db.scores.sort((a, b) => b.score - a.score).length = 5000;
      await store.save();
      return { score, rank: db.scores.filter((s) => s.score > score).length + 1, profile: publicProfile(p) };
    },

    'GET leaderboard': async (req) => {
      const sort = new URL(req.url, 'http://x').searchParams.get('sort');
      const by = { done: (a, b) => b.done - a.done || b.score - a.score, time: (a, b) => a.time - b.time, date: (a, b) => b.date.localeCompare(a.date) }[sort] ?? ((a, b) => b.score - a.score);
      // В сортировке по времени сравниваются только победы.
      const pool = sort === 'time' ? db.scores.filter((s) => s.outcome === 'win') : [...db.scores];
      return { rows: pool.sort(by).slice(0, 50).map(({ profileId, ...s }) => ({ ...s, name: db.profiles[profileId]?.nickname ?? '?' })) };
    },

    'POST admin/login': async (req) => {
      throttle(req, 'login', 8, logins);
      const { password: given } = await readJson(req);
      if (!safeEqual(scryptSync(String(given ?? ''), salt, 32), passwordHash)) throw new HttpError(401, 'неверный пароль');
      const token = randomBytes(32).toString('hex');
      sessions.set(token, now() + 12 * 3600_000);
      return { token };
    },
    'GET admin/state': async (req) => { admin(req); return { rev: db.rev, config: db.config, history: db.history.map(({ at, note }) => ({ at, note })), registry: await registry() }; },
    'PUT admin/config': async (req) => {
      admin(req);
      const body = await readJson(req);
      if (body.rev !== db.rev) throw new HttpError(409, 'настройки уже изменили в другом окне — обновите страницу');
      const { config, errors } = sanitizeConfig(body.config);
      if (errors.length) throw new HttpError(422, errors.join('; '));
      return applyConfig(config, String(body.note ?? 'изменение').slice(0, 200));
    },
    'POST admin/reset': async (req) => { admin(req); return applyConfig(defaultConfig(), 'сброс к стандартным'); },
    'POST admin/restore': async (req) => {
      admin(req);
      const { index } = await readJson(req);
      const entry = db.history[index];
      if (!entry) throw new HttpError(404, 'нет такой записи');
      return applyConfig(structuredClone(entry.config), `откат к версии до ${entry.at}`);
    },
    'PUT admin/registry': async (req) => {
      admin(req);
      const next = await readJson(req);
      const path = (v) => typeof v === 'string' && /^(?!.*\.\.)[\w\-./]{1,120}$/.test(v) && !v.startsWith('/');
      const ok = Array.isArray(next.music) && next.music.length > 0 && next.music.length <= 40
        && next.music.every((t) => /^[\w-]{1,40}$/.test(t.id) && typeof t.title === 'string' && t.title.length <= 80 && (!t.file || path(t.file)))
        && Object.values(next.sounds ?? {}).every((v) => [v].flat().every(path))
        && Object.values(next.memes ?? {}).every((m) => (!m.image || path(m.image)) && (!m.sound || /^\w+$/.test(m.sound)))
        && Object.entries(next.assets ?? {}).every(([id, v]) => /^\w{1,60}$/.test(id) && path(v));
      if (!ok) throw new HttpError(422, 'неверный список ресурсов');
      db.registry = { music: next.music, sounds: next.sounds ?? {}, memes: next.memes ?? {}, assets: next.assets ?? {} };
      await store.save();
      return db.registry;
    },
    'POST admin/upload': async (req) => {
      admin(req);
      const q = new URL(req.url, 'http://x').searchParams;
      const kind = q.get('kind'), name = q.get('name') ?? '';
      if (!Object.hasOwn(UPLOAD_KINDS, kind) || !/^[\w-]{1,60}\.\w{2,4}$/.test(name) || !UPLOAD_KINDS[kind].includes(extname(name).toLowerCase())) {
        throw new HttpError(422, 'недопустимое имя или формат файла (латиница, цифры, - и _)');
      }
      await mkdir(join(uploads, kind), { recursive: true });
      await writeFile(join(uploads, kind, name), await readBody(req, UPLOAD_LIMIT[kind] ?? 25_000_000));
      return { file: `${kind}/${name}` };
    },
  };

  async function sendFile(req, res, base, relative) {
    const file = resolve(base, relative);
    if (!file.startsWith(resolve(base) + sep)) return false;
    const info = await stat(file).catch(() => null);
    if (!info?.isFile()) return false;
    const headers = { 'content-type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream', 'accept-ranges': 'bytes', 'cache-control': 'no-cache', 'x-content-type-options': 'nosniff' };
    // Range нужен Safari на iPhone для воспроизведения аудио.
    const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range ?? '');
    let start = 0, end = info.size - 1, status = 200;
    if (range && (range[1] || range[2])) {
      start = range[1] ? +range[1] : Math.max(0, info.size - +range[2]);
      end = range[1] && range[2] ? Math.min(+range[2], end) : end;
      if (start > end) { res.writeHead(416, { 'content-range': `bytes */${info.size}` }).end(); return true; }
      status = 206;
      headers['content-range'] = `bytes ${start}-${end}/${info.size}`;
    }
    res.writeHead(status, { ...headers, 'content-length': end - start + 1 });
    if (req.method === 'HEAD' || info.size === 0) res.end();
    else createReadStream(file, { start, end }).pipe(res);
    return true;
  }

  const server = createServer(async (req, res) => {
    const json = (status, body) => res.writeHead(status, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify(body));
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path.startsWith('/api/')) {
        const [a, b] = path.slice(5).split('/');
        const exact = routes[`${req.method} ${b ? `${a}/${b}` : a}`];
        if (exact) return json(200, await exact(req));
        const withId = b && routes[`${req.method} ${a}/:id`];
        if (withId) return json(200, await withId(req, b));
        return json(404, { error: 'нет такого адреса' });
      }
      if (req.method !== 'GET' && req.method !== 'HEAD') return json(405, { error: 'метод не поддерживается' });
      if (path === '/assets/registry.json' && db.registry) return json(200, db.registry);
      const relative = path === '/' ? 'index.html' : path === '/admin' ? 'admin.html' : path.slice(1);
      if (relative.startsWith('assets/') && (await sendFile(req, res, uploads, relative.slice(7)))) return;
      if (await sendFile(req, res, dist, relative)) return;
      // Игра спрашивает, положил ли владелец песню: «нет» — не ошибка.
      if (req.method === 'HEAD' && /^(assets\/(music|memes|sounds|videos)|memes|videos|sounds\/(memes|scenes))\//.test(relative)) return res.writeHead(204).end();
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Не найдено. Если это главная страница — сначала выполните npm run build.');
    } catch (e) {
      if (!(e instanceof HttpError) && !(e instanceof URIError)) console.error(e);
      if (res.headersSent) return res.end();
      json(e.status ?? (e instanceof URIError ? 400 : 500), { error: e instanceof HttpError ? e.message : 'ошибка сервера' });
    }
  });

  return { server, store };
}
