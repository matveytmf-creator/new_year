// Опубликованный архив (обычная сборка, без тестовых хуков): распакованный сервер и проход до старта раунда.
// Запуск из проекта: node tests/release.mjs <папка распакованной игры>.
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium, devices, webkit } from 'playwright';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn('node', ['server/index.mjs'], { cwd: process.argv[2], env: { ...process.env, PORT: 8097, DATA_DIR: mkdtempSync(join(tmpdir(), 'm31-')) }, stdio: 'ignore' });
await wait(2000);
let failed = 0;
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch(engine === chromium ? { args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } : {});
  const page = await (await browser.newContext({ ...devices['iPhone 13 landscape'], defaultBrowserType: undefined })).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('response', (r) => r.status() >= 400 && problems.push(`http ${r.status()} ${r.url()}`));
  try {
    await page.goto('http://localhost:8097/');
    await page.getByTestId('setup-next').waitFor({ timeout: 30000 });
    await page.getByText('Пропустить').click();
    await page.getByTestId('play').click();
    await page.getByTestId('nickname').fill('Релиз');
    await page.getByTestId('create-profile').click();
    await page.getByTestId('play').click();
    await page.getByTestId('timer').waitFor({ timeout: 60000 });
    await wait(20000);
  } catch (e) {
    problems.push(e.message.split('\n')[0]);
  }
  console.log(problems.length ? 'FAIL' : 'ok  ', `${engine.name()}: раунд идёт 20 с в опубликованной сборке`, problems.slice(0, 4).join('; '));
  failed += problems.length;
  await browser.close();
}
server.kill();
process.exit(failed ? 1 : 0);
