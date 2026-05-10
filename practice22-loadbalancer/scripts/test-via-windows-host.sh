#!/usr/bin/env bash
# Запрос к nginx на Windows из WSL: localhost в WSL ≠ Windows. Берём IP хоста из resolv.conf.
set -euo pipefail
WIN_HOST="$(grep -m1 '^nameserver' /etc/resolv.conf 2>/dev/null | awk '{print $2}')"
if [[ -z "${WIN_HOST:-}" ]]; then
  echo "Не удалось прочитать IP Windows из /etc/resolv.conf" >&2
  exit 1
fi
URL="${1:-http://${WIN_HOST}:8080/}"
echo "Windows host (из WSL): $WIN_HOST"
exec "$(dirname "$0")/test-balancing.sh" "$URL"
