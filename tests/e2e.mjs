// Прогон игры в браузере: скриншоты ключевых состояний и все ошибки консоли.
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { mkdirSync } from 'node:fs';
import { chromium, devices, webkit } from 'playwright';

const OUT = process.env.SHOTS ?? join(tmpdir(), 'm31-shots');
mkdirSync(OUT, { recursive: true });
const PORT = 8091;
const URL = `http://localhost:${PORT}/`;
const mobile = process.argv.includes('mobile');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const server = spawn('node', ['server/index.mjs'], { env: { ...process.env, PORT, DATA_DIR: mkdtempSync(join(tmpdir(), 'm31-')), ADMIN_PASSWORD: 'test' }, stdio: 'ignore' });
await wait(1500);
// BROWSER=webkit проверяет движок Safari (это не настоящий iPhone, но тот же рендер и Web Audio).
const browser = process.env.BROWSER === 'webkit' ? await webkit.launch()
  : await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext(mobile ? { ...devices['iPhone 13 landscape'], defaultBrowserType: undefined } : { viewport: { width: 1280, height: 720 } });
const page = await context.newPage();
const problems = [];
page.on('console', (m) => ['error', 'warning'].includes(m.type()) && !m.text().includes('GPU stall') && problems.push(`${m.type()}: ${m.text()}`));
page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
page.on('response', (r) => r.status() >= 400 && problems.push(`http ${r.status()} ${r.url()}`));

const G = (fn, arg) => page.evaluate(fn, arg);
const tag = mobile ? 'm' : 'd';
const shot = (name) => page.screenshot({ path: `${OUT}/${tag}-${name}.jpg`, type: 'jpeg', quality: 70 });
const tap = async (id) => { await page.getByTestId('meme').waitFor({ state: 'detached' }).catch(() => {}); await page.getByTestId(id).first().click({ timeout: 5000 }); await wait(250); };
const hud = async (id, key) => { if (mobile) return tap(id); await page.getByTestId('meme').waitFor({ state: 'detached' }).catch(() => {}); await page.keyboard.press(key); await wait(300); };
const step = async (name, fn) => {
  try { await fn(); console.log('ok  ', name); } catch (e) { console.log('FAIL', name, e.message.split('\n').filter((l) => /intercept|waiting|visible|stable|enabled|resolved/.test(l)).slice(0, 6).join(' | ')); }
};

await page.goto(URL);
await page.getByTestId('setup-next').waitFor({ timeout: 30000 });
await step('настройка перед стартом', async () => {
  await shot('01-setup');
  await tap('test-sfx');
  for (let i = 0; i < 3; i++) await tap('setup-next');
  await shot('02-setup-graphics');
  await tap('setup-done');
});
await step('меню и профиль', async () => {
  await shot('03-menu');
  await tap('howto-button');
  await shot('04-howto');
  await page.getByText('← Назад').click();
  await tap('play');
  await page.getByTestId('nickname').fill('Матвей');
  await tap('create-profile');
  await tap('play');
  await page.getByTestId('timer').waitFor();
});
await G(() => {
  const g = window.__game;
  g.setConfig({ ...g.config, values: { ...g.config.values, randomEvents: false, scenariosEnabled: false, neighborEnabled: false, toeChance: 0, fallChance: 0 } });
});
await wait(2500);
await step('старт раунда', () => shot('05-start'));
const look = async (name, x, z, tx, ty, tz) => {
  await G(([x, z, tx, ty, tz]) => {
    const g = window.__game;
    g.apartment.doors.forEach((d) => { if (d.id !== 'frontDoor') { d.target = 1; d.open = 1; g.apartment.applyDoor(d); } });
    g.player.pos.x = x; g.player.pos.z = z;
    g.player.yaw = Math.atan2(-(tx - x), -(tz - z));
    g.player.pitch = Math.atan2(ty - 1.62, Math.hypot(tx - x, tz - z));
  }, [x, z, tx, ty, tz]);
  await wait(900);
  await shot(name);
};
await step('гостиная', () => look('06-living', 4.3, 4.0, 1, 0.8, 1));
await step('кухня', () => look('07-kitchen', 6.0, 3.6, 9, 0.8, 0.8));
await step('спальня', () => look('08-bedroom', 3.8, 9.8, 1, 0.8, 6.5));
await step('кот крупно', async () => {
  await G(() => { const g = window.__game; g.cat.command('scene', g.context()); g.cat.pos.set(2.6, 0, 3.6); g.cat.face({ x: 2.6, z: 4.8 }, 1); g.cat.perform('loaf'); });
  await look('09-cat', 2.6, 4.7, 2.6, 0.25, 3.6);
});
await step('камера Матвея: реакция', async () => {
  await G(() => window.__game.bus.emit('TOE_HIT'));
  await wait(900);
  await shot('10-toe');
  await wait(3500);
});
await step('упал', async () => { await G(() => window.__game.player.fall()); await wait(1200); await shot('11-fall'); await wait(3500); });
await step('алиса', async () => { await G(() => window.__game.openAlisa()); await tap('question'); await wait(1200); await shot('12-alisa'); await G(() => window.__game.closeOverlay()); });
await step('телефон', async () => { await hud('phone-button', 'KeyP'); await shot('13-phone'); await tap('tab-finds'); await shot('14-finds'); await tap('close-device'); });
await step('компьютер', async () => { await G(() => window.__game.openComputer()); await tap('app-mail'); await shot('15-computer'); await tap('close-device'); });
await step('фотосессия', async () => {
  await G(() => { const g = window.__game; g.player.pos.x = 3.6; g.player.pos.z = 2.0; g.player.yaw = Math.PI / 2; g.player.pitch = 0; });
  await wait(400);
  await hud('photo-button', 'KeyC');
  await page.getByText('Сигма').click();
  await wait(900);
  await shot('16-booth');
  await tap('snap');
  await wait(900);
  await tap('close-booth');
  await hud('phone-button', 'KeyP'); await tap('tab-photos'); await shot('17-photos'); await tap('close-device');
});
await step('зеркало и гигачад', async () => {
  const p = await G(() => { const o = window.__game.apartment.objects.get('mirror'); return { x: o.home.x, z: o.home.z, rot: o.node.rotation.y }; });
  await look('18-mirror', p.x + Math.sin(p.rot) * 1.3, p.z + Math.cos(p.rot) * 1.3, p.x, 1.1, p.z);
  await wait(3000);
  await shot('19-gigachad');
  await G(() => window.__game.director.skip());
  await wait(500);
});
await step('мем-вставка', async () => { await G(() => { const g = window.__game; g.memes.fire(g.memes.events.find((m) => m.id === 'fall'), true); }); await wait(500); await shot('20-meme'); await wait(3000); });
await step('синхронный мем', async () => { await G(() => { const g = window.__game; g.memes.fire(g.memes.events.find((m) => m.id === 'cat_roll'), true); }); await wait(1200); await shot('21-sticker'); await wait(3000); });
await step('салат', async () => {
  await G(() => window.__game.openMinigame('stir'));
  const canvas = page.getByTestId('minigame');
  const b = await canvas.boundingBox();
  const at = (a) => [b.x + b.width * (320 + Math.cos(a) * 100) / 640, b.y + b.height * (205 + Math.sin(a) * 100) / 420];
  await page.mouse.move(...at(0)); await page.mouse.down();
  for (let i = 1; i <= 60; i++) await page.mouse.move(...at(i * 0.25));
  await shot('22-stir');
  for (let i = 61; i <= 160; i++) await page.mouse.move(...at(i * 0.25));
  await page.mouse.up();
  await wait(800);
});
await step('пауза и альбом', async () => {
  await G(() => window.__game.pause(true));
  const before = await G(() => window.__game.clock.time);
  await wait(1200);
  const after = await G(() => window.__game.clock.time);
  if (Math.abs(after - before) > 0.05) throw new Error('таймер идёт на паузе');
  await shot('23-pause');
  await tap('pause-album'); await shot('24-album'); await page.getByText('← Назад').click();
  await tap('pause-settings'); await shot('25-settings'); await page.getByText('← Назад').click();
  await tap('resume');
});
for (const [id, times] of [['treeFall', [2000, 4500]], ['catStare', [2200]], ['neighbor', [3500]], ['alisaSong', [4000]], ['catWaltz', [10000]]]) {
  await step(`сцена ${id}`, async () => {
    const t0 = await G(() => window.__game.clock.time);
    await G(async (id) => window.__game.playScene(id), id);
    if (id === 'neighbor') await G(() => window.__game.bus.emit('NEIGHBOR_ARRIVED'));
    for (const [i, t] of times.entries()) { await wait(t - (i ? times[i - 1] : 0)); await shot(`30-${id}-${i}`); }
    const t1 = await G(() => window.__game.clock.time);
    if (t1 - t0 > 0.6) throw new Error(`таймер шёл во время сцены: ${(t1 - t0).toFixed(1)} с`);
    if (id !== 'neighbor') { await tap('skip'); await wait(500); }
  });
  if (id === 'neighbor') { await wait(9000); await G(() => { const g = window.__game; if (!g.ui.running) g.start(); }); await wait(1500); }
}
await step('финал', async () => {
  await G(() => {
    const g = window.__game;
    for (const t of g.tasks.list) if (t.def.kind === 'main') for (let i = 0; i < 12; i++) g.tasks.advance(t.def.id) , g.tasks.complete(t.def.id);
  });
  await wait(600);
  await shot('40-can-finish');
  await hud('finish', 'Enter');
  let last = 0;
  for (const t of [3, 9, 15, 24, 31, 35, 46, 54]) {
    await wait((t - last) * 1000); last = t;
    await shot(`41-final-${String(t).padStart(2, '0')}`);
    console.log('     финал', t, JSON.stringify(await G(() => ({ scene: window.__game.director.run?.scene.id, t: +window.__game.director.run?.t.toFixed(1), video: !!window.__game.ui.video, credits: window.__game.ui.credits }))));
  }
  await G(() => window.__game.director.skip());
  await page.getByTestId('score').waitFor({ timeout: 8000 });
  await shot('42-results');
});
console.log('--- проблемы консоли/сети ---');
console.log([...new Set(problems)].join('\n') || 'нет');
await browser.close();
server.kill();
