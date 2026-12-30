// Gráficos en vivo con WebGL, sin librerías: el orbe del ciclo y la compresa en 3D.
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const HEAD = `precision highp float;uniform vec2 r,p;uniform float t,e;uniform vec3 a,b,c;
float h(vec3 q){q=fract(q*.3183099+.1);q*=17.;return fract(q.x*q.y*q.z*(q.x+q.y+q.z));}
float N(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float F(vec3 q){return .52*N(q)+.27*N(q*2.03)+.14*N(q*4.1)+.07*N(q*8.2);}`;
// Esfera de fluido: a es el tono profundo, b el medio, c el destello.
const ORB = HEAD + `void main(){vec2 u=(gl_FragCoord.xy*2.-r)/min(r.x,r.y);float d=length(u);vec2 k=u/max(d,.001);
float R=.76+(.05+.05*e)*(N(vec3(k*1.6,t*.45))-.5);vec3 col=vec3(0);float al=0.;
if(d<R){float z=sqrt(R*R-d*d);vec3 n=vec3(u,z)/R;vec3 q=n*1.25+vec3(p*.5,t*(.1+.1*e));
vec3 w=vec3(F(q),F(q+3.1),F(q+7.7));float f=F(q+2.6*w);
col=mix(a,b,smoothstep(.34,.66,f));col=mix(col,c,smoothstep(.52,.74,w.x)*.85);
vec3 L=normalize(vec3(-.55,.75,.55));col*=.74+.42*max(dot(n,L),0.);
col*=mix(.62,1.,smoothstep(.1,.62,d));
col+=pow(max(dot(reflect(-L,n),vec3(0,0,1)),0.),22.)*.5;
col+=c*pow(1.-n.z,2.6)*.75;al=smoothstep(R,R-.012,d);}
float g=exp(-max(d-R,0.)*6.)*.55*smoothstep(1.,.8,d);col=mix(c*g,col,al);gl_FragColor=vec4(col,max(al,g*.8));}`;
// Compresa: forma acolchada con siete celdas de calor. e = 1 muestra la vista térmica.
const PATCH = HEAD + `mat3 m;
float cell(vec2 q,out float nr){nr=9.;for(int i=0;i<7;i++){float x=i<4?(float(i)-1.5)*.4:(float(i)-5.)*.4;float y=i<4?.13:-.19;y-=.1;nr=min(nr,length(q-vec2(x,y+.22*x*x)));}return nr;}
float D2(vec2 q){q.y-=.24*q.x*q.x-.1;vec2 k=abs(q)-vec2(.62,.1);return length(max(k,0.))+min(max(k.x,k.y),0.)-.4;}
float S(vec3 q){float d=D2(q.xy),nr;cell(q.xy,nr);float th=.035+.1*smoothstep(0.,-.16,d)+.05*smoothstep(.17,.08,nr)-.02*smoothstep(.03,.0,abs(d+.085));
vec2 k=vec2(d+.03,abs(q.z)-th);return (length(max(k,0.))+min(max(k.x,k.y),0.)-.03)*.62;}
vec3 ramp(float x){return x<.33?mix(vec3(.1,.03,.32),vec3(.72,.08,.4),x*3.):x<.66?mix(vec3(.72,.08,.4),vec3(1.,.45,.12),(x-.33)*3.):mix(vec3(1.,.45,.12),vec3(1.,.95,.6),(x-.66)*3.);}
void main(){vec2 u=(gl_FragCoord.xy*2.-r)/min(r.x,r.y)*1.12;
float A=p.x+.32*sin(t*.55),B=p.y+.3+.1*sin(t*.4);m=mat3(cos(A),0,sin(A),0,1,0,-sin(A),0,cos(A))*mat3(1,0,0,0,cos(B),-sin(B),0,sin(B),cos(B));
vec3 o=m*vec3(u*.96,3.),v=m*normalize(vec3(u*.06,-1.));float s=1.6,d=1.;for(int i=0;i<70;i++){d=S(o+v*s);s+=d;if(d<.0015||s>4.6)break;}
float pulse=.75+.25*sin(t*1.6);vec4 bg=vec4(c,1)*exp(-dot(u*vec2(.9,1.2),u*vec2(.9,1.2))*2.2)*.34*pulse;
if(d>.006){gl_FragColor=bg;return;}vec3 q=o+v*s;vec2 h2=vec2(.003,0);vec3 n=normalize(vec3(S(q+h2.xyy)-S(q-h2.xyy),S(q+h2.yxy)-S(q-h2.yxy),S(q+h2.yyx)-S(q-h2.yyx)));
float nr;cell(q.xy,nr);float dd=D2(q.xy);vec3 L=normalize(m*vec3(-.5,.8,.75));float li=max(dot(n,L),0.),fr=pow(1.-max(dot(n,-v),0.),3.);
vec3 col=vec3(1.,.955,.94)*(.965+.07*N(q*70.));float fz=step(0.,q.z);
float st=smoothstep(.012,.004,abs(dd+.085))*step(.35,fract((q.x*5.+q.y*4.)*2.));col=mix(col,b,st*.85*fz);
float heat=smoothstep(.17,.1,nr)*fz;col=mix(col,mix(b,c,.55+.45*pulse),heat);col+=c*exp(-nr*9.)*.35*pulse*fz;
col*=.72+.42*li;col+=pow(max(dot(reflect(v,n),L),0.),26.)*.28+fr*c*.35;
float T=clamp(exp(-nr*3.4)*.9+.16*F(q*4.+vec3(0,-t*.5,t*.2))+.12*(pulse-.7)-.05,0.,1.);
vec3 hot=ramp(T)*(.78+.35*li);gl_FragColor=vec4(mix(col,hot,e),1);}`;

function make(frag, size) {
  const cv = document.createElement('canvas'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const pr = gl.createProgram();
  for (const [ty, src] of [[gl.VERTEX_SHADER, 'attribute vec2 v;void main(){gl_Position=vec4(v,0,1);}'], [gl.FRAGMENT_SHADER, frag]]) {
    const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
    gl.attachShader(pr, s);
  }
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'v'); gl.linkProgram(pr); gl.useProgram(pr); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['r', 'p', 't', 'e', 'a', 'b', 'c'].map(k => [k, gl.getUniformLocation(pr, k)]));
  const now = { a: [.5, .1, .2], b: [.8, .2, .3], c: [1, .6, .5], e: 0, p: [0, 0] }, to = structuredClone(now);
  let raf = 0, time = 3, last = 0, seen = false, slow = 0, scale = 1;
  const mix = (x, y, k) => x + (y - x) * k;
  function frame(ts) {
    raf = 0; const dt = Math.min(.05, (ts - last) / 1000 || .016); 
    // Si el dispositivo no llega, baja la resolución antes que la fluidez.
    if (ts - last > 45 && ts - last < 400) { if (++slow > 12 && scale > .45) { scale *= .75; slow = 0; } } else slow = Math.max(0, slow - 1);
    last = ts; if (!calm.matches) time += dt;
    const k = calm.matches ? 1 : 1 - Math.exp(-dt * 5);
    for (const c of 'abcp') now[c] = now[c].map((x, i) => mix(x, to[c][i], k)); now.e = mix(now.e, to.e, k);
    const px = Math.round(Math.min(size, cv.clientWidth * Math.min(devicePixelRatio || 1, 1.75)) * scale);
    if (px > 0) {
      if (cv.width !== px) cv.width = cv.height = px;
      gl.viewport(0, 0, px, px); gl.uniform2f(U.r, px, px); gl.uniform2f(U.p, ...now.p); gl.uniform1f(U.t, time); gl.uniform1f(U.e, now.e);
      for (const c of 'abc') gl.uniform3f(U[c], ...now[c]); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (!calm.matches) go();
  }
  const go = () => { if (!raf && seen && !document.hidden && cv.isConnected) raf = requestAnimationFrame(frame); };
  const io = new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; go(); }); io.observe(cv);
  document.addEventListener('visibilitychange', go);
  return { cv, set(o) { Object.assign(to, o); go(); }, to, wake: go };
}
const cache = {};
export function scene(name) { return name in cache ? cache[name] : cache[name] = make(name === 'orb' ? ORB : PATCH, name === 'orb' ? 620 : 560); }
const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
export const TONES = Object.fromEntries(Object.entries({
  menstrual: ['#7d0c33', '#d9284f', '#ff8f6b'], folicular: ['#a8330f', '#ee6a2d', '#ffc46b'],
  fertil: ['#123f86', '#2a7fd0', '#8fe0ff'], lutea: ['#47205a', '#94407f', '#ff9db0'], heat: ['#8f1238', '#e24a3b', '#ff7a45'],
}).map(([k, v]) => [k, { a: hex(v[0]), b: hex(v[1]), c: hex(v[2]) }]));
