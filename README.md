# WORLD IS YOUR IT — сайт (worldisyourit.com)

Багатосторінковий статичний сайт для GitHub Pages. HTML-сторінки **генеруються** — не редагуйте `index.html` та інші сторінки вручну.

## Структура
- `_build/` — джерела (GitHub Pages/Jekyll цю папку не публікує):
  - `layout.mjs` — head, меню, футер, контакти (`EMAIL`, `PHONE`…), список послуг
  - `content.mjs` — кейси, логотипи клієнтів, гарантії, FAQ, відгуки
  - `blog.mjs` — статті блогу
  - `build.mjs` — усі сторінки, sitemap.xml, robots.txt
  - `src/base.css`, `src/extra.css`, `src/main.js`, `src/globe.js` → збираються в `assets/css/site.css` і `assets/js/site.js`
  - `serve.mjs` — локальний перегляд
  - `original-index.html` — стара односторінкова версія (резервна копія)

## Як змінити і зібрати
```
node _build/build.mjs      # перезбирає всі сторінки
node _build/serve.mjs      # перегляд на http://localhost:8080
```
Нова стаття: додайте об'єкт у `_build/blog.mjs` і перезберіть — сторінка і sitemap оновляться самі.

## Налаштування в `_build/src/main.js`
- `LEAD_ENDPOINT` — адреса Cloudflare Worker для заявок (див. нижче). Поки порожньо — форма відкриває Telegram з готовим текстом.
- `GTM_ID` — Google Tag Manager (`GTM-5XG8JN3X`). Завантажується тільки після згоди в cookie-банері. Це тег Google потоку GA4 (G-WNRXPXEMV6); події йдуть через `gtag('event')`: `generate_lead` (параметри `form`, `lead_ok`), `site_check` (параметр `domain`).

## Заявки в Telegram (бот + Cloudflare Worker)
Усі форми (заявка, бриф, комерційна пропозиція, перевірка сайту) автоматично надсилають заявку в Telegram через бота. Токен бота зберігається тільки в Cloudflare, у коді сайту його немає.
1. @BotFather → `/newbot` → токен. Напишіть боту `/start`. Свій chat id — у @userinfobot.
2. dash.cloudflare.com → Workers & Pages → Create → Worker → Deploy → Edit code → вставте `worker/telegram-lead-worker.js` → Deploy.
3. Settings → Variables and Secrets: `TG_TOKEN` (Secret), `TG_CHAT_ID` (Text). За потреби `ALLOWED_ORIGIN` (домени через кому).
4. Відкрийте адресу воркера в браузері: має бути «Worker працює ✅» і «є / є».
5. Вставте адресу воркера в `LEAD_ENDPOINT` і перезберіть.

Захист від спаму: приймаються заявки тільки з worldisyourit.com (і localhost:8080 для тесту), не більше 6 за 10 хв з однієї IP.
Якщо воркер недоступний, форма, як і раніше, відкриває Telegram з готовим текстом.

## Інше
- `PSI_KEY` у `_build/src/fx.js` — ключ Google PageSpeed API для сторінки `/check/`.
- `/proposal/` — комерційна пропозиція з калькулятора (закрита від індексації).

## Картинки
- `assets/dmytro.webp` — фото засновника (квадрат, від 400×400). Поки немає — показується літера «Д».
- `_build/_spare/` — невикористані картинки й нотатки (не публікуються).
- `_config.yml` — каже GitHub Pages не публікувати README і папку worker.
- `assets/clients/` — логотипи та прев'ю клієнтів (взяті з їхніх сайтів).
