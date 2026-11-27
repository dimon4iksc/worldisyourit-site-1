# WORLD IS YOUR IT — сайт

## Завантаження на хостинг
Залийте ВСІ файли та папки з цього архіву в корінь сайту (index.html має лежати в корені).
Відкривати index.html подвійним кліком не варто — глобус завантажує текстури, і браузер блокує це з file://. Перевіряйте вже на хостингу.

## 1. Заявки в Telegram (5 хвилин, безкоштовно)
Токен бота НЕ можна вставляти в index.html — його побачить будь-хто. Тому є Worker:
1. dash.cloudflare.com → Workers & Pages → Create → Worker → Edit code → вставте вміст `worker/telegram-lead-worker.js` → Deploy.
2. Worker → Settings → Variables and Secrets: додайте `TG_TOKEN` (Secret), `TG_CHAT_ID` (`-5421259694`), за бажанням `ALLOWED_ORIGIN` (адреса вашого сайту).
3. Скопіюйте адресу воркера (https://назва.акаунт.workers.dev) і вставте в index.html: `const LEAD_ENDPOINT='...'`.
Поки LEAD_ENDPOINT порожній, форма відкриває Telegram із готовим текстом заявки.
Бот має бути доданий у групу з chat id.

## 2. Замініть YOUR-DOMAIN.com
У index.html знайдіть `YOUR-DOMAIN.com` (3 місця: canonical, og:image) і впишіть свій домен.

## 3. Свої картинки
- `assets/cases/proshpalery.webp`, `carlux.webp`, `esteticderm.webp` — скріншоти сайтів (~1200×800)
- `assets/dmytro.webp` — ваше фото (квадрат)
Поки файлів немає, показуються емодзі та літера «Д».
