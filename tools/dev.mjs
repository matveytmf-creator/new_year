// Разработка: сервер API и Vite с горячей перезагрузкой вместе.
import { spawn } from 'node:child_process';

const run = (cmd, args) => spawn(cmd, args, { stdio: 'inherit', shell: process.platform === 'win32' }).on('exit', (code) => process.exit(code ?? 0));
run('node', ['server/index.mjs']);
run('npx', ['vite', '--host']);
