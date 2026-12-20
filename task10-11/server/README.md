# Zen-Money — сервер (Express + SQLite)

Структура MVC: `db.js` (подключение и создание таблиц), `models/` (SQL-запросы), `controllers/` (валидация и ответы), `routes/` (роуты Express), `server.js` (точка входа).

## Установка и запуск

```
npm install
npm start
```

Сервер запускается на `http://localhost:3001`. Файл базы `database.sqlite` создаётся автоматически при первом запуске вместе с таблицами `categories` и `transactions`; если категорий нет, добавляются стартовые: «Еда», «Транспорт» (expense), «Зарплата» (income).

## Роуты

| Метод | Роут | Описание |
|---|---|---|
| GET | `/categories` | все категории |
| POST | `/categories` | создать категорию (`name`, `type`) |
| GET | `/transactions` | все операции, фильтры `?category_id=`, `?type=`, `?from=&to=` (в SQL) |
| POST | `/transactions` | создать операцию |
| PUT | `/transactions/:id` | обновить операцию |
| DELETE | `/transactions/:id` | удалить операцию |

## Лог проверки через curl

```
$ curl http://localhost:3001/categories
[{"id":1,"name":"Еда","type":"expense"},{"id":2,"name":"Транспорт","type":"expense"},{"id":3,"name":"Зарплата","type":"income"}]
HTTP 200

$ curl -X POST http://localhost:3001/categories -H "Content-Type: application/json" -d '{"name":"Кафе","type":"expense"}'
{"id":4,"name":"Кафе","type":"expense"}
HTTP 201

$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":1500,"category_id":3,"date":"2026-12-01","comment":"Аванс"}'
{"id":1,"amount":1500,"category_id":3,"date":"2026-12-01","comment":"Аванс","category_name":"Зарплата","type":"income"}
HTTP 201

$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":320.5,"category_id":1,"date":"2026-12-05","comment":"Продукты"}'
{"id":2,"amount":320.5,"category_id":1,"date":"2026-12-05","comment":"Продукты","category_name":"Еда","type":"expense"}
HTTP 201

$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":-5,"category_id":1,"date":"2026-12-05"}'
{"error":"Сумма должна быть числом больше 0"}
HTTP 400

$ curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":100,"category_id":99,"date":"2026-12-05"}'
{"error":"Категория не существует"}
HTTP 400

$ curl "http://localhost:3001/transactions?type=expense&from=2026-12-01&to=2026-12-31"
[{"id":2,"amount":320.5,"category_id":1,"date":"2026-12-05","comment":"Продукты","category_name":"Еда","type":"expense"}]
HTTP 200

$ curl -X PUT http://localhost:3001/transactions/2 -H "Content-Type: application/json" -d '{"amount":350,"category_id":1,"date":"2026-12-05","comment":"Продукты на неделю"}'
{"id":2,"amount":350,"category_id":1,"date":"2026-12-05","comment":"Продукты на неделю","category_name":"Еда","type":"expense"}
HTTP 200

$ curl -X DELETE http://localhost:3001/transactions/2
{"id":2}
HTTP 200

$ curl -X DELETE http://localhost:3001/transactions/999
{"error":"Операция не найдена"}
HTTP 404

$ curl http://localhost:3001/transactions
[{"id":1,"amount":1500,"category_id":3,"date":"2026-12-01","comment":"Аванс","category_name":"Зарплата","type":"income"}]
HTTP 200

```
