(() => {
const VS = `#version 300 es
in vec3 p; in vec3 n; in vec3 o; in vec4 s;
uniform mat3 R; uniform vec2 C, S; uniform float T, E, G, K; uniform vec2 V;
out vec3 lp, wp; flat out vec3 ln; flat out mat3 M; flat out float e;
mat3 rot(vec3 a, float t){ a=normalize(a); float c=cos(t),q=sin(t),k=1.-c;
 return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*q,a.z*a.x*k-a.y*q, a.x*a.y*k-a.z*q,c+a.y*a.y*k,a.z*a.y*k+a.x*q, a.x*a.z*k+a.y*q,a.y*a.z*k-a.x*q,c+a.z*a.z*k); }
void main(){
 lp=p; ln=n;
 if(K>1.5){ float z=-7.+s.x*8.2, q=7.-z; vec2 h=vec2(mix(.22,1.,s.y),mix(V.x,1.15,fract(s.z+T*(.006+.012*s.w))));
  M=rot(s.wyz-.5+.01,T*(.15+s.x*.3)+s.y*9.); e=.12+.3*s.w; wp=M*(p*(.035+.075*s.w*s.w)); wp.z+=z;
  gl_Position=vec4(h*q+wp.xy*7.*S,(q*21.-40.)/19.,q); return; }
 vec3 d=normalize(vec3(.55,.75,.6));
 float score=dot(o,d)/1.55*.5+.5+(s.x-.5)*.34, a=1.12-E*1.05;
 e=E<.01?0.:smoothstep(a,a+.32,score);
 vec3 dir=normalize(o*1.1+d*.7+(s.yzw-.5)*1.3);
 float w=.5+.5*sin(T*(.35+s.y*.4)+s.z*6.283);
 M=R*rot(s.wyz-.5+.01, e*(1.2+s.x*2.+T*.22*(s.y-.3)));
 wp=M*(p*.19*(1.-e*.25*s.w))+R*(o+dir*e*(.35+s.w*1.15+w*.14)*(1.+G*2.6));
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
precision highp float; in vec2 u; uniform sampler2D X; uniform vec3 N; uniform vec2 C, Z, D, J; out vec4 O;
void main(){ vec3 t=texture(X,u-D).rgb, g=texture(X,u-D-J).rgb; vec2 d=(u*2.-1.-C)*vec2(Z.x/Z.y,1.);
 O=vec4(vec3(.0275,.0314,.0314)+N*.05*exp(-dot(d,d)*1.6)+N*t.r+vec3(.96,.98,.95)*(t.g+t.b*.75)+(1.-t.g)*(N*g.g*.8+vec3(.9)*g.r*.5*(1.-t.r)),1.); }`;
const FP = `#version 300 es
precision highp float; in vec2 u; uniform sampler2D X; uniform float T,B,F; uniform vec3 P; out vec4 O;
const vec3 base=vec3(.0275,.0314,.0314);
vec3 pal(float x){ return x<.3?P:x<.45?vec3(1,.17,.84):x<.6?vec3(.1,.89,1):x<.7?vec3(1,.9,0):x<.85?vec3(.95):vec3(-.6); }
float h(vec2 p){ p=fract(p*vec2(.1031,.1137)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.3); }
vec3 at(vec2 q,float a,float l){ return vec3(textureLod(X,q+vec2(a,0),l).r,textureLod(X,q,l).g,textureLod(X,q-vec2(a,0),l).b); }
vec3 glow(vec2 q){ vec3 g=vec3(0); for(int i=2;i<7;i++){ float l=float(i); vec2 t=exp2(l)/vec2(textureSize(X,0))*.75;
  g+=(textureLod(X,q+t,l).rgb+textureLod(X,q-t,l).rgb+textureLod(X,q+vec2(t.x,-t.y),l).rgb+textureLod(X,q+vec2(-t.x,t.y),l).rgb)*.25; } return max(g/5.-base,0.); }
void main(){ vec2 q=u; float k=floor(T*13.), rows=mix(9.,46.,h(vec2(k,3.))), y=floor(q.y*rows), z=h(vec2(y,k));
 float hit=step(1.-.42*B,z); q.x+=hit*(h(vec2(y+7.,k))-.5)*.2*B;
 vec2 cell=floor(q*vec2(16.,10.)); if(B>.02&&h(cell+k)>1.-.1*B) q=(floor(q*vec2(150.,84.))+.5)/vec2(150.,84.);
 float a=.0006+B*(.002+hit*.011);
 vec3 c=at(q,a,0.)+glow(q)*.85;
 float st=mix(.3,1.,F), as=float(textureSize(X,0).x)/float(textureSize(X,0).y);
 for(int i=0;i<13;i++){ float n=float(i), tk=floor(T*(5.+mod(n,5.)*2.6)+n*.37); vec2 id=vec2(n*3.1+1.7,mod(tk,997.)*1.9+n);
  if(h(id+9.)>.62) continue;
  vec2 o=vec2(h(id),h(id+2.3)), sz=mod(n,3.)<1.?vec2(.004+.012*h(id+4.),(.004+.012*h(id+4.))*as):vec2(.012+.1*h(id+5.)*h(id+6.),.0022+.0075*h(id+7.));
  vec2 e=step(o,u)*step(u,o+sz); vec3 k=pal(h(id+8.)); float al=e.x*e.y*(.10+.42*h(id+11.))*st; c=mix(c,max(k,0.),k.x<0.?al*.8:al); }
 float ln=h(vec2(floor(gl_FragCoord.y/2.),floor(T*18.))); c+=vec3(.9,1.,.92)*step(.965,ln)*.028*st;
 c+=(h(gl_FragCoord.xy+fract(T)*61.)-.5)*.04; c*=1.-.035*step(.5,fract(gl_FragCoord.y/4.));
 O=vec4(mix(base,c,smoothstep(0.,mix(.16,.05,F),u.y)),1.); }`;
const LV = `#version 300 es
in vec2 p; out vec2 v; void main(){ v=p; gl_Position=vec4(p,0.,1.); }`;
const LF = `#version 300 es
precision highp float; in vec2 v; uniform sampler2D S; uniform mat3 R; uniform float T,B,X,Q,E; uniform highp int I; out vec4 O;
float h1(float n){ return fract(sin(n*12.9898)*43758.5453); }
vec2 map(vec3 p){ float k=floor(T*14.), y=floor(p.y*7.+h1(k)*3.), z=h1(y+k*3.1); p.x+=step(1.-.55*B,z)*(h1(y*1.7+k)-.5)*.8*B;
 vec2 u=p.xy*vec2(.43,-.43)+.5, c=clamp(u,.004,.996), t=texture(S,c).rg; float o=length(u-c)/.43; t+=o;
 const float r=.035,h=.2; vec2 w=vec2(t.x+r,abs(p.z)-h+r); float a=min(max(w.x,w.y),0.)+length(max(w,0.))-r;
 vec2 w2=vec2(t.y,abs(p.z)-h*.62); float b=min(max(w2.x,w2.y),0.)+length(max(w2,0.)); return a<b?vec2(a,0.):vec2(b,1.); }
vec3 base(vec3 p){ if(I==0) return vec3(.90,.42,.27);
 if(I==1){ float m=clamp(.5-p.y*.5,0.,1.); return m<.5?mix(vec3(.72,.67,1.),vec3(.45,.60,1.),m*2.):mix(vec3(.45,.60,1.),vec3(.20,.23,1.),m*2.-1.); }
 vec3 c=vec3(.19,.50,1.); c=mix(c,vec3(1.,.27,.25),smoothstep(.12,.75,p.y)*smoothstep(.5,-.2,p.x)); c=mix(c,vec3(1.,.80,.12),smoothstep(.10,.72,-p.x)); return mix(c,vec3(.10,.78,.40),smoothstep(.15,.8,-p.y)*smoothstep(.5,-.1,p.x)); }
float env(vec3 r){ return smoothstep(.55,.9,dot(r,normalize(vec3(-.45,.75,.55))))*1.1+smoothstep(.90,.97,dot(r,normalize(vec3(.8,.15,.55))))*.9+smoothstep(.1,1.,-r.y)*.12+.05; }
void main(){ vec3 o=vec3(0,0,5.4), d=normalize(vec3(v*2.0/Q,-5.4)); mat3 M=transpose(R); vec3 ro=M*o, rd=M*d; float t=4., m=9.; vec2 q; bool ok=false; vec3 p;
 for(int i=0;i<80;i++){ p=ro+rd*t; q=map(p); if(q.x<m) m=q.x; if(q.x<.0025){ ok=true; break; } t+=q.x*.85; if(t>6.9) break; }
 vec3 gl=(I==0?vec3(1.,.42,.22):I==1?vec3(.36,.42,1.):vec3(.25,.5,1.)); float g=exp(-max(m,0.)*6.)*.40*E*smoothstep(.92,.45,length(v)); vec4 back=vec4(gl*g,g*.25);
 if(!ok){ float a=smoothstep(X*2.2/Q,0.,m); O=mix(back,vec4(base(p)*.8,1.),a*.8)*E; return; }
 vec2 e=vec2(.014,-.014); vec3 n=normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x), wn=R*n, r=reflect(d,wn);
 vec3 c=base(p); float df=max(dot(wn,normalize(vec3(-.35,.6,.75))),0.), fr=pow(1.-max(dot(wn,-d),0.),4.), side=1.-smoothstep(.2,.75,abs(n.z));
 float sw=smoothstep(.16,0.,abs(p.x*.8+p.y*.6-mod(T*.9+float(I)*.8,5.)+2.));
 vec3 k=c*(.50+.62*df)+c*side*.22+vec3(1)*(env(r)*(.16+.7*fr)+sw*.22*step(.8,abs(n.z)));
 if(q.y>.5) k=vec3(.93,.96,1.)*(.75+.35*df);
 O=vec4(k,1.)*E; }`;
const LOGOS = [['m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z'], ['M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z', 'M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457z'], ['M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81']];
const WORDS = [['CRYPTO', '#3FFF00'], ['DANCING', '#FF2BD6'], ['TAXED', '#FFE600'], ['WEIRD', '#19E3FF']];
class Outblock {
  constructor(props) {
    this.props = props;
    this.w = 0; ['hit', 'story', 'stage', 'say', 'team'].forEach((k) => { this[k] = { current: null }; }); this.p = 0; this.vel = 0;
    this.canvasRef = { current: null }; this.crew = { current: null };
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
      else { e.style.rotate = `y ${-20 + sway + m * 40}deg`; e.style.setProperty('--fan', q(0.02, 0.7, m > 0 ? m : -m * 0.45) * 1.5); }
    });
    this.root.style.setProperty('--trail', 1 + this.vel * 1.6);
    this.orbit(t);
    this.belts.forEach((e) => { const an = e.getAnimations()[0]; if (an) an.playbackRate = 1 + this.vel * 9; });
    const tm = this.team.current; if (!tm.classList.contains('on') && mid(tm) < 0.38) tm.classList.add('on');
  }
  crewStart() {
    const el = this.crew.current, cv = el.querySelector('[data-crewgl]'), gl = cv.getContext('webgl2', { antialias: false, alpha: true, preserveDrawingBuffer: true }); if (!gl) return;
    const P = gl.createProgram(); [[gl.VERTEX_SHADER, LV], [gl.FRAGMENT_SHADER, LF]].forEach(([k, src]) => { const q = gl.createShader(k); gl.shaderSource(q, src); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(q)); gl.attachShader(P, q); });
    gl.bindAttribLocation(P, 0, 'p'); gl.linkProgram(P); gl.useProgram(P);
    gl.bindVertexArray(gl.createVertexArray()); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = {}, u = (n) => U[n] ?? (U[n] = gl.getUniformLocation(P, n)), n = 360, INF = 1e9;
    // exact distance field of a filled path, so the shader can extrude and bevel it
    const pass = (f, d, o, st) => { const v = new Int32Array(n), z = new Float32Array(n + 1), g = new Float32Array(n); for (let i = 0; i < n; i++) g[i] = f[o + i * st]; let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 1; q < n; q++) { let s; do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; f[o + q * st] = (q - v[k]) ** 2 + g[v[k]]; } };
    const field = (d, rule) => {
      const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d', { willReadFrequently: true }), k = n * 0.86 / 24; x.translate(n * 0.07, n * 0.07); x.scale(k, k); x.fill(new Path2D(d), rule);
      const px = x.getImageData(0, 0, n, n).data, A = new Float32Array(n * n), B = new Float32Array(n * n);
      for (let i = 0; i < n * n; i++) { const a = px[i * 4 + 3] / 255; A[i] = a >= 1 ? 0 : a <= 0 ? INF : Math.max(0, 0.5 - a) ** 2; B[i] = a <= 0 ? 0 : a >= 1 ? INF : Math.max(0, a - 0.5) ** 2; }
      [A, B].forEach((F) => { for (let i = 0; i < n; i++) pass(F, 0, i, n); for (let i = 0; i < n; i++) pass(F, 0, i * n, 1); });
      let F = A.map((v, i) => (Math.sqrt(v) - Math.sqrt(B[i])) * 2 / (0.86 * n));
      for (let k = 0; k < 3; k++) { const O = F.slice(); for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; O[i] = (F[i] * 4 + (F[i - 1] + F[i + 1] + F[i - n] + F[i + n]) * 2 + F[i - n - 1] + F[i - n + 1] + F[i + n - 1] + F[i + n + 1]) / 16; } F = O; }
      return F;
    };
    const tex = LOGOS.map(([full, outer], i) => {
      const a = field(full, 'evenodd'), b = outer ? field(outer, 'nonzero') : null, d = new Float32Array(n * n * 2);
      for (let k = 0; k < n * n; k++) { d[k * 2] = a[k]; d[k * 2 + 1] = b ? Math.max(b[k] + 0.12, -a[k] - 0.03) : 9; }
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, n, n, 0, gl.RG, gl.FLOAT, d);
      [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(([q, w]) => gl.texParameteri(gl.TEXTURE_2D, q, w)); return t;
    });
    const figs = [...el.querySelectorAll('[data-fig]')], boxes = figs.map((e) => e.firstElementChild), arcs = [...el.querySelectorAll('[data-arc]')], build = [0, 0, 0, 0], spin = [0, 0, 0, 0], goal = [0, 0, 0, 0], zap = [0, 0, 0, 0];
    figs.forEach((e, i) => { const go = () => { if (goal[i] - spin[i] < 1) goal[i] += Math.PI * 2; zap[i] = 1; }; e.addEventListener('pointerenter', go); e.addEventListener('pointerdown', go); });
    let last = -1;
    this.crewDraw = (t, still) => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight; if (r.bottom < -60 || r.top > vh + 60) return;
      const d = Math.min(window.devicePixelRatio || 1, 1.75), W = r.width, Hh = r.height, cw = Math.round(W * d), ch = Math.round(Hh * d); if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      const row = figs[3].offsetTop === figs[0].offsetTop, C = [];
      gl.disable(gl.SCISSOR_TEST); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(u('T'), t);
      figs.forEach((e, i) => {
        const mid = e.offsetLeft + e.offsetWidth / 2, sl = row ? -0.15 * (mid - W / 2) : 0, b = boxes[i]; e.style.translate = `0 ${sl.toFixed(1)}px`;
        const x = e.offsetLeft + b.offsetLeft + b.offsetWidth / 2, y = e.offsetTop + b.offsetTop + b.offsetHeight / 2 + sl, top = (r.top + y) / vh, want = still || vh >= 1700 ? 1 : Math.max(0, Math.min(1, (1.02 - top - (row ? i * 0.05 : 0)) / 0.27));
        build[i] += (want - build[i]) * (still ? 1 : 0.1); spin[i] += (goal[i] - spin[i]) * 0.07; zap[i] *= 0.93; C.push([x, y, b.offsetWidth]);
        if (!i) { b.style.scale = 0.4 + 0.6 * build[0]; b.style.opacity = build[0]; return; }
        const half = b.offsetWidth * 0.86, S = Math.round(half * 2 * d); gl.viewport(Math.round((x - half) * d), Math.round((Hh - y - half) * d), S, S); gl.scissor(Math.round((x - half) * d), Math.round((Hh - y - half) * d), S, S);
        const ay = (still ? -0.45 : Math.sin(t * 0.7 + i * 1.4) * 0.62 + (this.mx || 0) * 0.6) + spin[i] + (1 - build[i]) * 5.5, ax = 0.16 + (still ? 0 : Math.sin(t * 0.5 + i) * 0.12), a = Math.cos(ay), q = Math.sin(ay), k = Math.cos(ax), m = Math.sin(ax);
        const cyc = (t + i * 1.7) % 5.2; gl.bindTexture(gl.TEXTURE_2D, tex[i - 1]); gl.uniform1i(u('I'), i - 1); gl.uniform1f(u('Q'), 0.3 + 0.7 * build[i]); gl.uniform1f(u('B'), still ? 0 : Math.max(zap[i], cyc < 0.28 ? 0.8 : 0, (1 - build[i]) * 0.8)); gl.uniform1f(u('X'), 4.0 / S); gl.uniform1f(u('E'), build[i]);
        gl.uniformMatrix3fv(u('R'), false, [a, m * q, -k * q, 0, k, m, q, -m * a, k * a]); gl.drawArrays(gl.TRIANGLES, 0, 3);
      });
      const tick = Math.floor(t * 15); if (tick === last) return; last = tick;
      arcs.forEach((p, i) => {
        if (!row) { p.setAttribute('d', ''); return; }
        const A = C[i], Z = C[i + 1], g = 0.36, x0 = A[0] + A[2] * g, x1 = Z[0] - Z[2] * g, y0 = A[1] - 0.15 * A[2] * g, y1 = Z[1] + 0.15 * Z[2] * g, k = 9; let D = `M${x0} ${y0}`;
        for (let j = 1; j < k; j++) { const f = j / k; D += `L${(x0 + (x1 - x0) * f).toFixed(1)} ${(y0 + (y1 - y0) * f + (Math.random() - 0.5) * 34 * Math.sin(f * Math.PI)).toFixed(1)}`; }
        p.setAttribute('d', D + `L${x1} ${y1}`); p.style.stroke = 'var(--neon)'; p.style.strokeWidth = 2.2; p.style.filter = 'drop-shadow(0 0 7px var(--neon))'; p.style.opacity = Math.min(build[i], build[i + 1]) ** 4 * (Math.random() > 0.12 ? 0.95 : 0.25);
      });
    };
  }
  orbit(t) { if (this.crewDraw) this.crewDraw(t, this.mq.matches); }
  next() { this.w = (this.w + 1) % WORDS.length; this.paint(); if (this.text) this.text(); }
  componentDidMount() {
    this.root = this.story.current.parentElement;
    this.names = [...this.root.querySelectorAll('[data-slide]')]; this.arts = [...this.root.querySelectorAll('[data-art]')]; this.belts = [...this.root.querySelectorAll('[data-belt]')];
    this.paint();
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = () => { this.fit(); this.wake(); };
    this.mq.addEventListener('change', this.onMq);
    this.onMove = (ev) => {
      if (this.mq.matches) return;
      const c = this.canvasRef.current.getBoundingClientRect();
      this.mx = (ev.clientX - c.left) / c.width - 0.5; this.my = (ev.clientY - c.top) / c.height - 0.5;
    };
    window.addEventListener('pointermove', this.onMove);
    this.vh = window.innerHeight; this.vw = window.innerWidth;
    this.onSize = () => { const h = window.innerHeight, w = window.innerWidth; if (w !== this.vw || Math.abs(h - this.vh) > 120) { this.vh = h; this.vw = w; this.fit(); } };
    window.addEventListener('resize', this.onSize);
    this.fit();
    this.crewStart();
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
      const full = Math.min(W * (wide ? 0.675 : 0.89), 1200), F = 100 * full / x.measureText('OUTBLOCK').width, dy = wide ? (H - M * 0.6) / 2 + M * 0.008 : Math.max(0, H - 560) * 0.42, base = (wide ? M * 0.41 : 250) + dy;
      const [word, neon] = WORDS[this.w], f = this.flat;
      x.setTransform(D, -0.15 * D, 0, D, 0, 0);
      x.font = '100px "Bungee Outline"';
      const ww = x.measureText(word).width / 100, G = Math.min(F * 1.36, full * 0.93 / ww), in1 = pad + F * 0.32;
      x.fillStyle = f ? neon : '#f00'; x.font = `${G}px "Bungee Outline", Impact`; x.fillText(word, in1, base - F * 0.66);
      x.fillStyle = f ? '#fff' : '#0f0'; x.font = `${F}px "Bungee Inline", Impact`; x.fillText('OUTBLOCK', pad, base);
      cx = wide ? W * 0.82 : W * 0.58; cy = wide ? M * 0.268 + dy : base + 128; rad = wide ? M * 0.116 : 92;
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
      const M0 = Math.min(W, 1700), S = (a, b) => { const k = Math.max(0, Math.min(1, (this.p - a) / (b - a))); return k * k * (3 - 2 * k); };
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
      gl.useProgram(pb.P); gl.uniform3fv(pb.u('N'), hue); gl.uniform2fv(pb.u('C'), C); gl.uniform2f(pb.u('D'), sx, sy); { const n = Math.floor(t * 11), j = (k) => { const v = Math.sin(n * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }, kick = j(1) > 0.8 ? 2.6 : 1; gl.uniform2f(pb.u('J'), (-0.0036 + (j(2) - 0.5) * 0.0022) * kick, (0.0052 + (j(3) - 0.5) * 0.003) * kick); } gl.uniform2f(pb.u('Z'), w, h); gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.useProgram(pc.P); gl.uniformMatrix3fv(pc.u('R'), false, [a, e * b, -d * b, 0, d, e, b, -e * a, d * a]);
      gl.uniform2fv(pc.u('C'), C); gl.uniform2f(pc.u('S'), 2 * Q / W, 2 * Q / H); gl.uniform1f(pc.u('T'), t); gl.uniform1f(pc.u('E'), E); gl.uniform1f(pc.u('G'), blast); gl.uniform2f(pc.u('D'), sx, sy); gl.uniform3fv(pc.u('N'), hue); gl.uniform2f(pc.u('Z'), w, h);
      gl.uniform1f(pc.u('K'), 0); 
      gl.bindVertexArray(cubes); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, 125);
      gl.uniform1f(pc.u('K'), 2); gl.uniform2f(pc.u('S'), 2 * M0 * 0.104 / W, 2 * M0 * 0.104 / H); gl.uniform2f(pc.u('V'), -1.15, 0); gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, 11);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, f0); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f1); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.DEPTH_TEST); gl.bindTexture(gl.TEXTURE_2D, T1); gl.generateMipmap(gl.TEXTURE_2D);
      gl.useProgram(pp.P); gl.uniform1f(pp.u('T'), t); gl.uniform1f(pp.u('B'), B); gl.uniform1f(pp.u('F'), 1 - home); gl.uniform3fv(pp.u('P'), hue); gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    this.frame = () => {
      if (this.dead) return;
      if (this.mq.matches) { this.p = 0; draw(1.4, true); this.orbit(0); return; }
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
      canvasRef: this.canvasRef, hit: this.hit, story: this.story, stage: this.stage, say: this.say, team: this.team, crew: this.crew,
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
