// ═══ GLOBE (реалістична Земля, WebGL) ═══
function initGlobe(){
  const c=document.getElementById('globe-c');if(!c)return;
  const gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});
  if(!gl){initGlobe2D();return;}
  const TEX={"day":"assets/tex/day.webp", "night":"assets/tex/night.webp", "cloud":"assets/tex/cloud.webp", "spec":"assets/tex/spec.webp"};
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

