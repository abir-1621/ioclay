/**
 * Raymarched "clay bits" shader. A 2 x 8 grid of 1s and 0s spells ASCII words; changed bits flip like
 * coins, then the grid melts into one lump of clay and re-forms. 1s are glazed (accent), 0s raw stoneware.
 * No dependencies: plain WebGL 1, a single full-screen triangle.
 */
export const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

export const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uMorph; uniform float uFlip;
uniform vec2 uA; uniform vec2 uB;
uniform vec2 uMouse; uniform vec3 uClay; uniform vec3 uGlaze; uniform vec3 uBg; uniform float uLight;
uniform vec2 uShift; uniform float uZoom;

const float SX=.42, SY=.82;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float sdCap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sdRing(vec3 p,vec2 R,float r){vec2 q=p.xy/R;float e=(length(q)-1.)*min(R.x,R.y);return length(vec2(e,p.z))-r;}
float one(vec3 p){
  float d=sdCap(p,vec3(0.,-.27,0.),vec3(0.,.27,0.),.075);
  return smin(d,sdCap(p,vec3(0.,.27,0.),vec3(-.13,.16,0.),.062),.04);
}
float zero(vec3 p){return sdRing(p,vec2(.135,.25),.07);}
float bitOf(float byte,float ix){return mod(floor(byte/exp2(7.-ix)),2.);}
float flipAt(float ix,float iy){float f=clamp(uFlip*1.8-ix/7.*.7-iy*.1,0.,1.);return f*f*(3.-2.*f);}
vec3 warp(vec3 p){
  float w=sin(uMorph*3.14159);
  p.x+=w*.10*sin(p.y*3.+uTime*1.3);
  p.y+=w*.10*sin(p.x*2.2+uTime*1.1);
  return p;
}
float cell(vec3 q,float ix,float iy){
  vec3 p=q-vec3((ix-3.5)*SX,(.5-iy)*SY,0.);
  float a=bitOf(iy<.5?uA.x:uA.y,ix), b=bitOf(iy<.5?uB.x:uB.y,ix);
  float ch=abs(b-a), f=flipAt(ix,iy);
  p.z+=sin(f*3.14159)*.22*ch;
  p.xz*=rot(f*6.28318*ch);
  return mix(zero(p),one(p),mix(a,b,f));
}
float map(vec3 p){
  float t=uTime;
  vec3 q=warp(p);
  float gx=q.x/SX+4., gy=-q.y/SY+1.;
  float ix=clamp(floor(gx),0.,7.), iy=clamp(floor(gy),0.,1.);
  float jx=clamp(ix+(fract(gx)<.5?-1.:1.),0.,7.);
  float bits=min(cell(q,ix,iy),min(cell(q,jx,iy),cell(q,ix,1.-iy)));
  vec3 b1=vec3(-.85+.12*sin(t*.7),.08*sin(t*.9),.08*cos(t*.6));
  vec3 b2=vec3(.05*cos(t*.8),.05+.12*sin(t*.5),.1*sin(t*.7));
  vec3 b3=vec3(.85+.1*sin(t*.6),-.06*cos(t*.8),-.05);
  float blob=smin(length(q-b1)-.48,length(q-b2)-.58,.6);
  blob=smin(blob,length(q-b3)-.45,.6);
  float d=mix(bits,blob,smoothstep(0.,1.,uMorph));
  d+=.0015*sin(p.x*47.+p.y*23.)*sin(p.y*41.-p.z*19.);
  return d;
}
float glazeAt(vec3 p){
  vec3 q=warp(p);
  float ix=clamp(floor(q.x/SX+4.),0.,7.), iy=clamp(floor(-q.y/SY+1.),0.,1.);
  float a=bitOf(iy<.5?uA.x:uA.y,ix), b=bitOf(iy<.5?uB.x:uB.y,ix);
  return mix(a,b,flipAt(ix,iy))*(1.-smoothstep(0.,.5,uMorph));
}
vec3 nrm(vec3 p){vec2 e=vec2(.0012,-.0012);
  return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<=4;i++){float h=.05*float(i);o+=(h-map(p+n*h))*s;s*=.6;}return clamp(1.-2.4*o,0.,1.);}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float vnoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  float n=dot(i,vec3(1.,57.,113.));
  return mix(mix(mix(hash(vec2(n,0.)),hash(vec2(n+1.,0.)),f.x),mix(hash(vec2(n+57.,0.)),hash(vec2(n+58.,0.)),f.x),f.y),
             mix(mix(hash(vec2(n+113.,0.)),hash(vec2(n+114.,0.)),f.x),mix(hash(vec2(n+170.,0.)),hash(vec2(n+171.,0.)),f.x),f.y),f.z);}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;
  vec2 ouv=uv-uShift;
  vec3 col=uBg;
  col=mix(col,pow(uClay,vec3(1./2.2)),.10*exp(-2.6*length(ouv*vec2(.7,1.2))));

  vec3 ro=vec3(0.,0.,4.2), rd=normalize(vec3(ouv,-uZoom));
  float ay=-.22+uMouse.x*.4+.12*sin(uTime*.23), ax=.10-uMouse.y*.2+.04*sin(uTime*.31);
  ro.xz*=rot(ay); rd.xz*=rot(ay); ro.yz*=rot(ax); rd.yz*=rot(ax);

  float t=0.; bool hit=false;
  for(int i=0;i<100;i++){
    float d=map(ro+rd*t);
    if(d<.0008){hit=true;break;}
    t+=min(d*.75,.2); if(t>9.)break;
  }
  if(hit){
    vec3 p=ro+rd*t, n=nrm(p), v=-rd;
    vec3 L1=normalize(vec3(-.5,.8,.55)), L2=normalize(vec3(.7,-.15,.45));
    float dif=clamp((dot(n,L1)+.45)/1.45,0.,1.);
    float fil=clamp(dot(n,L2)*.5+.5,0.,1.);
    float spe=pow(clamp(dot(n,normalize(L1+v)),0.,1.),12.);
    float gloss=pow(clamp(dot(n,normalize(L1+v)),0.,1.),60.);
    float fre=pow(1.-clamp(dot(n,v),0.,1.),2.5);
    float occ=ao(p,n);
    float tone=.88+.16*vnoise(p*6.)+.05*vnoise(p*24.);
    float gz=glazeAt(p);
    vec3 base=mix(uClay*tone,uGlaze*(.92+.08*tone),gz);
    vec3 shade=mix(base*vec3(.40,.36,.34),base*.28,gz);
    vec3 c=mix(shade,base,dif)*(.30+.70*occ);
    c+=base*(.10+.10*uLight)*fil;
    c+=vec3(1.,.97,.94)*mix(spe*.07,gloss*.6+spe*.05,gz)*occ;
    c+=mix(base*fre*.18,mix(base,vec3(1.),.5)*fre*.3,gz);
    c=1.-exp(-c*1.5);
    col=pow(c,vec3(1./2.2));
  }
  col+=(hash(gl_FragCoord.xy+uTime)-.5)/255.;
  gl_FragColor=vec4(col,1.);
}`;

/** The bits spell "ioclay" in ASCII, two letters at a time. */
export const WORDS = { io: [105, 111], cl: [99, 108], ay: [97, 121] } as const;
export type Word = keyof typeof WORDS;

export const LOOP = 14.4;
const ease = (x: number) => x * x * (3 - 2 * x);

export type HeroState = { A: readonly number[]; B: readonly number[]; flip: number; m: number; word: Word | null };

export function stateAt(seconds: number): HeroState {
  const W = WORDS;
  const c = seconds % LOOP;
  if (c < 2.5) return { A: W.io, B: W.io, flip: 0, m: 0, word: 'io' };
  if (c < 3.7) return { A: W.io, B: W.cl, flip: (c - 2.5) / 1.2, m: 0, word: 'cl' };
  if (c < 5.7) return { A: W.cl, B: W.cl, flip: 0, m: 0, word: 'cl' };
  if (c < 6.9) return { A: W.cl, B: W.ay, flip: (c - 5.7) / 1.2, m: 0, word: 'ay' };
  if (c < 8.9) return { A: W.ay, B: W.ay, flip: 0, m: 0, word: 'ay' };
  if (c < 10.9) return { A: W.ay, B: W.ay, flip: 0, m: ease((c - 8.9) / 2), word: null };
  if (c < 12.4) return { A: W.io, B: W.io, flip: 0, m: 1, word: null };
  return { A: W.io, B: W.io, flip: 0, m: 1 - ease((c - 12.4) / 2), word: 'io' };
}

export const toBits = (n: number) => n.toString(2).padStart(8, '0');
