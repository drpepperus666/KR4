# User Management API

Простое API для управления списком пользователей с использованием Node.js, Express и PostgreSQL.

## Требования

- Node.js (v14+)
- PostgreSQL (v12+)
- npm

## Установка

1. **Клонируйте репозиторий:**
```bash
git clone <repository-url>
cd user-api
```

2. **Установите зависимости:**
```bash
npm install
```

3. **Создайте базу данных PostgreSQL:**
```sql
CREATE DATABASE user_management;
```

4. **Настройте переменные окружения** (опционально):
Создайте файл `.env` в корневой директории:
```
DB_USER=postgres
DB_PASSWORD=ваш_пароль
DB_NAME=user_management
DB_HOST=localhost
DB_PORT=5432
PORT=3000
```

5. **Запустите сервер:**
```bash
npm start
```

## Доступные адреса

- **API**: `http://localhost:3000`
- **Swagger документация**: `http://localhost:3000/api-docs` 📚

## API Endpoints

### 1. Создание нового пользователя
```
POST /api/users
```
**Request Body:**
```json
{
  "first_name": "Иван",
  "last_name": "Петров",
  "age": 25
}
```

**Response (201):**
```json
{
  "id": 1,
  "first_name": "Иван",
  "last_name": "Петров",
  "age": 25,
  "created_at": 1704067200,
  "updated_at": 1704067200
}
```

### 2. Получение списка пользователей
```
GET /api/users
```

**Response (200):**
```json
[
  {
    "id": 1,
    "first_name": "Иван",
    "last_name": "Петров",
    "age": 25,
    "created_at": 1704067200,
    "updated_at": 1704067200
  }
]
```

### 3. Получение конкретного пользователя
```
GET /api/users/:id
```

**Response (200):**
```json
{
  "id": 1,
  "first_name": "Иван",
  "last_name": "Петров",
  "age": 25,
  "created_at": 1704067200,
  "updated_at": 1704067200
}
```

### 4. Обновление пользователя
```
PATCH /api/users/:id
```

**Request Body:**
```json
{
  "first_name": "Иван",
  "last_name": "Сидоров",
  "age": 26
}
```

**Response (200):**
```json
{
  "id": 1,
  "first_name": "Иван",
  "last_name": "Сидоров",
  "age": 26,
  "created_at": 1704067200,
  "updated_at": 1704067205
}
```

### 5. Удаление пользователя
```
DELETE /api/users/:id
```

**Response (200):**
```json
{
  "message": "Пользователь успешно удален",
  "id": 1
}
```

## Структура проекта

```
user-api/
├── server.js              # Основной файл приложения
├── db.js                  # Конфигурация подключения к PostgreSQL
├── package.json           # Зависимости и скрипты
├── routes/
│   └── users.js          # Маршруты для пользователей
├── models/
│   └── User.js           # Модель пользователя (Sequelize)
└── README.md             # Этот файл
```

## Схема базы данных

Таблица `users`:
- `id` (INTEGER, PRIMARY KEY, AUTO INCREMENT)
- `first_name` (VARCHAR(100), NOT NULL)
- `last_name` (VARCHAR(100), NOT NULL)
- `age` (INTEGER, NULL)
- `created_at` (BIGINT) - Unix timestamp в секундах
- `updated_at` (BIGINT) - Unix timestamp в секундах

## Тестирование

Используйте Postman, cURL или другой инструмент для тестирования API.

### Через Swagger UI (рекомендуется)

1. Откройте `http://localhost:3000/api-docs` в браузере
2. Используйте интерактивный интерфейс Swagger для тестирования всех маршрутов
3. Нажимайте кнопку "Try it out" для каждого запроса

### Пример с cURL:

```bash
# Создание пользователя
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"first_name":"Иван","last_name":"Петров","age":25}'

# Получение всех пользователей
curl http://localhost:3000/api/users

# Получение пользователя с id=1
curl http://localhost:3000/api/users/1

# Обновление пользователя
curl -X PATCH http://localhost:3000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"age":26}'

# Удаление пользователя
curl -X DELETE http://localhost:3000/api/users/1
```

## Обработка ошибок

API возвращает соответствующие HTTP статус-коды:
- `200` - OK
- `201` - Created
- `400` - Bad Request (некорректные данные)
- `404` - Not Found (пользователь не найден)
- `500` - Internal Server Error (ошибка сервера)

## Лицензия

ISC
