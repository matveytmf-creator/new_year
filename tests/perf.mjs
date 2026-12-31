// Нагрузка на видеочип по режимам: вызовы отрисовки и треугольники за кадр (не FPS: в CI нет GPU).
import { spawn } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium, devices } from 'playwright';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const server = spawn('node', ['server/index.mjs'], { env: { ...process.env, PORT: 8093, DATA_DIR: mkdtempSync(join(tmpdir(), 'm31-')) }, stdio: 'ignore' });
await wait(1500);
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ ...devices['iPhone 13 landscape'], defaultBrowserType: undefined })).newPage();
await page.goto('http://localhost:8093/');
await page.getByTestId('setup-next').waitFor({ timeout: 30000 });
await page.getByText('Пропустить').click();
await page.getByTestId('play').click();
await page.getByTestId('nickname').fill('Замер');
await page.getByTestId('create-profile').click();
await page.getByTestId('play').click();
await page.getByTestId('timer').waitFor();
for (const quality of ['low', 'medium', 'high']) {
  const result = await page.evaluate(async (quality) => {
    const g = window.__game;
    g.applyPrefs({ ...g.prefs, quality });
    g.apartment.doors.forEach((d) => { if (d.id !== 'frontDoor') { d.target = 1; d.open = 1; g.apartment.applyDoor(d); } });
    const spots = { гостиная: [4.3, 4.0, 0.78], кухня: [6, 3.6, -0.7], спальня: [3.8, 9.8, 0.7] };
    const out = {};
    const info = g.renderer.info;
    for (const [name, [x, z, yaw]] of Object.entries(spots)) {
      g.player.pos.x = x; g.player.pos.z = z; g.player.yaw = yaw;
      await new Promise((r) => setTimeout(r, 700));
      // Считаем только основной проход по сцене.
      g.player.apply(g.camera, 0);
      g.renderer.render(g.scene, g.camera);
      out[name] = `${info.render.calls} вызовов / ${Math.round(info.render.triangles / 1000)}k тр.`;
    }
    return out;
  }, quality);
  console.log(quality, JSON.stringify(result));
}
await browser.close();
server.kill();
