# Практика 23 — Docker Compose + Nginx (балансировка)

Два одинаковых **Express** backend-а в отдельных контейнерах, **Nginx** как балансировщик (`max_fails`, `fail_timeout`), одна Docker-сеть. Запуск в **WSL** с установленным Docker.

Методичка также ссылается на пример микросервисов: [docker-multi-service-example](https://github.com/darrmr/docker-multi-service-example) — его имеет смысл открыть и сравнить со структурой Dockerfile / Compose; это задание проще и сфокусировано на балансировке через Nginx.

## Требования

- WSL (Ubuntu) и Docker / Docker Compose (`docker compose version`).
- Порт **80** на хосте свободен. Если занят, в `docker-compose.yml` замените `"80:80"` на `"8080:80"` и проверяйте `curl http://localhost:8080/`.

## Запуск

Из каталога `practice23-docker-nginx` в WSL:

```bash
docker compose up --build
```

Фон:

```bash
docker compose up -d --build
```

## Проверка балансировки

```bash
chmod +x scripts/test-balance.sh
./scripts/test-balance.sh
```

Или вручную несколько раз:

```bash
curl http://localhost/
```

В ответе поле `server` должно чередоваться: **`backend-1`** и **`backend-2`** (round-robin по умолчанию).

Если почти все ответы идут от одного `server` — это не «сломанная» балансировка, а типичное следствие **переиспользования HTTP keep-alive** между Nginx и backend: несколько запросов подряд идут по одному TCP-соединению к одному узлу. В `nginx/nginx.conf` для демонстрации задано `proxy_set_header Connection "close";`, чтобы после каждого ответа соединение с backend закрывалось и следующий запрос снова проходил через round-robin. После смены конфига выполните `docker compose restart nginx` (или `docker compose up -d --build`).

## Отказоустойчивость

В `nginx/nginx.conf` для обоих upstream-серверов заданы **`max_fails=2`** и **`fail_timeout=30s`**.

Остановите один backend:

```bash
docker compose stop backend1
```

Подождите несколько секунд и снова выполните запросы — Nginx перестанет слать трафик на недоступный узел, ответы должны идти только от оставшегося (`backend-2`). Проверка:

```bash
for i in $(seq 1 6); do curl -s http://localhost/; echo; done
```

Вернуть стек:

```bash
docker compose start backend1
# при необходимости: docker compose restart nginx
```

Полная остановка:

```bash
docker compose down
```

## Структура

| Путь | Назначение |
|------|------------|
| `docker-compose.yml` | Сервисы `nginx`, `backend1`, `backend2`, сеть `app-network` |
| `backend/Dockerfile` | Образ Node.js backend |
| `backend/server.js` | `GET /` → `{"server": "<SERVER_ID>"}` |
| `nginx/nginx.conf` | `upstream` по именам контейнеров, прокси на порт 80 |

Для отчёта приложите ссылку на репозиторий с этой папкой.
