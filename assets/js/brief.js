/* WORLD IS YOUR IT — технічне завдання (ТЗ) по кожній послузі.
   Покрокова форма: дані зберігаються в браузері (можна закрити й повернутись),
   після відправки ТЗ приходить вам у Telegram через того ж бота (WIY.sendLead),
   клієнт може завантажити копію свого ТЗ.
   Поля: t=text|area|url|date|radio|check, req=обов'язкове, o=варіанти, other=поле «Інше». */
(function () {
  var B = { site: 'Новий сайт', redesign: 'Редизайн сайту', ads: 'Реклама сайту', maps: 'Реклама на Google Картах', seo: 'SEO-просування', support: 'Підтримка сайту' };

  var CONTACT = { id: 'contact', t: 'Контакти', d: 'Куди надіслати ціну та уточнення.', f: [
    { id: 'name', l: "Ваше ім'я", t: 'text', req: 1, ph: 'Як до вас звертатись' },
    { id: 'contact', l: 'Телефон або Telegram', t: 'text', req: 1, ph: '+380… або @username' },
    { id: 'ch', l: "Зручний спосіб зв'язку", t: 'radio', o: ['Telegram', 'Дзвінок', 'Viber', 'Email'] },
    { id: 'time', l: 'Коли зручно зв\'язатися', t: 'text', ph: 'Напр.: будні після 18:00' }
  ] };
  var BIZ = { id: 'biz', t: 'Про бізнес', d: 'Щоб структура і тексти були саме про вас.', f: [
    { id: 'company', l: 'Назва компанії / бренду', t: 'text', req: 1 },
    { id: 'niche', l: 'Чим займаєтесь, що продаєте', t: 'area', req: 1, ph: 'Послуги або товари, головні напрями' },
    { id: 'geo', l: 'Місто / регіон, де працюєте', t: 'text', req: 1, ph: 'Львів; Львівська обл.; вся Україна…' },
    { id: 'aud', l: 'Хто ваші клієнти', t: 'area', ph: 'Вік, стать, B2B/B2C, чому обирають саме вас' },
    { id: 'usp', l: 'Ваші переваги (чим кращі за конкурентів)', t: 'area', ph: 'Досвід, гарантії, ціна, швидкість, сертифікати…' },
    { id: 'comp', l: 'Конкуренти (посилання)', t: 'area', ph: 'Сайти або Instagram конкурентів' }
  ] };
  var SITE = { id: 'site', t: 'Структура сайту', d: 'Що має бути на сайті та для чого він.', f: [
    { id: 'type', l: 'Тип сайту', t: 'radio', req: 1, o: ['Лендінг (1 сторінка) · від 6 900 грн', 'Багатосторінковий · від 13 800 грн', 'Корпоративний · від 23 000 грн', 'Інтернет-магазин · від 32 200 грн', 'Не знаю — порадьте'] },
    { id: 'goal', l: 'Головна ціль сайту', t: 'check', req: 1, o: ['Заявки', 'Дзвінки', 'Продажі онлайн', 'Онлайн-запис', 'Імідж і довіра', 'Інформування клієнтів'] },
    { id: 'action', l: 'Що має зробити відвідувач у першу чергу', t: 'text', ph: 'Напр.: записатися на консультацію' },
    { id: 'pages', l: 'Сторінки / блоки', t: 'check', o: ['Головна', 'Про нас', 'Послуги (окрема сторінка на кожну)', 'Ціни', 'Портфоліо / кейси', 'Відгуки', 'FAQ', 'Блог', 'Команда', 'Акції', 'Контакти + карта', 'Вакансії'], other: 1 },
    { id: 'count', l: 'Скільки послуг / товарів буде на сайті', t: 'text', ph: 'Напр.: 8 послуг; ~200 товарів' },
    { id: 'lang', l: 'Мови сайту', t: 'check', o: ['Українська', 'English'], other: 1 }
  ] };
  var FUNC = { id: 'func', t: 'Функції', d: 'Позначте все, що має працювати на сайті.', f: [
    { id: 'func', l: 'Функціонал', t: 'check', o: ['Форма заявки', 'Заявки в Telegram (бот) · +1 400 грн', 'Онлайн-запис / календар', 'Онлайн-оплата · +2 800 грн', 'Нова пошта · +3 700 грн', 'Інтеграція з CRM', 'Калькулятор вартості', 'Каталог з фільтрами', 'Кошик', 'Особистий кабінет', 'Кнопки месенджерів', 'Стрічка Instagram'], other: 1 },
    { id: 'integr', l: 'Сервіси, з якими вже працюєте', t: 'text', ph: 'CRM, облік, онлайн-запис, платіжна система…' }
  ] };
  var DESIGN = { id: 'design', t: 'Дизайн', d: 'Щоб макет із першого разу був «ваш».', f: [
    { id: 'style', l: 'Стиль', t: 'radio', o: ['Мінімалізм', 'Преміум / люкс', 'Корпоративний', 'Яскравий / креативний', 'Технологічний', 'На ваш смак'] },
    { id: 'colors', l: 'Кольори (фірмові або бажані)', t: 'text', ph: 'Напр.: темно-синій + білий; або HEX-коди' },
    { id: 'logo', l: 'Логотип', t: 'radio', o: ['Є, у хорошій якості', 'Є, але треба оновити', 'Немає — потрібно створити'] },
    { id: 'brand', l: 'Брендбук / фірмові шрифти', t: 'radio', o: ['Є', 'Немає'] },
    { id: 'like', l: 'Сайти, які подобаються (посилання + що саме)', t: 'area', req: 1, ph: 'https://… — подобаються кольори і перший екран' },
    { id: 'dislike', l: 'Що точно НЕ подобається', t: 'area' }
  ] };
  var CONTENT = { id: 'content', t: 'Контент', d: 'Що вже є, а що потрібно підготувати.', f: [
    { id: 'texts', l: 'Тексти', t: 'radio', o: ['Є готові', 'Є частково', 'Потрібно написати'] },
    { id: 'photo', l: 'Фото', t: 'radio', o: ['Є свої якісні', 'Є, але мало або неякісні', 'Підберіть стокові', 'Потрібна фотосесія'] },
    { id: 'video', l: 'Відео', t: 'radio', o: ['Є', 'Немає', 'Не потрібно'] },
    { id: 'reviews', l: 'Відгуки клієнтів', t: 'radio', o: ['Є (тексти / скріни / Google)', 'Немає'] },
    { id: 'files', l: 'Посилання на матеріали', t: 'url', ph: 'Google Drive / Dropbox з логотипом, фото, текстами' }
  ] };
  var TECH = { id: 'tech', t: 'Домен і технічне', f: [
    { id: 'domain', l: 'Домен', t: 'radio', o: ['Є', 'Потрібно підібрати і купити', 'Не знаю'] },
    { id: 'dname', l: 'Назва домену (якщо є або бажаний)', t: 'text', ph: 'company.com.ua' },
    { id: 'mail', l: 'Пошта на домені (info@…)', t: 'radio', o: ['Потрібна', 'Вже є', 'Не потрібна'] },
    { id: 'promo', l: 'Що плануєте після запуску', t: 'check', o: ['Google Ads', 'Google Карти', 'SEO', 'Реклама в соцмережах', 'Поки нічого'] }
  ] };
  function TIME(budget) { return { id: 'time', t: 'Строки і бюджет', f: [
    { id: 'term', l: 'Коли потрібен результат', t: 'radio', req: 1, o: ['Якнайшвидше', '1–2 тижні', 'Протягом місяця', 'Не горить'] },
    { id: 'deadline', l: 'Точний дедлайн (якщо є)', t: 'date' },
    { id: 'budget', l: 'Орієнтовний бюджет', t: 'radio', o: budget },
    { id: 'extra', l: 'Що ще важливо знати', t: 'area', ph: 'Будь-які побажання, ідеї, питання' }
  ] }; }
  var SB = ['до 10 000 грн', '10 000 – 20 000 грн', '20 000 – 35 000 грн', 'понад 35 000 грн', 'Порадьте оптимальний'];

  var FORMS = {
    site: [CONTACT, BIZ, SITE, FUNC, DESIGN, CONTENT, TECH, TIME(SB)],
    redesign: [CONTACT, BIZ, { id: 'cur', t: 'Поточний сайт', d: 'Що є зараз і що не влаштовує.', f: [
      { id: 'url', l: 'Адреса поточного сайту', t: 'url', req: 1, ph: 'https://…' },
      { id: 'cms', l: 'На чому зроблений', t: 'radio', o: ['WordPress', 'Tilda', 'Wix', 'Prom / Horoshop', 'Написаний кодом', 'Не знаю'] },
      { id: 'pain', l: 'Що не влаштовує', t: 'check', req: 1, o: ['Застарілий дизайн', 'Повільно працює', 'Погано на телефоні', 'Мало заявок', 'Складно редагувати', 'Впали позиції в Google', 'Дорого обслуговувати'], other: 1 },
      { id: 'keep', l: 'Що обов\'язково залишити', t: 'area', ph: 'Розділи, тексти, адреси сторінок, функції' },
      { id: 'access', l: 'Доступи до домену і хостингу', t: 'radio', o: ['Є всі', 'Частково', 'Немає / в іншого підрядника'] },
      { id: 'traffic', l: 'Чи приходять зараз клієнти з Google', t: 'radio', o: ['Так, багато', 'Трохи', 'Майже ні', 'Не знаю'] }
    ] }, SITE, FUNC, DESIGN, CONTENT, TIME(SB)],
    ads: [CONTACT, BIZ, { id: 'ads', t: 'Реклама', d: 'Щоб бюджет ішов тільки на цільових клієнтів.', f: [
      { id: 'what', l: 'Що рекламуємо', t: 'radio', req: 1, o: ['Тільки сайт', 'Сайт + Google Карти', 'Порадьте'] },
      { id: 'pack', l: 'Пакет', t: 'radio', req: 1, o: ['1 місяць · від 6 500 грн', '3 місяці · від 15 000 грн', '6 місяців · від 26 000 грн', 'Порадьте'] },
      { id: 'url', l: 'Сайт, який рекламуємо', t: 'url', ph: 'https://… (або напишіть «немає»)' },
      { id: 'svc', l: 'Які послуги / товари рекламувати (за пріоритетом)', t: 'area', req: 1 },
      { id: 'geo', l: 'Де показувати рекламу', t: 'text', req: 1, ph: 'Місто, радіус від адреси, області…' },
      { id: 'sched', l: 'Коли приймаєте заявки (дні, години)', t: 'text', ph: 'Пн–Сб 9:00–19:00' },
      { id: 'goal', l: 'Що вважаємо результатом', t: 'check', req: 1, o: ['Дзвінки', 'Заявки з форми', 'Повідомлення в месенджери', 'Візити в офіс / салон', 'Продажі на сайті'] },
      { id: 'check', l: 'Середній чек', t: 'text', ph: 'Напр.: 1 500 грн' },
      { id: 'cpl', l: 'Скільки готові платити за одного клієнта', t: 'text' },
      { id: 'bud', l: 'Рекламний бюджет на день (оплачується окремо в Google)', t: 'radio', o: ['200–300 грн', '300–500 грн', '500–1 000 грн', 'понад 1 000 грн', 'Порадьте'] },
      { id: 'exp', l: 'Досвід реклами в Google', t: 'radio', o: ['Не було', 'Налаштовували самі', 'Був підрядник'] },
      { id: 'acc', l: 'Акаунт Google Ads', t: 'radio', o: ['Є', 'Немає', 'Не знаю'] },
      { id: 'ga', l: 'Google Analytics / Tag Manager на сайті', t: 'radio', o: ['Є', 'Немає', 'Не знаю'] },
      { id: 'minus', l: 'Що НЕ рекламувати (послуги, запити)', t: 'area' },
      { id: 'season', l: 'Сезонність, акції, спецпропозиції', t: 'area' }
    ] }, { id: 'maps', t: 'Google Карти', f: [
      { id: 'prof', l: 'Профіль компанії на Google Картах', t: 'radio', o: ['Є і є доступ', 'Є, але немає доступу', 'Немає'] },
      { id: 'addr', l: 'Адреса або зона обслуговування', t: 'text' }
    ] }],
    maps: [CONTACT, BIZ, { id: 'maps', t: 'Реклама на Google Картах', d: 'Реклама тільки на картах, без сайту: дзвінки і маршрути від людей поруч.', f: [
      { id: 'pack', l: 'Пакет', t: 'radio', req: 1, o: ['1 місяць · від 4 500 грн', '3 місяці · від 11 000 грн', '6 місяців · від 20 000 грн', 'Порадьте'] },
      { id: 'prof', l: 'Профіль зараз', t: 'radio', req: 1, o: ['Є і є доступ', 'Є, але немає доступу', 'Немає — треба створити'] },
      { id: 'title', l: 'Назва (як на вивісці)', t: 'text', req: 1 },
      { id: 'addr', l: 'Адреса або зона виїзду до клієнтів', t: 'text', req: 1 },
      { id: 'phone', l: 'Телефон для профілю', t: 'text' },
      { id: 'bud', l: 'Рекламний бюджет на день (оплачується окремо в Google)', t: 'radio', o: ['до 200 грн', '200–300 грн', '300–500 грн', 'понад 500 грн', 'Порадьте'] },
      { id: 'sched', l: 'Графік роботи', t: 'text', ph: 'Пн–Пт 9–19, Сб 10–16' },
      { id: 'cats', l: 'Послуги / категорії', t: 'area', req: 1 },
      { id: 'photo', l: 'Фото', t: 'radio', o: ['Є 10+ якісних фото', 'Є, але мало', 'Потрібно зробити'] },
      { id: 'rev', l: 'Відгуків зараз', t: 'radio', o: ['0', '1–10', '10–50', '50+'] },
      { id: 'url', l: 'Сайт (якщо є)', t: 'url' },
      { id: 'comp', l: 'Хто з конкурентів вище на картах', t: 'area' }
    ] }],
    seo: [CONTACT, BIZ, { id: 'seo', t: 'SEO', d: 'Що зараз із сайтом і чого хочете досягти.', f: [
      { id: 'mode', l: 'Формат', t: 'radio', req: 1, o: ['Разове доопрацювання · від 3 700 грн', 'Щомісячне просування · від 5 500 грн/міс', 'Порадьте'] },
      { id: 'url', l: 'Адреса сайту', t: 'url', req: 1 },
      { id: 'cms', l: 'На чому зроблений', t: 'radio', o: ['WordPress', 'Tilda', 'Wix', 'Prom / Horoshop', 'Написаний кодом', 'Не знаю'] },
      { id: 'region', l: 'Регіон просування', t: 'text', req: 1 },
      { id: 'keys', l: 'За якими запитами хочете бути в топі', t: 'area', req: 1, ph: 'Напр.: полірування авто Львів, кераміка авто' },
      { id: 'pain', l: 'Що турбує', t: 'check', o: ['Сайту немає в Google', 'Впав трафік', 'Немає заявок з пошуку', 'Повільний сайт', 'Позиції впали після редизайну', 'Конкуренти вище'], other: 1 },
      { id: 'gsc', l: 'Доступ до Google Search Console', t: 'radio', o: ['Є', 'Немає', 'Не знаю, що це'] },
      { id: 'texts', l: 'Хто пише тексти для нових сторінок', t: 'radio', o: ['Ви', 'Ми самі', 'Разом'] }
    ] }],
    support: [CONTACT, { id: 'sup', t: 'Підтримка сайту', d: 'Від 1 400 грн/міс або разові задачі.', f: [
      { id: 'url', l: 'Адреса сайту', t: 'url', req: 1 },
      { id: 'cms', l: 'На чому зроблений', t: 'radio', o: ['Наш сайт (WORLD IS YOUR IT)', 'WordPress', 'Tilda', 'Wix', 'Написаний кодом', 'Не знаю'] },
      { id: 'need', l: 'Що потрібно', t: 'check', req: 1, o: ['Дрібні правки', 'Оновлення цін і контенту', 'Нові сторінки', 'Моніторинг роботи сайту', 'Резервні копії', 'Прискорення', 'Безпека / SSL'], other: 1 },
      { id: 'vol', l: 'Обсяг', t: 'radio', o: ['Разова задача', 'Кілька задач на місяць', 'Постійна підтримка'] },
      { id: 'task', l: 'Опишіть задачу', t: 'area', req: 1 },
      { id: 'access', l: 'Доступи до сайту / хостингу', t: 'radio', o: ['Є', 'Частково', 'Немає'] }
    ] }]
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var root = $('#brief'); if (!root) return;
  var svc = (new URLSearchParams(location.search).get('s') || '').replace(/[^a-z]/g, '');
  if (!FORMS[svc]) svc = 'site';
  var step = 0, data = {};
  var KEY = function () { return 'wiy_brief_' + svc; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function load() { try { data = JSON.parse(localStorage.getItem(KEY()) || '{}'); } catch (e) { data = {}; } }
  function save() { try { localStorage.setItem(KEY(), JSON.stringify(data)); } catch (e) {} var s = $('#bf-saved'); if (s) { s.classList.add('on'); clearTimeout(s._t); s._t = setTimeout(function () { s.classList.remove('on'); }, 1200); } }
  function secs() { return FORMS[svc]; }
  function k(sec, f) { return sec.id + '.' + f.id; }

  function field(sec, f) {
    var key = k(sec, f), v = data[key], h = '<div class="bf-f" data-k="' + key + '"><label class="bf-l">' + esc(f.l) + (f.req ? ' <b>*</b>' : '') + '</label>';
    if (f.t === 'radio' || f.t === 'check') {
      h += '<div class="bf-o">' + f.o.map(function (o) {
        var on = f.t === 'radio' ? v === o : (v || []).indexOf(o) > -1;
        return '<button type="button" class="bf-c' + (on ? ' on' : '') + '" data-v="' + esc(o) + '" aria-pressed="' + on + '">' + (f.t === 'check' ? '<i></i>' : '') + esc(o) + '</button>';
      }).join('') + '</div>';
      if (f.other) h += '<input class="inp bf-oth" data-other="' + key + '" placeholder="Інше — напишіть своє" value="' + esc(data[key + '.other'] || '') + '">';
    } else if (f.t === 'area') h += '<textarea class="inp" data-in="' + key + '" placeholder="' + esc(f.ph || '') + '">' + esc(v || '') + '</textarea>';
    else h += '<input class="inp" type="' + (f.t === 'date' ? 'date' : f.t === 'url' ? 'url' : 'text') + '" data-in="' + key + '" placeholder="' + esc(f.ph || '') + '" value="' + esc(v || '') + '">';
    return h + '</div>';
  }

  function render() {
    var S = secs(), sec = S[step], last = step === S.length;
    $('#bf-svc').querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', b.dataset.s === svc); });
    $('#bf-title').textContent = 'ТЗ: ' + B[svc];
    $('#bf-steps').innerHTML = S.map(function (s, i) { return '<button type="button" class="' + (i === step ? 'on' : '') + (i < step ? ' ok' : '') + '" data-go="' + i + '"><i>' + (i < step ? '✓' : i + 1) + '</i><span>' + esc(s.t) + '</span></button>'; }).join('') +
      '<button type="button" class="' + (last ? 'on' : '') + '" data-go="' + S.length + '"><i>' + (S.length + 1) + '</i><span>Перевірка</span></button>';
    $('#bf-bar').style.width = (step / S.length * 100) + '%';
    var body = $('#bf-body');
    if (last) {
      body.innerHTML = '<h3>Перевірте ТЗ перед відправкою</h3><p class="bf-d">Ви можете повернутися до будь-якого кроку. Після відправки ми вивчимо ТЗ і назвемо точну ціну та строки — зазвичай протягом кількох годин.</p><pre class="bf-sum">' + esc(text()) + '</pre>';
    } else {
      body.innerHTML = '<h3>' + esc(sec.t) + '</h3>' + (sec.d ? '<p class="bf-d">' + esc(sec.d) + '</p>' : '') + sec.f.map(function (f) { return field(sec, f); }).join('');
    }
    $('#bf-back').style.visibility = step ? 'visible' : 'hidden';
    $('#bf-next').textContent = last ? 'Надіслати ТЗ' : step === S.length - 1 ? 'Перевірити ТЗ →' : 'Далі →';
    $('#bf-dl').style.display = last ? '' : 'none';
    bind();
  }
  function bind() {
    var body = $('#bf-body');
    body.querySelectorAll('.bf-f').forEach(function (w) {
      var key = w.dataset.k, sec = secs()[step], f = sec.f.filter(function (x) { return k(sec, x) === key; })[0];
      w.querySelectorAll('.bf-c').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.dataset.v;
          if (f.t === 'radio') { data[key] = data[key] === v ? '' : v; w.querySelectorAll('.bf-c').forEach(function (x) { var on = x.dataset.v === data[key]; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }
          else { var a = data[key] || []; var i = a.indexOf(v); if (i > -1) a.splice(i, 1); else a.push(v); data[key] = a; b.classList.toggle('on', i < 0); b.setAttribute('aria-pressed', i < 0); }
          w.classList.remove('bad'); save();
        });
      });
    });
    body.querySelectorAll('[data-in]').forEach(function (i) { i.addEventListener('input', function () { data[i.dataset.in] = i.value; i.closest('.bf-f').classList.remove('bad'); save(); }); });
    body.querySelectorAll('[data-other]').forEach(function (i) { i.addEventListener('input', function () { data[i.dataset.other + '.other'] = i.value; i.closest('.bf-f').classList.remove('bad'); save(); }); });
  }
  function filled(sec, f) { var v = data[k(sec, f)]; return (Array.isArray(v) ? v.length : String(v || '').trim().length > 1) || String(data[k(sec, f) + '.other'] || '').trim().length > 1; }
  function valid(i) {
    var sec = secs()[i], bad = [];
    sec.f.forEach(function (f) { if (f.req && !filled(sec, f)) bad.push(k(sec, f)); });
    bad.forEach(function (key) { var w = $('#bf-body [data-k="' + key + '"]'); if (w) w.classList.add('bad'); });
    if (bad.length) { var w0 = $('#bf-body .bad'); if (w0) w0.scrollIntoView({ behavior: 'smooth', block: 'center' }); WIY.toast('Заповніть поля, позначені *'); }
    return !bad.length;
  }
  function val(sec, f) {
    var v = data[k(sec, f)], o = data[k(sec, f) + '.other'];
    var s = Array.isArray(v) ? v.join(', ') : (v || '');
    if (o && o.trim()) s = (s ? s + '; ' : '') + 'інше: ' + o.trim();
    return s.trim();
  }
  function text() {
    var out = ['ТЗ: ' + B[svc], 'Знижка: −10% (замовлення через сайт)', ''];
    secs().forEach(function (sec) {
      var rows = sec.f.map(function (f) { var v = val(sec, f); return v ? '• ' + f.l + ': ' + v : ''; }).filter(Boolean);
      if (rows.length) { out.push('▸ ' + sec.t.toUpperCase()); out = out.concat(rows); out.push(''); }
    });
    return out.join('\n').trim();
  }
  function send() {
    var S = secs();
    for (var i = 0; i < S.length; i++) { if (!S[i].f.every(function (f) { return !f.req || filled(S[i], f); })) { step = i; render(); valid(i); return; } }
    /* Розбиваємо ТЗ на частини, щоб кожне повідомлення в Telegram вмістилося (ліміт 4096 символів) */
    var parts = [], cur = {}, len = 0;
    S.forEach(function (sec) { sec.f.forEach(function (f) {
      var v = val(sec, f); if (!v) return;
      var key = sec.t + ' · ' + f.l; if (v.length > 900) v = v.slice(0, 900) + '…';
      if (len + key.length + v.length > 3000) { parts.push(cur); cur = {}; len = 0; }
      cur[key] = v; len += key.length + v.length + 4;
    }); });
    parts.push(cur);
    parts[0]['Знижка'] = '−10% (замовлення через сайт)';
    var btn = $('#bf-next'); btn.disabled = true; btn.textContent = 'Відправляємо…';
    var name = val(S[0], S[0].f[0]);
    var chain = Promise.resolve(true);
    parts.forEach(function (p, i) { chain = chain.then(function (okAll) { return WIY.sendLead('ТЗ · ' + B[svc] + ' · ' + name + (parts.length > 1 ? ' (' + (i + 1) + '/' + parts.length + ')' : ''), p).then(function (ok) { return okAll && ok; }); }); });
    chain.then(function (ok) {
      btn.disabled = false;
      if (!ok) { btn.textContent = 'Надіслати ТЗ'; return; }
      $('#bf-body').innerHTML = '<div class="bf-done"><div class="ok">✓</div><h3>ТЗ отримано!</h3><p>' + esc(name) + ', дякуємо. Ми вивчимо ваше ТЗ і надішлемо точну ціну та строки — зазвичай протягом кількох годин у робочий час.</p><p>Збережіть копію ТЗ собі:</p><button type="button" class="btn btn-o" id="bf-dl2">⬇ Завантажити копію ТЗ</button></div>';
      $('#bf-dl2').onclick = download;
      $('#bf-nav').style.display = 'none'; $('#bf-bar').style.width = '100%';
      try { localStorage.removeItem(KEY()); } catch (e) {}
      window.scrollTo({ top: root.offsetTop - 100, behavior: 'smooth' });
    });
  }
  function download() {
    var b = new Blob([text() + '\n\n— WORLD IS YOUR IT · worldisyourit.com'], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'TZ-' + svc + '.txt'; document.body.appendChild(a); a.click(); a.remove();
  }

  root.innerHTML =
    '<div class="bf-svc" id="bf-svc">' + Object.keys(B).map(function (s) { return '<button type="button" data-s="' + s + '">' + B[s] + '</button>'; }).join('') + '</div>' +
    '<div class="bf-card"><div class="bf-top"><h2 id="bf-title"></h2><span class="bf-saved" id="bf-saved">✓ Збережено</span></div>' +
    '<div class="bf-prog"><i id="bf-bar"></i></div><div class="bf-steps" id="bf-steps"></div>' +
    '<div class="bf-body" id="bf-body"></div>' +
    '<div class="bf-nav" id="bf-nav"><button type="button" class="btn btn-o" id="bf-back">← Назад</button><button type="button" class="btn btn-o" id="bf-dl">⬇ Копія ТЗ</button><button type="button" class="btn btn-p" id="bf-next"></button></div></div>';
  $('#bf-svc').addEventListener('click', function (e) { var b = e.target.closest('[data-s]'); if (!b) return; svc = b.dataset.s; step = 0; load(); history.replaceState(null, '', '?s=' + svc); render(); });
  $('#bf-steps').addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (!b) return; var n = +b.dataset.go; if (n > step && !valid(step)) return; step = n; render(); $('#bf-body').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  $('#bf-back').onclick = function () { if (step) { step--; render(); } };
  $('#bf-dl').onclick = download;
  $('#bf-next').onclick = function () {
    var S = secs();
    if (step === S.length) return send();
    if (!valid(step)) return;
    step++; render(); window.scrollTo({ top: root.getBoundingClientRect().top + scrollY - 90, behavior: 'smooth' });
  };
  load(); render();
})();
