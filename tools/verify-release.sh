#!/usr/bin/env bash
# Проверяет готовый архив «с нуля»: запуск без npm install, игра и админка в браузере,
# затем установка, тесты и сборка из исходников. Любая ошибка даёт ненулевой код.
# Запуск из корня проекта: tools/verify-release.sh путь/к/архиву.zip
set -euo pipefail
zip=$(realpath "$1")
project=$(pwd)
work=$(mktemp -d)
python -m zipfile -e "$zip" "$work"
cd "$work/matvey-31"

PORT=8791 ADMIN_PASSWORD=release node server/index.mjs > "$work/server.log" 2>&1 &
server=$!
trap 'kill $server 2>/dev/null || true' EXIT
sleep 2
for path in "" admin assets/registry.json assets/voices/a_hello_0.mp3 manifest.webmanifest api/config api/leaderboard; do
  curl -fsS -o /dev/null -w "HTTP %{http_code}  /$path\n" "http://localhost:8791/$path"
done

cat > "$work/smoke.mjs" <<EOF
import { chromium } from '$project/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
await page.goto('http://localhost:8791/');
await page.getByText('Пропустить').click();
await page.getByTestId('play').click();
await page.getByTestId('nickname').fill('Проверка архива');
await page.getByTestId('create-profile').click();
await page.getByTestId('play').click();
await page.getByTestId('timer').waitFor();
const first = await page.getByTestId('timer').innerText();
await page.waitForTimeout(3000);
const second = await page.getByTestId('timer').innerText();
if (first === second) errors.push('таймер не идёт');
await page.screenshot({ path: '$project/test-output/27-release.png' });
await page.goto('http://localhost:8791/admin');
await page.getByLabel('Пароль').fill('release');
await page.getByText('Войти').click();
await page.getByTestId('save').waitFor();
await browser.close();
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('игра запускается (таймер ' + first + ' → ' + second + '), админка открывается, ошибок в консоли нет');
EOF
timeout 300 node "$work/smoke.mjs"
kill $server

npm ci --silent --no-audit --no-fund
npx vitest run 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -E "Test Files|Tests "
npm run build 2>&1 | grep -E "✓ built"
echo "АРХИВ ПРОВЕРЕН: $(sha256sum "$zip" | cut -c1-16)"
