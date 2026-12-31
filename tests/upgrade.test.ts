import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { expect, test } from 'vitest';
import { createApp } from '../server/app.mjs';

// База от первой версии лежит в той же папке после распаковки нового архива поверх старого.
test('сервер дополняет старую базу новыми настройками и треками', async () => {
  const dataDir = mkdtempSync(join(tmpdir(), 'm31-'));
  writeFileSync(join(dataDir, 'db.json'), JSON.stringify({
    config: { values: { musicVolume: 0.3 }, events: {}, tasks: {}, custom: [] },
    registry: { music: [{ id: 'track_02', title: 'Старое название' }], sounds: {}, memes: {} },
  }));
  const { server } = await createApp({ root: resolve(__dirname, '..'), dataDir, password: 'x' } as never);
  await new Promise<void>((done) => server.listen(0, done));
  const url = `http://localhost:${(server.address() as { port: number }).port}`;
  const { config } = await (await fetch(`${url}/api/config`)).json();
  const registry = await (await fetch(`${url}/assets/registry.json`)).json();
  server.close();
  expect(config.values.musicVolume).toBe(0.3);
  expect(Number.isFinite(config.values.memeVolume)).toBe(true);
  expect(registry.music.find((t: { id: string }) => t.id === 'track_02')).toMatchObject({ title: 'Старое название', file: 'music/track_02.mp3' });
  expect(registry.music.map((t: { id: string }) => t.id)).toContain('party');
});
