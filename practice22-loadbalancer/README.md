# Практика 22 — балансировка нагрузки

Учебный стенд без Docker: три экземпляра **Node.js** (**3000**, **3001**, **3002**), **Nginx** с `max_fails` / `fail_timeout` и резервным **3002**, при необходимости — **HAProxy** (roundrobin, проверки, резерв **3002**).

---

## Содержание

1. [Что в репозитории](#что-в-репозитории)
2. [Зависимости](#зависимости)
3. [Сценарий A: всё в WSL](#сценарий-a-всё-в-wsl-рекомендуется-для-отчёта)
4. [Сценарий B: Node в WSL, Nginx на Windows](#сценарий-b-node-в-wsl-nginx-на-windows)
5. [Если сменился IP WSL](#если-сменился-ip-wsl)
6. [HAProxy](#haproxy)
7. [Проверка отказоустойчивости](#проверка-отказоустойчивости)
8. [Структура файлов](#структура-файлов)

---

## Что в репозитории

| Компонент | Назначение |
|-----------|------------|
| `server.js` | Backend Express; порт `PORT`, интерфейс `LISTEN_HOST` (по умолчанию `0.0.0.0`) |
| `nginx/nginx.conf` | Полный конфиг для **nginx в WSL** (логи в `/tmp`, порт **8080**) |
| `nginx/nginx.windows-wsl2.template` | Шаблон для **nginx на Windows**; вместо `__WSL_HOST__` подставляется IP WSL |
| `scripts/gen-nginx-windows-wsl2.ps1` | Генерирует `nginx/nginx.windows.generated.conf` |
| `scripts/start-backends.sh` | Три процесса Node на 3000–3002 |
| `scripts/test-balancing.sh` | 10 запросов к указанному URL |
| `scripts/test-via-windows-host.sh` | То же из WSL, но URL строится на **IP хоста Windows** (для прокси на Windows) |
| `haproxy/haproxy.cfg` | Фронт **8888**, бэкенды на `127.0.0.1` (когда HAProxy крутится **в том же WSL**, что и Node) |

---

## Зависимости

**WSL (Ubuntu):**

```bash
sudo apt update
sudo apt install -y nginx haproxy curl nodejs npm
```

**Windows** (только для сценария B): установленный **nginx** (например, распакованный архив с `nginx.exe`), **PowerShell**, **WSL**.

Первый запуск в каталоге проекта:

```bash
cd practice22-loadbalancer   # в WSL, например /mnt/d/.../practice22-loadbalancer
npm install
chmod +x scripts/*.sh
```

---

## Сценарий A: всё в WSL (рекомендуется для отчёта)

Один стек: и Node, и nginx смотрят на `127.0.0.1`.

1. Запуск backend-ов:

   ```bash
   ./scripts/start-backends.sh
   ```

2. Проверка напрямую:

   ```bash
   curl -s http://127.0.0.1:3000/
   curl -s http://127.0.0.1:3001/
   curl -s http://127.0.0.1:3002/
   ```

3. Nginx:

   ```bash
   sudo nginx -t -c "$(pwd)/nginx/nginx.conf"
   sudo nginx -c "$(pwd)/nginx/nginx.conf"
   ```

4. Балансировка:

   ```bash
   ./scripts/test-balancing.sh 'http://127.0.0.1:8080/'
   ```

   В JSON в поле `port` должны чередоваться **3000** и **3001** (пока оба живы).

5. Остановка nginx:

   ```bash
   sudo nginx -s stop
   # либо: sudo kill "$(cat /tmp/nginx-practice22.pid)"
   ```

Чтобы backend слушал только loopback WSL (без доступа с Windows), перед запуском:

```bash
export LISTEN_HOST=127.0.0.1
./scripts/start-backends.sh
```

---

## Сценарий B: Node в WSL, Nginx на Windows

Почему отдельные шаги: у WSL2 **свой** IP. `localhost` в WSL и на Windows — **разные** конечные точки. В `upstream` у nginx на Windows **нельзя** указывать `127.0.0.1:3000` — это порты Windows, а не WSL.

1. Запустите backend-ы в WSL (`./scripts/start-backends.sh`). По умолчанию они слушают **`0.0.0.0`**, иначе с Windows до них не достучаться.

2. В **PowerShell** из папки `practice22-loadbalancer`:

   ```powershell
   Set-ExecutionPolicy -Scope Process Bypass -Force
   .\scripts\gen-nginx-windows-wsl2.ps1
   ```

   Появится файл `nginx\nginx.windows.generated.conf` с актуальным IP WSL в `upstream`.

3. Подключите конфиг к вашей установке nginx, например скопируйте содержимое сгенерированного файла в  
   `D:\install\nginx-1.30.0\nginx-1.30.0\conf\nginx.conf`  
   или запускайте с явным `-p` (каталог установки) и `-c` (путь к `.conf`).

4. В каталоге nginx на Windows:

   ```text
   nginx.exe -t
   nginx.exe
   ```

   При смене конфига: `nginx.exe -s reload`.

5. Проверка **с Windows**: `curl http://127.0.0.1:8080/`

6. Проверка **из WSL** к прокси на Windows (не используйте `http://localhost:8080/` — это WSL):

   ```bash
   ./scripts/test-via-windows-host.sh
   ```

---

## Если сменился IP WSL

Адрес вида `172.x.x.x`, который подставляется в `upstream` для nginx на Windows, **не зафиксирован навсегда**. Он часто меняется, когда:

- вы выполнили `wsl --shutdown` или перезагрузили компьютер;
- перезапустили подсистему / обновили WSL;
- сменили сеть или режим виртуализации.

**Признаки того, что пора обновить конфиг:** nginx на Windows отдаёт **502 Bad Gateway**, в логах nginx ошибки подключения к старому IP, curl с Windows к `8080` перестал показывать чередование портов, хотя `./scripts/start-backends.sh` в WSL уже запущен.

**Что сделать по шагам:**

1. Убедитесь, что в WSL снова запущены три backend-а:

   ```bash
   ./scripts/start-backends.sh
   ```

2. Узнать **текущий** IP WSL (любой способ):

   ```bash
   hostname -I
   ```

   В PowerShell на Windows:

   ```powershell
   wsl -e sh -c "hostname -I"
   ```

3. Пересобрать конфиг nginx для Windows:

   ```powershell
   .\scripts\gen-nginx-windows-wsl2.ps1
   ```

4. Снова положить сгенерированный файл на место, откуда его читает nginx (или обновить копию в `conf\nginx.conf`).

5. Перезагрузить nginx на Windows:

   ```text
   nginx.exe -t
   nginx.exe -s reload
   ```

6. Проверить: `curl http://127.0.0.1:8080/` с Windows или `./scripts/test-via-windows-host.sh` из WSL.

**Как реже ловить смену IP:** держите сценарий **A** (nginx тоже в WSL) — тогда в `upstream` всегда `127.0.0.1`, и IP виртуальной машины WSL для балансировки не нужен. Либо настройте в Windows **статический сценарий** (отдельная тема: режим сети WSL, политики — в рамках этой практики достаточно перегенерации конфига скриптом).

---

## HAProxy

Запуск **в WSL** рядом с теми же Node-процессами (в `haproxy.cfg` указан `127.0.0.1`):

```bash
sudo haproxy -c -f "$(pwd)/haproxy/haproxy.cfg"
sudo haproxy -f "$(pwd)/haproxy/haproxy.cfg"
./scripts/test-balancing.sh 'http://127.0.0.1:8888/'
```

Остановка: `sudo pkill haproxy` (или завершить процесс по PID). Если HAProxy когда-нибудь понадобится на Windows, логика та же, что у nginx: бэкенды должны быть доступны по **IP WSL**, а не по `127.0.0.1` с точки зрения Windows.

---

## Проверка отказоустойчивости

В `nginx/nginx.conf` (и в шаблоне для Windows) у **3000** и **3001** заданы `max_fails=2 fail_timeout=30s`, **3002** помечен как **backup**.

Остановите оба основных процесса (PID в `/tmp/practice22-backend-3000.pid` и `3001`), затем снова дерните прокси — ответы должны идти с порта **3002**.

---

## Структура файлов

- `server.js` — Express, переменные окружения `PORT`, `LISTEN_HOST`
- `nginx/nginx.conf` — балансировка в WSL
- `nginx/nginx.windows-wsl2.template` / `nginx.windows.generated.conf` — цепочка для nginx на Windows
- `haproxy/haproxy.cfg` — альтернативный балансировщик в WSL

Для сдачи по методичке обычно достаточно **сценария A**, скриншотов/логов тестов и ссылки на репозиторий.
