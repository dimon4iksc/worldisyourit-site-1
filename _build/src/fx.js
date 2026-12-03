
// ═══════════ V4: ЕФЕКТИ, ПЕРЕВІРКА САЙТУ, КАЛЬКУЛЯТОР → ПРОПОЗИЦІЯ ═══════════
// Ключ Google PageSpeed API (необов'язково; без нього працює, але з лімітом запитів).
// Ключ обмежений у Google Cloud: тільки PageSpeed API і тільки worldisyourit.com (+ localhost:8080).
const PSI_KEY='AIzaSyCztnGkb7LKw2S3UUn0tIcJXTdSbNrNkNc';
const RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=window.matchMedia('(pointer:fine)').matches;

function initFx(){
  // Прогрес прокрутки
  const sp=document.getElementById('sp');
  const fcta=document.getElementById('fcta'),form=document.getElementById('form');
  const tl=document.querySelector('.tl-steps');
  function onScroll(){
    const h=document.documentElement.scrollHeight-innerHeight;
    if(sp)sp.style.transform='scaleX('+(h>0?scrollY/h:0)+')';
    if(fcta){
      let show=scrollY>innerHeight*.8;
      if(form){const r=form.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)show=false}
      if(document.getElementById('mol')?.classList.contains('open'))show=false;
      if(zm){const r=zm.getBoundingClientRect();if(r.top<innerHeight*.5&&r.bottom>innerHeight*.5)show=false}
      fcta.classList.toggle('show',show);
    }
    if(tl){const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));tl.style.setProperty('--tlp',p.toFixed(3))}
    if(zm){
      const r=zm.getBoundingClientRect(),tot=r.height-innerHeight;
      if(r.top<innerHeight&&r.bottom>0){
        const pr=Math.min(1,Math.max(0,-r.top/tot)),cl=v=>Math.min(1,Math.max(0,v));
        zm.style.setProperty('--p',cl(pr/.6).toFixed(3));
        zm.style.setProperty('--q',cl((pr-.55)/.3).toFixed(3));
      }
    }
  }
  // Секція, що розсувається на весь екран
  const zm=RM?null:document.querySelector('.zoom');
  if(zm)zm.classList.add('zoom-on');
  addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Зірки в hero
  const sb=document.querySelector('.stars-bg');
  if(sb&&!RM){let h='';for(let i=0;i<70;i++)h+=`<i style="left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${(Math.random()*4).toFixed(2)}s;animation-duration:${(3+Math.random()*4).toFixed(2)}s;transform:scale(${(.4+Math.random()*.9).toFixed(2)})"></i>`;sb.innerHTML=h}

  // Слово, що змінюється в заголовку
  const rw=document.querySelector('.rot-word');
  // Усі слова лежать в одній клітинці сітки: ширина = найдовше слово, тож рядок не «стрибає»
  if(rw&&!RM){
    const w=rw.dataset.words.split('|');let i=0;
    // Тире після слова «приклеюємо» до кожного варіанта, щоб воно не падало окремим рядком
    let tail='';const nx=rw.nextSibling;
    if(nx&&nx.nodeType===3&&/^\s*—/.test(nx.textContent)){tail='<i class="rw-d"> —</i>';nx.textContent=nx.textContent.replace(/^\s*—/,'')}
    rw.innerHTML=w.map((x,k)=>`<span${k?' aria-hidden="true"':' class="on"'}>${x}${tail}</span>`).join('');
    rw.classList.add('rw-grid');const sp=rw.children;
    // На вузьких екранах зменшуємо слово, щоб найдовший варіант влазив в один рядок
    const fit=()=>{rw.style.fontSize='';const av=rw.parentElement.clientWidth,ww=rw.getBoundingClientRect().width;if(ww>av)rw.style.fontSize=(Math.floor(av/ww*100)/100)+'em'};
    fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
    setInterval(()=>{sp[i].classList.remove('on');sp[i].setAttribute('aria-hidden','true');i=(i+1)%w.length;sp[i].classList.add('on');sp[i].removeAttribute('aria-hidden')},2600);
  }

  // 3D-нахил карток кейсів
  if(FINE&&!RM)document.querySelectorAll('.case-card').forEach(c=>{
    c.classList.add('tilt');
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-3px)`});
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });

  // «Збираємо сайт наживо»
  const bw=document.querySelector('.bw');
  if(bw){
    const lis=document.querySelectorAll('.lb-steps li');
    const run=()=>{let s=0;const t=setInterval(()=>{s++;bw.dataset.s=s;lis.forEach((l,i)=>l.classList.toggle('on',i<s));if(s>=4)clearInterval(t)},RM?10:1100)};
    new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){run();o.disconnect()}},{threshold:.45}).observe(bw);
  }

  initCalcs();initCheck();initProposal();
}

// ═══════════ КАЛЬКУЛЯТОР ═══════════
// Курс підставляється під час збірки з _build/layout.mjs (RATE). Ціни нижче — у доларах, показуються в гривнях.
const RATE=/*__RATE__*/42;
const toUah=usd=>Math.ceil(usd*RATE/100)*100;
const fmtG=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+' грн';
const CALC={
  types:{land:{p:150,d:5,n:'Лендінг (1 сторінка)'},multi:{p:300,d:10,n:'Багатосторінковий сайт (3–10 сторінок)'},corp:{p:500,d:14,n:'Корпоративний сайт'},shop:{p:700,d:20,n:'Інтернет-магазин'}},
  urg:{0:{p:0,k:1,n:'Звичайний темп'},1:{p:30,k:.6,n:'Терміново'},2:{p:60,k:.35,n:'Дуже терміново'}},
  adds:{tg:{p:30,d:1,n:'Telegram-бот для заявок'},pay:{p:60,d:2,n:'Онлайн-оплата'},np:{p:80,d:3,n:'Інтеграції: Нова пошта, CRM / 1С'},lang:{p:40,d:2,n:'Мультимовність (укр/eng)'},seo:{p:80,d:2,n:'Просунуте SEO'}},
  feats:{
    land:['Односторінковий сайт з формою заявки','Адаптація під телефони та планшети','Базове SEO: мета-теги, заголовки, швидкість','Допомога з доменом і хостингом'],
    multi:['3–10 сторінок під ваші послуги','Базове SEO на всі сторінки','Google Analytics + Search Console','Адаптація + оптимізація швидкості','Допомога з доменом і хостингом'],
    corp:['Корпоративний сайт: послуги, про компанію, кейси, команда, контакти','SEO-структура під кожну послугу','Google Analytics + Search Console','Адаптація + оптимізація швидкості','1 місяць підтримки після запуску','Допомога з доменом, хостингом і поштою'],
    shop:['Інтернет-магазин: каталог з фільтрами, кошик, оформлення замовлення','Адмін-панель для товарів і замовлень','Розширене SEO по категоріях і товарах','Google Analytics + Search Console','1 місяць підтримки після запуску'],
  },
};
// Англійська версія калькулятора: ціни в доларах
const CALC_EN={
  types:{land:'Landing page (1 page)',multi:'Multi-page website (3–10 pages)',corp:'Corporate website',shop:'Online store'},
  urg:{0:'Normal pace',1:'Urgent',2:'Very urgent'},
  adds:{tg:'Telegram bot for leads',pay:'Online payments',np:'Integrations: delivery, CRM',lang:'Multilingual (UA/EN)',seo:'Advanced SEO'},
};
const isEn=()=>document.documentElement.lang==='en';
const fmtU=n=>'$'+String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
function calcState(p){
  const root=document.getElementById(p+'-calc');if(!root||!root.querySelector('[name=t]'))return null;
  const t=root.querySelector('[name=t]').value,u=root.querySelector('[name=u]').value;
  const a=[...root.querySelectorAll('[name=a]:checked')].map(x=>x.value);
  return {t,u,a};
}
function calcTotals(s){
  const T=CALC.types[s.t],U=CALC.urg[s.u];
  const price=T.p+U.p+s.a.reduce((x,k)=>x+CALC.adds[k].p,0);
  const days=Math.max(2,Math.ceil(T.d*U.k)+s.a.reduce((x,k)=>x+CALC.adds[k].d,0));
  const grnTotal=toUah(T.p)+toUah(U.p)+s.a.reduce((x,k)=>x+toUah(CALC.adds[k].p),0);
  return {price,days,grnTotal};
}
function renderCalcEn(root,p){
  const sel=(n,o,names)=>`<select name="${n}">${Object.entries(o).map(([k,v])=>`<option value="${k}">${names[k]}${v.p?` — ${n==='u'?'+':'from '}${fmtU(v.p)}`:''}</option>`).join('')}</select>`;
  root.innerHTML=`<div class="ff" style="margin-bottom:12px"><label>Website type</label>${sel('t',CALC.types,CALC_EN.types)}</div>
  <div class="ff" style="margin-bottom:12px"><label>Urgency</label>${sel('u',CALC.urg,CALC_EN.urg)}</div>
  <div class="ff"><label>Extras</label><div class="adds">${Object.entries(CALC.adds).map(([k,v])=>`<label><input type="checkbox" name="a" value="${k}">${CALC_EN.adds[k]} <span style="margin-left:auto;color:var(--t3);white-space:nowrap">+${fmtU(v.p)}</span></label>`).join('')}</div></div>
  <div class="calc-r"><div class="cr-label">Estimated cost</div><div class="cr-price" data-price>from $150</div><div class="cr-usd" data-usd></div><div class="cr-days" data-days></div><div class="cr-note">Exact price after a free 10-minute brief call. 50/50 payment. Domain and hosting are separate.</div></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
    <a href="#form" class="btn-sub" onclick="if(typeof closeModal==='function'&&document.getElementById('mol')?.classList.contains('open'))closeModal()">✉ Discuss this project</a>
  </div>`;
  root.addEventListener('input',()=>updCalc(p));updCalc(p);
}
function renderCalc(root,p){
  if(isEn())return renderCalcEn(root,p);
  const sel=(n,o)=>`<select name="${n}">${Object.entries(o).map(([k,v])=>`<option value="${k}">${v.n}${v.p?` — ${n==='u'?'+':'від '}${fmtG(toUah(v.p))}`:''}</option>`).join('')}</select>`;
  root.innerHTML=`<div class="ff" style="margin-bottom:12px"><label>Тип сайту</label>${sel('t',CALC.types)}</div>
  <div class="ff" style="margin-bottom:12px"><label>Терміновість</label>${sel('u',CALC.urg)}</div>
  <div class="ff"><label>Додатково</label><div class="adds">${Object.entries(CALC.adds).map(([k,v])=>`<label><input type="checkbox" name="a" value="${k}">${v.n} <span style="margin-left:auto;color:var(--t3);white-space:nowrap">+${fmtG(toUah(v.p))}</span></label>`).join('')}</div></div>
  <div class="calc-r"><div class="cr-label">Орієнтовна вартість</div><div class="cr-price" data-price>від ${fmtG(toUah(150))}</div><div class="cr-usd" data-usd>≈ $150</div><div class="cr-days" data-days></div><div class="cr-note">Точна ціна — після безкоштовного 10-хв бриф-дзвінка. Оплата 50/50. Домен і хостинг — окремо.</div></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
    <button class="btn-sub" type="button" onclick="openProposal('${p}')">📄 Отримати комерційну пропозицію</button>
    <a href="/contact/" class="btn-s" style="padding:12px 22px">Обговорити</a>
  </div>`;
  root.addEventListener('input',()=>updCalc(p));updCalc(p);
}
function updCalc(p){
  const root=document.getElementById(p+'-calc'),s=calcState(p);if(!s)return;
  const {price,days,grnTotal}=calcTotals(s);
  if(isEn()){
    const endE=' · by '+addBiz(new Date(),days).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
    rollNum(root.querySelector('[data-price]'),price,v=>'from '+fmtU(v));
    root.querySelector('[data-usd]').textContent=s.t==='shop'?'depends on scope and integrations':'';
    rollNum(root.querySelector('[data-days]'),days,v=>'Launch in ≈ '+v+' working days'+endE);
    return;
  }
  const end=' · до '+fmtD(addBiz(new Date(),days));
  rollNum(root.querySelector('[data-price]'),grnTotal,v=>'від '+fmtG(Math.round(v/100)*100));
  root.querySelector('[data-usd]').textContent='≈ $'+price+(s.t==='shop'?' · залежить від обсягу та інтеграцій':'');
  rollNum(root.querySelector('[data-days]'),days,v=>'Запуск ≈ за '+v+' робоч. '+(v<5?'дні':'днів')+end);
}
// Число, що «прокручується» як лічильник
function rollNum(el,to,fmt){
  const from=+el.dataset.v||0;el.dataset.v=to;
  cancelAnimationFrame(el._raf);
  if(RM||!from||from===to){el.textContent=fmt(to);return}
  el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump');
  const t0=performance.now(),dur=650;
  (function tick(now){const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(from+(to-from)*e));if(k<1)el._raf=requestAnimationFrame(tick)})(t0);
}
function initCalcs(){['c','m'].forEach(p=>{const r=document.getElementById(p+'-calc');if(r&&!r.dataset.ok){r.dataset.ok=1;renderCalc(r,p)}})}
function calcIt(){updCalc('c')}
function calcModal(){updCalc('m')}
function openProposal(p){const s=calcState(p);location.href='/proposal/?t='+s.t+'&u='+s.u+'&a='+s.a.join(',')}
function addBiz(d,n){d=new Date(d);while(n>0){d.setDate(d.getDate()+1);const w=d.getDay();if(w&&w<6)n--}return d}
const fmtD=d=>d.toLocaleDateString('uk-UA',{day:'numeric',month:'long',year:'numeric'});

// ═══════════ КОМЕРЦІЙНА ПРОПОЗИЦІЯ ═══════════
function initProposal(){
  const box=document.getElementById('prop');if(!box)return;
  const q=new URLSearchParams(location.search);
  const s={t:CALC.types[q.get('t')]?q.get('t'):'land',u:CALC.urg[q.get('u')]?q.get('u'):'0',a:(q.get('a')||'').split(',').filter(k=>CALC.adds[k])};
  const nm=document.getElementById('p-name'),bz=document.getElementById('p-biz');
  [nm,bz].forEach(el=>el&&el.addEventListener('input',()=>draw()));
  function draw(){
    const T=CALC.types[s.t],U=CALC.urg[s.u],{price,days,grnTotal}=calcTotals(s),now=new Date();
    const no='WIY-'+now.toISOString().slice(2,10).replace(/-/g,'')+'-'+(s.t[0]+s.u+s.a.length).toUpperCase();
    const name=(nm&&nm.value.trim())||'',biz=(bz&&bz.value.trim())||'';
    const parts=[[.1,'Бриф і структура','узгоджуємо цілі, сторінки, тексти'],[.3,'Дизайн','макет головних екранів, до 2 кіл правок'],[.45,'Розробка','верстка, адаптація, SEO, інтеграції'],[.15,'Тестування і запуск','домен, аналітика, передача доступів']];
    let cur=now,rows='';
    parts.forEach(([k,n,d],i)=>{const st=new Date(cur),len=Math.max(1,Math.round(days*k)),en=i===parts.length-1?addBiz(now,days):addBiz(cur,len);rows+=`<tr><td><b>${n}</b><br><small style="color:#5a6278">${d}</small></td><td>${fmtD(addBiz(st,i?0:0))} — ${fmtD(en)}</td></tr>`;cur=en});
    const items=[[T.n,T.p]].concat(U.p?[[U.n+' (прискорення)',U.p]]:[]).concat(s.a.map(k=>[CALC.adds[k].n,CALC.adds[k].p]));
    box.innerHTML=`<div class="prop-h"><div class="brand"><img src="/assets/logo-mark.svg" width="40" height="40" alt="">WORLD IS YOUR <b>IT</b></div><div class="meta">Комерційна пропозиція № ${no}<br>від ${fmtD(now)}<br>дійсна до ${fmtD(new Date(now.getTime()+14*864e5))}</div></div>
    <h1>${T.n}${biz?' для «'+esc(biz)+'»':' під ключ'}</h1>
    <p>${name?'Підготовлено для: <b>'+esc(name)+'</b>. ':''}Строк запуску — <b>${days} робочих днів</b> (до ${fmtD(addBiz(now,days))}).</p>
    <h2>Вартість</h2>
    <table><tr><th>Позиція</th><th>Ціна</th></tr>${items.map(([n,p])=>`<tr><td>${n}</td><td>${fmtG(toUah(p))}<br><small style="color:#8a90a2">≈ $${p}</small></td></tr>`).join('')}<tr class="tot"><td>Разом (орієнтовно)</td><td>від ${fmtG(grnTotal)}<br><small style="color:#8a90a2;font-weight:500">≈ $${price}</small></td></tr></table>
    <p style="font-size:.8rem;color:#5a6278;margin-top:8px">Остаточна ціна фіксується письмово після безкоштовного 10-хвилинного бриф-дзвінка і далі не змінюється.${s.t==='shop'?' Для інтернет-магазину вона залежить від кількості товарів, адмін-панелі та інтеграцій.':''} Розрахунок у гривнях; сума в доларах — довідково, за курсом ${RATE} грн/$.</p>
    <h2>Що входить</h2><ul>${CALC.feats[s.t].map(f=>`<li>${f}</li>`).join('')}${s.a.map(k=>`<li>${CALC.adds[k].n}</li>`).join('')}<li>30 днів технічної гарантії після запуску</li></ul>
    <h2>Етапи і строки</h2><table>${rows}</table>
    <h2>Умови</h2><ul><li>Оплата поетапно: 50% на старті, 50% після приймання готового сайту.</li><li>Фіксована ціна і дата запуску в письмовому погодженні.</li><li>Домен оплачується окремо, напряму реєстратору (≈500–1000 грн/рік). Хостинг — за домовленістю, для багатьох сайтів безкоштовний.</li><li>Сайт — власність клієнта: код, домен і аналітика оформлюються на вас.</li><li>До 2 кіл правок дизайну без доплат.</li></ul>
    <div class="sign">Дмитро Пахай, WORLD IS YOUR IT · ${EMAIL_ADDR} · +38 096 549 43 01 · t.me/Dmitropahay · worldisyourit.com</div>`;
  }
  window._propSend=btn=>{const {price,days}=calcTotals(s);sendLead('комерційна пропозиція',{"Ім'я":nm.value.trim(),'Бізнес':bz.value.trim(),'Тип':CALC.types[s.t].n,'Терміновість':CALC.urg[s.u].n,'Додатково':s.a.map(k=>CALC.adds[k].n).join(', '),'Сума':'від '+fmtG(calcTotals(s).grnTotal)+' (≈ $'+price+')','Строк':days+' роб. днів'},btn)};
  draw();
}
const EMAIL_ADDR='info@worldisyourit.com';
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ═══════════ ПЕРЕВІРКА САЙТУ ═══════════
function initCheck(){
  const f=document.getElementById('chk-form');if(!f)return;
  const q=new URLSearchParams(location.search).get('url');
  if(q){f.querySelector('input').value=q;setTimeout(()=>runCheck(q),300)}
  f.addEventListener('submit',e=>{e.preventDefault();runCheck(f.querySelector('input').value)});
}
async function dnsTxt(name,type='TXT'){
  try{const r=await fetch('https://dns.google/resolve?name='+encodeURIComponent(name)+'&type='+type);const j=await r.json();return (j.Answer||[]).map(a=>String(a.data).replace(/^"|"$/g,'').replace(/" "/g,''))}catch(e){return null}
}
async function runCheck(raw){
  raw=(raw||'').trim();if(!raw){toast('Введіть адресу сайту');return}
  let url;try{url=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw)}catch(e){toast('Схоже, адреса некоректна');return}
  if(!/\./.test(url.hostname)){toast('Схоже, адреса некоректна');return}
  const dom=url.hostname.replace(/^www\./,'');
  const L=document.querySelector('.chk-load'),R=document.querySelector('.chk-res'),bar=L.querySelector('i'),msg=L.querySelector('.chk-msg');
  R.classList.remove('on');L.classList.add('on');
  const msgs=['Відкриваємо сайт як мобільний відвідувач…','Вимірюємо швидкість завантаження…','Перевіряємо SEO-налаштування…','Перевіряємо пошту домену (SPF, DMARC)…','Рахуємо оцінки…'];
  let k=0;bar.style.width='6%';msg.textContent=msgs[0];
  const tick=setInterval(()=>{k++;bar.style.width=Math.min(92,6+k*4)+'%';msg.textContent=msgs[Math.min(msgs.length-1,Math.floor(k/4))]},900);
  const psiU='https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url='+encodeURIComponent(url.href)+'&strategy=mobile&locale=uk&category=PERFORMANCE&category=SEO&category=ACCESSIBILITY&category=BEST_PRACTICES'+(PSI_KEY?'&key='+PSI_KEY:'');
  const [psi,mx,txt,dmarc]=await Promise.all([
    fetch(psiU).then(r=>r.ok?r.json():null).catch(()=>null),
    dnsTxt(dom,'MX'),dnsTxt(dom),dnsTxt('_dmarc.'+dom)
  ]);
  clearInterval(tick);bar.style.width='100%';
  setTimeout(()=>{L.classList.remove('on');showCheck(url,dom,psi,mx,txt,dmarc)},400);
}
function showCheck(url,dom,psi,mx,txt,dmarc){
  const R=document.querySelector('.chk-res');
  const cats=psi&&psi.lighthouseResult?psi.lighthouseResult.categories:null,au=psi&&psi.lighthouseResult?psi.lighthouseResult.audits:{};
  const sc=k=>cats&&cats[k]&&cats[k].score!=null?Math.round(cats[k].score*100):null;
  const ring=(v,l)=>{const c=2*Math.PI*40,col=v==null?'#4a5270':v>=90?'#22c55e':v>=50?'#f59e0b':'#ef4444';return `<div class="ring"><svg viewBox="0 0 100 100"><circle class="bg" cx="50" cy="50" r="40"/><circle class="fg" cx="50" cy="50" r="40" stroke="${col}" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-off="${v==null?c:c*(1-v/100)}"/></svg><div class="v" style="color:${col}">${v==null?'—':v}</div><div class="l">${l}</div></div>`};
  const items=[];const A=(k)=>au[k]?au[k].score:null;
  const add=(st,t,s)=>items.push(`<li class="${st}"><b>${st==='ok'?'✓':st==='bad'?'✕':'!'}</b><span>${t}<small>${s}</small></span></li>`);
  if(cats){
    add(A('is-on-https')===1?'ok':'bad','Захищене з\'єднання HTTPS',A('is-on-https')===1?'Все гаразд':'Браузери показують «Не захищено»');
    const vp=[A('viewport-insight'),A('viewport'),A('meta-viewport')].find(v=>v!=null);
    if(vp!=null)add(vp===1?'ok':'bad','Мобільна версія',vp===1?'Сайт адаптований під телефони':'Сайт незручний на телефоні');
    const lcp=au['largest-contentful-paint']?au['largest-contentful-paint'].numericValue:null;
    if(lcp!=null)add(lcp<2500?'ok':lcp<4000?'warn':'bad','Швидкість завантаження (мобільні)',(lcp/1000).toFixed(1)+' с до появи головного блоку'+(lcp<2500?'':' — Google рекомендує до 2,5 с'));
    add(A('document-title')===1?'ok':'bad','Заголовок сторінки (title)',A('document-title')===1?'Є':'Відсутній — Google не розуміє, про що сторінка');
    add(A('meta-description')===1?'ok':'bad','Опис для Google (meta description)',A('meta-description')===1?'Є':'Відсутній — у пошуку показується випадковий текст');
    add(A('is-crawlable')===1?'ok':'bad','Індексація в Google',A('is-crawlable')===1?'Сторінка відкрита для пошуку':'Сторінку заборонено індексувати');
    if(au['image-alt']&&au['image-alt'].score!=null)add(A('image-alt')===1?'ok':'warn','Підписи до зображень (alt)',A('image-alt')===1?'Є':'Частина картинок без підписів');
  }
  if(mx!==null)add(mx.length?'ok':'warn','Пошта на домені (MX)',mx.length?'Налаштована':'Не знайдено — листи на @'+dom+' не доходять');
  if(txt!==null){const spf=txt.some(t=>/^v=spf1/i.test(t));add(spf?'ok':'bad','Захист пошти від спаму (SPF)',spf?'Запис є':'Немає — ваші листи частіше потрапляють у спам')}
  if(dmarc!==null){const d=dmarc.some(t=>/^v=DMARC1/i.test(t));add(d?'ok':'warn','Політика DMARC',d?'Запис є':'Немає — домен легше підробити')}
  const bad=items.filter(i=>/class="(bad|warn)"/.test(i)).length;
  R.innerHTML=`<h2 class="st" style="font-size:clamp(1.4rem,3vw,2rem)">Результат для ${esc(dom)}</h2>
  ${cats?`<div class="rings">${ring(sc('performance'),'Швидкість')}${ring(sc('seo'),'SEO')}${ring(sc('accessibility'),'Доступність')}${ring(sc('best-practices'),'Якість коду')}</div>`:`<p class="ss" style="margin-bottom:20px">Google зараз не відповів на запит швидкості (ліміт запитів або сайт недоступний). Нижче — те, що вдалося перевірити.</p>`}
  <ul class="chk-list">${items.join('')}</ul>
  <div class="cta-band"><div><h2>${bad?`Знайдено проблем: ${bad}`:cats?'Сайт у хорошому стані 👍':'Отримайте повний звіт'}</h2><p>${bad?'Надішлемо безкоштовний план виправлень з пріоритетами — що дасть найбільше заявок.':cats?'Хочете більше заявок? Покажемо, що можна покращити далі.':'Перевіримо швидкість і SEO вручну та надішлемо звіт безкоштовно.'}</p></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><input id="chk-ct" placeholder="Telegram, телефон або email" style="background:rgba(79,124,255,.06);border:1px solid var(--border2);border-radius:100px;padding:13px 18px;color:var(--t1);font:inherit;min-width:230px"><button class="btn-p" onclick="chkLead(this)">Отримати план</button></div></div>`;
  R.classList.add('on');R.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});
  window._chk={site:url.href,scores:cats?['performance','seo','accessibility','best-practices'].map(k=>k+': '+sc(k)).join(', '):'—',issues:items.filter(i=>/class="(bad|warn)"/.test(i)).map(i=>i.replace(/<small>.*?<\/small>/,'').replace(/<[^>]+>/g,'').replace(/^[✕!]/,'').trim()).join('; ')};
  requestAnimationFrame(()=>requestAnimationFrame(()=>R.querySelectorAll('.fg').forEach(c=>c.style.strokeDashoffset=c.dataset.off)));
  track('site_check',{domain:dom});
}
function chkLead(btn){
  const c=document.getElementById('chk-ct').value.trim();
  if(!c){toast('Вкажіть, куди надіслати план');return}
  sendLead('перевірка сайту',{'Контакт':c,'Сайт':_chk.site,'Оцінки':_chk.scores,'Проблеми':_chk.issues},btn);
}
