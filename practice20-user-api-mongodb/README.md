# User Management API (MongoDB)

Простое API для управления списком пользователей с использованием Node.js, Express и MongoDB.

## Требования

- Node.js (v14+)
- MongoDB (локально или облачная версия - MongoDB Atlas)
- npm

## Установка

1. **Клонируйте репозиторий:**
```bash
git clone <repository-url>
cd user-api-mongodb
```

2. **Установите зависимости:**
```bash
npm install
```

3. **Убедитесь, что MongoDB запущена:**

Для локальной установки на Linux/Mac:
```bash
# Запустить MongoDB сервис
sudo systemctl start mongod  # Linux
# или
brew services start mongodb-community  # Mac
```

Для Windows с локальной установкой MongoDB:
```bash
# MongoDB должна быть запущена на localhost:27017
```

Или используйте облачное решение MongoDB Atlas:
```bash
# Зарегистрируйтесь на https://www.mongodb.com/cloud/atlas
# Создайте кластер и получите строку подключения
```

4. **Настройте переменные окружения** (опционально):
Создайте файл `.env` в корневой директории:
```
MONGODB_URI=mongodb://localhost:27017/user_management
PORT=3000
```

Для MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/user_management?retryWrites=true&w=majority
PORT=3000
```

5. **Запустите сервер:**
```bash
npm start
```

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
  "_id": "64a5c3f2e1f2e3d4f5g6h7i8",
  "first_name": "Иван",
  "last_name": "Петров",
  "age": 25,
  "created_at": 1704067200,
  "updated_at": 1704067200,
  "__v": 0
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
    "_id": "64a5c3f2e1f2e3d4f5g6h7i8",
    "first_name": "Иван",
    "last_name": "Петров",
    "age": 25,
    "created_at": 1704067200,
    "updated_at": 1704067200,
    "__v": 0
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
  "_id": "64a5c3f2e1f2e3d4f5g6h7i8",
  "first_name": "Иван",
  "last_name": "Петров",
  "age": 25,
  "created_at": 1704067200,
  "updated_at": 1704067200,
  "__v": 0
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
  "_id": "64a5c3f2e1f2e3d4f5g6h7i8",
  "first_name": "Иван",
  "last_name": "Сидоров",
  "age": 26,
  "created_at": 1704067200,
  "updated_at": 1704067205,
  "__v": 0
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
  "id": "64a5c3f2e1f2e3d4f5g6h7i8"
}
```

## Структура проекта

```
user-api-mongodb/
├── server.js              # Основной файл приложения
├── config/
│   └── mongodb.js        # Конфигурация подключения к MongoDB
├── models/
│   └── User.js           # Модель пользователя (Mongoose)
├── routes/
│   └── users.js          # Маршруты для пользователей
├── package.json          # Зависимости и скрипты
├── README.md             # Этот файл
└── .env.example          # Пример переменных окружения
```

## Модель данных (MongoDB Collection)

Коллекция `users`:
- `_id` (ObjectId) - автоматический уникальный идентификатор MongoDB
- `first_name` (String, required) - Имя пользователя
- `last_name` (String, required) - Фамилия пользователя
- `age` (Number, optional) - Возраст пользователя
- `created_at` (Number) - Unix timestamp времени создания
- `updated_at` (Number) - Unix timestamp времени обновления

## Тестирование

Используйте Postman, cURL или другой инструмент для тестирования API.

**Пример с cURL:**

```bash
# Создание пользователя
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"first_name":"Иван","last_name":"Петров","age":25}'

# Получение всех пользователей
curl http://localhost:3000/api/users

# Получение пользователя с id=64a5c3f2e1f2e3d4f5g6h7i8
curl http://localhost:3000/api/users/64a5c3f2e1f2e3d4f5g6h7i8

# Обновление пользователя
curl -X PATCH http://localhost:3000/api/users/64a5c3f2e1f2e3d4f5g6h7i8 \
  -H "Content-Type: application/json" \
  -d '{"age":26}'

# Удаление пользователя
curl -X DELETE http://localhost:3000/api/users/64a5c3f2e1f2e3d4f5g6h7i8
```

## Обработка ошибок

API возвращает соответствующие HTTP статус-коды:
- `200` - OK
- `201` - Created
- `400` - Bad Request (некорректные данные)
- `404` - Not Found (пользователь не найден)
- `500` - Internal Server Error (ошибка сервера)

## Особенности

- ✅ Используется Mongoose ODM для работы с MongoDB
- ✅ Валидация данных при создании и обновлении
- ✅ Автоматическое обновление `updated_at` при изменении документа
- ✅ Проверка валидности MongoDB ObjectId
- ✅ Обработка ошибок на всех эндпоинтах
- ✅ CORS-готово для использования с фронтенд-приложением

## Лицензия

ISC
