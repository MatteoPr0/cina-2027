/* La Cina in rilievo: quota vera (Terrain Tiles) e colori Sentinel-2, con la rotta che ci vola sopra. Unità: 1 = 100 km. */
const Atlante = (() => {
  const T = THREE, V3 = T.Vector3, LA0 = 31.2, LO0 = 110.6, LATO = 27, EX = 9.5, C0 = Math.cos(LA0 * Math.PI / 180), HM = 5961.25;
  const LL = { pek: [39.91, 116.4], xiy: [34.27, 108.95], ctu: [30.66, 104.07], pvg: [31.23, 121.47], dyg: [29.345, 110.54], fhg: [27.95, 109.6], ckg: [29.56, 106.58], ljg: [26.88, 100.23], tlg: [27.2, 100.1], dig: [27.82, 99.71], dlu: [25.7, 100.16], hsn: [30.13, 118.17], hgh: [30.25, 120.15], kwl: [24.78, 110.49], jzg: [33.2, 103.9], eme: [29.55, 103.55] };
  const KM = LATO * 100 / 111.32, xz = ([la, lo]) => [(lo - LO0) * C0 / KM * LATO, (LA0 - la) / KM * LATO];
  const COM = `precision highp float;uniform sampler2D tH,tC,tP;uniform float uT,uD;uniform vec3 uSol,uEye;const float L=${LATO}.;
float hgt(vec2 p){vec2 u=clamp(p/L+.5,0.,1.)*vec2(textureSize(tH,0))-.5;ivec2 i=ivec2(floor(u)),m=textureSize(tH,0)-1;vec2 f=u-vec2(i);
#define F(a,b) texelFetch(tH,clamp(i+ivec2(a,b),ivec2(0),m),0).r
 return mix(mix(F(0,0),F(1,0),f.x),mix(F(0,1),F(1,1),f.x),f.y);}
float h2(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;w*=.52;}return a;}
float nubi(vec2 p){p+=vec2(uT*.05,uT*.012);vec2 q=vec2(fbm(p*.32),fbm(p*.32+7.));float f=fbm(p*.42+q*1.7);return smoothstep(.60,.84,f);}
float bordo(vec2 p){vec2 a=abs(p)/(L*.5);float r=pow(pow(a.x,5.)+pow(a.y,5.),.2);return smoothstep(1.,.80,r);}
`;
  const VQ = `out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
  const F_PREP = COM + `in vec2 vU;out vec4 o;void main(){vec2 p=(vU-.5)*L;float h=hgt(p),e=L/float(textureSize(tH,0).x),tg=uSol.y/length(uSol.xz),s=-9.,t=e;vec2 d=normalize(uSol.xz);for(int i=0;i<90;i++){s=max(s,hgt(p+d*t)-t*tg);t+=e*.8;}
 float ao=0.;for(int k=0;k<10;k++){float a=float(k)*.62832;vec2 D=vec2(cos(a),sin(a));float m=0.,r=e*1.4;for(int j=0;j<8;j++){m=max(m,(hgt(p+D*r)-h)/r);r*=1.6;}ao+=1.-m/sqrt(1.+m*m);}
 vec2 g=vec2(hgt(p+vec2(e,0))-hgt(p-vec2(e,0)),hgt(p+vec2(0,e))-hgt(p-vec2(0,e)))/(2.*e);vec3 n=normalize(vec3(-g.x,1.,-g.y));o=vec4(s,ao/10.,n.xz);}`;
  const FINE = `#define gl_FragColor fc
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;
  const V_TER = COM + `out vec3 vP;void main(){vP=position;vP.y=hgt(vP.xz);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`;
  const F_TER = COM + `in vec3 vP;out vec4 fc;void main(){vec3 p=vP;vec2 u=p.xz/L+.5;vec4 P=texture(tP,u),C=texture(tC,u);vec3 n=vec3(P.b,0.,P.a);n.y=sqrt(max(.02,1.-dot(n,n)));vec3 v=normalize(uEye-p);
 float mare=C.a;vec3 sat=pow(C.rgb,vec3(2.2));float lum=dot(sat,vec3(.3,.6,.1));sat=mix(vec3(lum)*vec3(.95,1.,1.04),sat,.86)*2.15;sat=mix(sat,sat*vec3(1.06,1.,.86),.6);
 vec2 os=uSol.xz/uSol.y*.55;float ns=nubi(p.xz+os);float sh=smoothstep(P.r-.012,P.r+.012,p.y)*(1.-ns*.62);
 vec3 so=vec3(1.,.72,.46)*4.1,ci=vec3(.24,.38,.62);vec3 c=sat*(so*sh*max(dot(n,uSol),0.)+ci*(.5+.5*n.y)*pow(P.g,1.6)*1.05+so*.05);
 if(mare>.02){vec2 w=p.xz;vec3 m=normalize(vec3((vn(w*9.+uT*.3)-.5)*.10,1.,(vn(w*9.-uT*.25+9.)-.5)*.10));float fr=.03+.97*pow(1.-max(dot(v,m),0.),5.);vec3 r=reflect(-v,m);float sp=pow(max(dot(r,uSol),0.),70.);
  vec3 a=mix(vec3(.030,.105,.125),vec3(.006,.026,.05),smoothstep(.3,.8,mare))*(.6+.4*(1.-ns));a+=vec3(.20,.30,.40)*fr*.55+so*sp*.35*(1.-ns);c=mix(c,a,smoothstep(.09,.15,mare));}
 float d=distance(p,uEye);c=mix(c,vec3(.10,.15,.20),(1.-exp(-d*.012))*.9);float b=bordo(p.xz);fc=vec4(c,b);
 ${FINE}fc.rgb*=1.;}`;
  const F_NUB = COM + `in vec3 vP;out vec4 fc;void main(){vec2 p=vP.xz;float a=nubi(p),b=nubi(p+uSol.xz*.45);vec3 c=mix(vec3(.42,.50,.62),vec3(1.30,1.04,.82),clamp(1.-(b-a*.35)*1.1,0.,1.));float d=distance(vP,uEye);fc=vec4(c,a*.72*bordo(p)*smoothstep(uD*.18,uD*.62,d));
 ${FINE}}`;
  const V_NUB = COM + `out vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  const V_VIA = `uniform float uR,uD;uniform vec3 uEye;out vec2 vU;void main(){vU=uv;float d=distance(uEye,position);vec3 p=position+normal*(uR*mix(uD,d,.75)-.001);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
  const F_VIA = `precision highp float;in vec2 vU;out vec4 fc;uniform float uT,uQ,uTipo,uLen,uAl;uniform vec3 uCol;void main(){float s=vU.x*uLen,a=1.;if(uTipo>.5&&uTipo<1.5)a=smoothstep(.30,.36,abs(fract(s*2.2)-.5));if(uTipo>1.5)a=smoothstep(.14,.2,abs(fract(s*4.)-.5));
 float fatto=smoothstep(uQ+.004,uQ-.004,vU.x);float imp=exp(-pow(fract(vU.x-uT*.22)*7.-.5,2.)*3.);vec3 c=mix(uCol*.55,uCol*1.55,fatto)+vec3(1.,.85,.55)*imp*fatto*1.1;fc=vec4(c,a*mix(.42,1.,fatto)*uAl);
 ${FINE}}`;
  const F_ANE = `precision highp float;in vec2 vU;out vec4 fc;uniform float uT,uOn;uniform vec3 uCol;void main(){float r=length(vU-.5)*2.;float o=fract(uT*.4);float a=smoothstep(.20,.15,r)+smoothstep(.05,.0,abs(r-.34))*.9+uOn*smoothstep(.06,.0,abs(r-.34-o*.6))*(1.-o)*1.2+exp(-r*r*7.)*.35;fc=vec4(mix(uCol*1.4,vec3(1.5,1.3,1.),smoothstep(.2,.1,r)),clamp(a,0.,1.)*smoothstep(1.,.9,r));
 ${FINE}}`;
  const V_ANE = `out vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;

  function mezzi() { /* aereo, treno, auto: muso verso +z, lunghi circa 1 */
    const bia = new T.MeshStandardMaterial({ color: '#f6f1e6', roughness: .35, metalness: .1 }), ros = new T.MeshStandardMaterial({ color: '#c8402b', roughness: .4 }), scu = new T.MeshStandardMaterial({ color: '#101a20', roughness: .15, metalness: .3 });
    const m = (g, a, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, a); o.position.set(x, y, z); return o; }, ala = (p, t = .018) => { const s = new T.Shape(); p.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new T.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }); g.rotateX(Math.PI / 2); return g; };
    const volo = new T.Group(), fu = new T.LatheGeometry([[0, -.5], [.02, -.48], [.045, -.36], [.062, -.2], [.064, .3], [.052, .41], [.03, .47], [0, .5]].map(p => new T.Vector2(...p)), 24); fu.rotateX(Math.PI / 2); volo.add(m(fu, bia));
    volo.add(m(ala([[.04, .13], [.52, -.13], [.52, -.2], [.04, -.06], [-.04, -.06], [-.52, -.2], [-.52, -.13], [-.04, .13]]), bia, 0, -.02)); volo.add(m(ala([[0, -.34], [.2, -.45], [.2, -.5], [0, -.45], [-.2, -.5], [-.2, -.45]]), ros, 0, .03));
    const td = ala([[0, -.3], [.2, -.46], [.2, -.51], [0, -.46]]); td.rotateZ(Math.PI / 2); volo.add(m(td, ros, .009, .02)); for (const s of [1, -1]) { const g = new T.CylinderGeometry(.03, .025, .13, 16); g.rotateX(Math.PI / 2); volo.add(m(g, ros, s * .2, -.055, .06)); }
    const treno = new T.Group(); for (let i = 0; i < 4; i++) { const z = .39 - i * .26, g = new T.RoundedBoxGeometry(.13, .13, .245, 4, i ? .025 : .055); treno.add(m(g, bia, 0, .08, z), m(new T.BoxGeometry(.134, .028, .19), scu, 0, .1, z - .01), m(new T.BoxGeometry(.134, .014, .22), ros, 0, .055, z - .01)); }
    const auto = new T.Group(); auto.add(m(new T.RoundedBoxGeometry(.24, .11, .52, 4, .045), ros, 0, .1), m(new T.RoundedBoxGeometry(.2, .1, .29, 4, .04), scu, 0, .185, -.03), m(new T.RoundedBoxGeometry(.18, .02, .22, 3, .01), ros, 0, .238, -.03)); for (const x of [.11, -.11]) for (const z of [.16, -.16]) { const g = new T.CylinderGeometry(.055, .055, .04, 18); g.rotateZ(Math.PI / 2); auto.add(m(g, scu, x, .055, z)); }
    return { volo, treno, auto };
  }

  function crea(cv, op = {}) {
    const mob = op.leggero ?? (matchMedia('(pointer:coarse)').matches || innerWidth < 800), ren = new T.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.foto });
    ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.05; ren.outputColorSpace = T.SRGBColorSpace; ren.setClearColor(0, 0);
    if (!ren.getContext().getExtension('EXT_color_buffer_float')) throw new Error('niente float');
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, .05, 120), az = 305 * Math.PI / 180, al = 24 * Math.PI / 180;
    const u = { tH: { value: null }, tC: { value: null }, tP: { value: null }, uT: { value: 0 }, uD: { value: 20 }, uEye: { value: cam.position }, uSol: { value: new V3(Math.sin(az) * Math.cos(al), Math.sin(al), -Math.cos(az) * Math.cos(al)) } };
    const mat = (v, f, x, k) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: v, fragmentShader: f, uniforms: { ...u, ...x }, ...k });
    const lu = new T.DirectionalLight('#ffd9b0', 4.2); lu.position.copy(u.uSol.value).multiplyScalar(10); sc.add(lu, new T.HemisphereLight('#a9c4e6', '#3a2f26', 1.7));
    const rot = new T.Group(); sc.add(rot); const mz = mezzi(); for (const k in mz) { mz[k].visible = false; sc.add(mz[k]); }
    let H, N, pronto = false, vivo = false, att = 0, ult = 0, W = 0, h = 0, R = null, vie = [], ane = {}, on = '', corsa = null, trasla = 0, giu = null;
    const G = { x: 0, z: 0, d: 24, a: .2, p: .9 }, V = { ...G }; let azM = 0, piM = 0;
    const quota = (x, z) => { if (!H) return 0; const i = Math.max(0, Math.min(N - 1, (x / LATO + .5) * N | 0)), j = Math.max(0, Math.min(N - 1, (z / LATO + .5) * N | 0)); return H[j * N + i]; };
    const pos = {}; for (const k in LL) { const [x, z] = xz(LL[k]); pos[k] = new V3(x, 0, z); }
    const et = document.createElement('div'); et.className = 'etichette'; cv.after(et);

    const base = Promise.all([op.base ? 0 : 0, ...['h', 'c'].map(k => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = `terre/cina-${k}.webp`; }))]).then(([, ih, ic]) => {
      const leggi = i => { const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
      N = ih.width; const r = leggi(ih); H = new Float32Array(N * N); for (let i = 0; i < N * N; i++) { const v = (r[i * 4] * 256 + r[i * 4 + 1]) / 65535; H[i] = v * v * HM / 1e5 * EX; }
      const tH = new T.DataTexture(H, N, N, T.RedFormat, T.FloatType); tH.minFilter = tH.magFilter = T.NearestFilter; tH.needsUpdate = true; u.tH.value = tH;
      const M = ic.width, c = leggi(ic); for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) { const x = Math.max(0, (i + .5) * N / M - .5), y = Math.max(0, (j + .5) * N / M - .5), a = x | 0, b = y | 0, a2 = Math.min(N - 1, a + 1), b2 = Math.min(N - 1, b + 1), f = x - a, g = y - b, B = (q, w) => r[(w * N + q) * 4 + 2]; c[(j * M + i) * 4 + 3] = (B(a, b) * (1 - f) + B(a2, b) * f) * (1 - g) + (B(a, b2) * (1 - f) + B(a2, b2) * f) * g; } const tC = new T.DataTexture(new Uint8Array(c.buffer), M, M, T.RGBAFormat); tC.minFilter = T.LinearMipmapLinearFilter; tC.magFilter = T.LinearFilter; tC.generateMipmaps = true; tC.anisotropy = 8; tC.needsUpdate = true; u.tC.value = tC;
      const rt = new T.WebGLRenderTarget(N, N, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }), qs = new T.Scene(), qm = new T.Mesh(new T.PlaneGeometry(2, 2), mat(VQ, F_PREP, {}, { depthTest: false, blending: T.NoBlending })); qm.frustumCulled = false; qs.add(qm); ren.setRenderTarget(rt); ren.render(qs, new T.Camera()); ren.setRenderTarget(null); u.tP.value = rt.texture;
      const n = mob ? 380 : 760, g = new T.PlaneGeometry(LATO, LATO, n, n); g.rotateX(-Math.PI / 2); const t = new T.Mesh(g, mat(V_TER, F_TER, {}, { transparent: true })); t.frustumCulled = false; sc.add(t);
      const ng = new T.PlaneGeometry(LATO, LATO); ng.rotateX(-Math.PI / 2); ng.translate(0, 1.15, 0); const nm = new T.Mesh(ng, mat(V_NUB, F_NUB, {}, { transparent: true, depthWrite: false })); nm.renderOrder = 3; sc.add(nm);
      for (const k in pos) pos[k].y = quota(pos[k].x, pos[k].z); pronto = true; if (R) rotta(R, false);
    });

    function misura() { const r = cv.getBoundingClientRect(); if (!r.width) return; W = r.width; h = r.height; ren.setPixelRatio(op.dpr || Math.min(mob ? 1.5 : 1.75, devicePixelRatio || 1)); ren.setSize(W, h, false); cam.aspect = W / h; trasla = op.margine ? op.margine() : 0; h ||= 1; cam.setViewOffset(W, h, trasla / 2, -h * .045, W, h); if (R) insieme(true); via(); }
    function metti(g) { const y = .1; cam.position.set(g.x + Math.sin(g.a) * Math.cos(g.p) * g.d, y + Math.sin(g.p) * g.d, g.z + Math.cos(g.a) * Math.cos(g.p) * g.d); cam.lookAt(g.x, y, g.z); cam.updateMatrixWorld(); }
    function insieme(salta) { if (!R || !W) return; const P = R.stops.map(s => pos[s]), xs = P.map(p => p.x), zs = P.map(p => p.z), g = { x: (Math.min(...xs) + Math.max(...xs)) / 2, z: (Math.min(...zs) + Math.max(...zs)) / 2, a: -.16, p: .86, d: 5 }, q = new V3(), k = { ...V };
      const lx = (W - trasla) / W; const mx = lx - 190 / W, my = 1 - 215 / h; for (let i = 0; i < 60; i++) { metti(g); let ok = true, x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const p of P) { q.copy(p).project(cam); const x = q.x + trasla / W; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, q.y + .09); y1 = Math.max(y1, q.y + .09); } g.x += (x0 + x1) / 2 * g.d * .3 * cam.aspect * .8; g.z -= (y0 + y1) / 2 * g.d * .3; if ((x1 - x0) / 2 > mx || (y1 - y0) / 2 > my) g.d *= 1.05; else if (g.d > 4.5 && (x1 - x0) / 2 < mx * .93 && (y1 - y0) / 2 < my * .93) g.d *= .97; }
      Object.assign(G, g); if (salta === true && op.fermo || salta === 'subito') Object.assign(V, g); else metti(k); }
    const colV = { treno: '#F0B64A', volo: '#F7E6C4', auto: '#E8785A' };
    function rotta(r, muovi) { R = r; rot.clear(); vie = []; ane = {}; corsa = null; for (const k in mz) mz[k].visible = false; if (!pronto) return;
      for (const [a, b, m] of r.tratte) { const A = pos[a], B = pos[b], D = Math.hypot(B.x - A.x, B.z - A.z), nx = -(B.z - A.z) / D, nz = (B.x - A.x) / D, P = [], n = 44, cu = m === 'volo' ? .10 : .06; for (let i = 0; i <= n; i++) { const t = i / n, s = Math.sin(Math.PI * t), x = A.x + (B.x - A.x) * t + nx * s * D * cu, z = A.z + (B.z - A.z) * t + nz * s * D * cu; P.push(new V3(x, 0, z)); }
        P.forEach((p, i) => { const t = i / n; if (m === 'volo') p.y = A.y + (B.y - A.y) * t + .06 + 4 * t * (1 - t) * Math.max(.75, D * .2); else { let q = 0; for (let k = -2; k <= 2; k++) { const w = P[Math.max(0, Math.min(n, i + k))]; q = Math.max(q, quota(w.x, w.z)); } p.y = q + .05; } }); if (m !== 'volo') for (let g = 0; g < 4; g++) for (let i = 1; i < n; i++) P[i].y = Math.max((P[i - 1].y + P[i + 1].y) / 2, quota(P[i].x, P[i].z) + .03);
        const c = new T.CatmullRomCurve3(P), g = new T.TubeGeometry(c, 160, .001, 7), ma = mat(V_VIA, F_VIA, { uR: { value: .0030 }, uQ: { value: 1 }, uTipo: { value: m === 'treno' ? 0 : m === 'volo' ? 1 : 2 }, uLen: { value: c.getLength() * 3 }, uAl: { value: 1 }, uCol: { value: new T.Color(colV[m]) } }, { transparent: true, depthWrite: false }), o = new T.Mesh(g, ma); o.frustumCulled = false; o.renderOrder = 4; rot.add(o); vie.push({ a, b, m, c, L: c.getLength(), u: ma.uniforms }); }
      for (const s of r.stops) { const g = new T.PlaneGeometry(1, 1); g.rotateX(-Math.PI / 2); const o = new T.Mesh(g, mat(V_ANE, F_ANE, { uOn: { value: 0 }, uCol: { value: new T.Color('#ff7a4d') } }, { transparent: true, depthTest: false, depthWrite: false })); o.position.copy(pos[s]); o.position.y += .03; o.renderOrder = 5; rot.add(o); ane[s] = o; }
      et.innerHTML = r.stops.map(s => `<button type="button" class="nodo" data-s="${s}"><i aria-hidden="true">${TAPPE[s].h}</i>${TAPPE[s].n}</button>`).join(''); accendi(on); insieme(muovi ? false : 'subito'); azM = piM = 0; if (vivo && !op.fermo) parti(false); via(); }
    function accendi(s) { on = s; for (const k in ane) ane[k].material.uniforms.uOn.value = k === s ? 1 : 0; et.querySelectorAll('.nodo').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s)); via(); }
    function vicino(s) { corsa = null; ferma(); const p = pos[s]; azM = piM = 0; const vic = Math.min(...R.stops.filter(k => k !== s).map(k => pos[k].distanceTo(p))); Object.assign(G, { x: p.x, z: p.z + .1, d: Math.max(2.6, Math.min(7.5, vic * 2.6)), a: G.a + .35, p: .72 }); via(); }
    const ferma = () => { for (const k in mz) mz[k].visible = false; vie.forEach(v => { v.u.uQ.value = 1; }); };
    /* insegui = la camera segue il mezzo; altrimenti la rotta si disegna dall'alto */
    function parti(insegui) { if (!vie.length || op.fermo) return; ferma(); vie.forEach(v => { v.u.uQ.value = 0; }); corsa = { i: 0, t: insegui ? -.25 : -.1, insegui }; azM = piM = 0; if (!insegui) insieme(); via(); }
    const p0 = new V3(), p1 = new V3(), q = new V3();
    function passo(dt) { if (!corsa) return; const v = vie[corsa.i]; if (!v) { corsa = null; ferma(); insieme(); op.fine?.(); return; }
      if (corsa.t < 0 && corsa.t + dt / 2 >= 0 && corsa.insegui) op.arrivo?.(v.a); corsa.t += dt / (corsa.t < 0 ? 2 : (corsa.insegui ? 2.6 + v.L * .42 : 1.1 + v.L * .22)); const t = Math.max(0, Math.min(1, corsa.t)), e = t * t * (3 - 2 * t); v.u.uQ.value = e; const m = mz[v.m]; for (const k in mz) mz[k].visible = k === v.m; v.c.getPointAt(e, p0); v.c.getPointAt(Math.min(1, e + .012), p1); if (e > .988) { v.c.getPointAt(.975, q); p1.copy(p0).multiplyScalar(2).sub(q); } m.position.copy(p0); m.lookAt(p1); m.position.y += .03; const S = Math.min(V.d, 14) * (corsa.insegui ? .085 : .062); m.scale.setScalar(S * Math.min(1, .25 + 5 * Math.min(e, 1 - e) + .35));
      if (corsa.insegui) { const di = Math.atan2(p1.x - p0.x, p1.z - p0.z) + Math.PI; let da = di + .55 - G.a; da = Math.atan2(Math.sin(da), Math.cos(da)); G.x = p0.x; G.z = p0.z; G.a += da * Math.min(1, dt * .55); G.d = Math.max(3.2, Math.min(8.5, 2.6 + v.L * .45)); G.p = .44; }
      if (corsa.t >= 1.06) { corsa.i++; corsa.t = corsa.insegui ? -.35 : -.05; if (corsa.insegui) op.arrivo?.(v.b); } }
    function etichette() { const B = [...et.children], r = []; for (const b of B) { q.copy(pos[b.dataset.s]).project(cam); const x = (q.x + 1) / 2 * W, y = (1 - q.y) / 2 * h; b._w ||= b.offsetWidth; r.push({ b, x, y, w: b._w, h: 24, su: q.z < 1 && x > -40 && x < W + 40 && y > 0 && y < h + 40 }); }
      r.sort((a, b) => b.y - a.y); r.forEach((a, i) => { let k = 18; for (let g = 0; g < 9; g++) { const c = r.slice(0, i).find(o => Math.abs(o.x - a.x) < (o.w + a.w) / 2 + 4 && Math.abs((o.y - o.k) - (a.y - k)) < 28); if (!c) break; k = a.y - (c.y - c.k) + 29; } a.k = k; const m = Math.min(Math.max(a.x, a.w / 2 + 4), W - a.w / 2 - 4); a.b.style.transform = `translate(${m - a.w / 2}px,${a.y - k - 26}px)`; a.b.style.setProperty('--k', k + 'px'); a.b.style.setProperty('--dx', a.x - m + a.w / 2 + 'px'); a.b.style.visibility = a.su ? '' : 'hidden'; }); }
    function quadro(dt) { u.uT.value += dt; passo(dt); const k = op.fermo ? 1 : 1 - Math.exp(-dt * (corsa?.insegui ? 2.1 : 2.4)); for (const c in V) V[c] += (G[c] - V[c]) * k; const g = { ...V }; g.a += azM + (op.fermo || corsa?.insegui ? 0 : Math.sin(u.uT.value * .16) * .07); g.p = Math.max(.32, Math.min(1.35, g.p + piM)); u.uD.value = g.d; metti(g); for (const s in ane) ane[s].scale.setScalar(cam.position.distanceTo(ane[s].position) * .072); ren.render(sc, cam); etichette(); }
    const giro = n => { att = 0; if (!vivo || !pronto || !R) return; const dt = Math.min(.05, (n - ult) / 1000 || .016); ult = n; quadro(dt); if (!op.fermo) att = requestAnimationFrame(giro); }, via = () => { if (!att && vivo && pronto) { ult = performance.now(); att = requestAnimationFrame(giro); } };
    if (!op.manuale) { let prima = true; new IntersectionObserver(e => { vivo = e[0].isIntersecting; if (vivo) { base.then(() => { via(); if (prima) { prima = false; parti(false); } }); } }, { threshold: .05 }).observe(cv); new ResizeObserver(misura).observe(cv);
      cv.addEventListener('pointerdown', e => { giu = { x: e.clientX, y: e.clientY, a: azM, p: piM }; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointermove', e => { if (!giu) return; azM = giu.a - (e.clientX - giu.x) * .006; if (e.pointerType !== 'touch') piM = giu.p + (e.clientY - giu.y) * .004; via(); }); for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, () => { giu = null; }); }
    et.addEventListener('click', e => { const b = e.target.closest('.nodo'); if (b) op.scelta?.(b.dataset.s); });
    return { base, rotta, accendi, vicino, insieme: () => { corsa = null; ferma(); azM = piM = 0; insieme(); via(); }, parti, misura, quadro, G, V, get inViaggio() { return !!corsa?.insegui; }, accesa(v) { vivo = v; } };
  }
  return { crea };
})();
