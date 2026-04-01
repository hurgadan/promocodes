# Promocode API

REST API для системы промокодов. NestJS + TypeORM + PostgreSQL.

## Требования

- Node.js 20+
- Docker

## Запуск

### 1. Поднять PostgreSQL

```bash
# Dev-база (порт 5432, с персистентным volume)
npm run docker:dev
```

### 2. Установить зависимости

```bash
npm install
```

### 3. Запустить миграции и dev-сервер

```bash
npm run dev
```

Сервер запустится на `http://localhost:3000`.

## API

### Промокоды

| Метод | URL               | Описание              |
|-------|-------------------|-----------------------|
| POST  | /promocodes       | Создать промокод      |
| GET   | /promocodes       | Список промокодов     |
| GET   | /promocodes/:id   | Получить промокод     |

**POST /promocodes**

```json
{
  "code": "SALE20",
  "discountPercent": 20,
  "activationLimit": 100,
  "expiresAt": "2027-01-01T00:00:00.000Z"
}
```

### Активации

| Метод | URL           | Описание             |
|-------|---------------|----------------------|
| POST  | /activations  | Активировать промокод |

**POST /activations**

```json
{
  "email": "user@example.com",
  "promocodeId": "uuid"
}
```

Ограничения:
- Один email может активировать конкретный промокод только один раз (409)
- Нельзя активировать сверх лимита (400)
- Нельзя активировать просроченный промокод (400)

## Тесты

### Unit-тесты

```bash
npm test
```

### E2E-тесты

```bash
# Поднять тестовую базу (порт 5434, tmpfs)
docker compose -f docker-compose/docker-compose.yml -f docker-compose/docker-compose.test.yml up -d

# Запустить миграции на тестовой базе и тесты
NODE_ENV=test npm run ci:test
```

## Переменные окружения

См. `.env` (dev) и `.env.test` (тесты).
