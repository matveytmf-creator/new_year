import { randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { networkInterfaces } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = process.env.DATA_DIR ?? join(root, 'server/data');
const port = Number(process.env.PORT ?? 8080);

/** Пароль админки: из переменной ADMIN_PASSWORD или случайный, сохранённый рядом с базой. */
async function adminPassword() {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  const file = join(dataDir, 'admin-password.txt');
  await mkdir(dataDir, { recursive: true });
  try { return (await readFile(file, 'utf8')).trim(); }
  catch {
    const password = randomBytes(6).toString('base64url');
    await writeFile(file, password + '\n', { mode: 0o600 });
    return password;
  }
}

const password = await adminPassword();
const { SUPABASE_URL: url, SUPABASE_SERVICE_KEY: key } = process.env;
const { server } = await createApp({ root, dataDir, password, supabase: url && key ? { url, key } : undefined });
server.listen(port, () => {
  const lan = Object.values(networkInterfaces()).flat().find((i) => i?.family === 'IPv4' && !i.internal)?.address;
  console.log(`\nИгра:     http://localhost:${port}`);
  if (lan) console.log(`Телефон:  http://${lan}:${port}  (в той же сети Wi-Fi)`);
  console.log(`Админка:  http://localhost:${port}/admin`);
  console.log(process.env.ADMIN_PASSWORD ? 'Пароль админки: из ADMIN_PASSWORD' : `Пароль админки: ${password}`);
});
