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

// ═══ GLOBE (реалістична Земля, WebGL) ═══
function initGlobe(){
  const c=document.getElementById('globe-c');if(!c)return;
  const gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});
  if(!gl){initGlobe2D();return;}
  const TEX={"day":"/assets/tex/day.webp", "night":"/assets/tex/night.webp", "cloud":"/assets/tex/cloud.webp", "spec":"/assets/tex/spec.webp"};
  const vs='attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
  const fs=`precision highp float;varying vec2 v;
uniform sampler2D tDay,tNight,tCloud,tSpec,tText;
uniform float uRot,uTilt,uPx,uFade;
const float R=.74;
void main(){
  vec2 p=v;float r=length(p);
  vec3 L=normalize(vec3(-.5,.28,.82));
  vec2 ld=normalize(L.xy);
  float rimSide=clamp(dot(p/max(r,1e-4),ld)*.5+.55,.12,1.);
  float go=r>R?exp(-(r-R)*10.)*.6*(1.-smoothstep(.78,.99,r)):0.;
  float a=smoothstep(R,R-uPx,r);
  vec3 col=vec3(0.);
  if(r<R+.01){
    float zz=sqrt(max(R*R-r*r,0.));
    vec3 n=vec3(p,zz)/R;
    float ct=cos(uTilt),st=sin(uTilt);
    vec3 q=vec3(n.x,n.y*ct+n.z*st,-n.y*st+n.z*ct);
    float lon=atan(q.x,q.z);
    float lat=asin(clamp(q.y,-1.,1.));
    vec2 uv=vec2((lon-uRot)/6.28318+.5,lat/3.14159+.5);
    vec2 cuv=vec2((lon-uRot*1.18)/6.28318+.5,uv.y);
    vec3 day=texture2D(tDay,uv).rgb;
    day=mix(vec3(dot(day,vec3(.299,.587,.114))),day,1.15);
    float spec=texture2D(tSpec,uv).r;
    float cl=texture2D(tCloud,cuv).r;
    float nl=texture2D(tNight,uv).r;
    float diff=dot(n,L);
    float lam=smoothstep(-.06,.9,diff);
    vec3 surf=mix(day,vec3(1.),cl*.88);
    col=surf*(.04+1.55*lam);
    col+=vec3(.02,.035,.08)*day*(1.-smoothstep(-.1,.2,diff));
    float term=exp(-pow(diff/.14,2.));
    col+=vec3(1.,.42,.16)*term*.07*(.4+cl);
    float night=1.-smoothstep(-.18,.06,diff);
    col+=vec3(1.,.76,.42)*nl*night*(1.-cl*.75)*1.15;
    vec3 H=normalize(L+vec3(0.,0.,1.));
    float s=pow(max(dot(n,H),0.),140.)*spec*(1.-cl);
    col+=vec3(1.,.95,.85)*s*.28*smoothstep(0.,.25,diff);
    float fr=pow(1.-n.z,3.2);
    col+=vec3(.22,.5,1.)*fr*(.12+1.25*smoothstep(-.35,.55,diff));
    vec2 tuv=vec2(uv.x,lat/.7854+.5);
    float tm=step(0.,tuv.y)*step(tuv.y,1.);
    float ta=texture2D(tText,tuv).a*tm;
    vec3 tcol=vec3(.93,.96,1.)*(.55+.55*lam)+vec3(.12,.25,.7)*(1.-lam)*.5;
    col=mix(col,tcol,clamp(ta,0.,1.)*.95);
    col*=uFade;
  }
  vec3 g=vec3(.28,.52,1.)*go*rimSide*uFade;
  float ga=clamp(go*rimSide,0.,1.)*uFade;
  gl_FragColor=vec4(col*a+g*(1.-a),a*uFade+ga*(1.-a));
}`;
  function sh(t,s){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null}return o}
  const V=sh(gl.VERTEX_SHADER,vs),F=sh(gl.FRAGMENT_SHADER,fs);
  if(!V||!F){initGlobe2D();return;}
  const pr=gl.createProgram();gl.attachShader(pr,V);gl.attachShader(pr,F);gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){initGlobe2D();return;}
  gl.useProgram(pr);
  const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
  const U=n=>gl.getUniformLocation(pr,n);
  const uRot=U('uRot'),uTilt=U('uTilt'),uPx=U('uPx'),uFade=U('uFade');
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  const names=['tDay','tNight','tCloud','tSpec'],keys=['day','night','cloud','spec'];
  let loaded=0,ready=false,fade=0;
  keys.forEach((k,i)=>{
    const im=new Image();
    im.onload=()=>{
      const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.uniform1i(U(names[i]),i);
      if(++loaded===5){ready=true}
    };
    im.src=TEX[k];
  });
  function makeText(){
    const W=4096,H=512,cv=document.createElement('canvas');cv.width=W;cv.height=H;
    const x=cv.getContext('2d'),fam=getComputedStyle(document.body).fontFamily||'sans-serif',txt='WORLD IS YOUR IT';
    x.textBaseline='middle';x.textAlign='center';
    x.font='800 100px '+fam;try{x.letterSpacing='12px'}catch(e){}
    const w=x.measureText(txt).width,fs=100*(W*140/360)/w;
    x.font='800 '+fs+'px '+fam;try{x.letterSpacing=(fs*.12)+'px'}catch(e){}
    x.fillStyle='#fff';x.shadowColor='rgba(130,175,255,.95)';x.shadowBlur=fs*.14;
    [.25,.75].forEach(u=>x.fillText(txt,u*W,H/2+fs*.04));
    const t=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cv);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.uniform1i(U('tText'),4);
    if(++loaded===5){ready=true}
  }
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(makeText);
  let size=600,rot=2.1,mouse={x:.5,y:.5},sm={x:.5,y:.5},visible=true;
  function resize(){
    const s=Math.min(c.offsetWidth||600,c.offsetHeight||600),dpr=Math.min(window.devicePixelRatio||1,2);
    size=s;c.width=Math.round(s*dpr);c.height=Math.round(s*dpr);
    gl.viewport(0,0,c.width,c.height);
    gl.uniform1f(uPx,Math.max(.004,3/(c.width/2)/1.0));
  }
  function draw(){
    requestAnimationFrame(draw);
    if(!ready||!visible)return;
    sm.x+=(mouse.x-sm.x)*.05;sm.y+=(mouse.y-sm.y)*.05;
    if(fade<1)fade=Math.min(1,fade+.02);
    rot+=.0016;
    gl.uniform1f(uRot,rot+(sm.x-.5)*.5);
    gl.uniform1f(uTilt,-.33+(sm.y-.5)*.3);
    gl.uniform1f(uFade,fade);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
  if(!window.matchMedia('(pointer:coarse)').matches)
    document.addEventListener('mousemove',e=>{mouse.x=e.clientX/window.innerWidth;mouse.y=e.clientY/window.innerHeight});
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(c);
  new ResizeObserver(resize).observe(c);resize();draw();
}

function initGlobe2D(){
  const c=document.getElementById('globe-c');if(!c)return;
  const ctx=c.getContext('2d');
  let w,h,pts=[],mouse={x:.5,y:.5},rot=0;
  const N=200,gold=Math.PI*(3-Math.sqrt(5));
  function resize(){
    const sz=Math.min(c.offsetWidth||600,c.offsetHeight||600),dpr=window.devicePixelRatio||1;
    c.width=sz*dpr;c.height=sz*dpr;ctx.scale(dpr,dpr);w=sz;h=sz;
    pts=[];const r=Math.min(w,h)*.43;
    for(let i=0;i<N;i++){const y=1-(i/(N-1))*2,rad=Math.sqrt(1-y*y),th=gold*i;pts.push({x:Math.cos(th)*rad,y,z:Math.sin(th)*rad,r});}
  }
  function proj(p,cx,cy,r,rt,tilt){
    const cr=Math.cos(rt),sr=Math.sin(rt),ct=Math.cos(tilt),st=Math.sin(tilt);
    const rx=p.x*cr-p.z*sr,rz=p.x*sr+p.z*cr,ry2=p.y*ct-rz*st,rz2=p.y*st+rz*ct,sc=(rz2+2)/3;
    return{x:cx+rx*r*sc,y:cy+ry2*r*sc,z:rz2,sc};
  }
  function draw(){
    ctx.clearRect(0,0,w,h);
    const cx=w/2,cy=h/2,r=Math.min(w,h)*.43,tilt=-.25+(mouse.y-.5)*.35,off=(mouse.x-.5)*.5;
    const pp=pts.map(p=>proj(p,cx,cy,r,rot+off,tilt));
    for(let i=0;i<pp.length;i++)for(let j=i+1;j<pp.length;j++){
      const a=pp[i],b=pp[j],d2=Math.hypot(a.x-b.x,a.y-b.y);
      if(d2<r*.36&&a.z>-.05&&b.z>-.05){
        const al=(1-d2/(r*.36))*.14*Math.min(a.sc,b.sc);
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
        ctx.strokeStyle=`rgba(79,124,255,${al.toFixed(3)})`;ctx.lineWidth=.65;ctx.stroke();
      }
    }
    pp.forEach(p=>{
      if(p.z<-.25)return;
      const al=Math.max(0,(p.z+.25)/1.25)*p.sc;
      ctx.beginPath();ctx.arc(p.x,p.y,1.7*p.sc,0,Math.PI*2);
      ctx.fillStyle=`rgba(100,150,255,${(al*.8).toFixed(3)})`;ctx.fill();
    });
    ctx.save();ctx.font=`800 ${r*.18}px -apple-system,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='rgba(79,124,255,.05)';ctx.fillText('WVI',cx,cy);ctx.restore();
    rot+=.0028;requestAnimationFrame(draw);
  }
  if(!window.matchMedia('(pointer:coarse)').matches)
    document.addEventListener('mousemove',e=>{mouse.x=e.clientX/window.innerWidth;mouse.y=e.clientY/window.innerHeight});
  new ResizeObserver(resize).observe(c);resize();draw();
}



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
const RATE=46;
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
