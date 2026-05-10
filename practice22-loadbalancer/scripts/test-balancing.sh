#!/usr/bin/env bash
set -euo pipefail
URL="${1:-http://127.0.0.1:8080/}"
echo "Testing: $URL (10 requests)"
echo "----------------------------------------"
for i in $(seq 1 10); do
  printf '#%s: ' "$i"
  curl -sS "$URL"
  echo ""
done
