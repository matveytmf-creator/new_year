// Своё видео: крупная загрузка через админский API, назначение на FINAL_GREETING_VIDEO и показ в финале.
// Запуск: node tests/video.mjs <тестовый.mp4> <тестовый.webm> (ролики только для проверки, в игру не входят).
import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { chromium, devices, webkit } from 'playwright';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const [mp4, webm] = process.argv.slice(2);
let failed = 0;
const check = (name, ok, extra = '') => { console.log(ok ? 'ok  ' : 'FAIL', name, extra); failed += ok ? 0 : 1; };

for (const [engine, file, port] of [['webkit', mp4, 8095], ['chromium', webm, 8096]]) {
  const URL = `http://localhost:${port}`;
  const server = spawn('node', ['server/index.mjs'], { env: { ...process.env, PORT: port, DATA_DIR: mkdtempSync(join(tmpdir(), 'm31-')), ADMIN_PASSWORD: 'test' }, stdio: 'ignore' });
  await wait(1500);
  const api = async (path, options = {}, token) => {
    const res = await fetch(`${URL}/api/${path}`, { ...options, headers: { ...(token && { authorization: `Bearer ${token}` }) } });
    return { status: res.status, body: await res.json() };
  };
  const { token } = (await api('admin/login', { method: 'POST', body: JSON.stringify({ password: 'test' }) })).body;
  const data = readFileSync(file);
  const name = `greeting${extname(file)}`;
  const up = await api(`admin/upload?kind=videos&name=${name}`, { method: 'POST', body: data }, token);
  check(`${engine}: загрузка ${(data.length / 1e6).toFixed(0)} МБ`, up.status === 200, up.body.file ?? up.body.error);
  const registry = await (await fetch(`${URL}/assets/registry.json`)).json();
  registry.assets = { ...registry.assets, FINAL_GREETING_VIDEO: up.body.file };
  const saved = await api('admin/registry', { method: 'PUT', body: JSON.stringify(registry) }, token);
  check(`${engine}: файл назначен на финал`, saved.status === 200, saved.body.error ?? '');
  const part = await fetch(`${URL}/assets/${up.body.file}`, { headers: { range: 'bytes=0-99' } });
  check(`${engine}: сервер отдаёт видео по частям`, part.status === 206, String(part.status));

  const browser = engine === 'webkit' ? await webkit.launch() : await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
  const page = await (await browser.newContext({ ...devices['iPhone 13 landscape'], defaultBrowserType: undefined })).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  await page.goto(URL);
  await page.getByTestId('setup-next').waitFor({ timeout: 30000 });
  await page.getByText('Пропустить').click();
  await page.getByTestId('play').click();
  await page.getByTestId('nickname').fill('Видео');
  await page.getByTestId('create-profile').click();
  await page.getByTestId('play').click();
  await page.getByTestId('timer').waitFor();
  await page.evaluate(() => {
    const g = window.__game;
    g.setConfig({ ...g.config, values: { ...g.config.values, randomEvents: false, scenariosEnabled: false, neighborEnabled: false, toeChance: 0, fallChance: 0 } });
    for (const t of g.tasks.list) if (t.def.kind === 'main') for (let i = 0; i < 12; i++) g.tasks.advance(t.def.id), g.tasks.complete(t.def.id);
  });
  await wait(800);
  // Как игрок на телефоне: дождаться, пока уйдёт мем-карточка, и нажать кнопку финала.
  await page.getByTestId('meme').waitFor({ state: 'detached' }).catch(() => {});
  await page.getByTestId('finish').click({ timeout: 60000 });
  const video = page.locator('video');
  // Без видеокарты игровое время идёт медленнее настоящего, поэтому ждём с запасом.
  await video.waitFor({ timeout: 240000 });
  await wait(2000);
  const state = await video.evaluate((v) => ({ src: v.currentSrc, time: v.currentTime, width: v.videoWidth, paused: v.paused, error: v.error?.code ?? null }));
  check(`${engine}: своё видео играет в финале`, state.src.endsWith(name) && state.time > 0.5 && state.width > 0 && !state.error, JSON.stringify(state));
  await page.screenshot({ path: `${process.env.SHOTS ?? '.'}/video-${engine}.jpg`, type: 'jpeg', quality: 70 });
  check(`${engine}: без ошибок страницы`, !problems.length, problems.join('; '));
  await browser.close();
  server.kill();
}
process.exit(failed ? 1 : 0);
