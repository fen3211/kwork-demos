# Архитектура контура автоматизации e-commerce (Kwork #3277612)

Документ описывает продакшн-архитектуру единой системы прямых продаж **KONTUR.ops**:
1. **Мини-лендинг и оплата** (Checkout + атрибуция промокодов креаторов)
2. **CRM и реестр выплат креаторам** (статусная модель заказа и баланс комиссий)
3. **Telegram-бот отзывов** (постпродажный опрос, купон на повторную покупку и перехват негатива)
4. **Интеграция с 3PL-складом** (двусторонние вебхуки, идемпотентность, HMAC-подпись)

---

## 1. Схема потоков данных

```mermaid
flowchart LR
    A["01 Мини-лендинг / Checkout"] -->|"POST /v1/checkout/pay"| B["Payment Gateway (ЮKassa / СБП)"]
    B -->|"Webhook: payment.succeeded"| C["Core API + CRM DB"]
    C -->|"Rule R-02: Promo Code"| D["Creator Ledger (Комиссии и выплаты)"]
    C -->|"Rule R-01: POST /v1/dispatch"| E["3PL Warehouse API"]
    E -->|"Inbound Webhook: packing / shipped / delivered"| C
    C -->|"Rule R-03: status == delivered"| F["Telegram Bot (@KonturCareBot)"]
    F -->|"4-5 звёзд (Rule R-05)"| G["Купон 500 ₽ + Публичный отзыв"]
    F -->|"1-3 звезды (Rule R-04)"| H["Тикет эскалации в CRM + Алерт менеджеру"]
```

---

## 2. Контракты вебхуков и безопасность

### Общие заголовки для всех исходящих и входящих вебхуков
- `Content-Type: application/json; charset=utf-8`
- `X-Event-Id`: уникальный UUID события (`WH-905`)
- `X-Event-Type`: тип события (`payment.succeeded`, `3pl.dispatch.created`, `3pl.order.delivered`, `crm.escalation.created`)
- `X-Idempotency-Key`: детерминированный ключ (`idem_<order_id>_<stage>`), защищающий от дублей при ретраях
- `X-Signature-256`: подпись тела запроса `HMAC-SHA256(raw_body, WEBHOOK_SECRET)`

### Политика повторных доставок (Retry Policy)
- Таймаут HTTP-запроса: **5 секунд**.
- Успешный ответ: `200 OK`, `201 Created`, `202 Accepted`.
- При `5xx` или сетевом таймауте: до **6 попыток** с экспоненциальной задержкой (`10s`, `30s`, `2m`, `10m`, `30m`, `2h`).
- Недоставленные события помещаются в `dead_letter_queue` и отображаются в панели **RULES / LOG** с кнопкой ручного идемпотентного ретрая (`Retry`).

---

## 3. Модуль 01 & 02: Оплата, CRM и атрибуция креаторов

### Поток создания заказа
1. Клиент выбирает SKU, вводит контакты (включая Telegram `@handle`) и промокод креатора (`KIRA10`, `MAX15`, `LERA10`).
2. Бэкенд пересчитывает скидку, стоимость доставки и комиссию строго на сервере (данные клиента не доверяются).
3. После получения вебхука `payment.succeeded` от платёжного шлюза в одной БД-транзакции выполняются:
   - создание записи `orders` со статусом `paid`;
   - фиксация начисления `creator_ledger` (`status = pending`) с привязкой к `order_id` (защита от двойного начисления через `UNIQUE(order_id, creator_id)`);
   - постановка задачи в очередь `outbox_events` для отправки задания на 3PL-склад.

### Статусная модель фулфилмента
| Код | Этап в CRM | Источник перехода | Триггер |
|---|---|---|---|
| `paid` | Оплачен | `payment.succeeded` | `R-01` -> отправка в 3PL; `R-02` -> начисление креатору |
| `packing` | Сборка 3PL | `3pl.order.packing` | Запись времени комплектации и резерв SKU |
| `shipping` | В пути | `3pl.carrier.shipped` | Сохранение `tracking_code` (СДЭК / Яндекс) |
| `delivered` | Доставлен | `3pl.order.delivered` | `R-03` -> запуск сценария `@KonturCareBot` |

---

## 4. Модуль 03: Машина состояний Telegram-бота отзывов

Бот работает в webhook-режиме (`POST /v1/telegram/webhook`) и хранит состояние диалога по ключу `(telegram_user_id, order_id)`:

1. **Триггер (`3pl.order.delivered`)**:
   - Отправка приветственного сообщения с inline-клавиатурой оценки `1★ .. 5★` (`callback_data: rate:<order_id>:<1..5>`).
2. **Ветка 4–5 звёзд (`Rule R-05`)**:
   - Генерация одноразового купона лояльности (`THX-<order_id>-500`).
   - Отправка кнопок с прямой ссылкой на публикацию отзыва (сайт / Яндекс Карты).
   - Запись `rating`, `review_text` и `bonus_code` в карточку заказа CRM + вебхук `bot.review.published`.
3. **Ветка 1–3 звезды (`Rule R-04`, перехват негатива)**:
   - Публичные ссылки **не отправляются**.
   - Бот предлагает быстрый выбор причины (`Повреждена упаковка`, `Задержка 3PL`, `Брак / некомплект`) или свободный текст.
   - Создаётся тикет эскалации `ESC-<seq>` со статусом `HIGH` в CRM (`orders.escalated = true`).
   - Отправляется мгновенное уведомление в служебный Telegram-чат поддержки и событие `crm.escalation.created` в журнал автоматизации.

---

## 5. Пример JSON-нагрузки для 3PL-склада

```json
{
  "event_id": "WH-906",
  "event": "3pl.dispatch.created",
  "order_id": "ORD-4826",
  "warehouse": "MSK-SOUTH-3PL",
  "carrier": "СДЭК Курьер",
  "tracking_reserved": "CDEK-9182042",
  "items": [
    {
      "sku": "SKU-DRP-02",
      "qty": 1,
      "weight_g": 920
    }
  ],
  "recipient": {
    "name": "Анна Морозова",
    "phone": "+7 (916) 482-19-30",
    "address": "г. Москва, ул. Покровка, д. 24, кв. 12"
  },
  "idempotency_key": "idem_ord4826_dispatch",
  "signature": "sha256=4b81f2a94f3c8e21b07d65"
}
```

---

## 6. Рекомендуемый продакшн-стек
- **Backend / API & Webhook Worker**: Node.js (Fastify / NestJS) или Python (FastAPI) + Redis/BullMQ для ретраев вебхуков.
- **Хранилище**: PostgreSQL (таблицы `orders`, `creators`, `creator_ledger`, `webhook_deliveries`, `automation_rules`, `escalations`).
- **Telegram Bot**: `grammY` (Node.js) или `aiogram 3` (Python) в режиме webhook за Nginx + TLS.
- **Платежи**: ЮKassa / СБП (с проверкой IP-whitelist и статуса платежа через API).
- **Наблюдаемость**: централизованный лог `webhook_deliveries` с фильтрацией по `order_id`, задержкой (`latency_ms`) и ручным перезапуском.
