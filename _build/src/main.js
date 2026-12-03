// ═══ CONFIG ═══
// Адреса Cloudflare Worker для заявок (див. README). Якщо порожньо — заявка відкривається в Telegram.
const LEAD_ENDPOINT='https://wiy-leads.pahajdmitro.workers.dev/';
// Google Tag Manager / Google tag. Завантажується тільки після згоди на cookie.
// Якщо порожньо — аналітика і cookie-банер вимкнені.
const GTM_ID='GTM-5XG8JN3X';
// GTM-5XG8JN3X — це тег Google потоку GA4 «World is your IT» (G-WNRXPXEMV6).
// Подія йде в GA4 через gtag('event').
function track(event,params){if(window._wiyGtm)gtag('event',event,params||{})}
const TG_USER='Dmitropahay';
const EN=()=>document.documentElement.lang==='en';

// ═══ OLD HASH LINKS → NEW PAGES ═══
(function(){
  const map={services:'/services/',cases:'/cases/',contact:'/contact/'};
  const h=location.hash.slice(1);
  if((location.pathname==='/'||location.pathname==='/index.html')&&map[h])location.replace(map[h]);
})();

// ═══ PRELOADER (тільки головна, раз за сесію) ═══
function runPreloader(done){
  const pl=document.getElementById('pl');
  if(!pl){done();return}
  if(sessionStorage.getItem('wiy_pl')){pl.remove();done();return}
  sessionStorage.setItem('wiy_pl','1');
  const logo=document.getElementById('pl-logo'),fill=document.getElementById('pl-fill'),pct=document.getElementById('pl-pct');
  setTimeout(()=>{logo.style.opacity='1'},100);
  let p=0;
  const iv=setInterval(()=>{
    p+=Math.random()*30+30;
    if(p>=100){p=100;clearInterval(iv);}
    fill.style.width=p+'%';pct.textContent=Math.round(p)+'%';
    if(p>=100){setTimeout(()=>{pl.style.opacity='0';pl.style.transform='translateY(-10px)';setTimeout(()=>{pl.remove();done()},530)},200);}
  },55);
}

/*__GLOBE__*/

// ═══ MARQUEE ═══
function buildMarquee(){
  const t=document.getElementById('mq-t');if(!t)return;
  const items=(t.dataset.items||'').split('|').filter(Boolean);
  let h='';
  for(let i=0;i<4;i++)items.forEach(it=>{h+=`<s2>${it}</s2><span class="dot">•</span>`;});
  t.innerHTML=h;
}

// ═══ FAQ ═══
function toggleFaq(btn){btn.closest('.faq-item').classList.toggle('open');btn.setAttribute('aria-expanded',btn.closest('.faq-item').classList.contains('open'))}

// ═══ REVEAL ═══
function initReveal(){
  const els=document.querySelectorAll('.rv,.rvl,.rvr');
  if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('in'));return}
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){const d=parseInt(e.target.dataset.delay)||0;setTimeout(()=>e.target.classList.add('in'),d);obs.unobserve(e.target);}});
  },{threshold:.1});
  const vh=window.innerHeight;
  els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<vh&&r.bottom>0)el.classList.add('in');else obs.observe(el);});
}
function initTimeline(){
  const steps=document.querySelectorAll('.tl-step');if(!steps.length)return;
  const obs=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('vis');obs.unobserve(x.target);}})},{threshold:.45});
  steps.forEach(s=>obs.observe(s));
}
function initSpot(){
  document.querySelectorAll('.bc,.brc,.svc,.g-card,.post,.box').forEach(el=>{
    el.addEventListener('mousemove',e=>{
      const r=el.getBoundingClientRect();
      el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');
      el.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%');
    });
  });
}
function initMag(){
  if(window.matchMedia('(pointer:coarse)').matches)return;
  document.querySelectorAll('.mag').forEach(b=>{
    b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.28}px,${(e.clientY-r.top-r.height/2)*.28}px)`;});
    b.addEventListener('mouseleave',()=>b.style.transform='');
  });
}
function initCounters(){
  document.querySelectorAll('.sn').forEach(el=>{
    const m=el.textContent.match(/^(\D*)(\d+)(.*)$/);if(!m)return;
    const to=+m[2],t0=performance.now(),dur=1300;
    (function tick(now){const p=Math.min((now-t0)/dur,1),e=1-Math.pow(1-p,3);el.textContent=m[1]+Math.round(to*e)+m[3];if(p<1)requestAnimationFrame(tick)})(t0);
  });
}
function toggleMob(){
  const m=document.getElementById('mmenu');const open=m.style.display!=='flex';m.style.display=open?'flex':'none';
  document.getElementById('hbg').setAttribute('aria-expanded',open);
}
// ═══ ВИПАДНЕ МЕНЮ ПОСЛУГ ═══
function toggleDd(b,force){
  const li=b.closest('.has-dd');const open=force===undefined?!li.classList.contains('open'):force;
  li.classList.toggle('open',open);b.setAttribute('aria-expanded',open);
}
function toggleMmSub(b){
  const box=document.getElementById(b.getAttribute('aria-controls'));const open=!box.classList.contains('open');
  box.classList.toggle('open',open);b.classList.toggle('open',open);b.setAttribute('aria-expanded',open);
}
document.addEventListener('click',e=>{document.querySelectorAll('.has-dd.open').forEach(li=>{if(!li.contains(e.target))toggleDd(li.querySelector('.dd-btn'),false)})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.has-dd.open').forEach(li=>{const b=li.querySelector('.dd-btn');toggleDd(b,false);b.focus()})});

// ═══ MODAL + CALCS ═══
function openModal(){const m=document.getElementById('mol');if(!m){location.href='/services/#calc';return}m.classList.add('open');document.body.style.overflow='hidden';calcModal();}
function closeModal(){document.getElementById('mol').classList.remove('open');document.body.style.overflow='';}
function closeModalOut(e){if(e.target===document.getElementById('mol'))closeModal();}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('mol'))closeModal()});

// ═══ FORMS ═══
let _tt;
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');clearTimeout(_tt);_tt=setTimeout(()=>t.classList.remove('show'),6000)}
const val=id=>((document.getElementById(id)||{}).value||'').trim();
async function sendLead(source,fields,btn){
  const html=btn.innerHTML;btn.disabled=true;btn.textContent=EN()?'Sending…':'Відправляємо…';
  let ok=false;
  if(LEAD_ENDPOINT){
    try{const r=await fetch(LEAD_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({source,fields,page:location.href,t:Math.round(performance.now())})});ok=r.ok}catch(e){}
  }
  btn.disabled=false;btn.innerHTML=html;
  track('generate_lead',{form:source,lead_ok:ok});
  if(ok){toast(EN()?'✅ Thank you! We got your request and will reply within an hour.':'✅ Дякуємо! Заявку отримано — відповімо протягом години.');return true}
  const txt=encodeURIComponent('Заявка з сайту ('+source+'):\n'+Object.entries(fields).filter(e=>e[1]).map(e=>e[0]+': '+e[1]).join('\n'));
  toast(EN()?'Opening Telegram — press "Send" and your request is with us.':'Відкриваємо Telegram — натисніть «Надіслати», і заявка в мене.');
  setTimeout(()=>window.open('https://t.me/'+TG_USER+'?text='+txt,'_blank','noopener'),900);
}
function submitQ(btn){
  const n=val('h-name'),c=val('h-ct');
  if(!n||!c){toast(EN()?'Please fill in your name and contact.':"Будь ласка, заповніть ім'я та контакт.");return}
  sendLead(btn.dataset.src||'головна',{"Ім'я":n,'Контакт':c,'Ніша':val('h-niche'),'Бюджет':val('h-bud'),'Ціль сайту':val('h-goal')},btn);
}
function submitContact(btn){
  const n=val('c-name'),c=val('c-ct');
  if(!n||!c){toast("Будь ласка, заповніть ім'я та контакт.");return}
  sendLead('бриф',{"Ім'я":n,'Контакт':c,'Ніша':val('c-niche'),'Послуга':val('c-st'),'Бюджет':val('c-bud'),'Строк':val('c-dl'),'Опис':val('c-desc')},btn);
}

// ═══ COOKIES + GA4 ═══
function loadGA(){
  if(!GTM_ID||window._wiyGtm)return;
  window._wiyGtm=true;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());
  dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+GTM_ID;document.head.appendChild(s);
}
function cookieChoice(ok){
  localStorage.setItem('wiy_consent',ok?'yes':'no');
  document.getElementById('cookie').classList.remove('show');
  if(ok)loadGA();
}
function initCookies(){
  if(!GTM_ID)return;
  const c=localStorage.getItem('wiy_consent');
  if(c==='yes'){loadGA();return}
  if(c==='no')return;
  const b=document.getElementById('cookie');if(b)b.classList.add('show');
}
function cookieSettings(){localStorage.removeItem('wiy_consent');initCookies();if(!GTM_ID)toast('Сайт зараз не використовує аналітичні cookie.')}

// ═══ BOOT ═══
document.addEventListener('DOMContentLoaded',()=>{
  buildMarquee();initCookies();
  runPreloader(()=>{
    initGlobe();initReveal();initTimeline();initSpot();initMag();initCounters();initFx();
    const hi=document.getElementById('hi');
    if(hi){hi.style.opacity='0';hi.style.transform='translateY(20px)';setTimeout(()=>{hi.style.transition='opacity .9s ease,transform .9s ease';hi.style.opacity='1';hi.style.transform='none';},100);}
  });
});
