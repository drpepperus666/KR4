# Примеры API запросов

## 1. Создание пользователя

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Иван",
    "last_name": "Петров",
    "age": 25
  }'
```

**Ответ (201):**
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

## 2. Получение всех пользователей

```bash
curl http://localhost:3000/api/users
```

**Ответ (200):**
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

## 3. Получение пользователя по ID

```bash
curl http://localhost:3000/api/users/64a5c3f2e1f2e3d4f5g6h7i8
```

**Ответ (200):**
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

## 4. Обновление пользователя

```bash
curl -X PATCH http://localhost:3000/api/users/64a5c3f2e1f2e3d4f5g6h7i8 \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "Иван",
    "last_name": "Сидоров",
    "age": 26
  }'
```

**Ответ (200):**
```json
{
  "_id": "64a5c3f2e1f2e3d4f5g6h7i8",
  "first_name": "Иван",
  "last_name": "Сидоров",
  "age": 26,
  "created_at": 1704067200,
  "updated_at": 1704067210,
  "__v": 0
}
```

## 5. Удаление пользователя

```bash
curl -X DELETE http://localhost:3000/api/users/64a5c3f2e1f2e3d4f5g6h7i8
```

**Ответ (200):**
```json
{
  "message": "Пользователь успешно удален",
  "id": "64a5c3f2e1f2e3d4f5g6h7i8"
}
```

## Примеры на Python (requests)

```python
import requests

BASE_URL = "http://localhost:3000/api/users"

# 1. Создание пользователя
response = requests.post(BASE_URL, json={
    "first_name": "Мария",
    "last_name": "Иванова",
    "age": 28
})
print("Created:", response.json())
user_id = response.json()["_id"]

# 2. Получение всех пользователей
response = requests.get(BASE_URL)
print("All users:", response.json())

# 3. Получение одного пользователя
response = requests.get(f"{BASE_URL}/{user_id}")
print("User:", response.json())

# 4. Обновление пользователя
response = requests.patch(f"{BASE_URL}/{user_id}", json={
    "age": 29
})
print("Updated:", response.json())

# 5. Удаление пользователя
response = requests.delete(f"{BASE_URL}/{user_id}")
print("Deleted:", response.json())
```

## Примеры на JavaScript (fetch)

```javascript
const BASE_URL = "http://localhost:3000/api/users";

// 1. Создание пользователя
async function createUser() {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      first_name: "Петр",
      last_name: "Комаров",
      age: 32
    })
  });
  const user = await response.json();
  console.log("Created:", user);
  return user._id;
}

// 2. Получение всех пользователей
async function getAllUsers() {
  const response = await fetch(BASE_URL);
  const users = await response.json();
  console.log("All users:", users);
}

// 3. Получение одного пользователя
async function getUser(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  const user = await response.json();
  console.log("User:", user);
}

// 4. Обновление пользователя
async function updateUser(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      age: 33
    })
  });
  const user = await response.json();
  console.log("Updated:", user);
}

// 5. Удаление пользователя
async function deleteUser(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  });
  const result = await response.json();
  console.log("Deleted:", result);
}
```
