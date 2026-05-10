#!/usr/bin/env bash
set -euo pipefail
URL="${1:-http://localhost/}"
echo "10 запросов к $URL"
echo "-------------------"
for i in $(seq 1 10); do
  printf '#%s: ' "$i"
  curl -sS "$URL"
  echo ""
done
