import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
// @ts-ignore — сервер написан на обычном JS
import { createApp } from '../server/app.mjs';

let base = '', dir = '', time = 1_000_000;
let server: import('node:http').Server;
const api = async (path: string, body?: unknown, method = body ? 'POST' : 'GET', token?: string) => {
  const res = await fetch(`${base}/api/${path}`, { method, body: body ? JSON.stringify(body) : undefined, headers: token ? { authorization: `Bearer ${token}` } : {} });
  return { status: res.status, data: await res.json() };
};

beforeAll(async () => {
  dir = await mkdtemp(join(tmpdir(), 'm31-'));
  ({ server } = await createApp({ root: process.cwd(), dataDir: dir, password: 'secret', now: () => time }));
  await new Promise<void>((r) => server.listen(0, r));
  base = `http://localhost:${(server.address() as { port: number }).port}`;
});
afterAll(async () => { server.close(); await rm(dir, { recursive: true, force: true }); });

describe('сервер', () => {
  it('сам считает очки и не принимает раунд дважды', async () => {
    const { data: p } = await api('profiles', { nickname: 'Матвей' });
    const { data: run } = await api('runs/start', { profileId: p.id, secret: p.secret });
    time += 100_000;
    const log = { outcome: 'timeout', gameTime: 90, tasks: [{ id: 'tree', t: 30 }], bonus: {}, score: 999999 };
    const first = await api('runs/finish', { ...run, log });
    expect(first.data).toMatchObject({ score: 150, rank: 1 });
    expect((await api('runs/finish', { ...run, log })).status).toBe(409);
    const board = await api('leaderboard?sort=score');
    expect(board.data.rows[0]).toMatchObject({ name: 'Матвей', score: 150, done: 1 });
    expect(JSON.stringify(board.data)).not.toContain(p.secret);
  });
  it('отклоняет игровое время быстрее реального и чужой профиль', async () => {
    const { data: p } = await api('profiles', { nickname: 'Чит' });
    expect((await api('runs/start', { profileId: p.id, secret: 'no' })).status).toBe(403);
    expect((await api('runs/start', { profileId: '__proto__', secret: undefined })).status).toBe(403);
    const { data: run } = await api('runs/start', { profileId: p.id, secret: p.secret });
    time += 5_000;
    expect((await api('runs/finish', { ...run, log: { outcome: 'timeout', gameTime: 500, tasks: [] } })).status).toBe(422);
  });
  it('защищает админку, проверяет значения, хранит историю и откатывает', async () => {
    expect((await api('admin/state')).status).toBe(401);
    expect((await api('admin/login', { password: 'bad' })).status).toBe(401);
    const { data: { token } } = await api('admin/login', { password: 'secret' });
    const { data: state } = await api('admin/state', undefined, 'GET', token);
    const config = { ...state.config, values: { ...state.config.values, catSpeed: 100 } };
    expect((await api('admin/config', { rev: state.rev, config }, 'PUT', token)).status).toBe(422);
    config.values.catSpeed = 2;
    expect((await api('admin/config', { rev: state.rev, config, note: 'кот' }, 'PUT', token)).status).toBe(200);
    expect((await api('admin/config', { rev: state.rev, config }, 'PUT', token)).status).toBe(409);
    expect((await api('config')).data.config.values.catSpeed).toBe(2);
    await api('admin/restore', { index: 0 }, 'POST', token);
    expect((await api('config')).data.config.values.catSpeed).toBe(1.3);
  });
  it('не отдаёт файлы за пределами игры', async () => {
    const res = await fetch(`${base}/..%2f..%2fpackage.json`);
    expect(res.status).toBe(404);
  });
});

describe('Supabase', () => {
  it('сохраняет и читает базу через REST (проверено на имитации сервиса)', async () => {
    let row: { id: number; data: any } | null = null;
    const fake = createServer(async (req, res) => {
      if (req.headers.apikey !== 'k') return res.writeHead(401).end();
      if (req.method === 'POST') {
        const chunks: Buffer[] = [];
        for await (const c of req) chunks.push(c as Buffer);
        row = JSON.parse(Buffer.concat(chunks).toString());
        return res.writeHead(201).end();
      }
      res.end(JSON.stringify(row ? [row] : []));
    });
    await new Promise<void>((r) => fake.listen(0, r));
    const supabase = { url: `http://localhost:${(fake.address() as { port: number }).port}`, key: 'k' };
    const tmp = await mkdtemp(join(tmpdir(), 'm31-sb-'));
    const first = await createApp({ root: process.cwd(), dataDir: tmp, password: 'x', supabase });
    first.store.db.profiles.a = { nickname: 'облачный' };
    await first.store.save();
    const second = await createApp({ root: process.cwd(), dataDir: tmp, password: 'x', supabase });
    expect(second.store.db.profiles.a.nickname).toBe('облачный');
    fake.close();
    await rm(tmp, { recursive: true, force: true });
  });
});
