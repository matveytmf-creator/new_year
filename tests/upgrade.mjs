// Обновление поверх первой версии: старая база сервера и старые настройки в браузере,
// обычная сборка, только настоящие касания (tap). Запуск: node tests/upgrade.mjs <db.json первой версии>.
import { spawn } from 'node:child_process';
import { copyFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium, devices, webkit } from 'playwright';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
const check = (name, ok, extra = '') => { console.log(ok ? 'ok  ' : 'FAIL', name, extra); failed += ok ? 0 : 1; };

const strict = ['--autoplay-policy=user-gesture-required'];
for (const [engine, port, policy] of [[chromium, 8061, []], [webkit, 8062, []], [chromium, 8063, strict]]) {
  const data = mkdtempSync(join(tmpdir(), 'm31-'));
  copyFileSync(process.argv[2], join(data, 'db.json'));
  const server = spawn('node', ['server/index.mjs'], { cwd: process.env.GAME_DIR ?? '.', env: { ...process.env, PORT: port, DATA_DIR: data, ADMIN_PASSWORD: 'test' }, stdio: 'ignore' });
  await wait(1500);
  const browser = await engine.launch(engine === chromium ? { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', ...policy] } : {});
  const page = await (await browser.newContext({ ...devices['iPhone 13 landscape'], defaultBrowserType: undefined, viewport: { width: 740, height: 340 } })).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  await page.addInitScript(() => {
    // Настройки первой версии, где проверка звука уже пройдена.
    if (!localStorage.getItem('m31.prefs')) localStorage.setItem('m31.prefs', JSON.stringify({ quality: 'auto', uiScale: 1, safeX: 0, safeY: 0, sensitivity: 1, music: 1, sfx: 1, voice: 1, setupDone: true }));
    const Native = window.Audio;
    window.__audios = [];
    window.Audio = function (...args) { const a = new Native(...args); window.__audios.push(a); return a; };
  });
  const tag = engine.name() + (policy.length ? ' (звук только после касания)' : '');
  const tap = (locator) => locator.tap({ timeout: 8000 });
  const music = () => page.evaluate(() => window.__audios.map((a) => ({ file: a.src.split('/').pop().slice(0, 30), playing: !a.paused, t: +a.currentTime.toFixed(1) }))[0]);
  try {
    await page.goto(`http://localhost:${port}/`);
    await page.getByTestId('play').waitFor({ timeout: 30000 });
    await wait(2500);
    console.log('     музыка до касания', JSON.stringify(await music()));
    await tap(page.getByRole('button', { name: 'Настройки' }));
    await wait(2000);
    const playing = await music();
    check(`${tag}: музыка играет в меню`, playing?.playing && playing.file.endsWith('.mp3') && playing.t > 0.5, JSON.stringify(playing));
    const slider = page.locator('.slider').first().locator('input');
    const box = await slider.boundingBox();
    await page.touchscreen.tap(box.x + box.width * 0.2, box.y + box.height / 2);
    await wait(400);
    const value = await slider.inputValue();
    check(`${tag}: ползунок двигается от касания`, Number(value) < 0.7, value);
    await tap(page.getByTestId('toggle-pip'));
    check(`${tag}: переключатель нажимается`, !(await page.getByTestId('toggle-pip').isChecked()));
    await tap(page.getByTestId('quality-low'));
    check(`${tag}: режим графики выбирается`, (await page.getByTestId('quality-low').getAttribute('class')).includes('primary'));
    await tap(page.getByRole('button', { name: '← Назад' }));
    for (const name of ['Музыка', 'Таблица лидеров', 'Как тут жить', 'О проекте']) {
      await tap(page.getByRole('button', { name, exact: true }));
      await tap(page.getByRole('button', { name: '← Назад' }));
    }
    check(`${tag}: все разделы меню открываются и закрываются`, true);
    await tap(page.getByTestId('play'));
    await page.getByTestId('nickname').fill('Обновление');
    await tap(page.getByTestId('create-profile'));
    await tap(page.getByTestId('play'));
    await page.getByTestId('timer').waitFor({ timeout: 30000 });
    await wait(5000);
    check(`${tag}: раунд начинается`, true, await page.getByTestId('timer').innerText());
  } catch (e) {
    check(`${tag}: сценарий дошёл до конца`, false, e.message.split('\n')[0]);
  }
  check(`${tag}: без ошибок страницы`, !problems.length, [...new Set(problems)].slice(0, 3).join(' | '));
  await page.screenshot({ path: `${process.env.SHOTS ?? '.'}/upgrade-${port}.jpg`, type: 'jpeg', quality: 70 }).catch(() => {});
  await browser.close();
  server.kill();
}
process.exit(failed ? 1 : 0);
