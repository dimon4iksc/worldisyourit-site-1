// Збірка сайту: node _build/build.mjs (запускати з кореня сайту або будь-звідки)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, EMAIL, PHONE, PHONE_H, TG, IG, UPDATED, I, ey, SERVICES, render, crumbs, faqHTML, faqLD, ctaBand, quickForm, esc, RATE, uah, grn, pUsd, aboutUsd } from './layout.mjs';
import { CASES, caseCard, caseFull, logosStrip, GUARANTEES, guaranteesGrid, FAQS, reviewsGrid, svcIcon } from './content.mjs';
import { POSTS } from './blog.mjs';
import { EN_PAGE } from './en.mjs';

const B = dirname(fileURLToPath(import.meta.url));
const ROOT = join(B, '..');
const out = (p, s) => { const f = join(ROOT, p); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const pages = [];
function page(o) { const file = o.file || (o.path === '/' ? 'index.html' : o.path.replace(/^\//, '') + 'index.html'); out(file, render(o)); if (!o.noindex) pages.push(o.path); }

// ═══ ASSETS ═══
out('assets/css/site.css', readFileSync(join(B, 'src/base.css'), 'utf8') + readFileSync(join(B, 'src/extra.css'), 'utf8') + readFileSync(join(B, 'src/fx.css'), 'utf8'));
out('assets/js/site.js', readFileSync(join(B, 'src/main.js'), 'utf8').replace('/*__GLOBE__*/', readFileSync(join(B, 'src/globe.js'), 'utf8').replace(/"assets\/tex\//g, '"/assets/tex/')) + readFileSync(join(B, 'src/fx.js'), 'utf8').replace('/*__RATE__*/42', String(RATE)));

const phero = (cr, h1, lead, btns = true) => `<section class="phero">${cr ? cr.html : ''}<h1 class="rv">${h1}</h1><p class="lead rv">${lead}</p>${btns ? `<div class="hbtns rv"><a href="/contact/" class="btn-p mag">Обговорити проєкт</a><button class="btn-s" onclick="openModal()">${I.plus.replace('<svg', '<svg width="16" height="16"')}Розрахувати вартість</button></div>` : ''}</section>`;
const sec = (inner, top0 = true) => `<section class="sec"${top0 ? ' style="padding-top:clamp(32px,4vw,56px)"' : ''}>${inner}</section>`;
const svcCards = list => `<div class="svc-grid">${list.map((s, i) => `<a class="svc rv" data-delay="${(i % 3) * 80}" href="/services/${s.slug}/">${svcIcon(s.icon)}<div class="svc-t">${s.t}</div><div class="svc-d">${s.d}</div><div class="svc-p">${s.p} →</div></a>`).join('')}</div>`;
const ticks = (a, cls = '') => `<ul class="ticks ${cls}">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const steps = a => `<div class="steps">${a.map(([t, d], i) => `<div class="step rv" data-delay="${i * 60}"><b>${t}</b><p>${d}</p></div>`).join('')}</div>`;
const serviceLD = (name, desc, path) => ({ '@context': 'https://schema.org', '@type': 'Service', name, description: desc, url: SITE + path, provider: { '@id': SITE + '/#org' }, areaServed: 'UA' });

// Ціна в гривнях (основна) + долари дрібно
const planPrice = usd => `<div class="plan-price">від ${uah(usd).toLocaleString('uk-UA').replace(/\s/g, ' ')}<sup>грн</sup></div><div class="plan-usd">≈ $${usd}</div>`;
const plan = (o, i) => `<div class="plan${o.feat ? ' feat' : ''} rv" data-delay="${i * 70}">${o.feat ? '<div class="plan-badge">Найпопулярніший</div>' : ''}<div class="plan-name">${o.n}</div><div class="plan-desc">${o.d}</div>${planPrice(o.usd)}<div class="plan-period">${o.per}</div>
    <ul class="plan-feats">${o.f.map(x => `<li>${x}</li>`).join('')}</ul>${o.note ? `<p class="plan-note">${o.note}</p>` : ''}<a href="/contact/" class="plan-cta">Замовити</a></div>`;
const PLANS = `<div class="plans plans-4">${[
  { n: 'Лендінг', d: 'Для старту — мінімальний ризик і швидкий запуск', usd: 150, per: '1 сторінка · від 3 днів', f: ['Односторінковий сайт під одну послугу', 'Адаптація під телефони та планшети', 'Базове SEO (мета-теги, заголовки)', 'Форма заявки / дзвінка', 'Допомога з доменом і хостингом'] },
  { n: 'Багатосторінковий', d: 'Повноцінний сайт для серйозної онлайн-присутності', usd: 300, per: '3–10 сторінок · від 5 днів', feat: 1, f: ['Окрема сторінка під кожну послугу', 'Базове SEO на всі сторінки', 'Telegram-бот для заявок', 'Google Analytics + Search Console', 'Оптимізація швидкості'] },
  { n: 'Корпоративний', d: 'Для компаній з багатьма послугами, кейсами й командою', usd: 500, per: 'від 10 днів', f: ['Все з пакета «Багатосторінковий»', 'Кейси, команда, відгуки, блог', 'SEO-структура під кожну послугу', 'Мультимовність за потреби', '1 місяць підтримки після запуску'] },
  { n: 'Інтернет-магазин', d: 'Каталог, кошик, замовлення і керування товарами', usd: 700, per: 'від 14 днів', f: ['Каталог з фільтрами і пошуком', 'Кошик і оформлення замовлення', 'Адмін-панель для товарів і замовлень', 'Онлайн-оплата і Нова пошта (за потреби)', 'Розширене SEO по категоріях і товарах'], note: 'Остаточна ціна залежить від кількості товарів, адмін-панелі та інтеграцій (оплата, доставка, CRM / 1С).' },
].map(plan).join('')}</div>`;

const SUPPORT = `<div class="support-grid">
  <div class="sup-card rv"><div class="sup-name">Базова підтримка</div><div class="sup-price">${pUsd(30)}/міс <small>≈ $30</small></div><div class="sup-desc">Моніторинг роботи сайту, дрібні правки (до 3 год/міс), оновлення контенту за запитом. Для лендінгів і невеликих сайтів.</div><a class="sup-cta" href="/contact/">Підключити →</a></div>
  <div class="sup-card rv"><div class="sup-name">Просунута підтримка</div><div class="sup-price">${pUsd(80)}/міс <small>≈ $80</small></div><div class="sup-desc">До 10 год правок і доопрацювань, SEO-моніторинг позицій, щомісячний звіт по трафіку. Для бізнесів, що ростуть.</div><a class="sup-cta" href="/contact/">Підключити →</a></div>
  <div class="sup-card rv"><div class="sup-name">Разові доопрацювання і SEO</div><div class="sup-price">За обсягом</div><div class="sup-desc">Без підписки: виправлення помилок, нова сторінка чи блок, інтеграція, SEO-доопрацювання. Ціну називаємо до початку роботи — платите лише за задачу.</div><a class="sup-cta" href="/contact/">Описати задачу →</a></div>
  <div class="sup-card rv sup-free"><div class="sup-name">Аудит сайту</div><div class="sup-price">Безкоштовно</div><div class="sup-desc">Особисто переглядаю ваш сайт: швидкість, мобільна версія, SEO, форми, пошта. Ви отримуєте список проблем і що з ними робити. <a href="/check/" style="color:var(--accent2)">Швидка автоперевірка →</a></div><a class="sup-cta" href="/contact/">Замовити аудит →</a></div>
</div>`;

// ═══ GOOGLE ADS + GOOGLE КАРТИ ═══
const adsCard = (o, i) => {
  const per = o.p.map(([m, sum]) => {
    const full = o.p[0][1] * m, save = full - sum, pct = Math.round(save / full * 100);
    return `<div class="ad-row${m === 3 ? ' best' : ''}"><div class="ad-m">${m} ${m === 1 ? 'місяць' : m < 5 ? 'місяці' : 'місяців'}</div><div class="ad-sum">${grn(sum)}<small>${aboutUsd(sum)}${m > 1 ? ` · ${grn(Math.round(sum / m / 10) * 10)}/міс` : ''}</small></div>${save > 0 ? `<div class="ad-save">−${pct}%<small>економія ${grn(save)}</small></div>` : '<div class="ad-save muted">—</div>'}</div>`;
  }).join('');
  return `<div class="ad-card rv" data-delay="${i * 80}"><div class="ad-ico">${I[o.ico]}</div><div class="ad-n">${o.n}</div><div class="ad-d">${o.d}</div>${per}<ul class="ticks">${o.f.map(x => `<li>${x}</li>`).join('')}</ul><a href="/contact/" class="plan-cta">Обговорити запуск</a></div>`;
};
const ADS = `<div class="ads-grid">${[
  { ico: 'target', n: 'Реклама Google Ads', d: 'Реклама вашого сайту в пошуку Google + мітка на Google Картах. Можна лише сайт.', p: [[1, 6500], [3, 15000], [6, 26000]], f: ['Налаштування кампанії під ваші послуги і місто', 'Ключові й мінус-слова, оголошення', 'Показ адреси й мітки на Google Картах', 'Відстеження заявок у Google Analytics', 'Щотижнева оптимізація і звіт щомісяця'] },
  { ico: 'pin', n: 'Профіль на Google Картах', d: 'Тільки мітка: просування профілю компанії на Google Картах, без реклами сайту.', p: [[1, 4500], [3, 11000], [6, 20000]], f: ['Створення або оптимізація профілю компанії', 'Категорії, послуги, фото, графік роботи', 'Публікації та робота з відгуками', 'Локальні ключові слова для пошуку на картах', 'Звіт: перегляди, дзвінки, маршрути'] },
].map(adsCard).join('')}</div>
<p class="ads-note rv">Рекламний бюджет Google оплачується окремо, напряму в Google з вашого акаунта — ви бачите кожну гривню. Пакет на 3 або 6 місяців оплачується одразу за весь період.</p>`;

// ═══ УМОВИ: оплата, домен, хостинг, власність ═══
const TERMS = `<div class="terms-grid">
  <div class="box rv"><div class="t-ico">${I.card}</div><h3>Оплата частинами</h3><p><b>50%</b> — перед стартом, <b>50%</b> — після того, як ви прийняли готовий сайт. Ціна фіксується письмово й далі не змінюється. Оплата — на рахунок у гривнях.</p></div>
  <div class="box rv" data-delay="60"><div class="t-ico">${I.globe}</div><h3>Домен і хостинг — окремо</h3><p>Домен оплачується реєстратору напряму (зазвичай 500–1000 грн/рік) і оформлюється на вас. Хостинг — за домовленістю: для багатьох сайтів, як-от лендінг чи сайт послуг, він може бути <b>безкоштовним</b>.</p></div>
  <div class="box rv" data-delay="120"><div class="t-ico">${I.shield}</div><h3>Сайт — ваша власність</h3><p>Код, домен, аналітика й усі доступи передаємо вам. Жодної прив'язки до нас чи до платних конструкторів — сайт можна перенести куди завгодно.</p></div>
</div>`;

const CALC = `<div class="qf rv" style="max-width:600px" id="calc"><div id="c-calc"></div></div>`;

// ═══════════ ГОЛОВНА ═══════════
page({
  path: '/', home: true, active: 'home', alt: { uk: '/', en: '/en/' },
  title: 'WORLD IS YOUR IT — веб-студія: сайти, Google Ads, SEO | Львів',
  desc: 'Веб-студія WORLD IS YOUR IT: сайти під ключ від 6 900 грн і від 3 днів, реклама Google Ads і Google Карти, редизайн з WordPress, SEO, підтримка. Реальні кейси.',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'WORLD IS YOUR IT', url: SITE + '/', inLanguage: 'uk' }],
  body: `<section id="hero">
  <div class="stars-bg" aria-hidden="true"></div>
  <canvas id="globe-c" aria-hidden="true"></canvas>
  <div id="hi">
    <div class="badge"><div class="bdot"></div>WEB STUDIO LVIV • По всій Україні онлайн</div>
    <h1>Сайти, що <em class="rot-word" data-words="продають|вражають|працюють 24/7">продають</em> —<br>швидко, під ключ<br>та без переплат</h1>
    <p class="hp">Розробка сайтів, реклама Google Ads і SEO для малого та середнього бізнесу. Фіксована ціна, строки в договорі, всі доступи — на вас.</p>
    <div class="hbtns">
      <button class="btn-p mag" onclick="openModal()">${I.plus.replace('<svg', '<svg width="16" height="16"')}Розрахувати вартість</button>
      <a href="/contact/" class="btn-s">${I.send.replace('<svg', '<svg width="17" height="17"')}Обговорити проєкт</a>
    </div>
    <div class="stats">
      <div><div class="sn">10+</div><div class="sl">запущених проєктів</div></div>
      <div><div class="sn">від 3 днів</div><div class="sl">термін запуску</div></div>
      <div><div class="sn">6900 грн</div><div class="sl">старт від (≈ $150)</div></div>
    </div>
    <div class="trust-row">
      <div class="tbadge">${I.shield}Реальні кейси</div>
      <div class="tbadge">${I.dollar}Фіксована ціна</div>
      <div class="tbadge">${I.bolt}Запуск від 3 днів</div>
      <div class="tbadge">${I.chat}Відповідь до 1 год</div>
    </div>
  </div>
</section>
<div class="mq" id="mq-wrap" aria-hidden="true"><div class="mq-t" id="mq-t" data-items="САЙТИ ПІД КЛЮЧ|GOOGLE ADS|SEO|СТАРТ ВІД 3 ДНІВ|РЕАЛЬНІ КЕЙСИ|ВІД 6 900 ГРН|РЕДИЗАЙН З WORDPRESS|GOOGLE КАРТИ|TELEGRAM-БОТ ДЛЯ ЗАЯВОК|КОРПОРАТИВНА ПОШТА"></div></div>

${logosStrip()}

<section class="sec">
  ${ey('Послуги')}
  <h2 class="st rv">Все для присутності<br>бізнесу онлайн</h2>
  <p class="ss rv">Від домену і пошти до сайту, реклами та підтримки — в одних руках, без зайвих підрядників.</p>
  ${svcCards(SERVICES)}
</section>

<section class="zoom">
  <div class="zoom-pin">
    <div class="zoom-card">
      <h2 class="zoom-h">Ваш сайт — менеджер,<br>який працює <em>24/7</em></h2>
      <p class="zoom-p">Не хворіє, не бере вихідних і приймає заявки навіть о 3-й ночі. Залишилось лише його «найняти».</p>
      <div class="zoom-cta"><button class="btn-w" onclick="openModal()">⚡ Розрахувати вартість</button><a href="/cases/" class="btn-wo">Дивитися кейси</a></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="lb">
    <div>
      ${ey('Як це виглядає')}
      <h2 class="st rv">Ваш сайт —<br>за 3 дні, а не 3 місяці</h2>
      <p class="ss rv" style="margin-bottom:0">Ось як проходить запуск лендінгу. Без тижнів погоджень і зниклих підрядників.</p>
      <ol class="lb-steps">
        <li><b>1</b>День 1 — структура і тексти</li>
        <li><b>2</b>День 2 — дизайн у вашому стилі</li>
        <li><b>3</b>День 3 — форма, Telegram-бот, SEO</li>
        <li><b>4</b>Запуск — перша заявка</li>
      </ol>
      <div class="hbtns"><button class="btn-p mag" onclick="openModal()">Хочу такий сайт</button><a href="/check/" class="btn-s">Перевірити мій сайт</a></div>
    </div>
    <div class="bw" data-s="0" aria-hidden="true">
      <div class="bw-bar"><i></i><i></i><i></i><div class="bw-url">🔒 вашбізнес.com.ua</div></div>
      <div class="bw-body">
        <div class="wf wf-nav"></div>
        <div class="wf wf-hero"><span></span><span></span><span></span></div>
        <div class="wf-row"><div class="wf wf-card"></div><div class="wf wf-card"></div><div class="wf wf-card"></div></div>
        <div class="wf wf-form"></div>
        <div class="bw-toast">✈ Нова заявка з сайту<small>Олена · «Хочу записатися на консультацію»</small></div>
        <div class="bw-badge">● Сайт онлайн</div>
      </div>
    </div>
  </div>
</section>

<section class="sec" style="padding-top:0">
  <div class="cta-band rv">
    <div><h2>Вже є сайт? Перевірте його за 30 секунд</h2><p>Швидкість, SEO, мобільна версія і налаштування пошти — безкоштовно, без реєстрації.</p></div>
    <form class="chk-form" style="flex:1;max-width:520px" onsubmit="location.href='/check/?url='+encodeURIComponent(this.u.value);return false"><input name="u" placeholder="вашсайт.com.ua" aria-label="Адреса сайту" required><button class="btn-p" type="submit">Перевірити</button></form>
  </div>
</section>

<section class="sec" style="padding-top:0">
  ${ey('Переваги')}
  <h2 class="st rv">Чому обирають нас</h2>
  <p class="ss rv">Ви спілкуєтесь напряму з розробником, який робить ваш проєкт, — без менеджерів і зіпсованого телефону.</p>
  <div class="bento">
    <div class="bc rv"><div class="bc-num">01</div><div class="bc-ico">${I.bolt}</div><div class="bc-t">Запуск від 3 днів</div><div class="bc-d">Не розтягуємо на місяці. Лендінг готовий за 3–5 днів — поки конкуренти чекають, ваш сайт уже працює.</div></div>
    <div class="bc rv" data-delay="80"><div class="bc-num">02</div><div class="bc-ico">${I.dollar}</div><div class="bc-t">Чесна фіксована ціна</div><div class="bc-d">Від 6 900 грн (≈ $150). Ціна фіксується письмово до старту, оплата 50/50 — жодних прихованих доплат.</div></div>
    <div class="bc rv" data-delay="160"><div class="bc-num">03</div><div class="bc-ico">${I.users}</div><div class="bc-t">Напряму з розробником</div><div class="bc-d">Жодних посередників: швидкі відповіді, зрозуміла мова, без бюрократії.</div></div>
    <div class="bc rv"><div class="bc-num">04</div><div class="bc-ico">${I.monitor}</div><div class="bc-t">Адаптація + SEO у кожному пакеті</div><div class="bc-d">Сайт коректний на телефоні, планшеті й комп'ютері. Базове SEO — щоб вас знаходили в Google.</div></div>
    <div class="bc rv" data-delay="80"><div class="bc-num">05</div><div class="bc-ico">${I.shield}</div><div class="bc-t">Реальні кейси — не шаблони</div><div class="bc-d">Живі сайти клієнтів, які можна відкрити й перевірити самостійно.</div></div>
    <div class="bc rv" data-delay="160"><div class="bc-num">06</div><div class="bc-ico">${I.chat}</div><div class="bc-t">Заявки — одразу в Telegram</div><div class="bc-d">Коли клієнт заповнює форму, ви миттєво отримуєте повідомлення. Жодна заявка не загубиться.</div></div>
  </div>
</section>

<section class="sec" style="padding-top:0">
  <div class="tl">
    ${ey('Процес')}
    <h2 class="st rv">Від першого «привіт»<br>до готового сайту</h2>
    <p class="ss rv">Без складних ТЗ і бюрократії. Просто напишіть — далі розберемося разом.</p>
    <div class="tl-steps">
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">01</div><div class="tl-t">Заявка і бриф</div><div class="tl-d">Ви коротко описуєте бізнес і ціль. Протягом години уточнюємо деталі й називаємо строки та фіксовану ціну.</div></div>
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">02</div><div class="tl-t">Структура і дизайн</div><div class="tl-d">Продумуємо логіку сторінок і візуальну подачу, щоб відвідувач одразу розумів вашу вигоду. До двох кіл правок — без доплат.</div></div>
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">03</div><div class="tl-t">Розробка та SEO</div><div class="tl-d">Збираємо адаптивний сайт і одразу прописуємо базове SEO: мета-теги, швидкість, структуру.</div></div>
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">04</div><div class="tl-t">Запуск і передача</div><div class="tl-d">Тестуємо на всіх пристроях, підключаємо Telegram-бот і Google Analytics, передаємо всі доступи. Далі — 30 днів технічної гарантії.</div></div>
    </div>
  </div>
</section>

<section class="sec" style="padding-top:0">
  ${ey('Кейси')}
  <h2 class="st rv">Роботи, які можна<br>відкрити і перевірити</h2>
  <p class="ss rv">Живі сайти клієнтів — не макети і не «концепти».</p>
  <div class="cases-grid">${CASES.map(caseCard).join('')}</div>
  <a href="/cases/" class="btn-s">Детально про кожен кейс →</a>
</section>

<section class="sec" style="padding-top:0">
  ${ey('Гарантії')}
  <h2 class="st rv">Працюємо прозоро</h2>
  <p class="ss rv">Умови, які ми фіксуємо до старту кожного проєкту.</p>
  ${guaranteesGrid(GUARANTEES)}
</section>

<section class="sec" style="padding-top:0">
  ${ey('Відгуки')}
  <h2 class="st rv">Що кажуть клієнти</h2>
  ${reviewsGrid()}
</section>

<section class="sec" style="padding-top:0">
  ${ey('Блог')}
  <h2 class="st rv">Корисне для власників бізнесу</h2>
  <div class="posts">${POSTS.map(postCard).join('')}</div>
</section>

${quickForm('головна')}`,
});

function postCard(p, i = 0) {
  return `<a class="post rv" data-delay="${(i % 3) * 80}" href="/blog/${p.slug}/"><div class="post-m">${fmtDate(p.date)} · ${p.read}</div><div class="post-t">${p.title}</div><div class="post-d">${p.desc}</div><div class="svc-p">Читати →</div></a>`;
}
function fmtDate(d) { const m = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня']; const [y, mo, da] = d.split('-'); return `${+da} ${m[+mo - 1]} ${y}`; }

// ═══════════ ПОСЛУГИ ═══════════
{
  const cr = crumbs([['Головна', '/'], ['Послуги', '/services/']]);
  page({
    path: '/services/', active: 'services',
    title: 'Послуги та ціни: сайти, Google Ads, SEO | WORLD IS YOUR IT',
    desc: 'Сайти від 6 900 грн, магазин від 32 200 грн, Google Ads від 6 500 грн/міс, Google Карти від 4 500 грн/міс, підтримка від 1 400 грн/міс. Калькулятор.',
    jsonld: [cr.ld, faqLD(FAQS)],
    body: `${phero(cr, 'Послуги та ціни', 'Все, що потрібно бізнесу онлайн: сайт, реклама в Google, Google Карти, редизайн, SEO і підтримка. Ціни в гривнях, оплата частинами, жодних прихованих доплат.')}
${sec(`${svcCards(SERVICES)}`)}
<section class="sec" style="padding-top:0">${ey('Тарифи на сайти')}<h2 class="st rv">Чотири пакети —<br>оберіть свій формат</h2><p class="ss rv">Детальніше — на сторінці <a href="/services/web-development/" style="color:var(--accent2)">Розробка сайтів</a>.</p>${PLANS}</section>
<section class="sec" style="padding-top:0">${ey('Google Ads і Google Карти')}<h2 class="st rv">Реклама в Google</h2><p class="ss rv">Пакети на 1, 3 і 6 місяців — чим довше, тим дешевший місяць. Детальніше — на сторінці <a href="/services/google-ads/" style="color:var(--accent2)">Google Ads</a>.</p>${ADS}</section>
<section class="sec" style="padding-top:0">${ey('Редизайн')}<div class="cta-band rv"><div><h2>Сайт на WordPress застарів або гальмує?</h2><p>Переробимо його на сучасний швидкий сайт, написаний кодом — без плагінів, які ламаються, і без щомісячних ліцензій. Сайт стає повністю вашою власністю. Від ${grn(uah(150))}.</p></div><a href="/services/redesign/" class="btn-p">Про редизайн →</a></div></section>
<section class="sec" style="padding-top:0">${ey('Підтримка')}<h2 class="st rv">Підтримка, доопрацювання, аудит</h2><p class="ss rv">Щоб сайт завжди працював, швидко завантажувався і приносив заявки.</p>${SUPPORT}</section>
<section class="sec" style="padding-top:0">${ey('Умови')}<h2 class="st rv">Оплата, домен і хостинг</h2>${TERMS}</section>
<section class="sec" style="padding-top:0">${ey('Калькулятор')}<h2 class="st rv">Розрахуйте вартість</h2><p class="ss rv">Оберіть параметри — і отримайте орієнтовну ціну миттєво.</p>${CALC}</section>
<section class="sec" style="padding-top:0">${ey('FAQ')}<h2 class="st rv">Часті питання</h2>${faqHTML(FAQS)}</section>
${ctaBand()}`,
  });
}

// ═══════════ СТОРІНКИ ПОСЛУГ ═══════════
const SVC_PAGES = {
  'web-development': {
    title: 'Розробка сайтів під ключ від 6 900 грн | WORLD IS YOUR IT',
    desc: 'Сайти під ключ: лендінг від 6 900 грн (≈ $150) за 3–5 днів, багатосторінковий від 13 800 грн, корпоративний від 23 000 грн, магазин від 32 200 грн.',
    h1: 'Розробка сайтів під ключ',
    lead: 'Лендінги, сайти-візитки, корпоративні сайти й інтернет-магазини. Від ідеї до запуску — з адаптацією, базовим SEO і формою заявок, що приходять у Telegram.',
    body: () => `${sec(`<div class="two">
  <div class="box rv"><h3>Що входить у кожен сайт</h3>${ticks(['Структура і тексти-підказки під вашу нішу', 'Сучасний дизайн без шаблонності', 'Адаптація під телефони, планшети, ПК', 'Базове SEO: мета-теги, заголовки, швидкість', 'Форма заявки (Telegram-сповіщення — від багатосторінкового)', 'Допомога з доменом і хостингом', '30 днів технічної гарантії після запуску'])}</div>
  <div class="box rv" data-delay="80"><h3>Кому підходить</h3>${ticks(['Сфері послуг: салони, клініки, студії, ремонт', 'Локальному бізнесу, якому потрібні заявки з Google', 'Тим, хто переходить з Instagram на власний сайт', 'Компаніям із застарілим або повільним сайтом', 'Інтернет-магазинам з невеликим каталогом'])}</div>
</div>`)}
<section class="sec" style="padding-top:0">${ey('Тарифи')}<h2 class="st rv">Чотири пакети</h2><p class="ss rv">Ціна фіксується письмово до старту.</p>${PLANS}</section>
<section class="sec" style="padding-top:0">${ey('Умови')}<h2 class="st rv">Оплата, домен і хостинг</h2>${TERMS}</section>
<section class="sec" style="padding-top:0">${ey('Етапи')}<h2 class="st rv">Як ми працюємо</h2>${steps([['Бриф', 'Коротка розмова або повідомлення — і ми називаємо строки та фіксовану ціну.'], ['Дизайн', 'Структура і візуальна подача. До двох кіл правок без доплат.'], ['Розробка', 'Адаптивна верстка, SEO, форми, інтеграції.'], ['Запуск', 'Тестування, підключення домену, аналітики та передача доступів.']])}</section>
<section class="sec" style="padding-top:0">${ey('Калькулятор')}<h2 class="st rv">Розрахуйте вартість</h2>${CALC}</section>
<section class="sec" style="padding-top:0">${ey('Приклади')}<h2 class="st rv">Наші сайти</h2><div class="cases-grid">${CASES.map(caseCard).join('')}</div></section>`,
    faq: [FAQS[0], FAQS[1], FAQS[2], FAQS[5]],
  },
  'google-ads': {
    title: 'Google Ads і Google Карти — ціни | WORLD IS YOUR IT',
    desc: 'Реклама сайту в Google + мітка на Google Картах: 6 500 грн/міс, 3 міс — 15 000 грн, 6 міс — 26 000 грн. Тільки профіль на Google Картах — від 4 500 грн/міс.',
    h1: 'Реклама Google Ads і Google Карти',
    lead: 'Показуємо ваш сайт і компанію на картах людям, які вже шукають вашу послугу. Контролюємо, щоб бюджет ішов на цільові запити, а не на випадкові кліки.',
    body: () => `${sec(`<div class="two">
  <div class="box rv"><h3>Що ми робимо</h3>${ticks(['Аналіз ніші, конкурентів і ваших послуг', 'Ключові слова тільки під те, що ви продаєте', 'Фразова й точна відповідність замість «широкої»', 'Мінус-слова: конкуренти, «безкоштовно», чужі послуги', 'Оголошення з розширеннями: адреса, телефон, посилання', 'Ліміт ціни кліку і денного бюджету', 'Геотаргетинг і розклад показів', 'Відстеження заявок у Google Analytics 4'])}</div>
  <div class="box rv" data-delay="80"><h3>Як контролюємо результат</h3>${ticks(['Перевіряємо звіт пошукових запитів і поповнюємо мінус-слова', 'Коригуємо ставки та вимикаємо неефективні ключі', 'Стежимо, щоб витрати не перевищували місячний план', 'Надсилаємо зрозумілий звіт: кліки, вартість, заявки'])}<p style="margin-top:16px">Рекламний бюджет оплачується напряму в Google Ads з вашого акаунта — ви бачите кожну гривню.</p></div>
</div>`)}
<section class="sec" style="padding-top:0">${ey('Етапи')}<h2 class="st rv">Запуск кампанії</h2>${steps([['Аудит', 'Аналізуємо ваші послуги, сайт, конкурентів і бюджет.'], ['Семантика', 'Збираємо ключові та мінус-слова, пишемо оголошення.'], ['Запуск', 'Налаштовуємо кампанію, ліміти, геотаргетинг і конверсії.'], ['Оптимізація', 'Щотижня чистимо запити і коригуємо ставки.']])}</section>
<section class="sec" style="padding-top:0" id="prices">${ey('Ціни')}<h2 class="st rv">Пакети на 1, 3 і 6 місяців</h2><p class="ss rv">Чим довший період — тим дешевший місяць. Корисно прочитати: <a href="/blog/google-ads-bez-zlyvu-biudzhetu/" style="color:var(--accent2)">як не злити бюджет у Google Ads</a>.</p>${ADS}</section>`,
    faq: [
      { q: 'Який мінімальний бюджет на рекламу?', a: 'Залежить від ніші та міста. Для локальних послуг часто достатньо 200–500 грн на день. Точніше скажемо після аудиту конкуренції.' },
      { q: 'Чи може Google витратити більше, ніж денний бюджет?', a: 'В окремі дні — до двох разів більше, але за місяць витрати не перевищать денний бюджет × 30,4. Ми додатково ставимо ліміт ціни кліку.' },
      { q: 'Чи потрібен сайт для реклами?', a: 'Так, бажано окрема сторінка під кожну послугу — так реклама дешевша і дає більше заявок. Якщо сайту немає, зробимо лендінг.' },
    ],
  },
  redesign: {
    title: 'Редизайн сайту і переїзд з WordPress | WORLD IS YOUR IT',
    desc: 'Переробимо застарілий сайт на WordPress чи конструкторі на швидкий сайт, написаний кодом. Без плагінів, зі збереженням позицій у Google. Сайт — ваш.',
    h1: 'Редизайн і переїзд з WordPress',
    lead: 'Ваш сайт виглядає застаріло, повільно відкривається на телефоні або постійно «ламається» після оновлень плагінів? Переробимо його на сучасний сайт, написаний кодом, — і він стане повністю вашою власністю.',
    body: () => `${sec(`<div class="two">
  <div class="box rv"><h3>Що отримуєте після переїзду</h3>${ticks(['Сучасний дизайн, який не соромно показати клієнтам', 'Завантаження за 1–2 секунди замість 5–10', 'Жодних плагінів, які ламаються після оновлень', 'Без щомісячних оплат за теми, плагіни й конструктори', 'Менше вразливостей — нічого «зламувати»', 'Хостинг часто безкоштовний', 'Код, домен і доступи — ваша власність'])}</div>
  <div class="box rv" data-delay="80"><h3>Зберігаємо все важливе</h3>${ticks(['Тексти, фото, послуги й ціни', 'Позиції в Google: переадресації 301 зі старих адрес', 'Заголовки, мета-теги, карту сайту', 'Пошту на домені і аналітику', 'Форми заявок — тепер з сповіщеннями в Telegram'])}</div>
</div>`)}
<section class="sec" style="padding-top:0">${ey('WordPress чи код')}<h2 class="st rv">Чому сайт на коді, а не на WordPress</h2>
<div class="cmp rv"><table><tr><th></th><th>WordPress / конструктор</th><th>Сайт на коді</th></tr>
<tr><td>Швидкість</td><td data-l="WordPress / конструктор">3–10 с, важкі теми й плагіни</td><td data-l="Сайт на коді"><b>1–2 с</b>, тільки потрібний код</td></tr>
<tr><td>Оновлення</td><td data-l="WordPress / конструктор">Плагіни треба оновлювати, після цього щось ламається</td><td data-l="Сайт на коді"><b>Нічого оновлювати</b></td></tr>
<tr><td>Безпека</td><td data-l="WordPress / конструктор">Часта мішень для зламів</td><td data-l="Сайт на коді"><b>Немає адмінки й бази</b>, яку можна зламати</td></tr>
<tr><td>Витрати</td><td data-l="WordPress / конструктор">Хостинг + платні плагіни й теми</td><td data-l="Сайт на коді">Хостинг часто <b>безкоштовний</b></td></tr>
<tr><td>Власність</td><td data-l="WordPress / конструктор">Залежите від теми, плагінів, конструктора</td><td data-l="Сайт на коді"><b>Код повністю ваш</b>, переноситься куди завгодно</td></tr></table></div>
<p class="ss rv" style="margin-top:14px">Якщо вам потрібна адмін-панель (наприклад, для інтернет-магазину), підберемо рішення під вашу задачу.</p></section>
<section class="sec" style="padding-top:0">${ey('Етапи')}<h2 class="st rv">Як проходить редизайн</h2>${steps([['Аудит', 'Безкоштовно переглядаю старий сайт: що працює, що ні, які сторінки приносять трафік.'], ['Дизайн', 'Новий вигляд у вашому стилі. До двох кіл правок без доплат.'], ['Перенесення', 'Переносимо контент, налаштовуємо переадресації, щоб не втратити позиції.'], ['Запуск', 'Перемикаємо домен, підключаємо аналітику й передаємо вам усі доступи.']])}</section>
<section class="sec" style="padding-top:0"><div class="box rv" style="max-width:760px"><h3>Вартість</h3><p>Ціна — як за новий сайт відповідного розміру: від <b>${grn(uah(150))}</b> (≈ $150) за односторінковий, від <b>${grn(uah(300))}</b> (≈ $300) за багатосторінковий. Точну суму називаємо після безкоштовного аудиту старого сайту. Оплата — 50% на старті, 50% після запуску.</p></div></section>`,
    faq: [
      { q: 'Чи не втрачу я позиції в Google після переїзду?', a: 'Ми зберігаємо адреси сторінок або налаштовуємо переадресації 301, переносимо заголовки й мета-теги і надсилаємо нову карту сайту в Search Console. Так ми перенесли сайт EsteticDerm — він продовжив отримувати трафік із пошуку.' },
      { q: 'Як я змінюватиму тексти без адмінки?', a: 'Дрібні зміни робимо в межах підтримки — просто напишіть у Telegram. Якщо вам важливо редагувати самостійно, підберемо просту адмін-панель.' },
      { q: 'Кому належатиме сайт?', a: 'Вам. Код, домен, аналітика і всі доступи передаються вам — сайт можна перенести до будь-якого розробника чи хостингу.' },
    ],
  },
  seo: {
    title: 'SEO-просування сайту в Google | WORLD IS YOUR IT',
    desc: 'SEO для малого бізнесу: технічна оптимізація, швидкість, структура сторінок, Google Search Console, локальна видимість і моніторинг позицій.',
    h1: 'SEO-просування',
    lead: 'Щоб клієнти знаходили вас у Google без постійної оплати реклами. Починаємо з технічної бази і структури сторінок під реальні запити.',
    body: () => `${sec(`<div class="two">
  <div class="box rv"><h3>Базове SEO (у кожному сайті)</h3>${ticks(['Унікальні title і description для сторінок', 'Правильні заголовки H1–H3', 'Швидке завантаження і мобільна версія', 'sitemap.xml і robots.txt', 'Розмітка Schema.org', 'Підключення Google Search Console'])}</div>
  <div class="box rv" data-delay="80"><h3>Просунуте SEO</h3>${ticks(['Збір семантики під ваші послуги і місто', 'Окремі сторінки під ключові послуги', 'Оптимізація текстів і зображень', 'Профіль компанії в Google Maps', 'Перенесення сайту без втрати позицій', 'Щомісячний моніторинг позицій і трафіку'])}</div>
</div>`)}
<section class="sec" style="padding-top:0"><div class="box rv" style="max-width:760px"><h3>Вартість</h3><p>Базове SEO — включено в кожен пакет сайту. Просунуте SEO при розробці — +${grn(uah(80))} (≈ $80). Разові SEO-доопрацювання існуючого сайту — за обсягом, після безкоштовного аудиту. Регулярний SEO-моніторинг і звіти — у тарифі «Просунута підтримка» ${pUsd(80)}/міс.</p></div></section>
<section class="sec" style="padding-top:0">${ey('Кейс')}<h2 class="st rv">Переїзд без втрати позицій</h2>${caseFull(CASES[2])}</section>`,
    faq: [
      { q: 'Коли будуть перші результати SEO?', a: 'Технічні покращення індексуються за кілька тижнів, помітне зростання трафіку зазвичай — через 2–4 місяці. SEO — це довга гра, тому для швидких заявок поєднуємо його з Google Ads.' },
      { q: 'Чи гарантуєте перше місце в Google?', a: 'Ні, і не вірте тим, хто гарантує. Ми гарантуємо якісну технічну базу і роботу за прозорим планом зі звітами.' },
    ],
  },
  support: {
    title: 'Підтримка сайту і безкоштовний аудит | WORLD IS YOUR IT',
    desc: 'Підтримка сайту від 1 400 грн/міс: моніторинг, правки, оновлення контенту, звіти. Разові доопрацювання і SEO — за обсягом. Аудит сайту — безкоштовно.',
    h1: 'Підтримка і доопрацювання сайту',
    lead: 'Ви займаєтесь бізнесом — ми стежимо, щоб сайт працював, швидко завантажувався, мав актуальні ціни й приносив заявки.',
    body: () => `${sec(`${SUPPORT}`)}
<section class="sec" style="padding-top:0"><div class="two">
  <div class="box rv"><h3>Що входить у підтримку</h3>${ticks(['Моніторинг доступності сайту', 'Оновлення цін, текстів, фото', 'Дрібні правки дизайну і верстки', 'Продовження домену і контроль SSL', 'Перевірка форм і Telegram-бота', 'Звіт по трафіку (у тарифі «Просунута»)'])}</div>
  <div class="box rv" data-delay="80"><h3>Як працюємо</h3>${ticks(['Задачі — в Telegram або на ' + EMAIL, 'Реакція протягом робочого дня','Можна підключити підтримку для сайту, який робили не ми'])}</div>
</div></section>`,
    faq: [FAQS[6], { q: 'Чи можна взяти на підтримку сайт, який робили інші?', a: 'Так. Спершу безкоштовно оцінимо стан сайту і доступи, після чого назвемо тариф.' }],
  },
  'domain-email': {
    title: 'Домен, DNS і корпоративна пошта на домені | WORLD IS YOUR IT',
    desc: 'Підбір і реєстрація домену, налаштування DNS і SSL, корпоративна пошта info@вашдомен з SPF, DKIM і DMARC, щоб листи не потрапляли в спам.',
    h1: 'Домен і корпоративна пошта',
    lead: 'Адреса на кшталт info@вашдомен.com виглядає солідніше за Gmail. Допоможемо обрати домен, підключимо його до сайту і налаштуємо пошту так, щоб листи доходили, а не падали в спам.',
    body: () => `${sec(`<div class="two">
  <div class="box rv"><h3>Домен і DNS</h3>${ticks(['Підбір вільного домену (.com, .com.ua, .ua)', 'Реєстрація на ваше ім\'я', 'Налаштування DNS-записів', 'Підключення до сайту і HTTPS (SSL)', 'Переадресація www і старих адрес'])}</div>
  <div class="box rv" data-delay="80"><h3>Корпоративна пошта</h3>${ticks(['Пошта на домені: Zoho Mail або Google Workspace', 'Записи MX, SPF, DKIM, DMARC', 'Налаштування на телефоні і комп\'ютері', 'Підпис листа у фірмовому стилі', 'Поради, як «прогріти» нову адресу'])}</div>
</div>`)}
<section class="sec" style="padding-top:0"><div class="box rv" style="max-width:760px"><h3>Вартість</h3><p>Допомога з доменом входить у всі пакети сайтів. Окремо — разова задача, ціну називаємо одразу після короткого опису. Домен оплачується реєстратору напряму (зазвичай 500–1000 грн/рік); пошту можна підключити на безкоштовному тарифі.</p><p>Цей сайт працює саме так: домен worldisyourit.com і пошта <a href="mailto:${EMAIL}" style="color:var(--accent2)">${EMAIL}</a>.</p></div></section>`,
    faq: [
      { q: 'Чому листи з нової пошти потрапляють у спам?', a: 'Найчастіше — через відсутні SPF/DKIM/DMARC або «молоду» репутацію домену. Ми налаштовуємо всі записи, а репутація росте з часом, коли одержувачі відповідають і позначають листи як «не спам».' },
      { q: 'На кого реєструється домен?', a: 'Завжди на вас, власника бізнесу. Ми лише допомагаємо з налаштуванням.' },
    ],
  },
};

for (const s of SERVICES) {
  const cfg = SVC_PAGES[s.slug];
  const path = `/services/${s.slug}/`;
  const cr = crumbs([['Головна', '/'], ['Послуги', '/services/'], [s.t, path]]);
  const others = SERVICES.filter(x => x.slug !== s.slug);
  page({
    path, active: 'services', title: cfg.title, desc: cfg.desc,
    jsonld: [cr.ld, serviceLD(s.t, cfg.desc, path), faqLD(cfg.faq)],
    body: `${phero(cr, cfg.h1, cfg.lead)}
${cfg.body()}
<section class="sec" style="padding-top:0">${ey('FAQ')}<h2 class="st rv">Питання</h2>${faqHTML(cfg.faq)}</section>
<section class="sec" style="padding-top:0">${ey('Інші послуги')}${svcCards(others.slice(0, 3))}</section>
${quickForm(s.t, 'Обговоримо вашу задачу')}`,
  });
}

// ═══════════ КЕЙСИ ═══════════
{
  const cr = crumbs([['Головна', '/'], ['Кейси', '/cases/']]);
  page({
    path: '/cases/', active: 'cases',
    title: 'Кейси — реальні сайти клієнтів | WORLD IS YOUR IT',
    desc: 'Реальні проєкти WORLD IS YOUR IT: ProShpalery, CarLux Detailing, EsteticDerm. Завдання, рішення і результат кожного кейсу.',
    jsonld: [cr.ld],
    body: `${phero(cr, 'Кейси', 'Живі сайти, які можна відкрити і перевірити. По кожному — що було, що ми зробили і що отримав клієнт.', false)}
${sec(CASES.map(caseFull).join(''))}
<section class="sec" style="padding-top:0">${ey('Відгуки')}<h2 class="st rv">Що кажуть клієнти</h2>${reviewsGrid()}</section>
${ctaBand('Хочете такий самий результат?')}`,
  });
}

// ═══════════ ПРО НАС (ЧЕРНЕТКА ТЕКСТУ) ═══════════
{
  const cr = crumbs([['Головна', '/'], ['Про нас', '/about/']]);
  page({
    path: '/about/', active: 'about',
    title: 'Про нас — веб-студія WORLD IS YOUR IT, Львів',
    desc: 'WORLD IS YOUR IT — веб-студія зі Львова. Робимо сайти, рекламу Google Ads і SEO для малого та середнього бізнесу. Принципи роботи, гарантії, засновник.',
    jsonld: [cr.ld, { '@context': 'https://schema.org', '@type': 'AboutPage', name: 'Про WORLD IS YOUR IT', url: SITE + '/about/', mainEntity: { '@id': SITE + '/#org' } }],
    body: `${phero(cr, 'Невелика студія,<br>яка відповідає за результат', 'WORLD IS YOUR IT — веб-студія зі Львова. Ми створюємо сайти, налаштовуємо рекламу Google Ads і SEO для малого та середнього бізнесу по всій Україні.', false)}
<section class="sec" style="padding-top:clamp(24px,3vw,40px)"><div class="prose rv">
  <p>Ми починали з простої ідеї: власник малого бізнесу заслуговує на такий самий якісний сайт, як і великі компанії, — але без агентських націнок, тижнів погоджень і менеджерів-посередників.</p>
  <p>Тому ми свідомо залишаємося невеликою командою. Ви спілкуєтесь напряму з тим, хто робить ваш проєкт, отримуєте відповідь протягом години і бачите прогрес щодня. За нашими плечима — понад 10 запущених проєктів: від лендінгів до корпоративних сайтів, переїздів зі старих WordPress-сайтів і рекламних кампаній у Google.</p>
  <h2>Наша місія</h2>
  <p>Допомагати українському бізнесу отримувати клієнтів онлайн — швидко, прозоро і за чесну ціну. Сайт для нас — не «картинка», а інструмент, який має приносити заявки.</p>
  <h2>Принципи роботи</h2>
  <ul>
    <li><strong>Прозорість.</strong> Фіксована ціна і строки до старту, поетапна оплата, жодних прихованих платежів.</li>
    <li><strong>Швидкість.</strong> Лендінг — за 3–5 днів, відповідь на повідомлення — до години.</li>
    <li><strong>Результат, а не «красиво».</strong> Кожне рішення на сайті має вести відвідувача до заявки.</li>
    <li><strong>Все належить клієнту.</strong> Домен, хостинг, код, аналітика і рекламні кабінети — на ваше ім'я.</li>
    <li><strong>Довгострокові стосунки.</strong> Після запуску ми не зникаємо: 30 днів гарантії, а далі — підтримка за потреби.</li>
  </ul>
</div></section>

<section class="sec" style="padding-top:0">
  ${ey('Засновник')}
  <div class="founder-blk rv" style="max-width:760px">
    <div class="founder-ava"><span>Д</span><img src="/assets/dmytro.webp" alt="Дмитро Пахай — засновник WORLD IS YOUR IT" onerror="this.remove()"></div>
    <div>
      <div class="founder-name">Дмитро Пахай</div>
      <div class="founder-role">Засновник · Full-stack розробник</div>
      <div class="founder-bio">Особисто веде кожен проєкт студії: від першої розмови і структури сайту до запуску реклами. Спеціалізується на швидких сайтах для сфери послуг, Telegram-інтеграціях для заявок і перенесенні сайтів без втрати позицій у Google. Базується у Львові, працює з клієнтами по всій Україні.</div>
    </div>
  </div>
  <div class="stats" style="border-top:none;padding-top:0;margin-top:28px">
    <div><div class="sn">10+</div><div class="sl">запущених проєктів</div></div>
    <div><div class="sn">3</div><div class="sl">дні — мінімальний строк запуску</div></div>
    <div><div class="sn">1</div><div class="sl">година — час відповіді</div></div>
  </div>
</section>

<section class="sec" style="padding-top:0">${ey('Гарантії')}<h2 class="st rv" id="guarantees">Що ми гарантуємо</h2><p class="ss rv">Ці умови фіксуємо письмово до старту кожного проєкту.</p>${guaranteesGrid(GUARANTEES)}</section>
${logosStrip('Клієнти')}
<div style="height:clamp(48px,6vw,90px)"></div>
${ctaBand('Познайомимось?', 'Розкажіть про свій бізнес — запропонуємо рішення, строки і ціну.')}`,
  });
}

// ═══════════ БЛОГ ═══════════
{
  const cr = crumbs([['Головна', '/'], ['Блог', '/blog/']]);
  page({
    path: '/blog/', active: 'blog',
    title: 'Блог — сайти, реклама і SEO для бізнесу | WORLD IS YOUR IT',
    desc: 'Практичні статті для власників бізнесу: скільки коштує сайт, що обрати — лендінг чи сайт, як налаштувати Google Ads і не злити бюджет.',
    jsonld: [cr.ld],
    body: `${phero(cr, 'Блог', 'Практично і без води: як бізнесу отримувати клієнтів з сайту, реклами і пошуку.', false)}
${sec(`<div class="posts">${POSTS.map(postCard).join('')}</div>`)}
${ctaBand()}`,
  });
  for (const p of POSTS) {
    const path = `/blog/${p.slug}/`;
    const c2 = crumbs([['Головна', '/'], ['Блог', '/blog/'], [p.title, path]]);
    page({
      path, active: 'blog', title: p.title.length > 46 ? p.title : p.title + ' | WORLD IS YOUR IT', desc: p.desc,
      jsonld: [c2.ld, { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, datePublished: p.date, dateModified: p.date, inLanguage: 'uk', mainEntityOfPage: SITE + path, image: SITE + '/assets/og.jpg', author: { '@type': 'Person', name: 'Дмитро Пахай' }, publisher: { '@id': SITE + '/#org' } }],
      body: `<section class="phero" style="padding-bottom:10px">${c2.html}<div class="meta-line">${fmtDate(p.date)} · ${p.read} читання · Дмитро Пахай</div><h1 class="rv" style="max-width:820px">${p.title}</h1><p class="lead rv">${p.desc}</p></section>
<section class="sec" style="padding-top:clamp(24px,3vw,40px)"><article class="prose">${p.body}</article></section>
<section class="sec" style="padding-top:0">${ey('Ще статті')}<div class="posts">${POSTS.filter(x => x !== p).map(postCard).join('')}</div></section>
${ctaBand()}`,
    });
  }
}

// ═══════════ КОНТАКТИ ═══════════
{
  const cr = crumbs([['Головна', '/'], ['Контакти', '/contact/']]);
  const sel = (id, l) => `<select id="${id}"><option value="">Оберіть</option>${l.map(x => `<option>${x}</option>`).join('')}</select>`;
  page({
    path: '/contact/', active: 'contact',
    title: 'Контакти — замовити сайт, рекламу чи SEO | WORLD IS YOUR IT',
    desc: `Зв'яжіться з WORLD IS YOUR IT: Telegram @Dmitropahay, ${PHONE_H}, ${EMAIL}. Заповніть бриф — відповімо протягом години.`,
    jsonld: [cr.ld, { '@context': 'https://schema.org', '@type': 'ContactPage', url: SITE + '/contact/', mainEntity: { '@id': SITE + '/#org' } }],
    body: `${phero(cr, 'Запустіть проєкт<br>прямо сьогодні', 'Заповніть бриф або напишіть напряму — відповімо протягом години.', false)}
<section class="sec" style="padding-top:clamp(24px,3vw,40px)">
  <div class="cg rv">
    <div class="qf" style="border-radius:20px">
      <h2 style="font-size:1.2rem;font-weight:800;color:var(--t1);margin-bottom:5px;letter-spacing:-.02em">Бриф</h2>
      <p style="font-size:.845rem;color:var(--t2);margin-bottom:20px;line-height:1.55">Без складного ТЗ — просто розкажіть про бізнес, і ми запропонуємо рішення.</p>
      <div class="fr">
        <div class="ff"><label for="c-name">Ваше ім'я</label><input type="text" id="c-name" placeholder="Олена" autocomplete="name"></div>
        <div class="ff"><label for="c-ct">Telegram, телефон або email</label><input type="text" id="c-ct" placeholder="@username"></div>
      </div>
      <div class="fr">
        <div class="ff"><label for="c-niche">Ніша / бізнес</label><input type="text" id="c-niche" placeholder="Студія манікюру, Юрист…"></div>
        <div class="ff"><label for="c-st">Послуга</label>${sel('c-st', ['Лендінг (1 стор.)', 'Багатосторінковий сайт', 'Інтернет-магазин', 'Корпоративний сайт', 'Переробка існуючого сайту', 'Реклама Google Ads', 'SEO', 'Підтримка сайту', 'Домен і пошта'])}</div>
      </div>
      <div class="fr">
        <div class="ff"><label for="c-bud">Бюджет</label>${sel('c-bud', ['До 10 000 грн', '10 000 – 20 000 грн', '20 000 – 30 000 грн', 'Понад 30 000 грн', 'Реклама / Google Карти', 'Поки не визначився'])}</div>
        <div class="ff"><label for="c-dl">Строк запуску</label>${sel('c-dl', ['Якнайшвидше (1–3 дні)', '7–14 днів', 'Є час (14+ днів)'])}</div>
      </div>
      <div class="fr"><div class="ff full"><label for="c-desc">Опис проєкту</label><textarea id="c-desc" placeholder="Розкажіть про бізнес, цілі, конкурентів, побажання."></textarea></div></div>
      <button class="btn-sub mag" onclick="submitContact(this)">${I.send}Відправити бриф</button>
      <p style="font-size:.72rem;color:var(--t3);margin-top:13px;line-height:1.5">Натискаючи кнопку, ви погоджуєтесь з <a href="/privacy/" style="color:var(--t2)">політикою конфіденційності</a>.</p>
    </div>
    <div style="display:flex;flex-direction:column;gap:14px">
      <div class="ci">
        <div class="ci-item"><div class="ci-ico">${I.tg}</div><div><div class="ci-label">Telegram</div><div class="ci-val"><a href="${TG}" target="_blank" rel="noopener">@Dmitropahay</a></div></div></div>
        <div class="ci-item"><div class="ci-ico">${I.mail}</div><div><div class="ci-label">Email</div><div class="ci-val"><a href="mailto:${EMAIL}">${EMAIL}</a></div></div></div>
        <div class="ci-item"><div class="ci-ico">${I.phone}</div><div><div class="ci-label">Телефон</div><div class="ci-val"><a href="tel:${PHONE}">${PHONE_H}</a></div></div></div>
        <div class="ci-item"><div class="ci-ico">${I.ig}</div><div><div class="ci-label">Instagram</div><div class="ci-val"><a href="${IG}" target="_blank" rel="noopener">@worldisyourit</a></div></div></div>
        <div class="ci-item"><div class="ci-ico">${I.clock}</div><div><div class="ci-label">Час відповіді</div><div class="ci-val">до 1 години, щодня</div></div></div>
        <div class="ci-item"><div class="ci-ico">${I.globe}</div><div><div class="ci-label">Де ми</div><div class="ci-val">Львів · працюємо по всій Україні онлайн</div></div></div>
      </div>
    </div>
  </div>
</section>`,
  });
}

// ═══════════ ПОЛІТИКА КОНФІДЕНЦІЙНОСТІ (ЧЕРНЕТКА) ═══════════
{
  const cr = crumbs([['Головна', '/'], ['Політика конфіденційності', '/privacy/']]);
  page({
    path: '/privacy/', active: '',
    title: 'Політика конфіденційності | WORLD IS YOUR IT',
    desc: 'Як WORLD IS YOUR IT збирає, використовує і захищає персональні дані відвідувачів сайту worldisyourit.com.',
    jsonld: [cr.ld],
    body: `${phero(cr, 'Політика конфіденційності', 'Редакція від 2 грудня 2026 року.', false)}
<section class="sec" style="padding-top:clamp(24px,3vw,40px)"><div class="prose">
  <p>Ця політика пояснює, які дані ми отримуємо від відвідувачів сайту <strong>worldisyourit.com</strong>, навіщо, як довго їх зберігаємо і які у вас права. Ми обробляємо дані відповідно до Закону України «Про захист персональних даних».</p>

  <h2>1. Хто обробляє дані</h2>
  <p>Володілець персональних даних — веб-студія WORLD IS YOUR IT (Дмитро Пахай), м. Львів, Україна. З питань щодо даних пишіть на <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>

  <h2>2. Які дані ми збираємо</h2>
  <ul>
    <li><strong>Дані з форм заявки і брифу:</strong> ім'я, контакт (Telegram, телефон або email), ніша бізнесу, бюджет, строки та опис проєкту — лише те, що ви вводите самі.</li>
    <li><strong>Листування:</strong> якщо ви пишете нам у Telegram, Instagram або на email — ваші повідомлення і контактні дані.</li>
    <li><strong>Аналітичні дані</strong> (лише за вашою згодою): сторінки, які ви переглядали, тип пристрою, приблизне місцезнаходження (місто), джерело переходу. Збираються через Google Analytics 4 у знеособленому вигляді.</li>
    <li><strong>Технічні журнали хостингу:</strong> IP-адреса і дані браузера можуть автоматично фіксуватися хостинг-провайдером (GitHub Pages) для безпеки і стабільної роботи сайту.</li>
  </ul>

  <h2>3. Навіщо ми використовуємо дані</h2>
  <ul>
    <li>щоб відповісти на вашу заявку, підготувати пропозицію і виконати замовлення;</li>
    <li>щоб покращувати сайт і розуміти, які матеріали корисні (аналітика);</li>
    <li>щоб виконувати вимоги законодавства.</li>
  </ul>
  <p>Ми <strong>не продаємо</strong> ваші дані, не передаємо їх для реклами третім особам і не робимо розсилок без вашої згоди.</p>

  <h2>4. Кому можуть передаватися дані</h2>
  <p>Лише сервісам, які забезпечують роботу сайту та зв'язку:</p>
  <ul>
    <li><strong>Telegram</strong> — заявки з форм надходять нам у Telegram;</li>
    <li><strong>Cloudflare</strong> — проміжний сервіс доставки заявок (якщо підключений);</li>
    <li><strong>Zoho Mail</strong> — корпоративна пошта;</li>
    <li><strong>Google</strong> — аналітика (Google Analytics 4), лише за вашою згодою;</li>
    <li><strong>GitHub</strong> — хостинг сайту.</li>
  </ul>
  <p>Ці сервіси можуть зберігати дані на серверах за межами України відповідно до своїх політик конфіденційності.</p>

  <h2>5. Cookie</h2>
  <p>Сайт не використовує рекламні cookie. Аналітичні cookie Google Analytics встановлюються <strong>тільки після того, як ви натиснете «Погоджуюсь»</strong> у банері. Змінити рішення можна будь-коли за посиланням «Налаштування cookie» внизу сторінки. Також сайт зберігає у вашому браузері технічні позначки (наприклад, ваш вибір щодо cookie) — вони не передаються нам.</p>

  <h2>6. Скільки зберігаємо</h2>
  <ul>
    <li>заявки, на які не було укладено співпрацю, — до 12 місяців;</li>
    <li>дані клієнтів — протягом співпраці та 3 роки після її завершення;</li>
    <li>аналітичні дані — 14 місяців (налаштування Google Analytics).</li>
  </ul>

  <h2>7. Ваші права</h2>
  <p>Ви маєте право знати, які ваші дані ми обробляємо, вимагати їх виправлення або видалення, відкликати згоду на обробку і подати скаргу до Уповноваженого Верховної Ради України з прав людини. Для цього напишіть на <a href="mailto:${EMAIL}">${EMAIL}</a> — відповімо протягом 30 днів.</p>

  <h2>8. Захист даних</h2>
  <p>Сайт працює лише через захищене з'єднання HTTPS. Доступ до заявок мають тільки працівники студії, що безпосередньо ведуть ваш проєкт.</p>

  <h2>9. Зміни політики</h2>
  <p>Ми можемо оновлювати цю політику. Актуальна редакція завжди доступна на цій сторінці, дата оновлення вказана вгорі.</p>
</div></section>`,
  });
}

// ═══════════ ПЕРЕВІРКА САЙТУ ═══════════
{
  const cr = crumbs([['Головна', '/'], ['Перевірка сайту', '/check/']]);
  const tool = { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Безкоштовна перевірка сайту', url: SITE + '/check/', applicationCategory: 'BusinessApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'UAH' }, provider: { '@id': SITE + '/#org' } };
  const fq = [
    { q: 'Що саме перевіряється?', a: 'Швидкість завантаження на мобільних, оцінки SEO, доступності та якості коду від Google Lighthouse, наявність HTTPS, заголовка й опису сторінки, дозвіл на індексацію, а також записи пошти домену: MX, SPF і DMARC.' },
    { q: 'Це справді безкоштовно?', a: 'Так. Перевірка працює без реєстрації. Якщо захочете — надішлемо план виправлень, теж безкоштовно.' },
    { q: 'Чому оцінка швидкості відрізняється від попередньої?', a: 'Google вимірює сайт щоразу заново з емуляцією мобільного інтернету, тому результат може коливатися на кілька балів.' },
  ];
  page({
    path: '/check/', active: 'check',
    title: 'Безкоштовна перевірка сайту: швидкість і SEO | WORLD IS YOUR IT',
    desc: 'Перевірте свій сайт за 30 секунд: швидкість на мобільних, SEO, HTTPS, мета-теги, індексацію та налаштування пошти домену (SPF, DMARC). Безкоштовно.',
    jsonld: [cr.ld, tool, faqLD(fq)],
    body: `${phero(cr, 'Перевірте свій сайт<br>за 30 секунд', 'Швидкість, SEO, мобільна версія і пошта домену — як вас бачить Google і клієнти. Безкоштовно і без реєстрації.', false)}
<section class="sec" style="padding-top:clamp(16px,2vw,24px)">
  <form class="chk-form" id="chk-form"><input name="u" placeholder="вашсайт.com.ua" aria-label="Адреса сайту" required autocomplete="url"><button class="btn-p" type="submit">${I.search.replace('<svg', '<svg width="16" height="16"')}Перевірити</button></form>
  <div class="chk-load"><div class="chk-bar"><i></i></div><div class="chk-msg"></div></div>
  <div class="chk-res" aria-live="polite"></div>
</section>
<section class="sec" style="padding-top:0">${ey('Що перевіряємо')}<div class="svc-grid">
  <div class="svc rv">${svcIcon('bolt')}<div class="svc-t">Швидкість</div><div class="svc-d">Скільки секунд клієнт чекає на телефоні. Кожна зайва секунда — мінус заявки і позиції в Google.</div></div>
  <div class="svc rv" data-delay="80">${svcIcon('search')}<div class="svc-t">SEO</div><div class="svc-d">Заголовок, опис, індексація, підписи зображень — базис, без якого сайт не видно в пошуку.</div></div>
  <div class="svc rv" data-delay="160">${svcIcon('mail')}<div class="svc-t">Пошта домену</div><div class="svc-d">MX, SPF і DMARC: чи доходять ваші листи клієнтам, а не в спам.</div></div>
</div></section>
<section class="sec" style="padding-top:0">${ey('FAQ')}<h2 class="st rv">Питання</h2>${faqHTML(fq)}</section>`,
  });
}

// ═══════════ КОМЕРЦІЙНА ПРОПОЗИЦІЯ (генерується з калькулятора) ═══════════
page({
  path: '/proposal/', active: '', noindex: true,
  title: 'Комерційна пропозиція | WORLD IS YOUR IT',
  desc: 'Комерційна пропозиція на розробку сайту від WORLD IS YOUR IT.',
  body: `<section class="sec" style="padding-top:clamp(28px,4vw,48px)">
  <div class="prop-actions no-print" style="max-width:860px;flex-direction:column;align-items:stretch">
    <div class="fr" style="margin:0"><div class="ff"><label for="p-name">Ваше ім'я (для пропозиції)</label><input id="p-name" placeholder="Олена"></div><div class="ff"><label for="p-biz">Назва бізнесу</label><input id="p-biz" placeholder="Студія краси «Аврора»"></div></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px"><button class="btn-p" onclick="window.print()">⬇ Зберегти PDF</button><button class="btn-s" onclick="_propSend(this)">${I.send.replace('<svg', '<svg width="16" height="16"')}Погодити і почати</button><a class="btn-s" href="/services/#calc">Змінити параметри</a></div>
  </div>
  <div class="prop" id="prop"></div>
</section>`,
});

// ═══════════ ENGLISH (див. _build/en.mjs) ═══════════
page(EN_PAGE);

// ═══════════ 404 ═══════════
page({
  path: '/404.html', file: '404.html', noindex: true, active: '',
  title: 'Сторінку не знайдено | WORLD IS YOUR IT', desc: 'Сторінку не знайдено.',
  body: `<section class="sec nf"><canvas id="globe-c" aria-hidden="true"></canvas><div class="big">404</div><h1 class="st" style="margin-top:10px">Сторінку не знайдено</h1><p class="ss">Можливо, посилання застаріло. Спробуйте почати з головної або напишіть нам.</p><div class="hbtns"><a href="/" class="btn-p">На головну</a><a href="/contact/" class="btn-s">Контакти</a></div></section>`,
});

// ═══════════ SITEMAP + ROBOTS ═══════════
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${SITE}${p}</loc><lastmod>${UPDATED}</lastmod><priority>${p === '/' ? '1.0' : p.split('/').length > 3 ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// llms.txt — короткий опис студії для ШІ-асистентів (ChatGPT, Gemini, Perplexity). Ціни рахуються з RATE.
const g = usd => grn(uah(usd)).replace(/ /g, ' ');
out('llms.txt', `# WORLD IS YOUR IT

> Веб-студія зі Львова (Україна), працює онлайн по всій Україні та за кордоном. Розробка сайтів під ключ, реклама Google Ads і просування на Google Картах, редизайн і переїзд з WordPress, SEO, підтримка сайтів, домени й корпоративна пошта. Засновник і розробник — Дмитро Пахай. Мови: українська, англійська.

Ключові факти:
- Запуск лендінгу від 3 днів, фіксована ціна, оплата 50% на старті і 50% після приймання.
- Сайти пишуться кодом (без WordPress і платних конструкторів), код, домен і доступи належать клієнту.
- Заявки з сайту клієнта приходять у Telegram; підключаємо Google Analytics і Search Console.
- Домен оплачується окремо; хостинг — за домовленістю, часто безкоштовний.

## Ціни (у гривнях)
- Лендінг: від ${g(150)} (≈ $150), від 3 днів
- Багатосторінковий сайт: від ${g(300)} (≈ $300)
- Корпоративний сайт: від ${g(500)} (≈ $500)
- Інтернет-магазин: від ${g(700)} (≈ $700), залежно від кількості товарів, адмін-панелі та інтеграцій
- Google Ads (сайт + мітка на Google Картах): 6 500 грн за 1 міс, 15 000 грн за 3 міс, 26 000 грн за 6 міс
- Профіль на Google Картах: 4 500 грн за 1 міс, 11 000 грн за 3 міс, 20 000 грн за 6 міс
- Підтримка: від ${g(30)}/міс; разові доопрацювання і SEO — за обсягом; аудит сайту — безкоштовно
- Редизайн / переїзд з WordPress: як за новий сайт відповідного розміру

## Сторінки
- [Послуги та ціни](${SITE}/services/): усі послуги, калькулятор вартості
- [Розробка сайтів](${SITE}/services/web-development/): пакети лендінг, багатосторінковий, корпоративний, магазин
- [Google Ads і Google Карти](${SITE}/services/google-ads/): пакети на 1, 3, 6 місяців
- [Редизайн і переїзд з WordPress](${SITE}/services/redesign/)
- [SEO](${SITE}/services/seo/)
- [Підтримка і аудит](${SITE}/services/support/)
- [Домен і корпоративна пошта](${SITE}/services/domain-email/)
- [Кейси](${SITE}/cases/): proshpalery.com.ua, carlux.com.ua, esteticderm.lviv.ua
- [Про студію](${SITE}/about/)
- [Безкоштовна перевірка сайту](${SITE}/check/)
- [Блог](${SITE}/blog/)
- [English version](${SITE}/en/)

## Контакти
- Сайт: ${SITE}/contact/
- Email: ${EMAIL}
- Телефон: ${PHONE_H}
- Telegram: ${TG}
- Instagram: ${IG}
`);

console.log('Built', pages.length, 'pages:', pages.join(' '));
