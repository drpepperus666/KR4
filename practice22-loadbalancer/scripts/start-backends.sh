#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

if [[ ! -d node_modules ]]; then
  npm install
fi

for pidfile in /tmp/practice22-backend-3000.pid /tmp/practice22-backend-3001.pid /tmp/practice22-backend-3002.pid; do
  if [[ -f "$pidfile" ]]; then
    oldpid="$(cat "$pidfile" 2>/dev/null || true)"
    if [[ -n "${oldpid:-}" ]] && kill -0 "$oldpid" 2>/dev/null; then
      echo "Stopping old backend PID $oldpid"
      kill "$oldpid" 2>/dev/null || true
    fi
    rm -f "$pidfile"
  fi
done

start_one() {
  local port="$1"
  PORT="$port" node server.js &
  echo $! > "/tmp/practice22-backend-${port}.pid"
  echo "Started backend on port $port (PID $(cat "/tmp/practice22-backend-${port}.pid"))"
}

start_one 3000
start_one 3001
start_one 3002

echo "Backends: http://127.0.0.1:3000, :3001, :3002 (backup for balancers)"
echo "PIDs: /tmp/practice22-backend-3000.pid …3001…3002. Остановка: kill \$(cat /tmp/practice22-backend-3000.pid) и т.д."
