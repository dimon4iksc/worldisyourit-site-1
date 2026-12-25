/* WORLD IS YOUR IT — спільне вікно заявки для всіх макетів.
   Бриф за 3 кроки: послуга → параметри (з живою ціною) → контакт → готово.
   Відкривається будь-яким елементом з data-lead="site|ads|redesign|seo|support|unknown".
   Вигляд задає сторінка: <body data-lead-style="center|drawer|sheet"> + CSS-змінні --l-*.
   Заявка відправляється через WIY.sendLead() → Cloudflare Worker → Telegram. */
(function () {
  var SERVICES = {
    site:     { t: 'Новий сайт',            s: 'Лендінг, багатосторінковий, магазин', ic: '◱' },
    ads:      { t: 'Реклама сайту',         s: 'Тільки сайт або сайт + Google Карти', ic: '◎' },
    maps:     { t: 'Реклама на Google Картах', s: 'Без сайту — дзвінки і маршрути',   ic: '⌖' },
    seo:      { t: 'SEO-просування',        s: 'Разово або щомісяця',                ic: '⌕' },
    redesign: { t: 'Редизайн / переїзд',    s: 'Без втрати позицій у Google',        ic: '↻' },
    support:  { t: 'Підтримка сайту',       s: 'Правки, моніторинг, контент',        ic: '✓' },
    unknown:  { t: 'Ще не знаю',            s: 'Порадимо, з чого почати',            ic: '?' }
  };
  var SEO = [
    { k: 'once',  t: 'Разове доопрацювання', p: 3700, u: '' },
    { k: 'month', t: 'Щомісячне просування', p: 5500, u: '/міс' }
  ];
  /* Ціни — ті самі, що на живому сайті (калькулятор і сторінки послуг) */
  var TYPES = [
    { k: 'land',  t: 'Лендінг',            p: 6900,  d: '3–5 днів' },
    { k: 'multi', t: 'Багатосторінковий',  p: 13800, d: '7–14 днів' },
    { k: 'corp',  t: 'Корпоративний',      p: 23000, d: '2–4 тижні' },
    { k: 'shop',  t: 'Інтернет-магазин',   p: 32200, d: '3–6 тижнів' }
  ];
  /* Пакети: реклама сайту (тільки сайт або сайт + Карти) — p, реклама тільки на Картах — maps */
  var ADS = [
    { k: '1', t: '1 місяць',  p: 6500,  maps: 4500 },
    { k: '3', t: '3 місяці',  p: 15000, maps: 11000 },
    { k: '6', t: '6 місяців', p: 26000, maps: 20000 }
  ];
  var EXTRAS = [
    { k: 'tg',   t: 'Telegram-бот для заявок', p: 1400 },
    { k: 'pay',  t: 'Онлайн-оплата',           p: 2800 },
    { k: 'np',   t: 'Нова пошта / CRM',        p: 3700 },
    { k: 'lang', t: 'Укр + Eng',               p: 1900 }
  ];
  var fmt = function (n) { return n.toLocaleString('uk-UA').replace(/,/g, ' ') + ' грн'; };

  var st = { svc: null, type: 'land', ads: '3', adw: 'site', seo: 'month', extras: {}, name: '', contact: '', ch: 'tg', note: '' };
  var root, step = 0;

  function css() {
    var s = document.createElement('style');
    s.textContent = [
      '.lm-ov{position:fixed;inset:0;z-index:999;background:var(--l-ov,rgba(3,6,18,.72));backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;pointer-events:none;transition:opacity .35s}',
      '.lm-ov.on{opacity:1;pointer-events:auto}',
      '.lm{position:fixed;z-index:1000;background:var(--l-bg,#0a1030);color:var(--l-fg,#eef2ff);border:1px solid var(--l-bd,rgba(120,160,255,.18));box-shadow:0 40px 120px rgba(0,0,0,.45);display:flex;flex-direction:column;font-family:inherit;transition:transform .5s cubic-bezier(.2,.8,.2,1),opacity .35s;opacity:0;pointer-events:none;max-height:100dvh}',
      '.lm.on{opacity:1;pointer-events:auto}',
      '[data-lead-style=center] .lm{left:50%;top:50%;width:min(560px,calc(100vw - 32px));max-height:min(720px,calc(100dvh - 32px));border-radius:var(--l-r,28px);transform:translate(-50%,-46%) scale(.97)}',
      '[data-lead-style=center] .lm.on{transform:translate(-50%,-50%) scale(1)}',
      '[data-lead-style=drawer] .lm{right:0;top:0;bottom:0;width:min(520px,100vw);border-radius:var(--l-r,0);transform:translateX(102%)}',
      '[data-lead-style=drawer] .lm.on{transform:none}',
      '[data-lead-style=sheet] .lm{left:50%;bottom:0;width:min(640px,100vw);max-height:92dvh;border-radius:var(--l-r,28px) var(--l-r,28px) 0 0;transform:translate(-50%,104%)}',
      '[data-lead-style=sheet] .lm.on{transform:translate(-50%,0)}',
      '@media(max-width:640px){[data-lead-style] .lm{left:0!important;right:0!important;bottom:0!important;top:auto!important;width:100%!important;max-height:94dvh!important;border-radius:24px 24px 0 0!important;transform:translateY(104%)!important}[data-lead-style] .lm.on{transform:none!important}}',
      '.lm-hd{display:flex;align-items:center;gap:14px;padding:22px 24px 14px}',
      '.lm-hd h3{margin:0;font-size:19px;font-weight:700;letter-spacing:-.01em;flex:1}',
      '.lm-x{width:40px;height:40px;border-radius:50%;border:1px solid var(--l-bd,rgba(120,160,255,.18));background:transparent;color:inherit;font-size:18px;cursor:pointer;flex:none}',
      '.lm-x:hover{background:var(--l-soft,rgba(120,160,255,.1))}',
      '.lm-pr{display:flex;gap:6px;padding:0 24px 6px}',
      '.lm-pr i{flex:1;height:4px;border-radius:4px;background:var(--l-soft,rgba(120,160,255,.14));overflow:hidden;position:relative}',
      '.lm-pr i b{position:absolute;inset:0;background:var(--l-ac,linear-gradient(90deg,#57a1e9,#2b61bb));transform:scaleX(0);transform-origin:left;transition:transform .45s}',
      '.lm-pr i.done b{transform:none}',
      '.lm-cap{padding:6px 24px 0;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--l-mut,#8d9bc4)}',
      '.lm-body{padding:14px 24px 8px;overflow:auto;flex:1}',
      '.lm-step{display:none;animation:lmIn .4s ease}.lm-step.on{display:block}',
      '@keyframes lmIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}',
      '.lm-q{font-size:15px;color:var(--l-mut,#8d9bc4);margin:0 0 14px}',
      '.lm-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '@media(max-width:420px){.lm-grid{grid-template-columns:1fr}}',
      '.lm-opt{display:flex;gap:12px;align-items:flex-start;text-align:left;padding:14px;border-radius:16px;border:1px solid var(--l-bd,rgba(120,160,255,.18));background:var(--l-card,rgba(255,255,255,.02));color:inherit;cursor:pointer;font:inherit;transition:border-color .2s,background .2s,transform .2s}',
      '.lm-opt:hover{transform:translateY(-1px);border-color:var(--l-acs,#4f8ff0)}',
      '.lm-opt.sel{border-color:var(--l-acs,#4f8ff0);background:var(--l-soft,rgba(79,143,240,.12));box-shadow:inset 0 0 0 1px var(--l-acs,#4f8ff0)}',
      '.lm-opt .ic{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:var(--l-soft,rgba(79,143,240,.14));color:var(--l-acs,#7fb2ff);font-size:16px;flex:none}',
      '.lm-opt b{display:block;font-size:14.5px;font-weight:650}',
      '.lm-opt small{display:block;font-size:12.5px;color:var(--l-mut,#8d9bc4);margin-top:2px;line-height:1.35}',
      '.lm-row{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}',
      '.lm-chip{padding:10px 14px;border-radius:999px;border:1px solid var(--l-bd,rgba(120,160,255,.18));background:transparent;color:inherit;font:inherit;font-size:14px;cursor:pointer}',
      '.lm-chip.sel{background:var(--l-acs,#2474d7);border-color:var(--l-acs,#2474d7);color:#fff}',
      '.lm-lbl{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--l-mut,#8d9bc4);margin:4px 0 8px}',
      '.lm-ex{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px dashed var(--l-bd,rgba(120,160,255,.18));font-size:14px;cursor:pointer}',
      '.lm-ex input{width:18px;height:18px;accent-color:var(--l-acs,#2474d7)}',
      '.lm-ex span{flex:1}.lm-ex em{font-style:normal;color:var(--l-mut,#8d9bc4)}',
      '.lm-sum{margin-top:16px;padding:16px;border-radius:18px;background:linear-gradient(var(--l-soft,rgba(79,143,240,.1)),var(--l-soft,rgba(79,143,240,.1))),var(--l-bg,#0a1030);position:sticky;bottom:0;z-index:2;box-shadow:0 -14px 20px -6px var(--l-bg,#0a1030);display:flex;justify-content:space-between;align-items:flex-end;gap:12px}',
      '.lm-sum small{display:block;font-size:12px;color:var(--l-mut,#8d9bc4)}',
      '.lm-sum strong{font-size:26px;letter-spacing:-.02em;display:block}',
      '.lm-d{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:13px;font-weight:700;color:#5ee08f}.lm-d b{background:#22c55e;color:#04210f;border-radius:999px;padding:1px 7px;font-size:12px}.lm-disc{margin-top:16px;padding:10px 14px;border-radius:14px;background:#e9f9ef;color:#17663a;font-size:13.5px}.lm-disc b{background:#1f9d55;color:#fff;border-radius:8px;padding:2px 7px;margin-right:6px}.lm-disc strong{font-size:14px}',
      '.lm-sum .r{text-align:right}',
      '.lm-f{display:block;margin-bottom:12px}',
      '.lm-f span{display:block;font-size:13px;color:var(--l-mut,#8d9bc4);margin-bottom:6px}',
      '.lm-f input,.lm-f textarea{width:100%;box-sizing:border-box;padding:14px 16px;border-radius:14px;border:1px solid var(--l-bd,rgba(120,160,255,.18));background:var(--l-card,rgba(255,255,255,.03));color:inherit;font:inherit;font-size:16px;outline:none;transition:border-color .2s,box-shadow .2s}',
      '.lm-f input:focus,.lm-f textarea:focus{border-color:var(--l-acs,#4f8ff0);box-shadow:0 0 0 4px var(--l-soft,rgba(79,143,240,.15))}',
      '.lm-f.err input{border-color:#e5484d}',
      '.lm-f textarea{min-height:76px;resize:vertical}',
      '.lm-ft{display:flex;gap:10px;padding:14px 24px 22px;border-top:1px solid var(--l-bd,rgba(120,160,255,.12))}',
      '.lm-b{flex:1;min-height:52px;border-radius:var(--l-br,14px);border:0;font:inherit;font-weight:650;font-size:15.5px;cursor:pointer;transition:transform .2s,opacity .2s}',
      '.lm-b:active{transform:scale(.98)}',
      '.lm-b.p{background:var(--l-ac,linear-gradient(135deg,#57a1e9,#2b61bb));color:#fff}',
      '.lm-b.p:disabled{opacity:.4;cursor:not-allowed}',
      '.lm-b.g{flex:0 0 auto;padding:0 20px;background:transparent;color:inherit;border:1px solid var(--l-bd,rgba(120,160,255,.18))}',
      '.lm-done{text-align:center;padding:26px 0 10px}',
      '.lm-done .ok{width:76px;height:76px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;background:var(--l-ac,linear-gradient(135deg,#57a1e9,#2b61bb));color:#fff;font-size:34px;animation:lmPop .6s cubic-bezier(.2,1.6,.4,1)}',
      '@keyframes lmPop{from{transform:scale(.3);opacity:0}to{transform:none;opacity:1}}',
      '.lm-done h4{font-size:22px;margin:0 0 8px}.lm-done p{color:var(--l-mut,#8d9bc4);margin:0 auto;max-width:360px;line-height:1.5}',
      '.lm-trust{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;font-size:12.5px;color:var(--l-mut,#8d9bc4);padding:0 24px 16px}',
      '@media(max-width:640px){.lm-trust{font-size:11.5px;gap:6px 12px;padding:8px 18px 10px}.lm-sum{flex-direction:column;align-items:flex-start;gap:4px;padding:12px 16px}.lm-sum .r{text-align:left}.lm-sum strong{font-size:24px}}',
      '.lm-sum strong{white-space:nowrap}',
      '.lm-tz{display:block;margin-top:12px;padding:12px 14px;border-radius:14px;border:1px dashed var(--l-bd,rgba(120,160,255,.3));color:var(--l-acs,#7fb2ff);font-weight:700;font-size:14px;text-decoration:none}',
      '.lm-tz:hover{background:var(--l-soft,rgba(79,143,240,.1))}',
      'body.lm-lock{overflow:hidden}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function build() {
    css();
    var ov = h('div', 'lm-ov'); ov.addEventListener('click', close);
    root = h('div', 'lm'); root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'lm-title');
    root.innerHTML =
      '<div class="lm-hd"><h3 id="lm-title">Розрахуємо ваш проєкт</h3><button class="lm-x" aria-label="Закрити">✕</button></div>' +
      '<div class="lm-pr"><i><b></b></i><i><b></b></i><i><b></b></i></div>' +
      '<div class="lm-cap"></div>' +
      '<div class="lm-body">' +
        '<div class="lm-step" data-s="0"><p class="lm-q">Що вам потрібно? Оберіть один варіант.</p><div class="lm-grid" id="lm-svc"></div></div>' +
        '<div class="lm-step" data-s="1"><div id="lm-p"></div></div>' +
        '<div class="lm-step" data-s="2"><p class="lm-q">Куди надіслати розрахунок? Відповідаємо протягом години.</p>' +
          '<label class="lm-f" id="lm-fn"><span>Ваше ім\'я</span><input id="lm-name" autocomplete="name" placeholder="Як до вас звертатись"></label>' +
          '<div class="lm-lbl">Зручний зв\'язок</div><div class="lm-row" id="lm-ch"></div>' +
          '<label class="lm-f" id="lm-fc"><span id="lm-cl">Telegram або телефон</span><input id="lm-ct" autocomplete="tel" placeholder="@username або +380…"></label>' +
          '<label class="lm-f"><span>Коротко про бізнес (необов\'язково)</span><textarea id="lm-note" placeholder="Напр.: салон краси у Львові, потрібен запис онлайн"></textarea></label>' +
        '</div>' +
        '<div class="lm-step" data-s="3"><div class="lm-done"><div class="ok">✓</div><h4>Заявку отримано</h4><p id="lm-dt"></p></div></div>' +
      '</div>' +
      '<div class="lm-trust" id="lm-tr"><span>🔒 Без спаму</span><span>📄 Ціна фіксується письмово</span><span>💳 Оплата 50/50</span></div>' +
      '<div class="lm-ft"><button class="lm-b g" id="lm-back">Назад</button><button class="lm-b p" id="lm-next">Далі</button></div>';
    document.body.appendChild(ov); document.body.appendChild(root);
    root._ov = ov;
    root.querySelector('.lm-x').addEventListener('click', close);
    root.querySelector('#lm-back').addEventListener('click', function () { go(step - 1); });
    root.querySelector('#lm-next').addEventListener('click', next);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('on')) close(); });

    var g = root.querySelector('#lm-svc');
    Object.keys(SERVICES).forEach(function (k) {
      var o = SERVICES[k];
      var b = h('button', 'lm-opt', '<span class="ic">' + o.ic + '</span><span><b>' + o.t + '</b><small>' + o.s + '</small></span>');
      b.type = 'button'; b.dataset.k = k;
      b.addEventListener('click', function () { st.svc = k; paintSvc(); setTimeout(function () { go(1); }, 180); });
      g.appendChild(b);
    });
    var ch = root.querySelector('#lm-ch');
    [['tg', 'Telegram'], ['tel', 'Дзвінок'], ['viber', 'Viber'], ['mail', 'Email']].forEach(function (c) {
      var b = h('button', 'lm-chip', c[1]); b.type = 'button'; b.dataset.k = c[0];
      b.addEventListener('click', function () { st.ch = c[0]; paintCh(); });
      ch.appendChild(b);
    });
    paintCh();
  }

  function paintSvc() { root.querySelectorAll('#lm-svc .lm-opt').forEach(function (b) { b.classList.toggle('sel', b.dataset.k === st.svc); }); }
  function paintCh() {
    root.querySelectorAll('#lm-ch .lm-chip').forEach(function (b) { b.classList.toggle('sel', b.dataset.k === st.ch); });
    var lab = { tg: ['Telegram або телефон', '@username або +380…', 'tel'], tel: ['Телефон', '+380…', 'tel'], viber: ['Номер Viber', '+380…', 'tel'], mail: ['Email', 'you@company.com', 'email'] }[st.ch];
    root.querySelector('#lm-cl').textContent = lab[0];
    var i = root.querySelector('#lm-ct'); i.placeholder = lab[1]; i.type = lab[2] === 'email' ? 'email' : 'text'; i.autocomplete = lab[2] === 'email' ? 'email' : 'tel';
  }

  function total() {
    if (st.svc === 'ads' || st.svc === 'maps') { var a = ADS.filter(function (x) { return x.k === st.ads; })[0]; return { v: st.svc === 'maps' ? a.maps : a.p, unit: ' за ' + a.t, note: 'рекламний бюджет — окремо, напряму в Google' }; }
    if (st.svc === 'support') return { v: 1400, unit: '/міс', note: 'або разові задачі за домовленістю' };
    if (st.svc === 'seo') { var s = SEO.filter(function (x) { return x.k === st.seo; })[0]; return { v: s.p, unit: s.u, note: s.k === 'once' ? 'аудит + виправлення, 1 раз' : 'робота щомісяця + звіт' }; }
    if (st.svc === 'unknown') return { v: 0, unit: '', note: 'порадимо після короткої розмови' };
    var t = TYPES.filter(function (x) { return x.k === st.type; })[0];
    var v = t.p; EXTRAS.forEach(function (e) { if (st.extras[e.k]) v += e.p; });
    return { v: v, unit: '', note: 'запуск ≈ ' + t.d + ' · +2 тижні підтримки безкоштовно' };
  }

  function paintParams() {
    var p = root.querySelector('#lm-p'), html = '';
    if (st.svc === 'site' || st.svc === 'redesign') {
      html += '<div class="lm-lbl">Тип сайту</div><div class="lm-row">' + TYPES.map(function (t) { return '<button type="button" class="lm-chip' + (st.type === t.k ? ' sel' : '') + '" data-t="' + t.k + '">' + t.t + '</button>'; }).join('') + '</div>';
      html += '<div class="lm-lbl">Додатково</div>' + EXTRAS.map(function (e) { return '<label class="lm-ex"><input type="checkbox" data-e="' + e.k + '"' + (st.extras[e.k] ? ' checked' : '') + '><span>' + e.t + '</span><em>+' + fmt(e.p) + '</em></label>'; }).join('');
    } else if (st.svc === 'ads' || st.svc === 'maps') {
      html += '<div class="lm-lbl">Пакет</div><div class="lm-row">' + ADS.map(function (a) { return '<button type="button" class="lm-chip' + (st.ads === a.k ? ' sel' : '') + '" data-a="' + a.k + '">' + a.t + '</button>'; }).join('') + '</div>' +
        '<div class="lm-lbl">Що рекламуємо</div><div class="lm-row"><button type="button" class="lm-chip' + (st.svc === 'maps' ? ' sel' : '') + '" data-m="maps">Тільки Google Карти</button><button type="button" class="lm-chip' + (st.svc === 'ads' && st.adw === 'site' ? ' sel' : '') + '" data-m="ads" data-w="site">Тільки сайт</button><button type="button" class="lm-chip' + (st.svc === 'ads' && st.adw === 'both' ? ' sel' : '') + '" data-m="ads" data-w="both">Сайт + Google Карти</button></div>';
    } else if (st.svc === 'seo') {
      html += '<div class="lm-lbl">Формат</div><div class="lm-row">' + SEO.map(function (s) { return '<button type="button" class="lm-chip' + (st.seo === s.k ? ' sel' : '') + '" data-o="' + s.k + '">' + s.t + '</button>'; }).join('') + '</div>' +
        '<p class="lm-q">' + (st.seo === 'once' ? 'Технічний аудит, виправлення помилок, мета-теги, швидкість, Search Console.' : 'Щомісяця: технічні правки, контент під запити, локальне SEO, звіт про позиції.') + '</p>';
    } else {
      html += '<p class="lm-q">' + (st.svc === 'support' ? 'Правки, оновлення контенту, моніторинг і резервні копії.' : 'Розкажіть коротко про бізнес на наступному кроці — підкажемо оптимальний старт.') + '</p>';
    }
    var t = total();
    html += '<div class="lm-sum"><div><small>Орієнтовна вартість</small><strong>' + (t.v ? 'від ' + fmt(t.v) + '<small style="display:inline;font-size:13px"> ' + t.unit + '</small>' : 'безкоштовна консультація') + '</strong>' + (t.v ? '<span class="lm-d"><b>−10%</b> через сайт: від ' + fmt(Math.round(t.v * 0.9 / 10) * 10) + (t.unit ? ' ' + t.unit : '') + '</span>' : '') + '</div><div class="r"><small>' + t.note + '</small></div></div>' +
      (st.svc !== 'unknown' ? '<a class="lm-tz" href="/brief/?s=' + st.svc + '">Хочете точну ціну? Заповніть детальне ТЗ →</a>' : '');
    p.innerHTML = html;
    p.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { st.svc = b.dataset.m; if (b.dataset.w) st.adw = b.dataset.w; paintSvc(); paintParams(); }; });
    p.querySelectorAll('[data-o]').forEach(function (b) { b.onclick = function () { st.seo = b.dataset.o; paintParams(); }; });
    p.querySelectorAll('[data-t]').forEach(function (b) { b.onclick = function () { st.type = b.dataset.t; paintParams(); }; });
    p.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { st.ads = b.dataset.a; paintParams(); }; });
    p.querySelectorAll('[data-e]').forEach(function (c) { c.onchange = function () { st.extras[c.dataset.e] = c.checked; paintParams(); }; });
  }

  var CAPS = ['Крок 1 / 3 · послуга', 'Крок 2 / 3 · параметри', 'Крок 3 / 3 · контакт', ''];
  function go(n) {
    if (n < 0) return;
    step = n;
    if (n === 1) paintParams();
    root.querySelectorAll('.lm-step').forEach(function (s) { s.classList.toggle('on', +s.dataset.s === n); });
    root.querySelectorAll('.lm-pr i').forEach(function (i, k) { i.classList.toggle('done', k < Math.min(n + 1, 3)); });
    root.querySelector('.lm-cap').textContent = CAPS[n];
    root.querySelector('#lm-back').style.display = n > 0 && n < 3 ? '' : 'none';
    var nx = root.querySelector('#lm-next');
    nx.textContent = n === 2 ? 'Отримати розрахунок' : n === 3 ? 'Готово' : 'Далі';
    nx.disabled = n === 0 && !st.svc;
    root.querySelector('#lm-tr').style.display = n === 3 ? 'none' : '';
    if (n === 2) setTimeout(function () { root.querySelector('#lm-name').focus(); }, 250);
  }
  function next() {
    if (step === 0 && st.svc) return go(1);
    if (step === 1) return go(2);
    if (step === 2) return submit();
    if (step === 3) return close();
  }
  function submit() {
    var n = root.querySelector('#lm-name'), c = root.querySelector('#lm-ct');
    var okN = n.value.trim().length > 1, okC = c.value.trim().length > 4;
    root.querySelector('#lm-fn').classList.toggle('err', !okN);
    root.querySelector('#lm-fc').classList.toggle('err', !okC);
    if (!okN || !okC) return;
    var t = total(), svc = SERVICES[st.svc] || SERVICES.unknown, det = '';
    if (st.svc === 'site' || st.svc === 'redesign') det = TYPES.filter(function (x) { return x.k === st.type; })[0].t + EXTRAS.filter(function (e) { return st.extras[e.k]; }).map(function (e) { return ' + ' + e.t; }).join('');
    else if (st.svc === 'ads' || st.svc === 'maps') det = (st.svc === 'maps' ? 'Тільки Google Карти' : st.adw === 'both' ? 'Сайт + Google Карти' : 'Тільки сайт') + ' · ' + ADS.filter(function (x) { return x.k === st.ads; })[0].t;
    else if (st.svc === 'seo') det = SEO.filter(function (x) { return x.k === st.seo; })[0].t;
    var fields = { "Ім'я": n.value, 'Контакт': c.value, "Зв'язок": { tg: 'Telegram', tel: 'Дзвінок', viber: 'Viber', mail: 'Email' }[st.ch], 'Послуга': svc.t, 'Параметри': det, 'Орієнтовно': t.v ? 'від ' + fmt(t.v) + t.unit : '', 'Знижка': '−10% (замовлення через сайт)' + (t.v ? ' → від ' + fmt(Math.round(t.v * 0.9 / 10) * 10) + t.unit : ''), 'Про бізнес': root.querySelector('#lm-note').value };
    var nx = root.querySelector('#lm-next'); nx.disabled = true; nx.textContent = 'Відправляємо…';
    var send = window.WIY && WIY.sendLead ? WIY.sendLead('калькулятор', fields) : Promise.resolve(true);
    send.then(function () {
      nx.disabled = false;
      root.querySelector('#lm-dt').innerHTML = n.value.trim().replace(/</g, '&lt;') + ', дякуємо! Ми напишемо вам протягом години.' + (st.svc !== 'unknown' ? '<br><br>Щоб одразу отримати точну ціну — <a href="/brief/?s=' + st.svc + '" style="color:inherit;text-decoration:underline">заповніть детальне ТЗ</a>.' : '');
      go(3);
    });
  }
  function open(svc) {
    if (!root) build();
    st.svc = SERVICES[svc] ? svc : null; paintSvc();
    go(st.svc ? 1 : 0);
    root._ov.classList.add('on'); root.classList.add('on'); document.body.classList.add('lm-lock');
  }
  function close() {
    root.classList.remove('on'); root._ov.classList.remove('on'); document.body.classList.remove('lm-lock');
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lead]');
    if (t) { e.preventDefault(); open(t.getAttribute('data-lead')); }
  });
  window.WiyLead = { open: open, close: close, TYPES: TYPES, fmt: fmt };
})();
