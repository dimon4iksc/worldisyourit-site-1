import { I, ey } from './layout.mjs';

// ═══ КЕЙСИ ═══
// Цифри результатів не вигадуємо: додайте реальні, коли клієнт погодить.
export const CASES = [
  {
    slug: 'proshpalery', name: 'ProShpalery', niche: 'Магазин шпалер', url: 'https://proshpalery.com.ua/',
    img: '/assets/clients/proshpalery-og.jpg', cover: true, bg: 'linear-gradient(135deg,#1a1608,#2a220c)',
    short: 'Лендінг під ключ: односторінковий сайт, базове SEO, домен і безкоштовний хостинг.',
    tags: ['Лендінг', 'SEO', 'GitHub Pages', 'Домен'],
    task: 'Магазину шпалер потрібна була власна сторінка в інтернеті — швидко, без щомісячних витрат на хостинг і без технічних знань з боку власника.',
    solution: ['Односторінковий сайт з каталогом напрямків і формою заявки', 'Базове SEO: мета-теги, заголовки, швидке завантаження', 'Підбір і реєстрація домену proshpalery.com.ua', 'Розміщення на GitHub Pages — без оплати за хостинг'],
    result: ['Сайт запущено за 5 днів', 'Власний домен і HTTPS', 'Нуль гривень на місяць за хостинг'],
  },
  {
    slug: 'carlux', name: 'CarLux Detailing', niche: 'Детейлінг-студія', url: 'https://www.carlux.com.ua/',
    img: '/assets/clients/carlux-logo-hero.png', cover: false, bg: 'radial-gradient(circle at 50% 40%,#0f1a33,#05070d 70%)',
    short: 'Редизайн існуючого сайту без втрати SEO-позицій, Telegram-бот для заявок і Google Analytics.',
    tags: ['Редизайн', 'Telegram-бот', 'Google Analytics', 'SEO', 'Швидкість'],
    task: 'Старий сайт виглядав застаріло й повільно працював, заявки з форми легко губилися, а власник не бачив, звідки приходять клієнти.',
    solution: ['Новий дизайн під преміальний сегмент детейлінгу', 'Перенесення без втрати сторінок і SEO-позицій', 'Оптимізація швидкості завантаження', 'Telegram-бот: кожна заявка з сайту миттєво приходить у месенджер', 'Підключення Google Analytics'],
    result: ['Жодна заявка не губиться — все приходить у Telegram', 'Видно джерела трафіку та поведінку відвідувачів', 'Сайт піднявся вище в пошуку'],
  },
  {
    slug: 'esteticderm', name: 'EsteticDerm', niche: 'Косметологічний центр, Львів', url: 'https://esteticderm.lviv.ua/',
    img: '/assets/clients/esteticderm-og.jpg', cover: true, bg: 'linear-gradient(135deg,#1a120c,#2a1d14)',
    short: 'Переїзд зі старого WordPress на новий сайт без втрати позицій, редизайн, Telegram-бот і реклама Google Ads.',
    tags: ['WordPress → новий сайт', 'Редизайн', 'Telegram-бот', 'SEO', 'Google Ads'],
    task: 'Сайт на WordPress був повільним і застарілим. Центру потрібен був сучасний сайт без втрати позицій у Google, а потім — стабільний потік звернень з реклами.',
    solution: ['Новий сайт і перенесення контенту зі збереженням адрес сторінок', 'Редизайн і оптимізація швидкості', 'Telegram-бот для заявок', 'Пошукова кампанія Google Ads тільки за послугами з брифу клієнта: фразова відповідність, мінус-слова, ліміт ціни кліку і денний бюджет'],
    result: ['Переїзд без втрати позицій у Google', 'Сайт піднявся вище в пошуку', 'Реклама показується лише за цільовими запитами — бюджет не витрачається на нерелевантні'],
  },
];

export function caseCard(c) {
  const img = c.cover
    ? `<img class="shot" src="${c.img}" alt="Сайт ${c.name}" loading="lazy">`
    : `<img src="${c.img}" alt="Логотип ${c.name}" loading="lazy" style="position:relative;z-index:2;max-width:78%;max-height:70%">`;
  return `<a class="case-card rv" href="/cases/#${c.slug}" style="text-decoration:none;color:inherit;display:block">
    <div class="case-preview" style="background:${c.bg}">${img}
      <div class="site-label"><span style="font-size:.72rem;font-weight:600;color:var(--accent2);letter-spacing:.04em">${c.url.replace(/https?:\/\//, '').replace(/\/$/, '')}</span><div class="live-dot" title="Живий сайт"></div></div>
    </div>
    <div class="case-info"><div class="case-niche">${c.niche}</div><div class="case-name">${c.name}</div><div class="case-desc">${c.short}</div></div>
    <div class="case-tags">${c.tags.map(t => `<span class="ctag">${t}</span>`).join('')}</div>
  </a>`;
}

export function caseFull(c) {
  const img = c.cover ? `<img class="cover" src="${c.img}" alt="Сайт ${c.name}" loading="lazy">` : `<img src="${c.img}" alt="Логотип ${c.name}" loading="lazy">`;
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  return `<article class="case-full rv" id="${c.slug}">
  <div class="cf-img" style="background:${c.bg}">${img}</div>
  <div class="cf-body">
    <div class="case-niche">${c.niche}</div>
    <h2>${c.name}</h2>
    <a class="cf-link" href="${c.url}" target="_blank" rel="noopener">${c.url.replace(/https?:\/\//, '').replace(/\/$/, '')} ↗</a>
    <dl class="cf-rows">
      <div class="cf-row"><dt>Завдання</dt><dd>${c.task}</dd></div>
      <div class="cf-row"><dt>Рішення</dt><dd>${li(c.solution)}</dd></div>
      <div class="cf-row"><dt>Результат</dt><dd>${li(c.result)}</dd></div>
    </dl>
    <div class="case-tags">${c.tags.map(t => `<span class="ctag">${t}</span>`).join('')}</div>
  </div>
</article>`;
}

// ═══ ЛОГОТИПИ КЛІЄНТІВ ═══
export function logosStrip(title = 'Нам довіряють') {
  return `<section class="sec" style="padding-bottom:0">
  ${ey(title)}
  <div class="logos">
    <a class="logo-card rv" href="https://esteticderm.lviv.ua/" target="_blank" rel="noopener" aria-label="EsteticDerm">
      <img src="/assets/clients/esteticderm-icon.png" alt="" style="max-height:60px"><span class="lw"><b style="color:#e6c8a8">EsteticDerm</b><small>Косметологічний центр · Львів</small></span>
    </a>
    <a class="logo-card rv" data-delay="80" href="https://www.carlux.com.ua/" target="_blank" rel="noopener" aria-label="CarLux Detailing">
      <img src="/assets/clients/carlux-logo-hero.png" alt="CarLux Detailing" style="max-height:58px">
    </a>
    <a class="logo-card rv" data-delay="160" href="https://proshpalery.com.ua/" target="_blank" rel="noopener" aria-label="ProShpalery">
      <img class="icon-sq" src="/assets/clients/proshpalery-icon.png" alt=""><span class="ld-text">PRO <span>ШПАЛЕРИ</span></span>
    </a>
  </div>
</section>`;
}

// ═══ ГАРАНТІЇ (ЧЕРНЕТКА — потребує погодження) ═══
export const GUARANTEES = [
  { t: 'Фіксована ціна', d: 'Вартість і склад робіт фіксуємо письмово (в Telegram або email) до старту. Ціна не змінюється, якщо ви самі не розширюєте обсяг.' },
  { t: 'Оплата поетапно', d: 'Передоплата 50% — на старті, решта 50% — після того, як ви прийняли готовий сайт. Ви не платите все наперед.' },
  { t: 'Строки в договорі', d: 'Дату запуску узгоджуємо до старту. Якщо зриваємо її з нашої вини — даємо знижку 5% за кожен день затримки (до 25%).' },
  { t: '2 кола правок дизайну', d: 'На етапі дизайну — до двох повних кіл правок без доплат. Дрібні текстові правки — без обмежень до запуску.' },
  { t: '30 днів технічної гарантії', d: 'Протягом місяця після запуску безкоштовно виправляємо будь-які технічні помилки, що виникли з нашої вини.' },
  { t: 'Сайт повністю ваш', d: 'Домен, хостинг, код, Google Analytics і рекламний кабінет оформлюються на вас. Передаємо всі доступи — жодної «прив\'язки» до студії.' },
];
export function guaranteesGrid(list = GUARANTEES) {
  return `<div class="guar">${list.map((g, i) => `<div class="g-card rv" data-delay="${(i % 3) * 80}"><div class="g-ico">✓</div><div class="g-t">${g.t}</div><div class="g-d">${g.d}</div></div>`).join('')}</div>`;
}

// ═══ FAQ ═══
export const FAQS = [
  { q: 'Скільки часу займає розробка сайту?', a: 'Лендінг — зазвичай 3–5 робочих днів. Багатосторінковий сайт — 5–14 днів. Корпоративний сайт — від 10 днів, інтернет-магазин — від 14 до 30 днів, залежно від кількості товарів, адмін-панелі та інтеграцій.' },
  { q: 'Що потрібно надати для старту?', a: 'Лише короткий опис бізнесу, нішу та ціль сайту. Складати технічне завдання не потрібно — ми поставимо всі питання самі й запропонуємо рішення.' },
  { q: 'Чи є прихована доплата після погодження ціни?', a: 'Ні. Ціна, яку ми називаємо після бриф-дзвінка, фінальна. Доплата можлива лише якщо ви самі попросите додати те, що не обговорювалось раніше.' },
  { q: 'Як відбувається оплата?', a: '50% передоплати на старті і 50% після того, як ви прийняли готовий сайт. Ціни — у гривнях, оплата на рахунок. Для підтримки — щомісячна оплата, пакети Google Ads і Google Карт на 3 або 6 місяців — одразу за період.' },
  { q: 'Чи займаєтесь хостингом, доменом і поштою?', a: 'Так. Допомагаємо з вибором і реєстрацією домену, підключенням хостингу та корпоративною поштою на домені (наприклад, info@вашдомен.com). Домен оплачується окремо, напряму реєстратору (зазвичай 500–1000 грн/рік). Хостинг — за домовленістю: для багатьох сайтів він може бути безкоштовним, як у proshpalery.com.ua.' },
  { q: 'Чи буде сайт адаптований під мобільні?', a: "Обов'язково. Всі сайти тестуємо на телефонах, планшетах і великих моніторах. Мобільна адаптація — базова вимога, не опція." },
  { q: 'Чи є підтримка після запуску?', a: 'Так. 30 днів технічної гарантії — безкоштовно. Далі — щомісячна підтримка від 1 400 грн/міс або разові доопрацювання за обсягом. Аудит сайту — безкоштовно. Детальніше — на сторінці <a href="/services/support/">Підтримка</a>.' },
  { q: 'Чи налаштовуєте рекламу Google Ads?', a: 'Так. Збираємо ключові слова під ваші послуги, додаємо мінус-слова, ставимо ліміти ціни кліку та денного бюджету і стежимо за витратами. Пакети — від 6 500 грн/міс (сайт + Google Карти) або від 4 500 грн/міс (тільки Google Карти). Детальніше — на сторінці <a href="/services/google-ads/">Google Ads</a>.' },
  { q: 'Чи підключаєте Telegram-бот для заявок?', a: 'Так. У пакетах від «Багатосторінкового» і вище (для лендінгу — як опція): коли клієнт заповнює форму на сайті, заявка миттєво приходить вам у Telegram.' },
];

// ═══ ВІДГУКИ ═══
export const REVIEWS = [
  { t: 'Зробили лендінг для магазину шпалер за 5 днів. Дмитро сам допоміг з доменом і хостингом — нічого не треба було розуміти самому. Сайт вже є і виглядає на рівні.', n: 'ProShpalery', b: 'proshpalery.com.ua', a: 'P' },
  { t: 'Переробили наш старий сайт — став сучасним, швидким. Підключили Telegram-бот і Analytics. Тепер бачимо, звідки приходять клієнти, і не втрачаємо жодної заявки.', n: 'CarLux Detailing', b: 'carlux.com.ua', a: 'C' },
  { t: 'Був старий сайт на WordPress — повільний і застарілий. Перенесли на новий без втрати позицій у Google і підняли нас вище в пошуку. Дуже задоволені.', n: 'EsteticDerm', b: 'esteticderm.lviv.ua', a: 'E' },
];
export function reviewsGrid() {
  return `<div class="reviews-grid">${REVIEWS.map((r, i) => `<div class="rv-card rv" data-delay="${i * 80}"><div class="stars">${'<span class="star">★</span>'.repeat(5)}</div><div class="rv-text">${r.t}</div><div class="rv-author"><div class="rv-ava">${r.a}</div><div><div class="rv-name">${r.n}</div><div class="rv-biz">${r.b}</div></div></div></div>`).join('')}</div>`;
}

export const svcIcon = k => `<div class="bc-ico">${I[k]}</div>`;
