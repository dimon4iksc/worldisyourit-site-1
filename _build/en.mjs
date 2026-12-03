// Англійська версія сайту (/en/) — одна сторінка з тими ж послугами, цінами й умовами, що й українська.
// Ціни для іноземних клієнтів — у доларах; пакети Ads/Maps задані в гривнях і перераховуються за RATE.
import { SITE, EMAIL, TG, I, ey, EN_SERVICES, RATE, faqHTML, faqLD } from './layout.mjs';
import { CASES, svcIcon } from './content.mjs';

const usd = uah => '$' + Math.round(uah / RATE / 5) * 5;

// ── Кейси англійською ──
const CASES_EN = {
  proshpalery: { niche: 'Wallpaper store', short: 'Turnkey landing page: one-page website, basic SEO, domain and free hosting.', tags: ['Landing page', 'SEO', 'GitHub Pages', 'Domain'] },
  carlux: { niche: 'Car detailing studio', short: 'Redesign of an existing website without losing SEO rankings, a Telegram bot for leads and Google Analytics.', tags: ['Redesign', 'Telegram bot', 'Google Analytics', 'SEO', 'Speed'] },
  esteticderm: { niche: 'Cosmetology clinic, Lviv', short: 'Migration from an old WordPress site to a new one without losing rankings, redesign, Telegram bot and Google Ads.', tags: ['WordPress → new site', 'Redesign', 'Telegram bot', 'SEO', 'Google Ads'] },
};
const caseCardEn = c => {
  const e = CASES_EN[c.slug] || {};
  const img = c.cover
    ? `<img class="shot" src="${c.img}" alt="${c.name} website" loading="lazy">`
    : `<img src="${c.img}" alt="${c.name} logo" loading="lazy" style="position:relative;z-index:2;max-width:78%;max-height:70%">`;
  return `<a class="case-card rv" href="${c.url}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;display:block">
    <div class="case-preview" style="background:${c.bg}">${img}
      <div class="site-label"><span style="font-size:.72rem;font-weight:600;color:var(--accent2);letter-spacing:.04em">${c.url.replace(/https?:\/\//, '').replace(/\/$/, '')}</span><div class="live-dot" title="Live website"></div></div>
    </div>
    <div class="case-info"><div class="case-niche">${e.niche || c.niche}</div><div class="case-name">${c.name}</div><div class="case-desc">${e.short || c.short}</div></div>
    <div class="case-tags">${(e.tags || c.tags).map(t => `<span class="ctag">${t}</span>`).join('')}</div>
  </a>`;
};

// ── Пакети сайтів ──
const plan = (o, i) => `<div class="plan${o.feat ? ' feat' : ''} rv" data-delay="${i * 70}">${o.feat ? '<div class="plan-badge">Most popular</div>' : ''}<div class="plan-name">${o.n}</div><div class="plan-desc">${o.d}</div><div class="plan-price">from $${o.usd}</div><div class="plan-period">${o.per}</div>
    <ul class="plan-feats">${o.f.map(x => `<li>${x}</li>`).join('')}</ul>${o.note ? `<p class="plan-note">${o.note}</p>` : ''}<a href="#contact" class="plan-cta">Order</a></div>`;
const PLANS = `<div class="plans plans-4">${[
  { n: 'Landing page', d: 'To get started — minimal risk, fast launch', usd: 150, per: '1 page · from 3 days', f: ['One-page website for one service', 'Adapted for phones and tablets', 'Basic SEO (meta tags, headings)', 'Lead / call-back form', 'Help with domain and hosting'] },
  { n: 'Multi-page', d: 'A full website for a serious online presence', usd: 300, per: '3–10 pages · from 5 days', feat: 1, f: ['A separate page for each service', 'Basic SEO on every page', 'Telegram bot for leads', 'Google Analytics + Search Console', 'Speed optimisation'] },
  { n: 'Corporate', d: 'For companies with many services, cases and a team', usd: 500, per: 'from 10 days', f: ['Everything in “Multi-page”', 'Cases, team, reviews, blog', 'SEO structure for every service', 'Multiple languages if needed', '1 month of support after launch'] },
  { n: 'Online store', d: 'Catalogue, cart, orders and product management', usd: 700, per: 'from 14 days', f: ['Catalogue with filters and search', 'Cart and checkout', 'Admin panel for products and orders', 'Online payments and delivery (if needed)', 'Advanced SEO for categories and products'], note: 'Final price depends on the number of products, the admin panel and integrations (payments, delivery, CRM).' },
].map(plan).join('')}</div>`;

// ── Google Ads + Google Maps ──
const adsCard = (o, i) => {
  const rows = o.p.map(([m, sum]) => {
    const full = o.p[0][1] * m, pct = Math.round((full - sum) / full * 100);
    return `<div class="ad-row${m === 3 ? ' best' : ''}"><div class="ad-m">${m} month${m > 1 ? 's' : ''}</div><div class="ad-sum">≈ ${usd(sum)}<small>${m > 1 ? `≈ ${usd(sum / m)}/mo` : 'monthly'}</small></div>${pct > 0 ? `<div class="ad-save">−${pct}%<small>you save</small></div>` : '<div class="ad-save muted">—</div>'}</div>`;
  }).join('');
  return `<div class="ad-card rv" data-delay="${i * 80}"><div class="ad-ico">${I[o.ico]}</div><div class="ad-n">${o.n}</div><div class="ad-d">${o.d}</div>${rows}<ul class="ticks">${o.f.map(x => `<li>${x}</li>`).join('')}</ul><a href="#contact" class="plan-cta">Discuss launch</a></div>`;
};
const ADS = `<div class="ads-grid">${[
  { ico: 'target', n: 'Google Ads', d: 'Ads for your website in Google Search + your pin on Google Maps. Website-only is possible too.', p: [[1, 6500], [3, 15000], [6, 26000]], f: ['Campaign set up for your services and city', 'Keywords, negative keywords, ad copy', 'Your address and pin shown on Google Maps', 'Lead tracking in Google Analytics', 'Weekly optimisation and a monthly report'] },
  { ico: 'pin', n: 'Google Maps profile', d: 'Pin only: promotion of your business profile on Google Maps, without website ads.', p: [[1, 4500], [3, 11000], [6, 20000]], f: ['Creating or optimising your business profile', 'Categories, services, photos, opening hours', 'Posts and work with reviews', 'Local keywords for Maps search', 'Report: views, calls, directions'] },
].map(adsCard).join('')}</div>
<p class="ads-note rv">Prices are set in Ukrainian hryvnia; dollar amounts are approximate. The Google ad budget itself is paid separately, directly to Google from your account. 3 and 6-month packages are paid upfront for the whole period.</p>`;

// ── Підтримка ──
const SUPPORT = `<div class="support-grid">
  <div class="sup-card rv"><div class="sup-name">Basic support</div><div class="sup-price">from $30/mo</div><div class="sup-desc">Uptime monitoring, small edits (up to 3 h/month), content updates on request. For landing pages and small websites.</div><a class="sup-cta" href="#contact">Get started →</a></div>
  <div class="sup-card rv"><div class="sup-name">Advanced support</div><div class="sup-price">from $80/mo</div><div class="sup-desc">Up to 10 h of edits and improvements, SEO ranking monitoring, a monthly traffic report. For growing businesses.</div><a class="sup-cta" href="#contact">Get started →</a></div>
  <div class="sup-card rv"><div class="sup-name">One-off fixes & SEO</div><div class="sup-price">By scope</div><div class="sup-desc">No subscription: bug fixes, a new page or block, an integration, SEO improvements. We quote the price before we start — you pay only for the task.</div><a class="sup-cta" href="#contact">Describe the task →</a></div>
  <div class="sup-card rv sup-free"><div class="sup-name">Website audit</div><div class="sup-price">Free</div><div class="sup-desc">I personally review your website: speed, mobile version, SEO, forms, email. You get a list of issues and what to do about them.</div><a class="sup-cta" href="#contact">Request an audit →</a></div>
</div>`;

// ── Умови ──
const TERMS = `<div class="terms-grid">
  <div class="box rv"><div class="t-ico">${I.card}</div><h3>Pay in two parts</h3><p><b>50%</b> before we start, <b>50%</b> after you accept the finished website. The price is fixed in writing and doesn't change.</p></div>
  <div class="box rv" data-delay="60"><div class="t-ico">${I.globe}</div><h3>Domain & hosting — separately</h3><p>The domain is paid directly to the registrar (usually $12–25/year) and registered to you. Hosting is by agreement: for many websites, such as a landing page or a service site, it can be <b>free</b>.</p></div>
  <div class="box rv" data-delay="120"><div class="t-ico">${I.shield}</div><h3>The website is yours</h3><p>Code, domain, analytics and all access are handed over to you. No lock-in to us or to paid website builders — you can move the site anywhere.</p></div>
</div>`;



const quickFormEn = () => `<section class="sec" style="padding-top:0" id="form"><span id="contact"></span>
  ${ey('Start')}
  <h2 class="st rv">Tell us about your project</h2>
  <p class="ss rv">We reply within 1 hour. No complex specs needed — just describe your business.</p>
  <div class="qf rv">
    <div class="urgency-bar">${I.clock.replace('<svg', '<svg width="15" height="15"')}We reply on <strong>Telegram</strong> or at <strong>${EMAIL}</strong> within 1 hour</div>
    <div class="fr">
      <div class="ff"><label for="h-name">Your name</label><input type="text" id="h-name" placeholder="John" autocomplete="name"></div>
      <div class="ff"><label for="h-ct">Telegram, WhatsApp, phone or email</label><input type="text" id="h-ct" placeholder="@username"></div>
    </div>
    <div class="fr">
      <div class="ff"><label for="h-niche">Business / niche</label><input type="text" id="h-niche" placeholder="Beauty salon, law firm, delivery…"></div>
      <div class="ff"><label for="h-bud">Budget</label><select id="h-bud"><option value="">Choose</option><option>Up to $300</option><option>$300 – $500</option><option>$500 – $800</option><option>Over $800</option><option>Ads / Google Maps</option><option>Not sure yet</option></select></div>
    </div>
    <div class="fr"><div class="ff full"><label for="h-goal">Task</label><textarea id="h-goal" placeholder="I need a website / ads / SEO so that people leave requests, call or buy online…"></textarea></div></div>
    <button class="btn-sub mag" data-src="EN" onclick="submitQ(this)">${I.send}Send request</button>
    <p style="font-size:.72rem;color:var(--t3);margin-top:13px;line-height:1.5">By clicking the button you agree to our <a href="/privacy/" style="color:var(--t2)">privacy policy</a>. No spam.</p>
  </div>
</section>`;

const FAQ_EN = [
  { q: 'How long does it take to build a website?', a: 'A landing page usually takes 3–5 working days. A multi-page website takes 5–14 days. A corporate website takes from 10 days, an online store from 14 to 30 days, depending on the number of products, the admin panel and integrations.' },
  { q: 'What do you need from me to start?', a: 'Just a short description of your business, niche and the goal of the website. No technical specification needed — we ask all the questions ourselves and suggest a solution.' },
  { q: 'Are there hidden extra charges after the price is agreed?', a: 'No. The price we name after the brief call is final. Extra payment is only possible if you ask to add something that wasn’t discussed before.' },
  { q: 'How does payment work?', a: '50% upfront and 50% after you accept the finished website. Support is paid monthly; Google Ads and Google Maps packages for 3 or 6 months are paid upfront for the period.' },
  { q: 'Do you handle hosting, domain and email?', a: 'Yes. We help choose and register a domain, connect hosting and set up business email on your domain (e.g. info@yourdomain.com). The domain is paid separately, directly to the registrar. Hosting is by agreement: for many websites it can be free, as with proshpalery.com.ua.' },
  { q: 'Will the website work on mobile?', a: 'Absolutely. We test every website on phones, tablets and large monitors. Mobile adaptation is a basic requirement, not an option.' },
  { q: 'Is there support after launch?', a: '30 days of technical warranty — free. After that, monthly support from $30/month or one-off improvements priced by scope. A website audit is free.' },
  { q: 'Do you run Google Ads?', a: 'Yes. We collect keywords for your services, add negative keywords, set cost-per-click and daily budget limits and monitor spending. Packages start from ≈ $140/month (website + Google Maps) or ≈ $100/month (Google Maps only).' },
  { q: 'Can you move my website off WordPress?', a: 'Yes — that is our redesign service. We rebuild the site as fast hand-coded pages, keep the page addresses and SEO, and the code becomes your property. The cost is calculated like a new website of the same size.' },
  { q: 'Do you connect a Telegram bot for leads?', a: 'Yes. In packages from “Multi-page” and up (as an option for a landing page): when a client fills in the form, the request instantly arrives in your Telegram.' },
];

const GUAR_EN = [
  { t: 'Fixed price', d: 'Cost and scope are fixed in writing (Telegram or email) before we start. The price doesn’t change unless you expand the scope yourself.' },
  { t: 'Pay in stages', d: '50% upfront, the remaining 50% after you accept the finished website. You never pay everything in advance.' },
  { t: 'Deadline in the agreement', d: 'The launch date is agreed before we start. If we miss it through our fault — 5% discount for every day of delay (up to 25%).' },
  { t: '2 rounds of design edits', d: 'Up to two full rounds of design edits at no extra cost. Small text edits — unlimited until launch.' },
  { t: '30-day technical warranty', d: 'For a month after launch we fix any technical errors caused by us — free of charge.' },
  { t: 'The website is fully yours', d: 'Domain, hosting, code, Google Analytics and the ads account are registered to you. We hand over all access — no lock-in to the studio.' },
];

const REVIEWS_EN = [
  { t: 'They built a landing page for our wallpaper store in 5 days. Dmytro helped with the domain and hosting himself — we didn’t have to figure anything out. The website is live and looks great.', n: 'ProShpalery', b: 'proshpalery.com.ua', a: 'P' },
  { t: 'They redesigned our old website — it became modern and fast. They connected a Telegram bot and Analytics. Now we see where clients come from and don’t lose a single request.', n: 'CarLux Detailing', b: 'carlux.com.ua', a: 'C' },
  { t: 'We had an old WordPress website — slow and outdated. They moved it to a new one without losing Google rankings and raised us higher in search. Very satisfied.', n: 'EsteticDerm', b: 'esteticderm.lviv.ua', a: 'E' },
];
const reviewsEn = () => `<div class="reviews-grid">${REVIEWS_EN.map((r, i) => `<div class="rv-card rv" data-delay="${i * 80}"><div class="stars">${'<span class="star">★</span>'.repeat(5)}</div><div class="rv-text">${r.t}</div><div class="rv-author"><div class="rv-ava">${r.a}</div><div><div class="rv-name">${r.n}</div><div class="rv-biz">${r.b}</div></div></div></div>`).join('')}</div>`;
const guarEn = () => `<div class="guar">${GUAR_EN.map((g, i) => `<div class="g-card rv" data-delay="${(i % 3) * 80}"><div class="g-ico">✓</div><div class="g-t">${g.t}</div><div class="g-d">${g.d}</div></div>`).join('')}</div>`;

const logosEn = () => `<section class="sec" style="padding-bottom:0">
  ${ey('Trusted by')}
  <div class="logos">
    <a class="logo-card rv" href="https://esteticderm.lviv.ua/" target="_blank" rel="noopener" aria-label="EsteticDerm">
      <img src="/assets/clients/esteticderm-icon.png" alt="" style="max-height:60px"><span class="lw"><b style="color:#e6c8a8">EsteticDerm</b><small>Cosmetology clinic · Lviv</small></span>
    </a>
    <a class="logo-card rv" data-delay="80" href="https://www.carlux.com.ua/" target="_blank" rel="noopener" aria-label="CarLux Detailing">
      <img src="/assets/clients/carlux-logo-hero.png" alt="CarLux Detailing" style="max-height:58px">
    </a>
    <a class="logo-card rv" data-delay="160" href="https://proshpalery.com.ua/" target="_blank" rel="noopener" aria-label="ProShpalery">
      <img class="icon-sq" src="/assets/clients/proshpalery-icon.png" alt=""><span class="ld-text">PRO <span>ШПАЛЕРИ</span></span>
    </a>
  </div>
</section>`;

const POSTS_EN = [
  ['skilky-koshtuie-sait', 'How much does a small-business website cost in 2026', 'Prices for landing pages, multi-page websites and online stores — and what affects them.'],
  ['lending-chy-bagatostorinkovyi-sait', 'Landing page or multi-page website: what to choose', 'When one page is enough and when you need a full website.'],
  ['google-ads-bez-zlyvu-biudzhetu', 'Google Ads for local business: how not to waste the budget', 'Keywords, negative keywords and limits that keep ad spend under control.'],
];

const svcHref = s => s.slug === 'google-ads' ? '#ads' : s.slug === 'support' ? '#support' : '#pricing';
const plusIco = I.plus.replace('<svg', '<svg width="16" height="16"');

export const EN_PAGE = {
  path: '/en/', home: true, lang: 'en', active: '', alt: { uk: '/', en: '/en/' },
  title: 'WORLD IS YOUR IT — websites, Google Ads, SEO | Lviv, Ukraine',
  desc: 'Web studio WORLD IS YOUR IT: turnkey websites from $150 in 3+ days, Google Ads & Google Maps, WordPress redesign, SEO, support. Real client cases.',
  jsonld: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'WORLD IS YOUR IT', url: SITE + '/en/', inLanguage: 'en' }, faqLD(FAQ_EN)],
  body: `<section id="hero">
  <div class="stars-bg" aria-hidden="true"></div>
  <canvas id="globe-c" aria-hidden="true"></canvas>
  <div id="hi">
    <div class="badge"><div class="bdot"></div>WEB STUDIO LVIV • Worldwide online</div>
    <h1>Websites that <em class="rot-word" data-words="sell|impress|work 24/7">sell</em> —<br>fast, turnkey<br>and fairly priced</h1>
    <p class="hp">Website development, Google Ads and SEO for small and medium businesses. Fixed price, deadlines in the agreement, all access registered to you.</p>
    <div class="hbtns">
      <button class="btn-p mag" onclick="openModal()">${plusIco}Calculate the cost</button>
      <a href="#form" class="btn-s">${I.send.replace('<svg', '<svg width="17" height="17"')}Discuss a project</a>
    </div>
    <div class="stats">
      <div><div class="sn">10+</div><div class="sl">projects launched</div></div>
      <div><div class="sn">from 3 days</div><div class="sl">launch time</div></div>
      <div><div class="sn">$150</div><div class="sl">starting price</div></div>
    </div>
    <div class="trust-row">
      <div class="tbadge">${I.shield}Real cases</div>
      <div class="tbadge">${I.dollar}Fixed price</div>
      <div class="tbadge">${I.bolt}Launch from 3 days</div>
      <div class="tbadge">${I.chat}Reply within 1 hour</div>
    </div>
  </div>
</section>
<div class="mq" id="mq-wrap" aria-hidden="true"><div class="mq-t" id="mq-t" data-items="TURNKEY WEBSITES|GOOGLE ADS|SEO|LAUNCH FROM 3 DAYS|REAL CASES|FROM $150|WORDPRESS REDESIGN|GOOGLE MAPS|TELEGRAM LEAD BOT|BUSINESS EMAIL"></div></div>

${logosEn()}

<section class="sec" id="services">
  ${ey('Services')}
  <h2 class="st rv">Everything your business<br>needs online</h2>
  <p class="ss rv">From domain and email to website, ads and support — in one pair of hands, without extra contractors.</p>
  <div class="svc-grid">${EN_SERVICES.map((s, i) => `<a class="svc rv" id="s-${s.slug}" data-delay="${(i % 3) * 80}" href="${svcHref(s)}">${svcIcon(s.icon)}<div class="svc-t">${s.t}</div><div class="svc-d">${s.d}</div><div class="svc-p">${s.p} →</div></a>`).join('')}</div>
</section>

<section class="zoom">
  <div class="zoom-pin">
    <div class="zoom-card">
      <h2 class="zoom-h">Your website is a manager<br>who works <em>24/7</em></h2>
      <p class="zoom-p">Never sick, never on holiday, and takes requests even at 3 a.m. All that’s left is to “hire” it.</p>
      <div class="zoom-cta"><button class="btn-w" onclick="openModal()">⚡ Calculate the cost</button><a href="#cases" class="btn-wo">See cases</a></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="lb">
    <div>
      ${ey('What it looks like')}
      <h2 class="st rv">Your website —<br>in 3 days, not 3 months</h2>
      <p class="ss rv" style="margin-bottom:0">This is how a landing page launch goes. No weeks of approvals and no disappearing contractors.</p>
      <ol class="lb-steps">
        <li><b>1</b>Day 1 — structure and copy</li>
        <li><b>2</b>Day 2 — design in your style</li>
        <li><b>3</b>Day 3 — form, Telegram bot, SEO</li>
        <li><b>4</b>Launch — the first request</li>
      </ol>
      <div class="hbtns"><button class="btn-p mag" onclick="openModal()">I want a website like this</button><a href="#pricing" class="btn-s">See prices</a></div>
    </div>
    <div class="bw" data-s="0" aria-hidden="true">
      <div class="bw-bar"><i></i><i></i><i></i><div class="bw-url">🔒 yourbusiness.com</div></div>
      <div class="bw-body">
        <div class="wf wf-nav"></div>
        <div class="wf wf-hero"><span></span><span></span><span></span></div>
        <div class="wf-row"><div class="wf wf-card"></div><div class="wf wf-card"></div><div class="wf wf-card"></div></div>
        <div class="wf wf-form"></div>
        <div class="bw-toast">✈ New request from the website<small>Emma · “I’d like to book a consultation”</small></div>
        <div class="bw-badge">● Website online</div>
      </div>
    </div>
  </div>
</section>

<section class="sec" style="padding-top:0">
  <div class="cta-band rv">
    <div><h2>Already have a website? Check it in 30 seconds</h2><p>Speed, SEO, mobile version and email settings — free, no sign-up. (The checker interface is in Ukrainian.)</p></div>
    <form class="chk-form" style="flex:1;max-width:520px" onsubmit="location.href='/check/?url='+encodeURIComponent(this.u.value);return false"><input name="u" placeholder="yoursite.com" aria-label="Website address" required><button class="btn-p" type="submit">Check</button></form>
  </div>
</section>

<section class="sec" style="padding-top:0">
  ${ey('Advantages')}
  <h2 class="st rv">Why clients choose us</h2>
  <p class="ss rv">You talk directly to the developer who builds your project — no managers and no broken telephone.</p>
  <div class="bento">
    <div class="bc rv"><div class="bc-num">01</div><div class="bc-ico">${I.bolt}</div><div class="bc-t">Launch from 3 days</div><div class="bc-d">We don’t stretch it over months. A landing page is ready in 3–5 days — while competitors wait, your website is already working.</div></div>
    <div class="bc rv" data-delay="80"><div class="bc-num">02</div><div class="bc-ico">${I.dollar}</div><div class="bc-t">Honest fixed price</div><div class="bc-d">From $150. The price is fixed in writing before we start, 50/50 payment — no hidden extras.</div></div>
    <div class="bc rv" data-delay="160"><div class="bc-num">03</div><div class="bc-ico">${I.users}</div><div class="bc-t">Directly with the developer</div><div class="bc-d">No middlemen: quick replies, plain language, no bureaucracy.</div></div>
    <div class="bc rv"><div class="bc-num">04</div><div class="bc-ico">${I.monitor}</div><div class="bc-t">Mobile + SEO in every package</div><div class="bc-d">The website works right on phone, tablet and desktop. Basic SEO so people find you on Google.</div></div>
    <div class="bc rv" data-delay="80"><div class="bc-num">05</div><div class="bc-ico">${I.shield}</div><div class="bc-t">Real cases, not templates</div><div class="bc-d">Live client websites you can open and check yourself.</div></div>
    <div class="bc rv" data-delay="160"><div class="bc-num">06</div><div class="bc-ico">${I.chat}</div><div class="bc-t">Leads straight to Telegram</div><div class="bc-d">When a client fills in the form, you get a message instantly. Not a single request gets lost.</div></div>
  </div>
</section>

<section class="sec" id="process" style="padding-top:0">
  <div class="tl">
    ${ey('Process')}
    <h2 class="st rv">From the first “hi”<br>to a finished website</h2>
    <p class="ss rv">No complex specs or bureaucracy. Just write to us — we’ll figure out the rest together.</p>
    <div class="tl-steps">
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">01</div><div class="tl-t">Request and brief</div><div class="tl-d">You briefly describe your business and goal. Within an hour we clarify the details and name the deadline and a fixed price.</div></div>
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">02</div><div class="tl-t">Structure and design</div><div class="tl-d">We plan the page logic and visuals so a visitor instantly understands your benefit. Up to two rounds of edits at no extra cost.</div></div>
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">03</div><div class="tl-t">Development and SEO</div><div class="tl-d">We build a responsive website and set up basic SEO right away: meta tags, speed, structure.</div></div>
      <div class="tl-step rv"><div class="tl-dot"></div><div class="tl-num">04</div><div class="tl-t">Launch and handover</div><div class="tl-d">We test on all devices, connect the Telegram bot and Google Analytics, and hand over all access. Then — 30 days of technical warranty.</div></div>
    </div>
  </div>
</section>

<section class="sec" id="cases" style="padding-top:0">
  ${ey('Cases')}
  <h2 class="st rv">Work you can<br>open and check</h2>
  <p class="ss rv">Live client websites — not mock-ups or “concepts”.</p>
  <div class="cases-grid">${CASES.map(caseCardEn).join('')}</div>
</section>

<section class="sec" id="pricing" style="padding-top:0">
  ${ey('Pricing')}<h2 class="st rv">Website packages</h2>
  <p class="ss rv">The final price is fixed in writing after a free 10-minute brief call.</p>
  ${PLANS}
</section>

<section class="sec" style="padding-top:0">
  <div class="cta-band rv">
    <div><h2>Stuck on an old WordPress site?</h2><p>We rebuild it as a fast, modern hand-coded website — keeping your SEO, and the code becomes your property. Priced like a new website of the same size.</p></div>
    <div class="hbtns"><a href="#form" class="btn-p mag">Discuss a redesign</a></div>
  </div>
</section>

<section class="sec" id="ads" style="padding-top:0">
  ${ey('Google Ads & Google Maps')}<h2 class="st rv">Ads packages</h2>
  <p class="ss rv">The longer the package, the lower the monthly price.</p>
  ${ADS}
</section>

<section class="sec" id="support" style="padding-top:0">
  ${ey('Support')}<h2 class="st rv">Support, fixes and a free audit</h2>
  ${SUPPORT}
</section>

<section class="sec" style="padding-top:0">
  ${ey('Terms')}<h2 class="st rv">Payment and ownership</h2>
  ${TERMS}
</section>

<section class="sec" style="padding-top:0">
  ${ey('Guarantees')}
  <h2 class="st rv">We work transparently</h2>
  <p class="ss rv">Terms we fix before every project starts.</p>
  ${guarEn()}
</section>

<section class="sec" style="padding-top:0">
  ${ey('Reviews')}
  <h2 class="st rv">What clients say</h2>
  ${reviewsEn()}
</section>

<section class="sec" id="faq" style="padding-top:0">
  ${ey('FAQ')}<h2 class="st rv">Questions</h2>
  ${faqHTML(FAQ_EN)}
</section>

<section class="sec" style="padding-top:0">
  ${ey('Blog')}
  <h2 class="st rv">Useful for business owners</h2>
  <p class="ss rv">Articles are in Ukrainian.</p>
  <div class="posts">${POSTS_EN.map(([slug, t, d], i) => `<a class="post rv" data-delay="${i * 80}" href="/blog/${slug}/" hreflang="uk"><div class="post-m">Article · UA</div><div class="post-t">${t}</div><div class="post-d">${d}</div><div class="svc-p">Read →</div></a>`).join('')}</div>
</section>

${quickFormEn()}`,
};
