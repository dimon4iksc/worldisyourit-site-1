// Спільний шаблон сторінок WORLD IS YOUR IT
export const SITE = 'https://worldisyourit.com';
export const EMAIL = 'info@worldisyourit.com';
export const PHONE = '+380965494301';
export const PHONE_H = '+38 096 549 43 01';
export const TG = 'https://t.me/Dmitropahay';
export const IG = 'https://instagram.com/worldisyourit';
export const UPDATED = '2026-12-03';

// ═══ ЦІНИ: гривні — основні, долари — довідково ═══
// Курс для перерахунку доларових цін у гривні. Змініть число і перезберіть сайт.
export const RATE = 46;
const nb = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const uah = usd => Math.ceil(usd * RATE / 100) * 100;          // $150 → 6 900
export const grn = n => nb(n) + ' грн';                          // 6 900 грн
export const pUsd = (usd, pre = 'від ') => `${pre}${grn(uah(usd))}`;  // «від 6 900 грн» з доларової ціни
export const aboutUsd = n => '≈ $' + Math.round(n / RATE / 5) * 5; // 6 500 грн → ≈ $155

export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
export const I = {
  bolt: svg('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
  dollar: svg('<line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>'),
  users: svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  monitor: svg('<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>'),
  shield: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>'),
  chat: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
  tg: svg('<path d="M21 3L3 10.5l6.5 2 2 6.5L21 3z"/>'),
  ig: svg('<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>'),
  phone: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.63 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/>'),
  mail: svg('<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>'),
  clock: svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
  send: svg('<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>'),
  arrow: svg('<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>'),
  plus: svg('<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>'),
  chev: svg('<polyline points="6 9 12 15 18 9"/>'),
  close: svg('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'),
  target: svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
  search: svg('<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>'),
  tool: svg('<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>'),
  globe: svg('<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
  code: svg('<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>'),
  refresh: svg('<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>'),
  pin: svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
  card: svg('<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>'),
};

export const ORG = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': SITE + '/#org',
  name: 'WORLD IS YOUR IT',
  url: SITE + '/',
  logo: SITE + '/assets/logo-mark.svg',
  image: SITE + '/assets/og.jpg',
  email: EMAIL,
  telephone: PHONE,
  description: 'Веб-студія зі Львова: сайти під ключ, Google Ads, SEO, підтримка, домени та корпоративна пошта. Запуск сайту від 3 днів, від 6 900 грн.',
  founder: { '@type': 'Person', name: 'Дмитро Пахай' },
  areaServed: 'UA',
  address: { '@type': 'PostalAddress', addressLocality: 'Львів', addressCountry: 'UA' },
  priceRange: '₴₴',
  currenciesAccepted: 'UAH, USD',
  paymentAccepted: 'Bank transfer',
  sameAs: [TG, IG],
};

export const SERVICES = [
  { slug: 'web-development', icon: 'code', t: 'Розробка сайтів', d: 'Лендінги, багатосторінкові й корпоративні сайти та інтернет-магазини під ключ. Запуск від 3 днів.', p: pUsd(150) },
  { slug: 'google-ads', icon: 'target', t: 'Реклама Google Ads і Google Карти', d: 'Реклама сайту в пошуку Google і просування профілю компанії на Google Картах. Пакети на 1, 3 і 6 місяців.', p: 'від ' + grn(4500) + '/міс' },
  { slug: 'redesign', icon: 'refresh', t: 'Редизайн і переїзд з WordPress', d: 'Переробимо застарілий або повільний сайт на сучасний, написаний кодом. Сайт — повністю ваша власність.', p: pUsd(150) },
  { slug: 'seo', icon: 'search', t: 'SEO-просування', d: 'Технічне SEO, швидкість, структура, Google Search Console і локальна видимість у пошуку.', p: 'базове — у кожному сайті' },
  { slug: 'support', icon: 'tool', t: 'Підтримка і доопрацювання', d: 'Моніторинг, правки, оновлення контенту, разові доопрацювання і безкоштовний аудит сайту.', p: pUsd(30) + '/міс' },
  { slug: 'domain-email', icon: 'mail', t: 'Домен і корпоративна пошта', d: 'Підбір домену, DNS, SSL і пошта на кшталт info@вашдомен.com, що не потрапляє в спам.', p: 'разова задача' },
];

// Англійська версія: ті самі послуги, ціни в доларах
export const EN_SERVICES = [
  { slug: 'web-development', icon: 'code', t: 'Web development', d: 'Landing pages, multi-page and corporate websites, online stores — turnkey. Launch in 3+ days.', p: 'from $150' },
  { slug: 'google-ads', icon: 'target', t: 'Google Ads & Google Maps', d: 'Search ads for your website and promotion of your business profile on Google Maps. 1, 3 and 6-month packages.', p: 'from ≈ $100/mo' },
  { slug: 'redesign', icon: 'refresh', t: 'Redesign & WordPress migration', d: 'We rebuild an outdated or slow website as a modern hand-coded one. The website is 100% your property.', p: 'from $150' },
  { slug: 'seo', icon: 'search', t: 'SEO', d: 'Technical SEO, speed, structure, Google Search Console and local search visibility.', p: 'basic SEO in every site' },
  { slug: 'support', icon: 'tool', t: 'Support & improvements', d: 'Monitoring, edits, content updates, one-off fixes and a free website audit.', p: 'from $30/mo' },
  { slug: 'domain-email', icon: 'mail', t: 'Domain & business email', d: 'Domain, DNS, SSL and email like info@yourdomain.com that doesn’t land in spam.', p: 'one-off task' },
];
const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';

const NAV = [
  ['services', '/services/', 'Послуги'],
  ['cases', '/cases/', 'Кейси'],
  ['about', '/about/', 'Про нас'],
  ['blog', '/blog/', 'Блог'],
  ['check', '/check/', 'Перевірка сайту'],
  ['contact', '/contact/', 'Контакти'],
];

function head({ title, desc, path, og, jsonld = [], lang = 'uk', alt, noindex }) {
  const url = SITE + path;
  const image = SITE + (og || '/assets/og.jpg');
  const ld = [ORG, ...jsonld].map(o => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n');
  const hreflang = alt ? `<link rel="alternate" hreflang="uk" href="${SITE}${alt.uk}">\n<link rel="alternate" hreflang="en" href="${SITE}${alt.en}">\n<link rel="alternate" hreflang="x-default" href="${SITE}${alt.uk}">` : '';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}<link rel="canonical" href="${url}">
${hreflang}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${path.startsWith('/blog/') && path !== '/blog/' ? 'article' : 'website'}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'uk_UA'}">
<meta property="og:site_name" content="WORLD IS YOUR IT">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#04050a">
${path === '/' ? '<meta name="msvalidate.01" content="6B2C75DA5A4085C03704179400C9DC91">' : ''}
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/css/site.css?v=${UPDATED}">
${ld}
</head>`;
}

function nav(active, lang) {
  if (lang === 'en') {
    return `<nav id="nav">
  <a href="/en/" id="nav-logo"><img src="/assets/logo-mark.svg" class="brand-mark" width="34" height="34" alt=""><span class="brand-w">WORLD IS YOUR <b>IT</b></span></a>
  <ul id="nav-links">
    <li class="has-dd"><a href="#services" class="nav-a">Services</a><button class="dd-btn" type="button" aria-label="Show services" aria-expanded="false" aria-controls="dd-svc" onclick="toggleDd(this)">${CHEV}</button>
      <div class="dd" id="dd-svc"><div class="dd-in">${EN_SERVICES.map(s => `<a href="#s-${s.slug}" class="dd-i"><span class="dd-ico">${I[s.icon] || ''}</span><span><b>${s.t}</b><small>${s.p}</small></span></a>`).join('')}<a href="#pricing" class="dd-all">All prices →</a></div></div></li>
    <li><a href="#pricing" class="nav-a">Pricing</a></li>
    <li><a href="#cases" class="nav-a">Cases</a></li>
    <li><a href="#process" class="nav-a">Process</a></li>
    <li><a href="#faq" class="nav-a">FAQ</a></li>
    <li><a href="#contact" class="nav-a">Contact</a></li>
    <li><a href="/" class="nav-lang" hreflang="uk" lang="uk">UA</a></li>
  </ul>
  <a href="#contact" id="nav-btn" class="mag">Start a project →</a>
  <button id="hbg" onclick="toggleMob()" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
</nav>
<div id="mmenu">
  <div class="mm-row"><a href="#services" onclick="toggleMob()">Services</a><button class="mm-tg" type="button" aria-label="Show services" aria-expanded="false" aria-controls="mm-svc" onclick="toggleMmSub(this)">${CHEV}</button></div><div class="mm-subs" id="mm-svc"><div>${EN_SERVICES.map(s => `<a class="mm-sub" href="#s-${s.slug}" onclick="toggleMob()">${s.t}</a>`).join('')}</div></div>
  <a href="#pricing" onclick="toggleMob()">Pricing</a>
  <a href="#cases" onclick="toggleMob()">Cases</a>
  <a href="#process" onclick="toggleMob()">Process</a>
  <a href="#faq" onclick="toggleMob()">FAQ</a>
  <a href="#contact" onclick="toggleMob()">Contact</a>
  <a href="/" lang="uk">Українською</a>
  <a href="#contact" class="mm-cta" onclick="toggleMob()">Start a project →</a>
</div>`;
  }
  const chev = CHEV;
  const ddItems = SERVICES.map(s => `<a href="/services/${s.slug}/" class="dd-i"><span class="dd-ico">${I[s.icon] || ''}</span><span><b>${s.t}</b><small>${s.p}</small></span></a>`).join('');
  const links = NAV.map(([k, h, t]) => {
    const a = `<a href="${h}" class="nav-a${k === active ? ' active' : ''}"${k === active ? ' aria-current="page"' : ''}>${t}</a>`;
    if (k !== 'services') return `<li>${a}</li>`;
    return `<li class="has-dd">${a}<button class="dd-btn" type="button" aria-label="Показати послуги" aria-expanded="false" aria-controls="dd-svc" onclick="toggleDd(this)">${chev}</button>
      <div class="dd" id="dd-svc"><div class="dd-in">${ddItems}<a href="/services/" class="dd-all">Усі послуги та ціни →</a></div></div></li>`;
  }).join('\n    ');
  const mm = NAV.map(([k, h, t]) => k !== 'services' ? `<a href="${h}">${t}</a>` :
    `<div class="mm-row"><a href="${h}">${t}</a><button class="mm-tg" type="button" aria-label="Показати послуги" aria-expanded="false" aria-controls="mm-svc" onclick="toggleMmSub(this)">${chev}</button></div><div class="mm-subs" id="mm-svc"><div>` + SERVICES.map(s => `<a class="mm-sub" href="/services/${s.slug}/">${s.t}</a>`).join('') + '</div></div>').join('\n  ');
  return `<nav id="nav">
  <a href="/" id="nav-logo"><img src="/assets/logo-mark.svg" class="brand-mark" width="34" height="34" alt=""><span class="brand-w">WORLD IS YOUR <b>IT</b></span></a>
  <ul id="nav-links">
    ${links}
    <li><a href="/en/" class="nav-lang" hreflang="en" lang="en">EN</a></li>
  </ul>
  <a href="/contact/" id="nav-btn" class="mag">Запустити проєкт →</a>
  <button id="hbg" onclick="toggleMob()" aria-label="Меню" aria-expanded="false"><span></span><span></span><span></span></button>
</nav>
<div id="mmenu">
  ${mm}
  <a href="/en/" lang="en">English</a>
  <a href="/contact/" class="mm-cta">Запустити проєкт →</a>
</div>`;
}

function footer(lang) {
  if (lang === 'en') {
    return `<footer>
  <div class="ft-bg">WORLD IS YOUR IT</div>
  <div class="ft-top v3">
    <div>
      <div class="ft-logo-wrap"><img src="/assets/logo-mark.svg" class="brand-mark" width="38" height="38" alt=""><div class="ft-brand-n brand-w">WORLD IS YOUR <b>IT</b></div></div>
      <div class="ft-brand-d">Web studio from Lviv, Ukraine. Websites, ads and SEO for businesses — online, worldwide.</div>
      <div class="ft-contact-mini">
        <a href="${TG}" target="_blank" rel="noopener">Telegram: @Dmitropahay</a>
        <a href="tel:${PHONE}">${PHONE_H}</a>
        <a href="mailto:${EMAIL}">${EMAIL}</a>
      </div>
    </div>
    <div>
      <div class="ft-col-t">Services</div>
      <ul class="ft-links">${EN_SERVICES.map(s => `<li><a href="#s-${s.slug}">${s.t}</a></li>`).join('')}</ul>
    </div>
    <div>
      <div class="ft-col-t">Company</div>
      <ul class="ft-links"><li><a href="#pricing">Pricing</a></li><li><a href="#cases">Cases</a></li><li><a href="#process">Process</a></li><li><a href="#faq">FAQ</a></li><li><a href="#contact">Contact</a></li><li><a href="/" lang="uk">Українська</a></li></ul>
    </div>
    <div>
      <div class="ft-col-t">Contact</div>
      <ul class="ft-links"><li><a href="${TG}" target="_blank" rel="noopener">Telegram</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="mailto:${EMAIL}">Email</a></li><li><a href="tel:${PHONE}">Phone</a></li></ul>
    </div>
  </div>
  <div class="ft-bot">
    <div class="ft-copy">© 2026 WORLD IS YOUR IT · Lviv, Ukraine · Worldwide online</div>
    <div class="ft-legal"><a href="/privacy/">Privacy policy (UA)</a><a href="#" onclick="cookieSettings();return false">Cookie settings</a></div>
  </div>
</footer>`;
  }
  return `<footer>
  <div class="ft-bg">WORLD IS YOUR IT</div>
  <div class="ft-top v3">
    <div>
      <div class="ft-logo-wrap"><img src="/assets/logo-mark.svg" class="brand-mark" width="38" height="38" alt=""><div class="ft-brand-n brand-w">WORLD IS YOUR <b>IT</b></div></div>
      <div class="ft-brand-d">Веб-студія зі Львова. Сайти, реклама та SEO для бізнесу по всій Україні.</div>
      <div class="ft-contact-mini">
        <a href="${TG}" target="_blank" rel="noopener">Telegram: @Dmitropahay</a>
        <a href="tel:${PHONE}">${PHONE_H}</a>
        <a href="mailto:${EMAIL}">${EMAIL}</a>
      </div>
    </div>
    <div>
      <div class="ft-col-t">Послуги</div>
      <ul class="ft-links">${SERVICES.map(s => `<li><a href="/services/${s.slug}/">${s.t}</a></li>`).join('')}</ul>
    </div>
    <div>
      <div class="ft-col-t">Компанія</div>
      <ul class="ft-links"><li><a href="/about/">Про нас</a></li><li><a href="/cases/">Кейси</a></li><li><a href="/blog/">Блог</a></li><li><a href="/check/">Перевірка сайту</a></li><li><a href="/contact/">Контакти</a></li><li><a href="/en/" lang="en">English</a></li></ul>
    </div>
    <div>
      <div class="ft-col-t">Зв'язок</div>
      <ul class="ft-links"><li><a href="${TG}" target="_blank" rel="noopener">Telegram</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram</a></li><li><a href="mailto:${EMAIL}">Email</a></li><li><a href="tel:${PHONE}">Телефон</a></li></ul>
    </div>
  </div>
  <div class="ft-bot">
    <div class="ft-copy">© 2026 WORLD IS YOUR IT · Львів · Вся Україна</div>
    <div class="ft-legal"><a href="/privacy/">Політика конфіденційності</a><a href="#" onclick="cookieSettings();return false">Налаштування cookie</a></div>
  </div>
</footer>`;
}

function modal(en) {
  const opts = (id, list) => `<select id="${id}" oninput="calcModal()">${list.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`;
  return `<div id="mol" onclick="closeModalOut(event)" role="dialog" aria-modal="true" aria-label="${en ? 'Cost calculator' : 'Калькулятор вартості'}">
  <div id="mb">
    <button class="mcl" onclick="closeModal()" aria-label="${en ? 'Close' : 'Закрити'}">${I.close}</button>
    <div class="mt">${en ? 'Calculate the cost' : 'Розрахувати вартість'}</div>
    <div class="ms">${en ? 'Choose the options and get an estimated price instantly.' : 'Оберіть параметри — і отримайте орієнтовну ціну миттєво.'}</div>
    <div id="m-calc"></div>
  </div>
</div>`;
}

export function crumbs(list) {
  // list: [[name, path], ...] — останній елемент без посилання
  const html = `<nav class="crumbs" aria-label="Хлібні крихти">` + list.map(([n, p], i) => i === list.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${p}">${n}</a><span class="sep">/</span>`).join('') + `</nav>`;
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + p })) };
  return { html, ld };
}

export function render({ title, desc, path, og, jsonld, active, body, home = false, lang = 'uk', alt, noindex }) {
  const pre = home ? `<div id="pl"><div id="pl-logo"><img src="/assets/logo-mark.svg" class="pl-mark" width="96" height="96" alt="">WORLD IS YOUR <b>IT</b><span>${lang === 'en' ? 'The world is your IT' : 'Світ — твоє IT'}</span></div><div id="pl-track"><div id="pl-fill"></div></div><div id="pl-pct">0%</div></div>\n` : '';
  const cookie = lang === 'en'
    ? `<div id="cookie" role="dialog" aria-label="Cookies"><p>We use analytics cookies (Google Analytics) only with your consent. <a href="/privacy/">Privacy policy</a></p><div class="cb"><button class="ok" onclick="cookieChoice(true)">Accept</button><button onclick="cookieChoice(false)">Decline</button></div></div>`
    : `<div id="cookie" role="dialog" aria-label="Cookie"><p>Ми використовуємо аналітичні cookie (Google Analytics) лише з вашої згоди — щоб розуміти, які сторінки корисні. <a href="/privacy/">Детальніше</a></p><div class="cb"><button class="ok" onclick="cookieChoice(true)">Погоджуюсь</button><button onclick="cookieChoice(false)">Відхилити</button></div></div>`;
  return `${head({ title, desc, path, og, jsonld, lang, alt, noindex })}
<body>
<div id="sp"></div>${pre}<a class="sticky-tg" href="${TG}" target="_blank" rel="noopener">✈ ${lang === 'en' ? 'Message on Telegram' : 'Написати в Telegram'}</a>
<div id="toast" role="status" aria-live="polite"></div>
${nav(active, lang)}
<main>
${home ? '' : '<div class="page-top"></div>'}
${body}
</main>
${footer(lang)}
${modal(lang === 'en') + `<button id="fcta" onclick="openModal()">⚡ ${lang === 'en' ? 'Calculate the cost' : 'Розрахувати вартість'}</button>`}
${cookie}
<script src="/assets/js/site.js?v=${UPDATED}" defer></script>
</body>
</html>
`;
}

// ═══ ПОВТОРЮВАНІ БЛОКИ ═══
export const ey = t => `<div class="ey">${t}</div>`;

export function faqHTML(list) {
  return `<div class="faq">${list.map(f => `<div class="faq-item"><button class="faq-q" onclick="toggleFaq(this)" aria-expanded="false"><span>${f.q}</span><span class="faq-arr">${I.chev}</span></button><div class="faq-a"><p>${f.a}</p></div></div>`).join('')}</div>`;
}
export function faqLD(list) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') } })) };
}

export function ctaBand(t = 'Обговоримо ваш проєкт?', d = 'Опишіть задачу у двох реченнях — відповімо протягом години з ідеями, строками і ціною.') {
  return `<section class="sec" style="padding-top:0"><div class="cta-band rv">
  <div><h2>${t}</h2><p>${d}</p></div>
  <div class="hbtns"><a href="/contact/" class="btn-p mag">${I.send.replace('<svg', '<svg width="16" height="16"')}Залишити заявку</a><a href="${TG}" target="_blank" rel="noopener" class="btn-s">Telegram</a></div>
</div></section>`;
}

export function quickForm(src = 'головна', title = 'Залиште заявку прямо зараз') {
  return `<section class="sec" style="padding-top:0" id="form">
  ${ey('Старт')}
  <h2 class="st rv">${title}</h2>
  <p class="ss rv">Відповідаємо протягом 1 години. Без складних ТЗ — просто опишіть свій бізнес.</p>
  <div class="qf rv">
    <div class="urgency-bar">${I.clock.replace('<svg', '<svg width="15" height="15"')}Відповідаємо в <strong>Telegram</strong> або на <strong>${EMAIL}</strong> протягом 1 години</div>
    <div class="fr">
      <div class="ff"><label for="h-name">Ваше ім'я</label><input type="text" id="h-name" placeholder="Олена" autocomplete="name"></div>
      <div class="ff"><label for="h-ct">Telegram, телефон або email</label><input type="text" id="h-ct" placeholder="@username"></div>
    </div>
    <div class="fr">
      <div class="ff"><label for="h-niche">Ніша / бізнес</label><input type="text" id="h-niche" placeholder="Студія манікюру, Юрист, Доставка…"></div>
      <div class="ff"><label for="h-bud">Бюджет</label><select id="h-bud"><option value="">Оберіть</option><option>До 10 000 грн</option><option>10 000 – 20 000 грн</option><option>20 000 – 30 000 грн</option><option>Понад 30 000 грн</option><option>Реклама / Google Карти</option><option>Поки не визначився</option></select></div>
    </div>
    <div class="fr"><div class="ff full"><label for="h-goal">Задача</label><textarea id="h-goal" placeholder="Хочу сайт / рекламу / SEO, щоб люди залишали заявки, телефонували, купували онлайн…"></textarea></div></div>
    <button class="btn-sub mag" data-src="${src}" onclick="submitQ(this)">${I.send}Відправити заявку</button>
    <p style="font-size:.72rem;color:var(--t3);margin-top:13px;line-height:1.5">Натискаючи кнопку, ви погоджуєтесь з <a href="/privacy/" style="color:var(--t2)">політикою конфіденційності</a>. Ми не розсилаємо спам.</p>
  </div>
</section>`;
}
