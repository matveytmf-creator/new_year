// Растрирует public/icon.svg в PNG: iOS не берёт SVG для ярлыка на экране «Домой».
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';

const svg = readFileSync(new URL('../public/icon.svg', import.meta.url), 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
  await page.setViewportSize({ width: size, height: size });
  // Фон под скруглением непрозрачный: система сама обрежет углы.
  await page.setContent(`<body style="margin:0;background:#f6ecd2">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body>`);
  await page.screenshot({ path: `public/${name}` });
}
await browser.close();
