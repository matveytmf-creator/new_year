// Точечная проверка механик ТЗ в браузере: числа вместо «вроде работает».
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright';

const PORT = 8092;
const URL = `http://localhost:${PORT}/`;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn('node', ['server/index.mjs'], { env: { ...process.env, PORT, DATA_DIR: mkdtempSync(join(tmpdir(), 'm31-')), ADMIN_PASSWORD: 'test' }, stdio: 'ignore' });
await wait(1500);
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const problems = [];
page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
page.on('pageerror', (e) => problems.push(e.message));
page.on('response', (r) => r.status() >= 400 && problems.push(`http ${r.status()} ${r.url()}`));
const G = (fn, arg) => page.evaluate(fn, arg);
let failed = 0;
const check = (name, ok, info = '') => { if (!ok) failed++; console.log(ok ? 'ok  ' : 'FAIL', name, info); };

await page.goto(URL);
await page.getByTestId('setup-next').waitFor({ timeout: 30000 });
for (let i = 0; i < 3; i++) await page.getByTestId('setup-next').click();
await page.getByTestId('setup-done').click();
await page.getByTestId('play').click();
await page.getByTestId('nickname').fill('Проверка');
await page.getByTestId('create-profile').click();
await page.getByTestId('play').click();
await page.getByTestId('timer').waitFor();
const calm = () => G(() => {
  const g = window.__game;
  g.setConfig({ ...g.config, values: { ...g.config.values, randomEvents: false, scenariosEnabled: false, neighborEnabled: false, toeChance: 0, fallChance: 0, memeChance: 0, alisaChatter: 0 } });
});
await calm();
/** Наибольшая скорость за полсекунды спринта из одной и той же точки. */
const peak = async (seconds) => {
  await G(() => { const g = window.__game; g.player.pos.x = 1.0; g.player.pos.z = 4.2; g.player.yaw = -Math.PI / 2; g.player.stamina = 20; window.__top = 0; const f = () => { window.__top = Math.max(window.__top, g.player.speed); requestAnimationFrame(f); }; f(); });
  await page.keyboard.down('ShiftLeft'); await page.keyboard.down('KeyW'); await wait(500 * seconds); await page.keyboard.up('KeyW'); await page.keyboard.up('ShiftLeft');
  return G(() => window.__top);
};
/** Бег по коридору/гостиной в одну сторону: возвращает пройденный путь за секунду. */
const run = async (sprint = false) => {
  await G(() => { const g = window.__game; g.player.pos.x = 1.0; g.player.pos.z = 4.2; g.player.yaw = -Math.PI / 2; g.player.stamina = 20; });
  if (sprint) await page.keyboard.down('ShiftLeft');
  await page.keyboard.down('KeyW');
  await wait(300);
  const a = await G(() => ({ x: window.__game.player.pos.x, t: window.__game.clock.time, gait: window.__game.player.gait }));
  await wait(600);
  const b = await G(() => ({ x: window.__game.player.pos.x, t: window.__game.clock.time, gait: window.__game.player.gait }));
  await page.keyboard.up('KeyW');
  await page.keyboard.up('ShiftLeft');
  return { speed: (b.x - a.x) / Math.max(0.01, b.t - a.t), gait: b.gait };
};
const walk = await run(false);
// Коридор короче секунды спринта, поэтому берём наибольшую скорость игрока.
const sprint = { speed: await peak(1) };
check('спринт быстрее ходьбы', sprint.speed > walk.speed * 1.8, `${walk.speed.toFixed(2)} → ${sprint.speed.toFixed(2)} м/с`);

await G(() => window.__game.bus.emit('TOE_HIT'));
await wait(900);
const hurt = await run(true);
check('мизинец: спринт отключён и хромота', hurt.gait !== 'sprint' && hurt.speed < walk.speed, `${hurt.gait} ${hurt.speed.toFixed(2)} м/с`);
await G(() => { const g = window.__game; g.effect('toe', 0.05); });
await wait(1200);

await G(() => window.__game.bus.emit('SPICY_FOOD_EATEN'));
await wait(1500); // мем-вставка могла поставить паузу
await page.getByTestId('meme').waitFor({ state: 'detached' });
const top = await peak(1);
check('ракета ускоряет примерно в 5 раз', top > 15, `максимум ${top.toFixed(1)} м/с против 4.2 обычного спринта`);
const t0 = await G(() => window.__game.clock.time);
for (let i = 0; i < 30; i++) { await wait(500); if (!(await G(() => window.__game.ui.effects.includes('rocket')))) break; }
const t1 = await G(() => window.__game.clock.time);
const total = await G(() => window.__game.config.values.rocketSeconds);
check('ракета кончается сама, срок 8–12 с', total >= 8 && total <= 12 && !(await G(() => window.__game.ui.effects.includes('rocket'))), `настройка ${total} с, доживала ещё ${(t1 - t0).toFixed(1)} с`);

const cat = await G(() => {
  const g = window.__game;
  g.cat.command('meow', g.context());
  return g.cat.state;
});
for (let i = 0; i < 10; i++) { await G(() => window.__game.stroke()); await wait(500); }
check('кот успокаивается от 10 поглаживаний за 20 с', cat === 'meow' && (await G(() => window.__game.cat.state !== 'meow' && window.__game.bonus.catCalmed === 1)));

await G(() => { const g = window.__game; g.mouse.command('roam', g.cat.pos); });
const m0 = await G(() => ({ x: window.__game.mouse.pos.x, z: window.__game.mouse.pos.z, v: window.__game.mouse.node.visible }));
// Мышь может замереть и прислушаться, поэтому следим несколько секунд.
let moved = false;
for (let i = 0; i < 24 && !moved; i++) {
  await wait(500);
  const m1 = await G(() => ({ x: window.__game.mouse.pos.x, z: window.__game.mouse.pos.z, v: window.__game.mouse.node.visible }));
  moved = m1.v && Math.hypot(m1.x - m0.x, m1.z - m0.z) > 0.2;
}
check('мышь видна и бегает', moved);

const frozen = await G(async () => {
  const g = window.__game;
  g.toast('проверка паузы');
  g.pause(true);
  const before = { t: g.clock.time, cat: g.cat.pos.x + g.cat.pos.z, toasts: g.ui.toasts.length };
  await new Promise((r) => setTimeout(r, 6000));
  const after = { t: g.clock.time, cat: g.cat.pos.x + g.cat.pos.z, toasts: g.ui.toasts.length };
  g.pause(false);
  return { before, after };
});
check('пауза замораживает таймер, кота и уведомления', Math.abs(frozen.after.t - frozen.before.t) < 0.05 && frozen.after.cat === frozen.before.cat && frozen.after.toasts === frozen.before.toasts, JSON.stringify(frozen));

await G(() => window.__game.pause(false));
for (const [q, part] of [['который час', 'a_time'], ['где кот', 'a_'], ['расскажи шутку', 'a_']]) {
  await G((q) => { window.__game.voice.stop(); window.__game.ask(q); }, q);
  await wait(400);
  const sub = await G(() => window.__game.voice.subtitle);
  check(`Алиса отвечает на «${q}»`, /Алиса:/.test(sub ?? ''), sub);
}

// Все мелочи выполняются без исключений.
const details = await G(async () => {
  const g = window.__game;
  const list = g.events.rules.filter((r) => r.detail);
  const errors = [];
  for (const r of list) {
    try { g.bus.emit(`DETAIL:${r.id}`); } catch (e) { errors.push(`${r.id}: ${e.message}`); }
    g.director.run && g.director.skip();
    g.closeOverlay();
  }
  return { n: list.length, errors };
});
check(`все ${details.n} мелочей срабатывают без ошибок`, !details.errors.length, details.errors.slice(0, 3).join('; '));
await G(() => { window.__game.tasks; window.__game.start(); });
await calm();
const scenarios = await G(async () => {
  const g = window.__game;
  const list = g.events.rules.filter((r) => r.id.startsWith('sc_'));
  const errors = [];
  for (const r of list) {
    try { for (const [, arg] of r.do) g.events && g.bus.emit('NOOP', arg); g.run(r.do[0], r); } catch (e) { errors.push(`${r.id}: ${e.message}`); }
    await new Promise((res) => setTimeout(res, 300));
    g.director.run && g.director.skip();
  }
  return { n: list.length, errors };
});
await wait(6000);
check(`${scenarios.n} скрытых сценариев запускаются без ошибок`, !scenarios.errors.length, scenarios.errors.slice(0, 3).join('; '));

// Админка: вход, изменение настройки, репетиция и список недостающих файлов.
const admin = await browser.newPage({ viewport: { width: 1280, height: 800 } });
admin.on('console', (m) => m.type() === 'error' && problems.push(`admin: ${m.text()}`));
admin.on('pageerror', (e) => problems.push(`admin: ${e.message}`));
await page.close();
await admin.goto(`${URL}admin.html`);
await admin.getByPlaceholder('Пароль').fill('test');
await admin.getByText('Войти').click();
await admin.getByTestId('save').waitFor();
await admin.locator('input[data-key="cutscenesEnabled"]').uncheck();
await admin.getByTestId('save').click();
await wait(800);
check('админка сохраняет настройку', /Сохранено/.test(await admin.getByTestId('message').innerText()));
await admin.getByRole('button', { name: 'Мемы', exact: true }).click();
await wait(1500);
const missing = await admin.getByTestId('assets').innerText();
check('админка показывает недостающие ресурсы', /Не хватает файлов: \d+ из \d+/.test(missing), missing.match(/Не хватает[^.]*/)?.[0]);
await admin.getByTestId('try-fall').click();
await wait(5000);
const preview = admin.frames().find((f) => f.url().includes('preview=1'));
check('репетиция запускает предпросмотр с игрой', !!preview && (await preview.evaluate(() => window.__game?.ui.running)) === true);
await admin.screenshot({ path: join(tmpdir(), 'm31-admin.jpg'), type: 'jpeg', quality: 70 });

console.log('--- проблемы консоли/сети ---');
console.log([...new Set(problems)].join('\n') || 'нет');
console.log(failed ? `${failed} проверок не прошли` : 'все проверки прошли');
await browser.close();
server.kill();
