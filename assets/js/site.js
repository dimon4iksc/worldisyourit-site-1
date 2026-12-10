/* WORLD IS YOUR IT — спільний скрипт сайту.
   Налаштування — в об'єкті WIY нижче (телефон, соцмережі, бот для заявок, аналітика). */
window.WIY = {
  // Cloudflare Worker → Telegram-бот. Приймає {source, fields, page, t} і пересилає заявку вам у Telegram.
  LEAD_ENDPOINT: 'https://wiy-leads.pahajdmitro.workers.dev/',
  // World CRM: після розгортання вставте адресу, напр. 'https://world-crm.pahajdmitro.workers.dev/api/lead'.
  // CRM зберігає заявку і сама надсилає її в Telegram; якщо CRM недоступна — спрацює старий бот вище.
  CRM_ENDPOINT: 'https://world-crm.pahajdmitro.workers.dev/api/lead',
  TG_USER: 'Dmitropahay',
  PHONE: '+380965494301',
  PHONE_TXT: '+38 096 549 43 01',
  EMAIL: 'info@worldisyourit.com',
  INSTAGRAM: 'https://instagram.com/worldisyourit',
  TIKTOK: 'https://www.tiktok.com/@worldisyourit',
  GTM_ID: 'GTM-5XG8JN3X'
};
(function () {
  var W = window.WIY;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(pointer:fine)').matches;
  /* На localhost заявки НЕ відправляються в бота (щоб тести не потрапляли вам у Telegram) */
  var TEST = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === 'file:';

  /* ═══ Toast ═══ */
  var tEl;
  W.toast = function (msg) {
    if (!tEl) { tEl = document.createElement('div'); tEl.className = 'toast'; tEl.setAttribute('role', 'status'); document.body.appendChild(tEl); }
    tEl.textContent = msg; tEl.classList.add('on');
    clearTimeout(tEl._t); tEl._t = setTimeout(function () { tEl.classList.remove('on'); }, 4200);
  };

  /* ═══ Аналітика (тільки після згоди) ═══ */
  W.track = function (ev, p) { if (window._wiyGtm && window.gtag) gtag('event', ev, p || {}); };
  function loadGA() {
    if (!W.GTM_ID || window._wiyGtm) return; window._wiyGtm = true;
    window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + W.GTM_ID; document.head.appendChild(s);
  }
  function cookies() {
    var c = localStorage.getItem('wiy_consent');
    if (c === 'yes') return loadGA(); if (c === 'no') return;
    var b = $('#cookie'); if (b) b.classList.add('show');
  }
  W.cookieChoice = function (ok) { localStorage.setItem('wiy_consent', ok ? 'yes' : 'no'); $('#cookie').classList.remove('show'); if (ok) loadGA(); };
  W.cookieSettings = function () { localStorage.removeItem('wiy_consent'); cookies(); };

  /* ═══ Відправка заявки / ТЗ у Telegram через бота ═══
     Повертає Promise<boolean>. Якщо бот недоступний — відкриває Telegram з готовим текстом. */
  W.sendLead = function (source, fields) {
    var clean = {}; Object.keys(fields).forEach(function (k) { var v = fields[k]; if (v != null && String(v).trim() !== '') clean[k] = String(v).trim(); });
    var body = { source: source, fields: clean, page: location.href, t: Math.round(performance.now()) };
    W.track('generate_lead', { form: source });
    var post = function (url) { return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) { return r.ok; }).catch(function () { return false; }); };
    var crm = W.CRM_ENDPOINT || (TEST && localStorage.getItem('wiy_dev_crm')) || '';
    if (TEST) {
      // локально заявка може піти лише в локальну тестову CRM (localhost), але ніколи — в бота
      if (/^http:\/\/(localhost|127\.0\.0\.1)/.test(crm)) return post(crm);
      console.info('[WIY test] заявка НЕ відправлена (localhost):', body); return new Promise(function (r) { setTimeout(function () { r(true); }, 600); });
    }
    return (crm ? post(crm) : Promise.resolve(false))
      .then(function (ok) { return ok || post(W.LEAD_ENDPOINT); })
      .then(function (ok) {
        if (ok) return true;
        var txt = 'Заявка з сайту (' + source + '):\n' + Object.keys(clean).map(function (k) { return k + ': ' + clean[k]; }).join('\n');
        W.toast('Відкриваємо Telegram — натисніть «Надіслати», і заявка в нас.');
        setTimeout(function () { window.open('https://t.me/' + W.TG_USER + '?text=' + encodeURIComponent(txt.slice(0, 3500)), '_blank', 'noopener'); }, 900);
        return false;
      });
  };

  /* Швидкі форми: <form data-quick="джерело"> з полями name="…" data-label="…" */
  function quickForms() {
    $$('form[data-quick]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var fields = {}, bad = false;
        $$('[data-label]', f).forEach(function (i) {
          var v = i.value.trim(); i.classList.remove('err');
          if (i.required && v.length < 2) { i.classList.add('err'); bad = true; }
          fields[i.dataset.label] = v;
        });
        if (bad) return W.toast("Будь ласка, вкажіть ім'я та контакт.");
        var b = $('button[type=submit]', f), html = b.innerHTML; b.disabled = true; b.textContent = 'Відправляємо…';
        W.sendLead(f.dataset.quick, fields).then(function (ok) {
          b.disabled = false; b.innerHTML = html;
          if (ok) { f.reset(); W.toast('✅ Дякуємо! Заявку отримано — відповімо протягом години.'); }
        });
      });
    });
  }

  /* ═══ Шапка (завжди на місці), меню, прогрес ═══ */
  function header() {
    var hd = $('#hd'), pg = $('#prog'), mb = $('#mbar'), tb = $('#topb'), fin = $('.fin');
    function onS() {
      var y = scrollY; if (hd) hd.classList.toggle('sc', y > 30);
      if (pg) pg.style.width = (y / Math.max(1, document.documentElement.scrollHeight - innerHeight) * 100) + '%';
      var near = fin && fin.getBoundingClientRect().top < innerHeight * .8;
      if (mb) mb.classList.toggle('on', y > innerHeight * .6 && !near);
      if (tb) tb.classList.toggle('on', y > 1400);
    }
    addEventListener('scroll', onS, { passive: true }); onS();
    var mob = $('#mob');
    $$('[data-menu]').forEach(function (b) { b.addEventListener('click', function () { mob.classList.add('on'); document.body.style.overflow = 'hidden'; }); });
    $$('[data-menu-x], #mob a').forEach(function (b) { b.addEventListener('click', function () { mob.classList.remove('on'); document.body.style.overflow = ''; }); });
    if (tb) tb.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ═══ Анімації ═══ */
  function reveal() {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    $$('.rv').forEach(function (e) { if (e.getBoundingClientRect().top < innerHeight) e.classList.add('in'); else io.observe(e); });
  }
  function fx() {
    if (!fine || still) return;
    var g = $('#glow'); if (g) addEventListener('mousemove', function (e) { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; }, { passive: true });
    $$('.mag').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .18 + 'px,' + (e.clientY - r.top - r.height / 2) * .28 + 'px)'; });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
    $$('.tilt').forEach(function (c) {
      c.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%'); c.style.transform = 'rotateY(' + (x - .5) * 7 + 'deg) rotateX(' + (.5 - y) * 7 + 'deg) translateY(-4px)'; });
      c.addEventListener('mouseleave', function () { c.style.transform = ''; });
    });
  }
  function stars() {
    var a = $('#st1'), b = $('#st2'); if (!a || still) return;
    addEventListener('scroll', function () { var y = scrollY; if (y < innerHeight * 1.2) { a.style.transform = 'translateY(' + y * .25 + 'px)'; b.style.transform = 'translateY(' + y * .12 + 'px)'; } }, { passive: true });
  }
  function rotWords() {
    var rw = $$('#rot>span'); if (!rw.length || still) return; var i = 0;
    setInterval(function () { rw[i].classList.remove('on'); rw[i].classList.add('out'); var p = i; setTimeout(function () { rw[p].classList.remove('out'); }, 700); i = (i + 1) % rw.length; rw[i].classList.add('on'); }, 2600);
  }
  function satellites() {
    var box = $('.sat'), pw = $('#pw'); if (!box) return;
    var items = JSON.parse(box.dataset.items || '[]'), cs = [];
    items.forEach(function (s) { var d = document.createElement('div'); d.innerHTML = '<a class="c" href="' + s[2] + '"><i>' + s[0] + '</i>' + s[1] + '</a>'; box.appendChild(d); cs.push(d.firstChild); });
    var R = 0; function setR() { R = pw.offsetWidth * (innerWidth < 760 ? .4 : .5); } setR(); addEventListener('resize', setR);
    var a = 0, vis = true; new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(pw);
    (function sp() {
      if (vis) { a += still ? 0 : .0011; cs.forEach(function (c, i) { var t = a + i / cs.length * Math.PI * 2 + .35; c.style.transform = 'translate(-50%,-50%) translate(' + Math.cos(t) * R + 'px,' + Math.sin(t) * R * .9 + 'px)'; }); }
      requestAnimationFrame(sp);
    })();
  }
  function buildStory() {
    var br = $('#br'); if (!br) return; var dots = $$('#dots i');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; var s = +e.target.dataset.s; $$('.steps .st').forEach(function (x) { x.classList.toggle('on', x === e.target); }); br.className = 'br' + (s >= 2 ? ' s2' : '') + (s >= 3 ? ' s3' : '') + (s === 4 ? ' s4' : ''); dots.forEach(function (d, i) { d.classList.toggle('on', i === s - 1); }); }); }, { rootMargin: '-45% 0px -45% 0px' });
    $$('.steps .st').forEach(function (s) { io.observe(s); });
  }
  function counters() {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
      if (!e.isIntersecting) return; io.unobserve(e.target); var el = e.target, to = +el.dataset.to, t0 = performance.now();
      (function f(t) { var k = Math.min(1, (t - t0) / 1600), v = Math.round(to * (1 - Math.pow(1 - k, 3))); el.textContent = v >= 1000 ? v.toLocaleString('uk-UA').replace(/\s|,/g, ' ') : v; if (k < 1) requestAnimationFrame(f); })(t0);
    }); }, { threshold: .6 });
    $$('.cnt').forEach(function (c) { io.observe(c); });
  }
  function tabs() {
    $$('.tabs').forEach(function (tb) {
      var pb = $('.pill-bg', tb), scope = tb.parentElement;
      function mv(b) { pb.style.left = b.offsetLeft + 'px'; pb.style.top = b.offsetTop + 'px'; pb.style.width = b.offsetWidth + 'px'; pb.style.height = b.offsetHeight + 'px'; }
      $$('button', tb).forEach(function (b) { b.addEventListener('click', function () { $$('button', tb).forEach(function (x) { x.classList.toggle('on', x === b); }); mv(b); $$('.pg', scope).forEach(function (p) { p.classList.toggle('on', p.dataset.p === b.dataset.t); }); }); });
      requestAnimationFrame(function () { mv($('.on', tb)); }); addEventListener('resize', function () { mv($('.on', tb)); });
    });
  }
  function marquee() { var t = $('#tr2'); if (!t) return; var n = t.children.length; t.innerHTML += t.innerHTML; $$('#tr2>*').slice(n).forEach(function (x) { x.setAttribute('aria-hidden', 'true'); }); }
  function faq() { $$('.q button').forEach(function (b) { b.setAttribute('aria-expanded', b.parentElement.classList.contains('op')); b.addEventListener('click', function () { var o = b.parentElement.classList.toggle('op'); b.setAttribute('aria-expanded', o); }); }); }

  document.addEventListener('DOMContentLoaded', function () {
    header(); reveal(); fx(); stars(); rotWords(); satellites(); buildStory(); counters(); tabs(); marquee(); faq(); quickForms(); cookies();
    $$('a[href^="tel:"]').forEach(function (a) { a.addEventListener('click', function () { W.track('click_call'); }); });
  });
})();
