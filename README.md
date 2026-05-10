# КР4 — Практики по Fullstack-разработке

Сборка учебных проектов для изучения разработки веб-приложений: от API с различными БД до балансировки нагрузки и микросервисной архитектуры.

---

## Структура проектов

### [practice19-user-api](./practice19-user-api)
**User Management API с PostgreSQL**

Простое REST API для управления пользователями с использованием Node.js, Express и PostgreSQL. Включает Swagger документацию для тестирования endpoints.

**Подробнее**: [README в проекте](./practice19-user-api/README.md)

---

### [practice20-user-api-mongodb](./practice20-user-api-mongodb)
**User Management API с MongoDB**

Аналогичное API для управления пользователями, но с использованием MongoDB вместо PostgreSQL. Поддерживает как локальное подключение, так и облачное решение MongoDB Atlas.

**Подробнее**: [README в проекте](./practice20-user-api-mongodb/README.md)

---

### [practice21-redis](./practice21-redis)
**Creepypasta Store — Fullstack приложение**

Полнофункциональное приложение с React фронтендом и Node.js бэкендом. Реализует:
- Аутентификацию и авторизацию (JWT, bcrypt)
- RBAC (ролевой контроль доступа)
- Redis кэширование
- Swagger документация
- Docker Compose для запуска

**Подробнее**: [README в проекте](./practice21-redis/README.md)

---

### [practice22-loadbalancer](./practice22-loadbalancer)
**Балансировка нагрузки с Nginx/HAProxy**

Учебный стенд без Docker для демонстрации балансировки нагрузки:
- Три экземпляра Node.js серверов
- Nginx с проверкой живых узлов (`max_fails`, `fail_timeout`)
- HAProxy как альтернатива
- Сценарии для WSL и Windows

**Подробнее**: [README в проекте](./practice22-loadbalancer/README.md)

---

### [practice23-docker-nginx](./practice23-docker-nginx)
**Docker Compose + Nginx (микросервисы)**

Балансировка нагрузки с использованием Docker:
- Два идентичных backend-а в контейнерах
- Nginx как балансировщик в контейнере
- Единая Docker-сеть
- Проверка отказоустойчивости

**Подробнее**: [README в проекте](./practice23-docker-nginx/README.md)

---

## Быстрый старт

Каждый проект содержит собственный `README.md` с подробными инструкциями по:
- Установке зависимостей
- Конфигурации окружения
- Запуску сервиса
- Тестированию API endpoints

**Выберите интересующий вас проект и прочитайте его README!**

---

## Технологический стек

| Практика | Backend | Database | Frontend | Ключевые технологии |
|----------|---------|----------|----------|-------------------|
| 19 | Express.js | PostgreSQL | — | Swagger |
| 20 | Express.js | MongoDB | — | MongoDB Atlas |
| 21 | Express.js | Redis | React 18 | JWT, bcrypt, RBAC, Docker |
| 22 | Express.js | — | — | Nginx, HAProxy, Load Balancing |
| 23 | Express.js | — | — | Docker, Docker Compose, Nginx |

---

## Требования

- **Node.js** v14+
- **npm** или **yarn**
- Для practice21-redis, practice23: **Docker** и **Docker Compose**
- Для practice22-loadbalancer: **Nginx** (и опционально **HAProxy**)
- Для работы БД: **PostgreSQL**, **MongoDB** или **Redis** в зависимости от проекта

---

## Советы

- Каждый проект независим и может запускаться отдельно
- Для Windows рекомендуется использовать **WSL** для practice22-23
- Все проекты имеют примеры в README и готовы к тестированию
- Для development используйте `npm install` перед запуском
