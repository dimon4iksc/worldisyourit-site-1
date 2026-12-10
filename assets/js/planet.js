/* WORLD IS YOUR IT — планета з назвою компанії (WebGL).
   Основа — шейдер з живого сайту (текстури Землі, хмари, нічні вогні, назва на поверхні).
   Що змінено для швидкості й зручності:
   — без прелоадера: поки текстури вантажаться, видно CSS-сферу (.planet-ph), потім плавна заміна;
   — старт після першого кадру (requestIdleCallback), сайт не чекає на планету;
   — на телефоні нижча роздільність (DPR ≤ 1.5) і менша текстура з назвою;
   — рендер зупиняється, коли планета не на екрані або вкладка прихована;
   — prefers-reduced-motion: планета не крутиться;
   — можна тягнути мишкою/пальцем, щоб покрутити.
   Використання: <canvas data-planet data-tex="assets/tex/"></canvas> */
(function () {
  function init(c) {
    var gl = c.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) { c.classList.add('planet-fail'); return; }
    var base = c.getAttribute('data-tex') || 'assets/tex/';
    var label = c.getAttribute('data-label') || 'WORLD IS YOUR IT';
    var mobile = matchMedia('(max-width:760px)').matches || matchMedia('(pointer:coarse)').matches;
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var vs = 'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}';
    var fs = 'precision highp float;varying vec2 v;uniform sampler2D tDay,tNight,tCloud,tSpec,tText;uniform float uRot,uTilt,uPx,uFade;const float R=.74;' +
      'void main(){vec2 p=v;float r=length(p);vec3 L=normalize(vec3(-.5,.28,.82));vec2 ld=normalize(L.xy);' +
      'float rimSide=clamp(dot(p/max(r,1e-4),ld)*.5+.55,.12,1.);float go=r>R?exp(-(r-R)*10.)*.6*(1.-smoothstep(.78,.99,r)):0.;' +
      'float a=smoothstep(R,R-uPx,r);vec3 col=vec3(0.);' +
      'if(r<R+.01){float zz=sqrt(max(R*R-r*r,0.));vec3 n=vec3(p,zz)/R;float ct=cos(uTilt),st=sin(uTilt);' +
      'vec3 q=vec3(n.x,n.y*ct+n.z*st,-n.y*st+n.z*ct);float lon=atan(q.x,q.z);float lat=asin(clamp(q.y,-1.,1.));' +
      'vec2 uv=vec2((lon-uRot)/6.28318+.5,lat/3.14159+.5);vec2 cuv=vec2((lon-uRot*1.18)/6.28318+.5,uv.y);' +
      'vec3 day=texture2D(tDay,uv).rgb;day=mix(vec3(dot(day,vec3(.299,.587,.114))),day,1.15);' +
      'float spec=texture2D(tSpec,uv).r;float cl=texture2D(tCloud,cuv).r;float nl=texture2D(tNight,uv).r;' +
      'float diff=dot(n,L);float lam=smoothstep(-.06,.9,diff);vec3 surf=mix(day,vec3(1.),cl*.88);col=surf*(.04+1.55*lam);' +
      'col+=vec3(.02,.035,.08)*day*(1.-smoothstep(-.1,.2,diff));float term=exp(-pow(diff/.14,2.));col+=vec3(1.,.42,.16)*term*.07*(.4+cl);' +
      'float night=1.-smoothstep(-.18,.06,diff);col+=vec3(1.,.76,.42)*nl*night*(1.-cl*.75)*1.15;' +
      'vec3 H=normalize(L+vec3(0.,0.,1.));float s=pow(max(dot(n,H),0.),140.)*spec*(1.-cl);col+=vec3(1.,.95,.85)*s*.28*smoothstep(0.,.25,diff);' +
      'float fr=pow(1.-n.z,3.2);col+=vec3(.22,.5,1.)*fr*(.12+1.25*smoothstep(-.35,.55,diff));' +
      'vec2 tuv=vec2(uv.x,lat/.7854+.5);float tm=step(0.,tuv.y)*step(tuv.y,1.);float ta=texture2D(tText,tuv).a*tm;' +
      'vec3 tcol=vec3(.93,.96,1.)*(.55+.55*lam)+vec3(.12,.25,.7)*(1.-lam)*.5;col=mix(col,tcol,clamp(ta,0.,1.)*.95);col*=uFade;}' +
      'vec3 g=vec3(.28,.52,1.)*go*rimSide*uFade;float ga=clamp(go*rimSide,0.,1.)*uFade;gl_FragColor=vec4(col*a+g*(1.-a),a*uFade+ga*(1.-a));}';
    function sh(t, s) { var o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; }
    var V = sh(gl.VERTEX_SHADER, vs), F = sh(gl.FRAGMENT_SHADER, fs);
    if (!V || !F) { c.classList.add('planet-fail'); return; }
    var pr = gl.createProgram(); gl.attachShader(pr, V); gl.attachShader(pr, F); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { c.classList.add('planet-fail'); return; }
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    var al = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
    var U = function (n) { return gl.getUniformLocation(pr, n); };
    var uRot = U('uRot'), uTilt = U('uTilt'), uPx = U('uPx'), uFade = U('uFade');
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    var loaded = 0, ready = false, fade = 0;
    function tex(i, src, mip) {
      var t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      if (mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
      else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (++loaded === 5) { ready = true; c.classList.add('planet-on'); }
    }
    ['tDay', 'tNight', 'tCloud', 'tSpec'].forEach(function (n, i) {
      gl.uniform1i(U(n), i);
      var im = new Image(); im.decoding = 'async';
      im.onload = function () { tex(i, im, false); };
      im.src = base + ['day', 'night', 'cloud', 'spec'][i] + '.webp';
    });
    gl.uniform1i(U('tText'), 4);
    function makeText() {
      var W = mobile ? 2048 : 4096, H = W / 8, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      var x = cv.getContext('2d'), fam = c.getAttribute('data-font') || getComputedStyle(document.body).fontFamily || 'sans-serif';
      x.textBaseline = 'middle'; x.textAlign = 'center'; x.font = '800 100px ' + fam;
      var w = x.measureText(label).width, f = 100 * (W * 140 / 360) / w * 0.9;
      x.font = '800 ' + f + 'px ' + fam; try { x.letterSpacing = (f * .1) + 'px'; } catch (e) {}
      x.fillStyle = '#fff'; x.shadowColor = 'rgba(130,175,255,.95)'; x.shadowBlur = f * .14;
      [.25, .75].forEach(function (u) { x.fillText(label, u * W, H / 2 + f * .04); });
      tex(4, cv, true);
    }
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(makeText);

    var rot = 2.1, tgt = { x: .5, y: .5 }, sm = { x: .5, y: .5 }, visible = true, drag = null, spin = 0;
    function resize() {
      var s = Math.min(c.offsetWidth || 600, c.offsetHeight || 600), dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      c.width = Math.round(s * dpr); c.height = Math.round(s * dpr);
      gl.viewport(0, 0, c.width, c.height); gl.uniform1f(uPx, Math.max(.004, 3 / (c.width / 2)));
    }
    function frame() {
      if (!visible || document.hidden) { raf = 0; return; }
      raf = requestAnimationFrame(frame);
      if (!ready) return;
      sm.x += (tgt.x - sm.x) * .05; sm.y += (tgt.y - sm.y) * .05;
      if (fade < 1) fade = Math.min(1, fade + .025);
      if (!still) rot += .0016; rot += spin; spin *= .95;
      gl.uniform1f(uRot, rot + (sm.x - .5) * .5);
      gl.uniform1f(uTilt, -.33 + (sm.y - .5) * .3);
      gl.uniform1f(uFade, fade);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    var raf = 0; function start() { if (!raf) raf = requestAnimationFrame(frame); }
    if (!matchMedia('(pointer:coarse)').matches)
      addEventListener('mousemove', function (e) { tgt.x = e.clientX / innerWidth; tgt.y = e.clientY / innerHeight; }, { passive: true });
    c.addEventListener('pointerdown', function (e) { drag = e.clientX; c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', function (e) { if (drag != null) { spin = (e.clientX - drag) * .0009; rot += (e.clientX - drag) * .006; drag = e.clientX; } });
    c.addEventListener('pointerup', function () { drag = null; });
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(c);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
    new ResizeObserver(resize).observe(c); resize(); start();
  }
  function boot() { document.querySelectorAll('canvas[data-planet]').forEach(init); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { (window.requestIdleCallback || setTimeout)(boot, { timeout: 600 }); });
  else (window.requestIdleCallback || setTimeout)(boot, { timeout: 600 });
})();
