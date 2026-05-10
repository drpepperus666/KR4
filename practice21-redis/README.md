# Creepypasta Store 👹

Полнофункциональное **Fullstack-приложение** для управления каталогом товаров с современным интерфейсом магазина мистических сущностей и городских легенд. Проект реализует полноценную систему аутентификации, авторизации на основе ролей (RBAC), безопасное хранение пароля и управление токенами доступа.

---

## Технологический стек

### Frontend
- **React 18+** — основной фреймворк
- **Axios** — HTTP клиент с перехватчиками (interceptors)
- **React Router** — маршрутизация
- **SCSS/CSS** — стилизация и анимации
- **localStorage** — безопасное хранение токенов

### Backend
- **Node.js & Express.js** — веб-фреймворк
- **bcrypt@5.1.1** — хеширование паролей
- **jsonwebtoken@9.0.0** — работа с JWT токенами
- **nanoid@5.1.6** — генерация уникальных ID
- **Swagger (swagger-jsdoc, swagger-ui-express)** — интерактивная документация API
- **CORS** — обработка кросс-доменных запросов
- **Redis** — кэш для GET-запросов списков пользователей и товаров (см. практику по Redis)

---

## Структура проекта

```
fullstar-KR1-NEW/
├── docker-compose.yml      # Redis + backend в Docker
├── backend/
│   ├── app.js              # Основное приложение Express
│   ├── Dockerfile        # Образ API для Compose
│   └── package.json        # Зависимости
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── apiClient.js    # Axios клиент с interceptors
│   │   │   └── index.js        # API методы
│   │   ├── components/         # React компоненты
│   │   ├── pages/
│   │   │   ├── Login.jsx       # Страница входа
│   │   │   ├── Register.jsx    # Страница регистрации
│   │   │   ├── ProductsPage/   # Управление товарами
│   │   │   └── UsersPage/      # Управление пользователями (admin)
│   │   ├── App.js
│   │   ├── index.js
│   │   └── App.css
│   ├── public/
│   │   ├── index.html
│   │   └── img/
│   ├── .env.docker         # Пример URL API для Docker (копировать в .env.local)
│   └── package.json
│
└── README.md
```

---

## 🌐 Окружение и API

Приложение использует следующую конфигурацию:

| Сервис          | URL                            | Описание                       |
| --------------- | ------------------------------ | ------------------------------ |
| **Frontend**    | http://localhost:3000          | Основной интерфейс приложения  |
| **Backend API** | http://localhost:3001/api      | Базовый URL при локальном `npm start` в `backend` |
| **Swagger UI**  | http://localhost:3001/api-docs | Интерактивная документация API |
| **Backend (Docker Compose)** | http://localhost:3011/api | API на хосте при запуске через Docker (порт **3011**) |

При работе через Docker фронтенд должен знать адрес API: скопируйте `frontend/.env.docker` в `frontend/.env.local` (переменная `REACT_APP_API_URL=http://localhost:3011`) и перезапустите `npm start` в папке `frontend`.

---

## Безопасность

1. **Пароли**: хешируются с **bcrypt** + автоматическая соль (10 раундов)
2. **Токены**: подписаны **JWT_SECRET** (должен быть изменён в production)
3. **Access Token**: коротко живущий (15 минут) для минимизации риска компрометации
4. **Refresh Token**: долго живущий (7 дней) + хранится в памяти сервера для ревокации
5. **Bearer схема**: `Authorization: Bearer {token}`
6. **RBAC**: строгий контроль доступа на основе ролей пользователя
7. **localStorage**: безопасное хранение токенов на клиенте
8. **Interceptors**: автоматическое обновление токенов при истечении

---

## Запуск приложения

Бэкенду нужен **Redis**. Либо поднимите только Redis в Docker и запускайте Node локально, либо поднимите оба сервиса через Compose (удобно для WSL и когда порт API пробрасывается с ошибками на `:3001`).

### Вариант A. Docker Compose: Redis + API (рекомендуется при проблемах с портами)

Из **корня репозитория** (рядом с `docker-compose.yml`):

```bash
docker compose down
docker compose up --build
```

- API на хосте: **http://localhost:3011** (внутри контейнера приложение слушает `3001`, наружу проброшен **3011**, чтобы реже конфликтовать с Docker Desktop и занятыми портами).
- Redis доступен **только внутри сети Compose** (порт `6379` на хост не выставлен — не мешает уже запущенному Redis на машине).

Проверка из терминала:

```bash
curl -i http://127.0.0.1:3011/api/products \
  -H "Authorization: Bearer {accessToken}"
```

Swagger: **http://localhost:3011/api-docs**

Фронтенд при этом должен ходить на тот же хост/порт API:

```bash
cp frontend/.env.docker frontend/.env.local
cd frontend
npm install
npm start
```

Файл `frontend/.env.docker` задаёт `REACT_APP_API_URL=http://localhost:3011`. После изменения `.env.local` перезапустите `npm start`.

### Вариант B. Только Redis в Docker, backend локально (`npm start`)

Redis должен быть доступен с хоста на **6379**. В `docker-compose.yml` сервис `redis` наружу не пробрасывается (чтобы не конфликтовать с уже занятым портом), поэтому для этого сценария удобно поднять отдельный контейнер:

```bash
docker run -d --name redis-local -p 6379:6379 redis:7-alpine
cd backend
npm install
npm start
```

Остановка Redis: `docker stop redis-local && docker rm redis-local`.

Переменная `REDIS_URL` по умолчанию `redis://127.0.0.1:6379`.

### 1. Запуск Backend без Docker (только Node)

```bash
cd backend
npm install
npm start
```

Сервер запустится на `http://localhost:3001` при доступном Redis (`REDIS_URL` при необходимости задаётся в окружении).

**Доступные endpoints:**
- API: `http://localhost:3001/api`
- Swagger UI: `http://localhost:3001/api-docs`

### 2. Запуск Frontend (клиента)

```bash
cd ../frontend
npm install
npm start
```

Приложение откроется на `http://localhost:3000`

---

## API Эндпоинты

### Аутентификация

| Метод    | Эндпоинт             | Описание                              | Доступ              |
| -------- | -------------------- | ------------------------------------- | ------------------- |
| **POST** | `/api/auth/register` | Регистрация нового пользователя       | Общий               |
| **POST** | `/api/auth/login`    | Авторизация пользователя              | Общий               |
| **GET**  | `/api/auth/me`       | Получить данные текущего пользователя | Аутентифицированный |
| **POST** | `/api/auth/refresh`  | Обновить access и refresh токены      | Общий               |

### Товары (Products)

| Метод      | Эндпоинт            | Описание                       | Требуемая роль |
| ---------- | ------------------- | ------------------------------ | -------------- |
| **GET**    | `/api/products`     | Получить полный список товаров | Любая          |
| **GET**    | `/api/products/:id` | Получить товар по ID           | Любая          |
| **POST**   | `/api/products`     | Создать новый товар            | seller, admin  |
| **PUT**    | `/api/products/:id` | Обновить товар                 | seller, admin  |
| **DELETE** | `/api/products/:id` | Удалить товар                  | admin          |

### Управление пользователями (Users)

| Метод      | Эндпоинт         | Описание                     | Требуемая роль |
| ---------- | ---------------- | ---------------------------- | -------------- |
| **GET**    | `/api/users`     | Список всех пользователей    | admin          |
| **GET**    | `/api/users/:id` | Получить пользователя по ID  | admin          |
| **PUT**    | `/api/users/:id` | Обновить данные пользователя | admin          |
| **DELETE** | `/api/users/:id` | Заблокировать пользователя   | admin          |

---

## Примеры использования API

Если бэкенд запущен через **Docker Compose**, в командах `curl` замените базовый URL **`http://localhost:3001`** на **`http://localhost:3011`**.

### 1. Регистрация пользователя
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "first_name": "Иван",
    "last_name": "Петров",
    "password": "qwerty123",
    "role": "user"
  }'
```

### 2. Вход в систему
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "qwerty123"
  }'

{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### 3. Получить список товаров (требует token)
```bash
curl -X GET http://localhost:3001/api/products \
  -H "Authorization: Bearer {accessToken}"
```

### 4. Создать новый товар (требует seller/admin)
```bash
curl -X POST http://localhost:3001/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {accessToken}" \
  -d '{
    "name": "Jeff the Killer",
    "category": "Killers",
    "description": "Insane murderer with a carved smile",
    "price": 299,
    "stock": 5,
    "rating": 4.7
  }'
```

### 5. Обновить токены (refresh)
```bash
curl -X POST http://localhost:3001/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }'
```

### 6. Получить список пользователей (требует admin)
```bash
curl -X GET http://localhost:3001/api/users \
  -H "Authorization: Bearer {adminAccessToken}"
```

---

## Пользовательский интерфейс

- **Страница логина** — вход в систему с email и паролем
- **Страница регистрации** — создание нового аккаунта с выбором роли
- **Страница товаров** — основной каталог с возможностью:
  - Просмотра всех товаров (все пользователи)
  - Создания товаров (seller, admin)
  - Редактирования товаров (seller, admin)
  - Удаления товаров (admin)
- **Страница управления пользователями** — доступна только администраторам:
  - Просмотр списка всех пользователей
  - Редактирование ролей
  - Блокировка пользователей

---

## Роли и права доступа

| Роль       | Просмотр товаров | Создание товаров | Редактирование | Удаление | Управление пользователями |
| ---------- | ---------------- | ---------------- | -------------- | -------- | ------------------------- |
| **user**   | ✅                | ❌                | ❌              | ❌        | ❌                         |
| **seller** | ✅                | ✅                | ✅              | ❌        | ❌                         |
| **admin**  | ✅                | ✅                | ✅              | ✅        | ✅                         |
