#!/bin/sh
cd "$(dirname "$0")"
[ -f dist/index.html ] || { npm install && npm run build; }
exec node server/index.mjs
