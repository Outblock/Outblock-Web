(() => {
const VS = `#version 300 es
in vec3 p; in vec3 n; in vec3 o; in vec4 s;
uniform mat3 R; uniform vec2 C, S; uniform float T, E, G;
out vec3 lp, wp; flat out vec3 ln; flat out mat3 M; flat out float e;
mat3 rot(vec3 a, float t){ a=normalize(a); float c=cos(t),q=sin(t),k=1.-c;
 return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*q,a.z*a.x*k-a.y*q, a.x*a.y*k-a.z*q,c+a.y*a.y*k,a.z*a.y*k+a.x*q, a.x*a.z*k+a.y*q,a.y*a.z*k-a.x*q,c+a.z*a.z*k); }
void main(){
 vec3 d=normalize(vec3(.55,.75,.6));
 float score=dot(o,d)/1.55*.5+.5+(s.x-.5)*.34, a=1.12-E*1.05;
 e=E<.01?0.:smoothstep(a,a+.32,score);
 vec3 dir=normalize(o*1.1+d*.7+(s.yzw-.5)*1.3);
 float w=.5+.5*sin(T*(.35+s.y*.4)+s.z*6.283);
 M=R*rot(s.wyz-.5+.01, e*(1.2+s.x*2.+T*.22*(s.y-.3)));
 lp=p; ln=n; wp=M*(p*.19*(1.-e*.25*s.w))+R*(o+dir*e*(.35+s.w*1.15+w*.14)*(1.+G*2.6));
 float q=7.-wp.z; gl_Position=vec4(C*q+wp.xy*7.*S,(q*21.-40.)/19.,q);
}`;
const FC = `#version 300 es
precision highp float;
in vec3 lp, wp; flat in vec3 ln; flat in mat3 M; flat in float e;
uniform sampler2D X; uniform vec2 Z, D; uniform vec3 N; out vec4 O;
vec3 txt(vec2 u){ vec3 t=texture(X,u-D).rgb; return N*t.r+vec3(.96,.98,.95)*(t.g+t.b*.75); }
void main(){
 vec3 bev=sign(lp)*pow(abs(lp),vec3(14.))*(1.-abs(ln));
 vec3 n=normalize(M*(ln+bev*.7)), v=normalize(vec3(0,0,7)-wp), r=reflect(-v,n);
 vec2 u=gl_FragCoord.xy/Z, k=n.xy*vec2(Z.y/Z.x,1.);
 vec3 g=vec3(txt(u-k*.050).r,txt(u-k*.058).g,txt(u-k*.066).b);
 vec3 q=1.-abs(lp)+abs(ln)*9.; float d=min(q.x,min(q.y,q.z)), f=fwidth(d);
 float line=1.-smoothstep(.035,.035+f*1.6,d), fr=pow(1.-max(dot(n,v),0.),3.);
 float s1=smoothstep(.35,1.,dot(r,normalize(vec3(.25,.85,.45)))), s2=smoothstep(.86,.97,dot(r,normalize(vec3(-.75,.1,.6))));
 vec3 c=vec3(.016,.019,.018)+g*.95+vec3(.75,.85,.82)*(s1*.16+s2*.22+fr*.16);
 c+=N*(line*(.07+e*1.05)+e*(.05+.16*exp(-d*4.)));
 O=vec4(c,1.);
}`;
const VQ = `#version 300 es
in vec2 p; out vec2 u; void main(){u=p*.5+.5;gl_Position=vec4(p,.999,1.);}`;
const FB = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D X; uniform vec3 N; uniform vec2 C, Z, D; out vec4 O;
void main(){ vec3 t=texture(X,u-D).rgb; vec2 d=(u*2.-1.-C)*vec2(Z.x/Z.y,1.);
 O=vec4(vec3(.0275,.0314,.0314)+N*.05*exp(-dot(d,d)*1.6)+N*t.r+vec3(.96,.98,.95)*(t.g+t.b*.75),1.); }`;
const FP = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D X; uniform float T,B; out vec4 O;
float h(vec2 p){ p=fract(p*vec2(.1031,.1137)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.3); }
void main(){ vec2 q=u; float k=floor(T*13.), rows=mix(9.,46.,h(vec2(k,3.))), y=floor(q.y*rows), z=h(vec2(y,k));
 float hit=step(1.-.42*B,z); q.x+=hit*(h(vec2(y+7.,k))-.5)*.2*B;
 vec2 cell=floor(q*vec2(16.,10.)); if(B>.02&&h(cell+k)>1.-.1*B) q=(floor(q*vec2(150.,84.))+.5)/vec2(150.,84.);
 float a=.0006+B*(.002+hit*.011);
 vec3 c=vec3(textureLod(X,q+vec2(a,0),0.).r,textureLod(X,q,0.).g,textureLod(X,q-vec2(a,0),0.).b), g=vec3(0);
 for(int i=2;i<7;i++){ float l=float(i); vec2 t=exp2(l)/vec2(textureSize(X,0))*.75;
  g+=(textureLod(X,q+t,l).rgb+textureLod(X,q-t,l).rgb+textureLod(X,q+vec2(t.x,-t.y),l).rgb+textureLod(X,q+vec2(-t.x,t.y),l).rgb)*.25; }
 vec3 base=vec3(.0275,.0314,.0314); c+=max(g/5.-base,0.)*.85;
 c+=(h(gl_FragCoord.xy+fract(T)*61.)-.5)*.028; c*=1.-.035*step(.5,fract(gl_FragCoord.y/4.));
 O=vec4(mix(base,c,smoothstep(0.,.16,u.y)),1.); }`;
const WORDS = [['CRYPTO', '#3FFF00'], ['DANCING', '#FF2BD6'], ['TAXED', '#FFE600'], ['WEIRD', '#19E3FF']];
class Outblock {
  constructor(props) {
    this.props = props;
    this.w = 0; ['hit', 'story', 'stage', 'say', 'team'].forEach((k) => { this[k] = { current: null }; }); this.p = 0; this.vel = 0;
    this.canvasRef = { current: null }; this.slab = { current: null }; this.slabWrap = { current: null };
    this.kick = 0;
  }
  val() {
    return { esc: this.burst ? 1 : this.hot ? 0.72 : this.props.escape ?? 0.45, gl: this.props.glitch ?? 0.5, neon: WORDS[this.w][1] };
  }
  fit() {
    const vh = window.innerHeight, st = this.stage.current, so = this.story.current;
    this.pin = !this.mq.matches && vh < 1700;
    so.classList.toggle('pin', this.pin);
    st.style.height = this.pin ? `${vh}px` : window.innerWidth > 760 ? '860px' : '640px';
    so.style.height = this.pin ? `${Math.round(vh * 4.2)}px` : 'auto';
    if (this.pin) st.appendChild(this.say.current); else so.appendChild(this.say.current);
  }
  scroll(t) {
    const vh = window.innerHeight, q = (a, b, x) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
    const so = this.story.current.getBoundingClientRect(), raw = this.pin ? Math.max(0, Math.min(1, -so.top / (so.height - vh))) : 0;
    this.p += (raw - this.p) * 0.16; if (Math.abs(raw - this.p) < 0.0004) this.p = raw;
    this.vel += (Math.min(1, Math.abs(so.top - (this.lt ?? so.top)) / 70) - this.vel) * 0.12; this.lt = so.top;
    const p = this.p, [a, b] = this.say.current.children, w = window.innerWidth;
    if (this.pin) {
      const ai = q(0.2, 0.36, p), ao = q(0.52, 0.62, p), bi = q(0.55, 0.68, p);
      a.style.translate = `${(ai - 1) * 1.1 * w - ao * 1.1 * w}px 0`; b.style.translate = `${(1 - bi) * 1.1 * w}px 0`;
    } else { a.style.translate = b.style.translate = 'none'; }
    if (this.mq.matches) return;
    const mid = (e) => { const r = e.getBoundingClientRect(); return (r.top + r.height / 2 - vh / 2) / vh; }, big = vh >= 1700;
    this.names.forEach((e, i) => { const row = e.parentElement.getBoundingClientRect(), d = big ? 0 : q(0.12, 0.75, (row.top + row.height / 2 - vh / 2) / vh), x = d * w * (i === 1 ? 0.6 : -0.75); e.style.translate = `${x}px ${-0.15 * x}px`; });
    this.arts.forEach((e) => {
      const m = big ? 0 : mid(e.parentElement), sway = Math.sin(t * 0.8) * 9;
      if (e.dataset.art === 'coin') e.style.rotate = `y ${-24 + sway + m * 120}deg`;
      else { e.style.rotate = `y ${-20 + sway + m * 40}deg`; e.style.setProperty('--fan', q(0.02, 0.7, Math.abs(m)) * 1.5); }
    });
    this.root.style.setProperty('--trail', 1 + this.vel * 1.6);
    if (this.slab.current) { const m = big ? 0 : q(0, 0.8, mid(this.slabWrap.current)); this.slab.current.style.transform = `rotateX(${8 + m * 46 - (this.ty || 0) * 10}deg) rotateY(${-20 - m * 34 + (this.tx || 0) * 16}deg) skewY(-3deg)`; }
    this.belts.forEach((e) => { const an = e.getAnimations()[0]; if (an) an.playbackRate = 1 + this.vel * 9; });
    const tm = this.team.current; if (!tm.classList.contains('on') && mid(tm) < 0.38) tm.classList.add('on');
  }
  next() { this.w = (this.w + 1) % WORDS.length; this.paint(); if (this.text) this.text(); }
  componentDidMount() {
    this.root = this.story.current.parentElement;
    this.names = [...this.root.querySelectorAll('[data-slide]')]; this.arts = [...this.root.querySelectorAll('[data-art]')]; this.belts = [...this.root.querySelectorAll('[data-belt]')];
    this.paint();
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = () => { this.fit(); this.wake(); };
    this.mq.addEventListener('change', this.onMq);
    this.onMove = (ev) => {
      const w = this.slabWrap.current; if (!w || this.mq.matches) return;
      const r = w.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      this.tx = Math.max(-0.7, Math.min(0.7, x)); this.ty = Math.max(-0.7, Math.min(0.7, y));
      const c = this.canvasRef.current.getBoundingClientRect();
      this.mx = (ev.clientX - c.left) / c.width - 0.5; this.my = (ev.clientY - c.top) / c.height - 0.5;
    };
    window.addEventListener('pointermove', this.onMove);
    this.vh = window.innerHeight; this.vw = window.innerWidth;
    this.onSize = () => { const h = window.innerHeight, w = window.innerWidth; if (w !== this.vw || Math.abs(h - this.vh) > 120) { this.vh = h; this.vw = w; this.fit(); } };
    window.addEventListener('resize', this.onSize);
    this.fit();
    this.start();
  }
  componentDidUpdate() { this.paint(); this.wake(); }
  componentWillUnmount() {
    this.dead = true; cancelAnimationFrame(this.raf);
    window.removeEventListener('pointermove', this.onMove); window.removeEventListener('resize', this.onSize);
    this.mq.removeEventListener('change', this.onMq);
    if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect();
  }
  paint() { document.documentElement.style.setProperty('--neon', this.val().neon); }
  wake() { cancelAnimationFrame(this.raf); if (this.frame) this.raf = requestAnimationFrame(this.frame); }
  start() {
    const cv = this.canvasRef.current, gl = cv && cv.getContext('webgl2', { antialias: false, alpha: false, preserveDrawingBuffer: true });
    const tc = document.createElement('canvas'), x = tc.getContext('2d');
    if (!gl) { const c2 = cv && cv.getContext('2d'); this.flat = c2; }
    let W, H, cx, cy, rad;
    const text = () => {
      if (!W || !H) return;
      const wide = W > 760, pad = Math.min(48, Math.max(20, W * 0.034)), D = tc.width / W, M = Math.min(W, 1700);
      x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#000'; x.fillRect(0, 0, tc.width, tc.height);
      x.font = '100px "Bungee Inline"';
      const full = Math.min(W * (wide ? 0.7 : 0.89), 1240), F = 100 * full / x.measureText('OUTBLOCK').width, dy = wide ? (H - M * 0.6) / 2 : Math.max(0, H - 560) * 0.42, base = (wide ? M * 0.405 : 262) + dy;
      const [word, neon] = WORDS[this.w], f = this.flat;
      x.setTransform(D, -0.15 * D, 0, D, 0, 0);
      x.font = '100px "Bungee Outline"';
      const ww = x.measureText(word).width / 100, G = Math.min(F * 1.36, full * 0.93 / ww), in1 = pad + F * 0.32;
      x.fillStyle = f ? neon : '#f00'; x.font = `${G}px "Bungee Outline", Impact`; x.fillText(word, in1, base - F * 0.66);
      x.fillStyle = f ? '#fff' : '#0f0'; x.font = `${F}px "Bungee Inline", Impact`; x.fillText('OUTBLOCK', pad, base);
      cx = wide ? W * 0.8 : W * 0.6; cy = wide ? M * 0.262 + dy : base + 108; rad = wide ? M * 0.112 : 80;
      const b = this.hit.current; if (b) { b.style.left = `${cx - rad * 1.5}px`; b.style.top = `${cy - rad * 1.5}px`; b.style.width = b.style.height = `${rad * 3}px`; }
      if (!f) { gl.bindTexture(gl.TEXTURE_2D, T0); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tc); }
    };
    this.text = text;
    const type = () => {
      const D = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
      cv.width = tc.width = Math.round(W * D); cv.height = tc.height = Math.round(H * D);
      text();
      if (this.flat) { this.flat.drawImage(tc, 0, 0); return; }
      const mx = Math.min(4, gl.getParameter(gl.MAX_SAMPLES));
      gl.bindRenderbuffer(gl.RENDERBUFFER, rc); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, mx, gl.RGBA8, cv.width, cv.height);
      gl.bindRenderbuffer(gl.RENDERBUFFER, rd); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, mx, gl.DEPTH_COMPONENT24, cv.width, cv.height);
      gl.bindTexture(gl.TEXTURE_2D, T1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, cv.width, cv.height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    };
    let T0, T1, rc, rd;
    const relayout = () => { type(); this.wake(); };
    const fonts = () => Promise.all(['Inline', 'Outline'].map((f) => document.fonts.load(`100px "Bungee ${f}"`, "OUTBLCKLE'S G"))).then(() => !this.dead && relayout()).catch(() => {});
    this.ro = new ResizeObserver(relayout);
    if (!gl) { type(); this.ro.observe(cv); [0, 600, 2000].forEach((t) => setTimeout(fonts, t)); return; }
    const prog = (v, f, at) => {
      const P = gl.createProgram();
      [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(([k, s]) => { const q = gl.createShader(k); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(P, q); });
      at.forEach((a, i) => gl.bindAttribLocation(P, i, a)); gl.linkProgram(P);
      const L = {}; return { P, u: (n) => L[n] ?? (L[n] = gl.getUniformLocation(P, n)) };
    };
    const pc = prog(VS, FC, ['p', 'n', 'o', 's']), pb = prog(VQ, FB, ['p']), pp = prog(VQ, FP, ['p']);
    const buf = (a) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); };
    const attr = (i, n, st, of, dv) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, st * 4, of * 4); gl.vertexAttribDivisor(i, dv); };
    const quad = gl.createVertexArray(); gl.bindVertexArray(quad); buf([-1, -1, 3, -1, -1, 3]); attr(0, 2, 2, 0, 0);
    const box = [], inst = [];
    for (let a = 0; a < 3; a++) for (const s of [-1, 1]) [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]].forEach(([i, j]) => { const v = [0, 0, 0], n = [0, 0, 0]; v[a] = n[a] = s; v[(a + 1) % 3] = i; v[(a + 2) % 3] = j; box.push(...v, ...n); });
    let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) rnd();
    for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) for (let k = -2; k < 3; k++) inst.push(i * 0.4, j * 0.4, k * 0.4, rnd(), rnd(), rnd(), rnd());
    const cubes = gl.createVertexArray(); gl.bindVertexArray(cubes); buf(box); attr(0, 3, 6, 0, 0); attr(1, 3, 6, 3, 0); buf(inst); attr(2, 3, 7, 0, 1); attr(3, 4, 7, 3, 1);
    const tex = (mip) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b)); return t; };
    T0 = tex(false); T1 = tex(true); rc = gl.createRenderbuffer(); rd = gl.createRenderbuffer();
    type();
    const f0 = gl.createFramebuffer(), f1 = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, rc); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rd);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f1); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, T1, 0);
    let turn = 0, hue = [0.25, 1, 0], E = this.val().esc, px = 0, py = 0, seen = true; const t0 = performance.now();
    const draw = (t, still) => {
      if (!W || !H) return;
      const v = this.val(), c = [1, 3, 5].map((i) => parseInt(v.neon.slice(i, i + 2), 16) / 255);
      const S = (a, b) => { const k = Math.max(0, Math.min(1, (this.p - a) / (b - a))); return k * k * (3 - 2 * k); };
      const gone = S(0.03, 0.24), home = S(0.1, 0.34), blast = S(0.56, 0.86), wide = W > 760;
      const goal = blast > 0 ? Math.max(blast * 1.15, 0) : v.esc * (1 - home) + (this.burst ? home : 0);
      E += (Math.min(1, goal) - E) * (still ? 1 : 0.12);
      const X = cx + (W * (wide ? 0.74 : 0.5) - cx) * home + (W * 0.5 - W * (wide ? 0.74 : 0.5)) * blast, Y = cy + (H * (wide ? 0.46 : 0.3) - cy) * home + H * (wide ? 0.04 : 0.16) * blast, Q = rad * (1 + home * 0.35 + blast * 0.9), sx = -1.15 * gone, sy = 0.15 * sx * W / H; px += ((this.mx || 0) - px) * 0.05; py += ((this.my || 0) - py) * 0.05; this.kick *= 0.94;
      const k = Math.floor(t / 4.6), near = Math.min(t % 4.6, 4.6 - t % 4.6);
      if (!still && k !== turn && this.p < 0.05) { if (k > turn) this.next(); turn = k; }
      const B = still ? v.gl * 0.35 : Math.min(1.4, (t > 2 && near < 0.24 ? v.gl * 1.6 : v.gl * 0.03) + this.kick + Math.sin(gone * Math.PI) * v.gl * 0.9 + this.vel * v.gl * 0.25);
      for (let i = 0; i < 3; i++) hue[i] += (c[i] - hue[i]) * (still ? 1 : 0.2);
      const ry = -0.62 + Math.sin(t * 0.22) * 0.32 + px * 0.9 + this.p * 3.4, rx = 0.46 + Math.sin(t * 0.17) * 0.1 + py * 0.6;
      const a = Math.cos(ry), b = Math.sin(ry), d = Math.cos(rx), e = Math.sin(rx);
      const C = [X / W * 2 - 1, 1 - Y / H * 2], w = cv.width, h = cv.height;
      gl.bindFramebuffer(gl.FRAMEBUFFER, f0); gl.viewport(0, 0, w, h); gl.enable(gl.DEPTH_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.bindTexture(gl.TEXTURE_2D, T0);
      gl.useProgram(pb.P); gl.uniform3fv(pb.u('N'), hue); gl.uniform2fv(pb.u('C'), C); gl.uniform2f(pb.u('D'), sx, sy); gl.uniform2f(pb.u('Z'), w, h); gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(pc.P); gl.uniformMatrix3fv(pc.u('R'), false, [a, e * b, -d * b, 0, d, e, b, -e * a, d * a]);
      gl.uniform2fv(pc.u('C'), C); gl.uniform2f(pc.u('S'), 2 * Q / W, 2 * Q / H); gl.uniform1f(pc.u('T'), t); gl.uniform1f(pc.u('E'), E); gl.uniform1f(pc.u('G'), blast); gl.uniform2f(pc.u('D'), sx, sy); gl.uniform3fv(pc.u('N'), hue); gl.uniform2f(pc.u('Z'), w, h);
      gl.bindVertexArray(cubes); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, 125);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, f0); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f1); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.DEPTH_TEST); gl.bindTexture(gl.TEXTURE_2D, T1); gl.generateMipmap(gl.TEXTURE_2D);
      gl.useProgram(pp.P); gl.uniform1f(pp.u('T'), t); gl.uniform1f(pp.u('B'), B); gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    this.frame = () => {
      if (this.dead) return;
      if (this.mq.matches) { this.p = 0; draw(1.4, true); return; }
      const t = (performance.now() - t0) / 1000;
      this.scroll(t);
      const b = this.hit.current; if (b) b.style.visibility = this.p > 0.04 ? 'hidden' : 'visible';
      if (seen) draw(t, false);
      this.raf = requestAnimationFrame(this.frame);
    };
    this.io = new IntersectionObserver(([i]) => { seen = i.isIntersecting; }); this.io.observe(cv);
    this.ro.observe(cv); [0, 600, 2000].forEach((t) => setTimeout(fonts, t));
    this.wake();
  }
  renderVals() {
    return {
      canvasRef: this.canvasRef, hit: this.hit, story: this.story, stage: this.stage, say: this.say, team: this.team, slab: this.slab, slabWrap: this.slabWrap,
      over: () => { this.hot = true; this.wake(); }, out: () => { this.hot = false; this.wake(); },
      fire: () => { this.kick = 1.2; this.burst = !this.mq.matches; this.next(); clearTimeout(this.tm); this.tm = setTimeout(() => { this.burst = false; }, 1100); this.wake(); }
    };
  }
}
const site = new Outblock({ escape: 0.45, glitch: 0.5 }), v = site.renderVals();
document.querySelectorAll('[data-ref]').forEach((e) => { v[e.dataset.ref].current = e; });
const hit = site.hit.current;
hit.addEventListener('click', v.fire); hit.addEventListener('pointerenter', v.over); hit.addEventListener('pointerleave', v.out);
site.componentDidMount();
})();
