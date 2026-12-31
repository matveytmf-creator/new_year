// Телефон обычно запрещает звук до касания. В headless-браузерах запрет не действует,
// поэтому имитируем его: play() отклоняется, пока не было касания.
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium, devices, webkit } from 'playwright';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let failed = 0;
for (const [engine, port] of [[chromium, 8064], [webkit, 8065]]) {
  const server = spawn('node', ['server/index.mjs'], { cwd: process.env.GAME_DIR ?? '.', env: { ...process.env, PORT: port, DATA_DIR: mkdtempSync(join(tmpdir(), 'm31-')) }, stdio: 'ignore' });
  await wait(1500);
  const browser = await engine.launch(engine === chromium ? { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } : {});
  const page = await (await browser.newContext({ ...devices['iPhone 13 landscape'], defaultBrowserType: undefined })).newPage();
  await page.addInitScript(() => {
    localStorage.setItem('m31.prefs', JSON.stringify({ setupDone: true }));
    let touched = false;
    window.addEventListener('pointerup', () => { touched = true; }, true);
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { return touched ? play.call(this) : Promise.reject(new DOMException('blocked', 'NotAllowedError')); };
    const Native = window.Audio;
    window.Audio = function (...args) { return (window.__music = new Native(...args)); };
  });
  const state = () => page.evaluate(() => ({ playing: !window.__music.paused, t: +window.__music.currentTime.toFixed(1) }));
  await page.goto(`http://localhost:${port}/`);
  await page.getByTestId('play').waitFor({ timeout: 30000 });
  await wait(2500);
  const before = await state();
  await page.locator('h1').tap();
  await wait(2500);
  const after = await state();
  const ok = !before.playing && after.playing && after.t > 0.3;
  console.log(ok ? 'ok  ' : 'FAIL', `${engine.name()}: до касания тишина, после касания по меню играет`, JSON.stringify({ before, after }));
  failed += ok ? 0 : 1;
  await browser.close();
  server.kill();
}
process.exit(failed ? 1 : 0);
