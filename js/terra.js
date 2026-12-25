/* Paesaggi 3D del viaggio: terreno vero (Copernicus DEM + Sentinel-2), ombre, nebbia volumetrica e acqua calcolate in tempo reale.
   Ogni scena: quota e colore in terre/, il resto in SCENE. Uso: const t = Terra.crea(canvas, { fermo }); t.vai('yunnan'). */
const Terra = (() => {
  const T = THREE, V3 = T.Vector3;
  /* sole: azimut e altezza in gradi. cam/mira: metri dal centro della scena (x est, z sud), y sopra il minimo. */
  const SCENE = {
    classica: { km: 5, min: 220.7, max: 600.8, sole: [72, 9], solC: [1.0, .60, .32], solI: 7.5, cie: [.16, .32, .56], cie2: [1.08, .66, .40], amb: .80,
      cam: [60, 0, 190, 100], mira: [900, 250, -250], fov: 43, foschia: 2.6e-4, neb: [60, 290, 1.5, 420], nebD: .009, bosco: 1, suolo: [.045, .075, .022], suolo2: [.10, .115, .035], roccia: [.30, .25, .19], muro: true, esp: 1.05 },
    avatar: { km: 2.2, min: 712.1, max: 1323.8, sole: [70, 15], solC: [1.0, .78, .52], solI: 8, cie: [.16, .38, .62], cie2: [1.02, .88, .70], amb: .85, gr: .72,
      cam: [-100, 0, -50, 300], mira: [700, 285, -100], fov: 44, foschia: 5.5e-4, neb: [90, 330, 1.2, 260], nebD: .015, bosco: 1, suolo: [.045, .080, .025], suolo2: [.075, .105, .035], roccia: [.42, .31, .22], strati: 1, esp: 1.05 },
    yunnan: { km: 29, min: 1622.4, max: 5457.8, sole: [215, 16], solC: [1.0, .62, .38], solI: 8, cie: [.10, .26, .54], cie2: [1.0, .72, .58], amb: .72,
      cam: [5600, 0, 10600, 1500], mira: [-1500, 2850, 4200], fov: 36, foschia: 2.4e-5, neb: [1150, 2350, 2.2, 2600], nebD: .0021, bosco: .6, suolo: [.030, .055, .022], suolo2: [.075, .075, .045], roccia: [.25, .225, .21], neve: [2450, 3000], esp: 1.0 },
    acque: { km: 9, min: 84.3, max: 854.9, sole: [80, 8], solC: [1.0, .60, .34], solI: 7.5, cie: [.16, .34, .58], cie2: [1.12, .76, .50], amb: .95,
      cam: [-500, 0, 100, 150], mira: [1900, 60, -250], fov: 42, foschia: 1.7e-4, neb: [18, 130, .8, 900], nebD: .0052, bosco: 1, suolo: [.035, .070, .026], suolo2: [.075, .11, .04], roccia: [.30, .30, .285], acqua: 31.3, esp: 1.0 },
    /* Lago Lungo di Jiuzhaigou, 3.100 m */
    sichuan: { km: 9, min: 3068.7, max: 4570.7, sole: [72, 33], solC: [1.0, .80, .58], solI: 8, cie: [.12, .30, .60], cie2: [.92, .84, .74], amb: .85,
      conifere: 1, cam: [420, 0, -2200, 40], mira: [-260, 260, 800], fov: 46, foschia: 6e-5, neb: [16, 165, .7, 800], nebD: .0020, bosco: 1, suolo: [.018, .048, .027], suolo2: [.038, .068, .034], roccia: [.27, .25, .235], neve: [740, 1040], acqua: 6, fondo: [.010, .150, .165], esp: 1.0 }
  };
  const carica = src => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; });

  /* ---------- GLSL comune ---------- */
  const COM = `precision highp float;precision highp int;precision highp sampler3D;
uniform sampler2D tH,tP,tC;uniform sampler3D tN;uniform float uL,uA,uT,uAcqua,uFos,uNebD,uAmb,uSolI,uEsp,uVelo;uniform vec3 uSol,uSolC,uCie,uCie2,uEye,uFondo;uniform vec4 uNeb;
#define PI 3.14159265
vec2 spec(vec2 u){u=mod(u,2.);return min(u,2.-u);}
vec2 aUV(vec2 xz){return spec(xz/uL+.5);}
float hgt(vec2 xz){vec2 u=aUV(xz)*vec2(textureSize(tH,0))-.5;ivec2 i=ivec2(floor(u)),m=textureSize(tH,0)-1;vec2 f=u-vec2(i);
 float a=texelFetch(tH,clamp(i,ivec2(0),m),0).r,b=texelFetch(tH,clamp(i+ivec2(1,0),ivec2(0),m),0).r,c=texelFetch(tH,clamp(i+ivec2(0,1),ivec2(0),m),0).r,d=texelFetch(tH,clamp(i+1,ivec2(0),m),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float h21(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 cielo(vec3 d){float y=max(d.y,0.),s=max(dot(d,uSol),0.);float az=.5+.5*dot(normalize(d.xz+1e-5),normalize(uSol.xz));vec3 hz=mix(mix(uCie,vec3(.80,.86,.92),.62),uCie2*1.12,pow(az,1.6));vec3 c=mix(hz,uCie,1.-exp(-y*5.2));c=mix(c,uCie*.62,smoothstep(.25,1.,y));float o=pow(1.-y,7.);
 c+=uSolC*(pow(s,5.)*.22+pow(s,48.)*.55)*(.45+.55*o);return c;}
vec3 foschia(vec3 d){d.y=max(d.y,0.)*.4+.02;return cielo(normalize(d));}
`;
  const VQ = `out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`;
  /* mappa di preparazione: r = quota sotto la quale il punto è in ombra, g = occlusione, ba = normale */
  const F_PREP = COM + `in vec2 vU;out vec4 o;void main(){vec2 p=(vU-.5)*uL;float h=hgt(p),e=uL/float(textureSize(tH,0).x);vec2 L=normalize(uSol.xz);float tg=uSol.y/length(uSol.xz);
 float s=-1e4,t=e*1.5;for(int i=0;i<150;i++){float q=hgt(p+L*t)-t*tg;s=max(s,q);t+=max(e*.9,t*.045);if(t*tg>uA)break;}
 float ao=0.;for(int k=0;k<10;k++){float a=(float(k)+.5*h21(vU*913.))*.62832;vec2 D=vec2(cos(a),sin(a));float m=0.;float r=e*1.6;for(int j=0;j<9;j++){m=max(m,(hgt(p+D*r)-h)/r);r*=1.62;}ao+=1.-m/sqrt(1.+m*m);}
 float E=e*1.;vec2 g=vec2(hgt(p+vec2(E,0))-hgt(p-vec2(E,0)),hgt(p+vec2(0,E))-hgt(p-vec2(0,E)))/(2.*E);vec3 n=normalize(vec3(-g.x,1.,-g.y));o=vec4(s/uA,ao/10.,n.xz);}`;
  const F_NOISE = `precision highp float;in vec2 vU;out vec4 o;uniform float uZ;
vec3 h3(vec3 p,float P){p=mod(p,P);p=fract(p*vec3(.1031,.1030,.0973)+.17);p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}
float gn(vec3 p,float P){vec3 i=floor(p),f=p-i,u=f*f*f*(f*(f*6.-15.)+10.);
#define G(a) dot(h3(i+a,P),f-a)
 return mix(mix(mix(G(vec3(0,0,0)),G(vec3(1,0,0)),u.x),mix(G(vec3(0,1,0)),G(vec3(1,1,0)),u.x),u.y),mix(mix(G(vec3(0,0,1)),G(vec3(1,0,1)),u.x),mix(G(vec3(0,1,1)),G(vec3(1,1,1)),u.x),u.y),u.z);}
float wo(vec3 p,float P){vec3 i=floor(p),f=p-i;float d=1.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),q=g+h3(i+g,P)*.5+.5-f;d=min(d,dot(q,q));}return 1.-sqrt(d);}
void main(){vec3 p=vec3(vU,uZ);float a=0.,w=.5;for(int i=0;i<4;i++){float P=4.*exp2(float(i));a+=w*gn(p*P,P);w*=.55;}
 float c=wo(p*4.,4.)*.6+wo(p*8.,8.)*.27+wo(p*16.,16.)*.13;o=vec4(a*.95+.5,c,gn(p*16.,16.)*.8+.5,wo(p*12.,12.));}`;

  /* luce su terreno, alberi e muro */
  const LUCE = `float inLuce(vec3 p,float k){float s=texture(tP,aUV(p.xz)).r*uA;return smoothstep(s-k,s+k,p.y);}
vec3 illumina(vec3 alb,vec3 n,vec3 p,float ao,float sh,float tras){float nl=max(dot(n,uSol),0.);vec3 v=normalize(uEye-p);float back=pow(max(dot(-v,uSol),0.),4.);
 vec3 amb=mix(uCie2*vec3(.34,.33,.30),uCie*1.15+uCie2*.35,n.y*.5+.5)*uAmb*ao;return alb*(uSolC*uSolI*sh*(nl+tras*(.10+.55*back))+amb+uSolC*uSolI*.045*ao*max(0.,.6-.4*dot(n,uSol)));}
`;
  const V_TER = COM + `out vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  const F_TER = COM + LUCE + `in vec3 vP;out vec4 o;uniform vec3 uSuo,uSuo2,uRoc;uniform vec2 uNeve;uniform float uBosco,uStrati,uGr;
vec4 N(vec3 p){return texture(tN,p);}
vec3 pianta(vec3 p,vec3 n,float d){return uSuo;}
void main(){vec3 p=vP;vec2 u=aUV(p.xz);vec4 P=texture(tP,u);vec2 q=mod(p.xz/uL+.5,2.);vec2 sg=vec2(q.x>1.?-1.:1.,q.y>1.?-1.:1.);vec3 n=vec3(P.b*sg.x,0.,P.a*sg.y);n.y=sqrt(max(1e-3,1.-dot(n,n)));
 float d=distance(p,uEye),ao=pow(clamp(P.g*1.15,0.,1.),1.5);vec4 C=texture(tC,u);float acq=C.a;
 vec3 g=p/uGr;float det=exp(-d/(uGr*900.));vec3 b=vec3(0);
 float n1=N(g/220.).r,n2=N(g/61.+.3).r,n3=N(g/19.+.6).b;
 vec3 e=vec3(.012,0,0);
 #define GR(S,c) (vec3(N(g/S+e.xyy).c,N(g/S+e.yxy).c,N(g/S+e.yyx).c)-N(g/S).c)
 vec3 b1=GR(150.,r),b2=GR(37.,r),b3=GR(13.,b);
 float sl=1.-n.y,cl=smoothstep(.33,.50,sl+(n2-.5)*.34+(n1-.5)*.22);
 if(uStrati>.5){cl=smoothstep(.20,.36,sl+(n2-.5)*.12);}
 if(uNeve.y>0.)cl=max(smoothstep(.24,.40,sl+(n2-.5)*.2),smoothstep(uNeve.x-500.,uNeve.x+100.,p.y+(n2-.5)*300.));
 /* bosco e prati: tinta dal satellite */
 vec3 sat=pow(C.rgb,vec3(2.2));float lum=dot(sat,vec3(.3,.6,.1));vec3 tin=sat/max(lum,.004);tin=clamp(tin,.35,1.9);
 vec3 veg=mix(uSuo,uSuo2,smoothstep(.35,.65,n1))*mix(vec3(1),tin,.55)*(.72+.56*n2);
 float campo=smoothstep(.055,.16,lum)*(1.-cl);veg=mix(veg,sat*1.05+.01,campo*(uNeve.y>0.?.3:.75));
 float cr=N(g/27.).a;float bo=uBosco*(1.-campo);veg*=mix(1.,.45+.95*cr,bo*det*.9+bo*.1);
 /* roccia */
 float fes=N(vec3(g.x/34.,g.y/210.,g.z/34.)).r,str=N(vec3(g.x/260.,g.y/16.,g.z/260.)).r;
 vec3 roc=uRoc*(.55+.95*fes)*(.80+.4*n3);if(uStrati>.5){roc*=(.58+.80*str)*(.45+.85*smoothstep(.30,.56,fes));roc=mix(roc,uRoc*vec3(1.25,.86,.62),smoothstep(.52,.7,n1)*.6);roc=mix(roc,uSuo*1.2,smoothstep(.50,.60,N(vec3(g.x/70.,g.y/34.,g.z/70.)).r*.6+n3*.22+str*.2)*.8);}
 else roc=mix(roc,veg,smoothstep(.52,.66,n2+(.35-sl)*.5)*.75);
 float vs=.5;if(uNeve.y>0.){vs=N(vec3(g.x/13.,g.y/70.,g.z/13.)).r;roc=mix(roc,clamp(sat*.8,.02,.26),.72)*(.62+.8*vs);veg=mix(veg,sat*1.1+.008,.6);cl=max(cl,smoothstep(1700.,2300.,p.y+(n3-.5)*200.));}
 vec3 alb=mix(veg,roc,cl);
 float amp=mix(1.5,2.7,cl);vec3 bb=b1*1.5+b2*1.3*max(det,.25)+b3*.55*det;if(uNeve.y>0.){vec3 q=vec3(g.x/17.,g.y/80.,g.z/17.);vec3 bv=vec3(N(q+e.xyy).r,N(q+e.yxy).r,N(q+e.yyx).r)-N(q).r;bb=b2*.6+b3*.22+bv*1.25*smoothstep(.14,.4,sl);}bb-=n*dot(bb,n);n=normalize(n-bb*amp*mix(1.,1.35,uStrati*cl));
 float tras=.35*(1.-cl);
 if(uNeve.y>0.){float ne=smoothstep(uNeve.x,uNeve.y,p.y+(n2-.5)*160.+(n3-.5)*140.+P.a*380.)*smoothstep(.40,.27,sl+(n3-.5)*.10+(vs-.5)*.30);ne=max(ne*.92,smoothstep(.45,.8,lum)*ne);alb=mix(alb,vec3(.60,.635,.69),ne);tras=mix(tras,.12,ne);ao=mix(ao,sqrt(ao),ne);}
 float sh=inLuce(p+n*uGr*2.,uGr*(3.+d*.0016/uGr));
 vec3 c=illumina(alb,n,p,ao*(.62+.38*n2+.1),sh,tras);
 if(acq>.5&&uAcqua>0.&&abs(p.y-uAcqua)<9.){vec3 v=normalize(p-uEye);p.y=uAcqua;vec2 w=p.xz;float f=exp(-d/1500.);
  vec3 wn=vec3(N(vec3(w/90.,uT*.012)).r-.5+(N(vec3(w/21.,uT*.05)).b-.5)*.5,0.,N(vec3(w.yx/110.+.37,uT*.013)).r-.5+(N(vec3(w.yx/24.,uT*.045)).b-.5)*.5);
  n=normalize(vec3(wn.x*.055,1.,wn.z*.055)*vec3(f*.8+.2,1,f*.8+.2));vec3 r=reflect(v,n);r.y=abs(r.y);
  float t=14.,hit=0.,pt=0.;vec3 rp=p;for(int i=0;i<44;i++){rp=p+r*t;if(rp.y>uA)break;if(hgt(rp.xz)>rp.y){hit=1.;break;}pt=t;t*=1.115;t+=6.;}
  vec3 rc=foschia(r);if(hit>.5){float a=pt,bq=t;for(int i=0;i<5;i++){float m=(a+bq)*.5;rp=p+r*m;if(hgt(rp.xz)>rp.y)bq=m;else a=m;}
   vec4 RP=texture(tP,aUV(rp.xz));vec3 rn=vec3(RP.b,0,RP.a);rn.y=sqrt(max(.01,1.-dot(rn,rn)));vec3 ra=mix(uSuo,uRoc,smoothstep(.2,.45,1.-rn.y)*.6);vec3 rl=illumina(ra,rn,rp,RP.g,inLuce(rp,20.),.3);rc=mix(foschia(r),rl,exp(-bq*uFos*1.7)*.92);}
  float fr=.03+.97*pow(1.-max(dot(-v,n),0.),5.);vec3 fondo=uFondo*(uCie2+uSolC*inLuce(p,30.)*1.2);
  c=mix(fondo,rc,clamp(fr*1.1+.10,0.,1.));float sp=pow(max(dot(r,uSol),0.),420.);c+=uSolC*sp*18.*inLuce(p,30.);}
 o=vec4(c,1.);}`;
  const V_ALB = COM + `in vec4 dati;out vec3 vP;out vec4 vD;uniform float uPx;void main(){vP=position;vD=dati;vec4 v=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*v;gl_PointSize=clamp(dati.x*uPx/max(1.,-v.z),0.,180.);}`;
  const F_ALB = COM + LUCE + `in vec3 vP;in vec4 vD;out vec4 o;uniform vec3 uSuo,uSuo2;
void main(){vec2 c=gl_PointCoord*2.-1.;c.y=-c.y;float s=vD.w,w,al;vec3 nz=vec3(c,s);
 float a=texture(tN,vec3(c*.34+s*7.,s)).a,b=texture(tN,vec3(c*.16+s*3.,s*.7)).r;
 if(vD.z>.5){float y=c.y*.5+.5;float pal=floor(y*4.5+s);float ly=fract(y*4.5+s);w=mix(.95,.12,pow(y,1.1))*(.45+.62*(1.-ly))*(.75+.6*b);if(y<.10)w=.07;al=1.-smoothstep(w-.12,w+.05,abs(c.x)+(a-.5)*.28);nz=normalize(vec3(c.x/max(w,.2)*.8,.55-ly*.7,.6));}
 else{float r=length(c*vec2(1.,1.08));al=1.-smoothstep(.62,.80,r+(.62-a)*.75);nz=normalize(vec3(c*.95,sqrt(max(.05,1.-r*r)))+vec3(0,(a-.5)*.9,0));}
 if(al<.42)discard;vec3 n=normalize(transpose(mat3(viewMatrix))*nz);n=normalize(n+vec3(0,.25,0));vec4 P=texture(tP,aUV(vP.xz));
 vec3 g=mix(uSuo,uSuo2,fract(vD.w*17.3))*(.55+.75*a)*(.75+.5*fract(vD.w*41.7));float ao=mix(.32,1.,smoothstep(-.9,.6,c.y))*sqrt(P.g);
 o=vec4(illumina(g,n,vP,ao,inLuce(vP+vec3(0,vD.x*.3,0),vD.x*.5),.34),1.);}`;
  const V_MUR = COM + `in vec3 normal;in float mat;out vec3 vP,vN;out float vM;void main(){vP=position;vN=normal;vM=mat;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
  const F_MUR = COM + LUCE + `in vec3 vP,vN;in float vM;out vec4 o;void main(){vec3 n=normalize(vN),p=vP;float d=distance(p,uEye);
 float a=texture(tN,p/38.).r,b=texture(tN,p/7.).b,f=exp(-d/420.);float y=p.y/.42,r=floor(y);float x=(abs(n.x)>abs(n.z)?p.z:p.x)/.95+mod(r,2.)*.5;vec2 m=vec2(fract(x),fract(y));float br=smoothstep(.0,.08,m.x)*smoothstep(.0,.14,m.y);float id=h21(vec2(floor(x),r));
 vec3 alb=mix(vec3(.33,.27,.205),vec3(.42,.36,.28),a)*(.75+.5*b);if(abs(n.y)<.5)alb*=mix(1.,(.55+.45*br)*(.82+.36*id),f);alb=mix(alb,vec3(.10,.115,.05),smoothstep(.56,.72,a)*.55);
 if(vM>.5)alb=vec3(.012);n=normalize(n+(vec3(a,b,a)-.5)*.28);float ao=.55+.45*sqrt(texture(tP,aUV(p.xz)).g);o=vec4(illumina(alb,n,p,ao,inLuce(p+n*2.,3.),0.),1.);}`;

  /* nebbia volumetrica a mezza risoluzione: 44 passi, luce del sole tagliata dalle ombre dei monti */
  const POS = `uniform sampler2D tD;uniform mat4 uInv;vec3 mondo(vec2 u,float z){vec4 q=uInv*vec4(vec3(u,z)*2.-1.,1.);return q.xyz/q.w;}`;
  const F_NEB = COM + `in vec2 vU;out vec4 o;` + POS + `uniform float uFr;
float dens(vec3 p,bool fine){float y=(p.y-uNeb.x)/(uNeb.y-uNeb.x);if(y>1.35)return 0.;vec3 q=p/uNeb.w;q.xz+=vec2(uT*.0045,uT*.0018);q.y*=1.6;vec4 a=texture(tN,q*.42);float f=a.r*.62+a.g*.5;
 if(fine){vec4 b=texture(tN,q*1.9+vec3(0,-uT*.004,uT*.003));f+=(b.r-.5)*.30+(b.g-.5)*.16;}
 float base=smoothstep(1.35,.05,y+ (a.r-.5)*1.1);float cop=mix(.58,.36,clamp(uNeb.z*.5+uVelo*.5,0.,1.4));return smoothstep(cop,cop+.24,f*mix(.55,1.12,base)+uVelo*.5)*base;}
float ombra(vec3 p){float s=texture(tP,aUV(p.xz)).r*uA,k=uNeb.w*.05;return smoothstep(s-k,s+k,p.y);}
void main(){float z=texture(tD,vU).r;vec3 E=uEye,P=mondo(vU,min(z,.99999)),D=P-E;float L=length(D);D/=L;if(z>.99999)L=1e6;
 float H=uNeb.y+(uNeb.y-uNeb.x)*.4,t0=0.,t1=min(L,uNeb.w*22.);
 if(E.y>H){if(D.y>=0.)t1=0.;else{t0=(H-E.y)/D.y;}}else if(D.y>0.)t1=min(t1,(H-E.y)/D.y);
 float mu=dot(D,uSol),g=.62,ph=(1.-g*g)/pow(1.+g*g-2.*g*mu,1.5)*.25+.35;vec3 S=vec3(0);float T=1.;
 vec3 lamb=(uCie*.55+uCie2*.75)*uAmb*1.15;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+uFr*5.588238,vec2(.06711056,.00583715))));
 if(t1>t0){const int NS=44;float k=t0,ra=(t1-t0);for(int i=0;i<NS;i++){float a0=float(i)/float(NS),a1=float(i+1)/float(NS);float s0=t0+ra*a0*a0,s1=t0+ra*a1*a1,ds=s1-s0;vec3 p=E+D*(s0+ds*j);
   float lon=smoothstep(uNeb.w*20.,uNeb.w*8.,s0);float r=dens(p,s0<uNeb.w*5.)*uNebD;if(r>1e-6){float om=ombra(p);float st=(uNeb.y-uNeb.x)*.28;float dl=dens(p+uSol*st,false)+dens(p+uSol*st*2.6,false)*1.5;float lu=exp(-dl*uNebD*st*1.15)*.85+.15*exp(-dl*uNebD*st*.25);
    float alt=clamp((p.y-uNeb.x)/(uNeb.y-uNeb.x),0.,1.);vec3 c=uSolC*uSolI*.34*ph*lu*om+lamb*(.45+.55*alt);float ex=exp(-r*ds);S+=T*(1.-ex)*c;T*=ex;if(T<.015)break;}}}
 /* foschia di fondo, con i raggi fra le creste */
 {float R=min(L,uL*1.6);float acc=0.,sum=0.;const int M=12;for(int i=0;i<M;i++){float a=(float(i)+j)/float(M);float s=R*a*a;vec3 p=E+D*s;float w=2.*a*exp(-max(p.y,0.)/(uA*.75));acc+=w*mix(.25,1.,ombra(p));sum+=w;}
  float he=sum/float(M)*R*uFos;float f=1.-exp(-he);if(L>1e5){f*=smoothstep(.30,-.02,D.y);}vec3 c=foschia(D)*mix(.55,1.05,acc/max(sum,1e-4));S=S+T*f*c;T*=1.-f;}
 S=mix(S,mix(uCie2,uSolC,.15)*.95,smoothstep(.0,1.,uVelo)*T*.0+0.);
 o=vec4(S,T);}`;
  const F_FIN = COM + `in vec2 vU;out vec4 o;` + POS + `uniform sampler2D tS,tF;uniform vec2 uR,uSc;uniform float uVedi;
float lin(float z){vec3 a=mondo(vU,z);return distance(a,uEye);}
vec3 aces(vec3 x){x*=uEsp;const mat3 A=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),B=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=A*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(B*x,0.,1.);}
void main(){float z=texture(tD,vU).r;vec3 P=mondo(vU,min(z,.99999)),D=normalize(P-uEye);float L=z>.99999?1e6:lin(z);
 vec2 fs=vec2(textureSize(tF,0)),px=1./fs;vec2 c=(floor(vU*fs-.5)+.5);vec4 F=vec4(0);float W=0.;for(int y=-1;y<3;y++)for(int x=-1;x<3;x++){vec2 q=(c+vec2(x,y))*px;float zz=texture(tD,q).r;float l=zz>.99999?1e6:distance(mondo(q,zz),uEye);vec2 dd=(vU-q)*fs;float w=exp(-dot(dd,dd)*.42)*(1e-4+exp(-abs(log(l/L))*14.));F+=texture(tF,q)*w;W+=w;}F/=W;
 vec3 col=texture(tS,vU).rgb;if(z>.99999){col=cielo(D);
  float cy=max(D.y,.015);vec2 cu=D.xz/cy;float ci=texture(tN,vec3(cu*.035+uT*.0006,.2)).r*.6+texture(tN,vec3(cu*vec2(.15,.06)+uT*.001,.7)).r*.4;float ck=smoothstep(.48,.72,ci)*smoothstep(.03,.22,D.y);float s=max(dot(D,uSol),0.);col=mix(col,uCie2*1.05+uSolC*(.18+pow(s,6.)*1.2),ck*.5);
  float a=acos(clamp(dot(D,uSol),-1.,1.));col+=uSolC*vec3(1.,.86,.62)*5.*smoothstep(.019,.0145,a);}
 col=col*F.a+F.rgb;
 float a=max(dot(D,uSol),0.);col+=uSolC*uVedi*(pow(a,700.)*.9+pow(a,70.)*.34+pow(a,9.)*.12);
 col=mix(col,uCie2*1.02,smoothstep(.15,1.,uVelo));
 col=aces(col);vec2 v=vU-.5;col*=1.-dot(v,v)*.34;float gl=dot(col,vec3(.3,.6,.1));col=mix(vec3(gl),col,1.2);col=mix(col,col*col*(3.-2.*col),.55);col=pow(max(col,0.),vec3(1./2.2));col+=(h21(gl_FragCoord.xy+fract(uT)*61.)-.5)*.016;o=vec4(col,1.);}`;

  function leggi(img, n) { const c = document.createElement('canvas'); c.width = c.height = n || img.width; const g = c.getContext('2d', { willReadFrequently: true, colorSpace: 'srgb' }); g.drawImage(img, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; }
  const rnd = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

  function crea(cv, op = {}) {
    const ren = new T.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!op.foto });
    ren.outputColorSpace = T.LinearSRGBColorSpace; ren.toneMapping = T.NoToneMapping; ren.autoClear = false;
    const gl = ren.getContext(), mob = op.leggero ?? (matchMedia('(pointer:coarse)').matches || innerWidth < 800), soft = /swiftshader|llvmpipe|software/i.test(String((e => e && gl.getParameter(e.UNMASKED_RENDERER_WEBGL))(gl.getExtension('WEBGL_debug_renderer_info')) || ''));
    if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) throw new Error('niente render target float');
    const u = {}; for (const k of ['tH', 'tP', 'tC', 'tN', 'tD', 'tS', 'tF']) u[k] = { value: null };
    for (const [k, v] of Object.entries({ uL: 1, uA: 1, uT: 0, uAcqua: -1e4, uFos: 0, uNebD: 0, uAmb: 1, uSolI: 1, uEsp: 1, uVelo: 1, uFr: 0, uVedi: 1, uBosco: 1, uStrati: 0, uGr: 1, uPx: 1, uZ: 0 })) u[k] = { value: v };
    for (const k of ['uSol', 'uSolC', 'uCie', 'uCie2', 'uEye', 'uSuo', 'uSuo2', 'uRoc', 'uFondo']) u[k] = { value: new V3() };
    u.uNeb = { value: new T.Vector4() }; u.uNeve = { value: new T.Vector2() }; u.uR = { value: new T.Vector2() }; u.uSc = { value: new T.Vector2() }; u.uInv = { value: new T.Matrix4() };
    const mat = (v, f, x) => new T.ShaderMaterial({ glslVersion: T.GLSL3, vertexShader: v.replace('in vec3 normal;', ''), fragmentShader: f, uniforms: u, ...x });
    const mq = f => mat(VQ, f, { depthTest: false, depthWrite: false, blending: T.NoBlending });
    const qs = new T.Scene(), qc = new T.Camera(), qm = new T.Mesh(new T.PlaneGeometry(2, 2)); qm.frustumCulled = false; qs.add(qm);
    const passa = (m, rt, l) => { qm.material = m; ren.setRenderTarget(rt, l || 0); ren.render(qs, qc); };
    const mP = mq(F_PREP), mN = mq(F_NOISE), mF = mq(F_NEB), mZ = mq(F_FIN), mT = mat(V_TER, F_TER), mA = mat(V_ALB, F_ALB), mM = mat(V_MUR, F_MUR, { side: T.DoubleSide });
    const NZ = 64, rn = new T.WebGL3DRenderTarget(NZ, NZ, NZ, { format: T.RGBAFormat, type: T.UnsignedByteType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); rn.texture.wrapS = rn.texture.wrapT = rn.texture.wrapR = T.RepeatWrapping;
    for (let i = 0; i < NZ; i++) { u.uZ.value = (i + .5) / NZ; passa(mN, rn, i); } u.tN.value = rn.texture;
    const rP = {}, scena = new T.Scene(), cam = new T.PerspectiveCamera(45, 1, 5, 6e4); let rS, rF, cur = null, S = null, mondo = {}, W = 0, H = 0, vivo = true, att = 0, ultimo = 0, dpr = 1, lenti = 0;

    function campo(s, dati) { const n = dati.n, h = dati.h, A = s.max - s.min;
      const at = (i, j) => h[Math.max(0, Math.min(n - 1, j)) * n + Math.max(0, Math.min(n - 1, i))], L = s.km * 1000, spec = t => { t = ((t % 2) + 2) % 2; return t > 1 ? 2 - t : t; };
      const cu = s.strati ? (a, b, c, d, t) => b + (c - b) * t : (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
      const q = (x, z) => { const uu = spec(x / L + .5) * n - .5, vv = spec(z / L + .5) * n - .5, i = Math.floor(uu), j = Math.floor(vv), f = uu - i, g = vv - j; const r = k => cu(at(i - 1, k), at(i, k), at(i + 1, k), at(i + 2, k), f); return cu(r(j - 1), r(j), r(j + 1), r(j + 2), g); };
      const pend = (x, z) => { const e = L / n * 1.5; return Math.hypot(q(x + e, z) - q(x - e, z), q(x, z + e) - q(x, z - e)) / (2 * e); };
      const colo = (x, z) => { const m = dati.nc, i = Math.min(m - 1, spec(x / L + .5) * m | 0), j = Math.min(m - 1, spec(z / L + .5) * m | 0), k = (j * m + i) * 4; return [dati.c[k], dati.c[k + 1], dati.c[k + 2], dati.c[k + 3]]; };
      return { q, pend, colo, L, A }; }

    function muraglia(s, C) { /* corpo, camminamento, merli e torri lungo il tracciato vero */
      const pos = [], nor = [], ma = [], idx = []; const quad = (a, b, c, d, m = 0) => { const e1 = b.clone().sub(a), e2 = d.clone().sub(a), n = e1.cross(e2).normalize(), k = pos.length / 3; for (const p of [a, b, c, d]) { pos.push(p.x, p.y, p.z); nor.push(n.x, n.y, n.z); ma.push(m); } idx.push(k, k + 1, k + 2, k, k + 2, k + 3); };
      const box = (c, r, w, h, d, m = 0, giu = 0) => { const X = new V3(Math.cos(r), 0, -Math.sin(r)), Z = new V3(Math.sin(r), 0, Math.cos(r)), P = (i, j, k) => c.clone().addScaledVector(X, i * w / 2).addScaledVector(Z, k * d / 2).add(new V3(0, j ? h : -giu, 0));
        quad(P(-1, 0, 1), P(1, 0, 1), P(1, 1, 1), P(-1, 1, 1), m); quad(P(1, 0, -1), P(-1, 0, -1), P(-1, 1, -1), P(1, 1, -1), m); quad(P(1, 0, 1), P(1, 0, -1), P(1, 1, -1), P(1, 1, 1), m); quad(P(-1, 0, -1), P(-1, 0, 1), P(-1, 1, 1), P(-1, 1, -1), m); quad(P(-1, 1, 1), P(1, 1, 1), P(1, 1, -1), P(-1, 1, -1), m); };
      const vie = [], R = rnd(7);
      for (const w of MURAGLIA.mura) { const pts = [], lung = []; let l = 0; w.forEach((p, i) => { if (i) l += Math.hypot(p[0] - w[i - 1][0], p[1] - w[i - 1][1]); lung.push(l); }); if (l < 20) continue; const n = Math.ceil(l / 3); let k = 0;
        for (let i = 0; i <= n; i++) { const t = l * i / n; while (k < lung.length - 2 && lung[k + 1] < t) k++; const f = (t - lung[k]) / Math.max(.01, lung[k + 1] - lung[k]); pts.push(new V3(w[k][0] + (w[k + 1][0] - w[k][0]) * f, 0, w[k][1] + (w[k + 1][1] - w[k][1]) * f)); }
        for (let g = 0; g < 3; g++) for (let i = 1; i < pts.length - 1; i++) { pts[i].x = (pts[i - 1].x + 2 * pts[i].x + pts[i + 1].x) / 4; pts[i].z = (pts[i - 1].z + 2 * pts[i].z + pts[i + 1].z) / 4; }
        const y = pts.map(p => C.q(p.x, p.z)); const y2 = y.map((_, i) => { let a = 0, c = 0; for (let k2 = -3; k2 <= 3; k2++) { const v = y[Math.max(0, Math.min(y.length - 1, i + k2))]; a += v; c++; } return Math.max(a / c, y[i] - .5); }); pts.forEach((p, i) => { p.y = y2[i] + 6.2; }); vie.push(pts);
        const lat = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; return new V3(-(b.z - a.z), 0, b.x - a.x).normalize(); }), at = (i, s2, dy) => new V3(pts[i].x + lat[i].x * s2, pts[i].y + dy, pts[i].z + lat[i].z * s2);
        for (let i = 0; i < pts.length - 1; i++) { quad(at(i, 2.3, 0), at(i + 1, 2.3, 0), at(i + 1, -2.3, 0), at(i, -2.3, 0)); for (const s2 of [1, -1]) { const a = 2.9 * s2, b = 2.35 * s2, g = 3.6 * s2; const p = [at(i, g, -13), at(i + 1, g, -13), at(i + 1, a, .95), at(i, a, .95)]; s2 > 0 ? quad(...p) : quad(p[1], p[0], p[3], p[2]); quad(at(i, a, .95), at(i + 1, a, .95), at(i + 1, b, .95), at(i, b, .95)); quad(at(i + 1, b, 0), at(i, b, 0), at(i, b, .95), at(i + 1, b, .95));
          const c = at(i, (a + b) / 2, .95).lerp(at(i + 1, (a + b) / 2, .95), .5), r = Math.atan2(-(pts[i + 1].z - pts[i].z), pts[i + 1].x - pts[i].x); if (R() > .07) box(c, r, 1.75, .95, .55, 0, .3); } } }
      for (const t of MURAGLIA.torri) { let best = 1e9, pp, rr = 0, yy = 0; for (const v of vie) for (let i = 0; i < v.length - 1; i++) { const d = Math.hypot(v[i].x - t[1], v[i].z - t[2]); if (d < best) { best = d; pp = v[i]; yy = v[i].y; rr = Math.atan2(-(v[i + 1].z - v[i].z), v[i + 1].x - v[i].x); } }
        const x = best < 16 ? pp.x : t[1], z = best < 16 ? pp.z : t[2], g = C.q(x, z), y0 = best < 30 ? yy - 1 : g + 2, w = 10.5 + R() * 2, h = 7.6 + R() * 1.8, c = new V3(x, y0, z); box(c, rr, w, h, w * .92, 0, 16); box(new V3(x, y0 + h, z), rr, w + .7, .45, w * .92 + .7);
        const X = new V3(Math.cos(rr), 0, -Math.sin(rr)), Z = new V3(Math.sin(rr), 0, Math.cos(rr)), D = w * .92; for (const [A, B, q1, q2] of [[X, Z, w, D], [Z, X, D, w]]) for (const s2 of [1, -1]) { for (let k = -1; k <= 1; k++) { const o = c.clone().addScaledVector(A, k * q1 * .29).addScaledVector(B, s2 * (q2 / 2 + .01)); o.y += h * .42; box(o, rr, A === X ? 1.15 : .12, 1.9, A === X ? .12 : 1.15, 1); } const nm = 6; for (let k = 0; k < nm; k++) { if (R() < .12) continue; const o = c.clone().addScaledVector(A, ((k + .5) / nm - .5) * q1).addScaledVector(B, s2 * (q2 / 2 - .1)); o.y += h + .4; box(o, rr, A === X ? q1 / nm * .62 : .5, 1.5, A === X ? .5 : q1 / nm * .62); } }
        if (R() < .45) box(new V3(x, y0 + h, z), rr, w * .5, 3.1, D * .42); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('mat', new T.BufferAttribute(new Float32Array(ma), 1)); g.setIndex(idx); return { g, vie }; }

    async function costruisci(id) {
      if (mondo[id]) return mondo[id]; const s = SCENE[id], b = op.base || 'terre/', [ih, ic] = await Promise.all([carica(`${b}${id}-h.webp`), carica(`${b}${id}-c.webp`)]); const n = ih.width, r = leggi(ih), h = new Float32Array(n * n), A = s.max - s.min; for (let i = 0; i < n * n; i++) h[i] = (r[i * 4] * 256 + r[i * 4 + 1]) / 65535 * A;
      await 0; const nc = ic.width, c = leggi(ic); for (let j = 0; j < nc; j++) for (let i = 0; i < nc; i++) c[(j * nc + i) * 4 + 3] = r[((j * n / nc | 0) * n + (i * n / nc | 0)) * 4 + 2] > 90 ? 255 : 0;
      const C = campo(s, { n, h, nc, c }), g = new T.Group(); let muro = null, ho = h;
      if (s.muro) { muro = muraglia(s, C); const m = new T.Mesh(muro.g, mM); m.frustumCulled = false; g.add(m); ho = h.slice(); const cel = C.L / n; for (const v of muro.vie) for (const p of v) { const i = (p.x / C.L + .5) * n | 0, j = (p.z / C.L + .5) * n | 0; if (i > 0 && j > 0 && i < n && j < n) ho[j * n + i] = Math.max(ho[j * n + i], p.y); } }
      const tH = new T.DataTexture(ho, n, n, T.RedFormat, T.FloatType); tH.minFilter = tH.magFilter = T.NearestFilter; tH.needsUpdate = true;
      const tC = new T.DataTexture(new Uint8Array(c.buffer), nc, nc, T.RGBAFormat); tC.minFilter = T.LinearMipmapLinearFilter; tC.magFilter = T.LinearFilter; tC.generateMipmaps = true; tC.anisotropy = 8; tC.needsUpdate = true;
      /* camera e griglia a ventaglio: fitta vicino, rada lontano */
      const gy = C.q(s.cam[0], s.cam[2]), eye = new V3(s.cam[0], gy + s.cam[3], s.cam[2]), mira = new V3(...s.mira), dir = Math.atan2(mira.z - eye.z, mira.x - eye.x);
      const na = mob ? 300 : 620, nr = mob ? 340 : 640, span = 1.9, r0 = s.km * 5, r1 = s.km * 2600, ox = eye.x - Math.cos(dir) * s.km * 34, oz = eye.z - Math.sin(dir) * s.km * 34, P = new Float32Array((na + 1) * (nr + 1) * 3);
      for (let i = 0, k = 0; i <= nr; i++) { const rr = r0 * Math.pow(r1 / r0, i / nr); for (let j = 0; j <= na; j++, k += 3) { const a = dir + (j / na - .5) * span, x = ox + Math.cos(a) * rr, z = oz + Math.sin(a) * rr; P[k] = x; P[k + 1] = C.q(x, z); P[k + 2] = z; } if (i % 160 === 0) await new Promise(r2 => setTimeout(r2)); }
      const I = new Uint32Array(na * nr * 6); for (let i = 0, k = 0; i < nr; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b2 = a + na + 1; I[k++] = a; I[k++] = b2; I[k++] = a + 1; I[k++] = a + 1; I[k++] = b2; I[k++] = b2 + 1; }
      const tg = new T.BufferGeometry(); tg.setAttribute('position', new T.BufferAttribute(P, 3)); tg.setIndex(new T.BufferAttribute(I, 1)); const tm = new T.Mesh(tg, mT); mT.side = T.DoubleSide; tm.frustumCulled = false; g.add(tm);
      /* alberi: chiome come sprite illuminati, più fitti vicino */
      if (s.bosco === 1) { const na2 = mob ? 26000 : 90000, R = rnd(11), ap = [], ad = [], gr = s.km / 5, vieta = new Set(); if (muro) for (const v of muro.vie) for (const p of v) for (let a = -1; a < 2; a++) for (let b3 = -1; b3 < 2; b3++) vieta.add(((p.x / 6 | 0) + a) + ',' + ((p.z / 6 | 0) + b3));
        for (let t = 0, k = 0; k < na2 && t < na2 * 5; t++) { const rr = 45 * gr + Math.pow(R(), 1.75) * s.km * 420, a = dir + (R() - .5) * 1.55, x = eye.x + Math.cos(a) * rr, z = eye.z + Math.sin(a) * rr, y = C.q(x, z), p = C.pend(x, z); if (p > (s.strati ? 1.5 : 1.15)) continue; const cc = C.colo(x, z); if (cc[3] > 90 || (cc[0] > cc[1] * 1.02 && cc[0] > 70)) continue; if (s.acqua && (y < s.acqua + 3 || (p < .10 && R() < .8))) continue; if (vieta.has((x / 6 | 0) + ',' + (z / 6 | 0))) continue;
          const alto = s.strati && p < .9 && R() < .55 || s.muro && R() < .12 || s.conifere && R() < .82; const d = (alto ? 9 : 5.6) * (.6 + .9 * R() * R() + .2) * Math.max(1, Math.pow(gr, .35)); ap.push(x, y + d * (alto ? .42 : .24), z); ad.push(d * (alto ? 1.15 : 1.25), 0, alto ? 1 : 0, R()); k++; if (k % 20000 === 0) await new Promise(r2 => setTimeout(r2)); }
        const ag = new T.BufferGeometry(); ag.setAttribute('position', new T.BufferAttribute(new Float32Array(ap), 3)); ag.setAttribute('dati', new T.BufferAttribute(new Float32Array(ad), 4)); const am = new T.Points(ag, mA); am.frustumCulled = false; g.add(am); }
      return mondo[id] = { id, s, C, g, tH, tC, eye, mira, dir, n, pronto: false };
    }
    function applica(m) {
      const s = m.s, az = s.sole[0] * Math.PI / 180, al = s.sole[1] * Math.PI / 180; S = m; u.tH.value = m.tH; u.tC.value = m.tC; u.uL.value = s.km * 1000; u.uA.value = (s.max - s.min) * 1.03; u.uSol.value.set(Math.sin(az) * Math.cos(al), Math.sin(al), -Math.cos(az) * Math.cos(al));
      const V = (k, v) => u[k].value.set(...v); V('uSolC', s.solC); V('uCie', s.cie); V('uCie2', s.cie2); V('uSuo', s.suolo); V('uSuo2', s.suolo2); V('uRoc', s.roccia); V('uFondo', s.fondo || [.030, .060, .052]); u.uSolI.value = s.solI; u.uAmb.value = s.amb; u.uFos.value = s.foschia; u.uNebD.value = s.nebD; u.uNeb.value.set(...s.neb); u.uEsp.value = s.esp; u.uAcqua.value = s.acqua || -1e4; u.uNeve.value.set(...(s.neve || [0, 0])); u.uBosco.value = s.bosco; u.uStrati.value = s.strati || 0; u.uGr.value = s.gr || s.km / 5;
      if (!m.pronto) { m.rt = new T.WebGLRenderTarget(m.n, m.n, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); u.tP.value = null; passa(mP, m.rt); m.pronto = true; } u.tP.value = m.rt.texture;
      scena.clear(); scena.add(m.g); cam.near = s.km * 1.2; cam.far = s.km * 4200;
    }
    function misura() { const r = cv.getBoundingClientRect(); if (!r.width) return; dpr = op.dpr || Math.min(mob ? 1.4 : 1.6, devicePixelRatio || 1) * (lenti ? Math.pow(.8, lenti) : 1); W = Math.round(r.width * dpr); H = Math.round(r.height * dpr); ren.setSize(W, H, false); rS?.dispose(); rS?.depthTexture?.dispose(); rF?.dispose();
      rS = new T.WebGLRenderTarget(W, H, { type: T.HalfFloatType, samples: soft ? 0 : 4, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); rS.depthTexture = new T.DepthTexture(W, H, T.UnsignedIntType); const k = op.neb || (mob ? .42 : .5); rF = new T.WebGLRenderTarget(Math.round(W * k), Math.round(H * k), { type: T.HalfFloatType, depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter }); }
    let px = 0, py = 0, tx = 0, ty = 0, sc = 0, velo = 1, veloA = 1, t0 = performance.now(), tempo = op.t || 0, entra = op.fermo ? 1 : 0;
    const mi = new V3();
    function quadro(dt) {
      if (!S || !rS) return; const s = S.s, L = s.km * 1000; tempo += dt; u.uT.value = tempo; u.uFr.value = (u.uFr.value + 1) % 8; px += (tx - px) * Math.min(1, dt * 2.4); py += (ty - py) * Math.min(1, dt * 2.4); velo += (veloA - velo) * Math.min(1, dt * 2.6); u.uVelo.value = velo; entra = Math.min(1, entra + dt / 7);
      const e = 1 - (1 - entra) ** 3, k = Math.sin(tempo * .055) * .9, dx = Math.cos(S.dir), dz = Math.sin(S.dir), lat = (k * .0085 + px * .0075) * L, av = ((1 - e) * -.045 + Math.sin(tempo * .037) * .004) * L;
      cam.position.copy(S.eye); cam.position.x += dx * av - dz * lat; cam.position.z += dz * av + dx * lat; cam.position.y += ((1 - e) * .035 - py * .0035 + sc * .02) * L; cam.position.y = Math.max(cam.position.y, S.C.q(cam.position.x, cam.position.z) + s.km * 5);
      const asp = W / H; cam.aspect = asp; cam.fov = asp < 1 ? Math.min(66, s.fov * (1 + (1 - asp) * .62)) : s.fov; cam.updateProjectionMatrix(); mi.copy(S.mira); if (asp < 1) mi.y += L * .008; mi.y += sc * L * -.01; cam.lookAt(mi); cam.updateMatrixWorld();
      u.uEye.value.copy(cam.position); u.uInv.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse); u.uPx.value = H / (2 * Math.tan(cam.fov * Math.PI / 360));
      ren.setRenderTarget(rS); ren.setClearColor(0, 1); ren.clear(); ren.render(scena, cam); u.tD.value = rS.depthTexture; u.tS.value = rS.texture; passa(mF, rF); u.tF.value = rF.texture; passa(mZ, null);
    }
    /* se il dispositivo arranca si abbassa la risoluzione, mai la scena */
    let conta = 0, somma = 0; const giro = now => { att = 0; if (!vivo || !S) return; const dt = Math.min(.05, (now - ultimo) / 1000 || .016), vero = now - ultimo; ultimo = now; quadro(dt); if (!op.fermo) att = requestAnimationFrame(giro); if (vero < 400) { somma += vero; if (++conta === 50) { if (somma / 50 > 27 && lenti < 4 && !op.dpr) { lenti++; misura(); } conta = somma = 0; } } };
    const via = () => { if (!att && vivo) { ultimo = performance.now(); att = requestAnimationFrame(giro); } };
    if (!op.manuale) { new IntersectionObserver(e => { vivo = e[0].isIntersecting; if (vivo) via(); }).observe(cv); let lw = 0, lh = 0; new ResizeObserver(() => { const r = cv.getBoundingClientRect(); if (Math.abs(r.width - lw) > 1 || Math.abs(r.height - lh) > 90) { lw = r.width; lh = r.height; misura(); via(); } }).observe(cv);
      if (!op.fermo) { addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true }); addEventListener('scroll', () => { sc = Math.min(1, scrollY / innerHeight); }, { passive: true }); } }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); vivo = false; cv.style.opacity = 0; });
    let voglio = null;
    async function vai(id) { voglio = id; veloA = 1; const pr = [costruisci(id)]; if (S && !op.fermo) pr.push(new Promise(r => setTimeout(r, 900))); const [m] = await Promise.all(pr); if (voglio !== id) return; applica(m); veloA = 0; if (op.fermo) { velo = 0; } entra = op.fermo ? 1 : .0; via(); cv.classList.add('ok'); return m; }
    return { vai, quadro, misura, get S() { return S; }, cam, SCENE, set velo(v) { velo = veloA = v; }, set entra(v) { entra = v; }, ren, u };
  }
  return { crea, SCENE };
})();
