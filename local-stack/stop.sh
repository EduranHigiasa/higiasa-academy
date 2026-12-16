#!/usr/bin/env bash
set -uo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; LS="$ROOT/.local-stack"
for f in "$LS"/pids/*.pid; do [ -f "$f" ] && kill "$(cat "$f")" 2>/dev/null; rm -f "$f"; done
# Procesos del stack que hayan quedado sin archivo PID (p. ej., tras un inicio interrumpido)
pkill -f "$LS/bin/postgrest" 2>/dev/null; pkill -f "$LS/auth/auth" 2>/dev/null
pkill -f "local-stack/gateway.mjs" 2>/dev/null; pkill -f "local-stack/mailcatcher.mjs" 2>/dev/null
sleep 1
PGBIN="${PGBIN:-$(ls -d /usr/lib/postgresql/*/bin 2>/dev/null | sort -V | tail -1)}"
RUNAS=""; [ "$(id -u)" = "0" ] && RUNAS="runuser -u postgres --"
$RUNAS "$PGBIN/pg_ctl" -D "$LS/pgdata" -m fast stop >/dev/null 2>&1 || true
echo "Stack local detenido (los datos se conservan en .local-stack/pgdata)."
