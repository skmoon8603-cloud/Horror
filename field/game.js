import * as T from 'three';
const $=i=>document.getElementById(i), {sin,cos,sqrt,PI,min,max,abs,hypot,exp,floor,round,random}=Math, TAU=PI*2;
const clamp=(x,a=0,b=1)=>min(b,max(a,x)), mix=(a,b,t)=>a+(b-a)*t, sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const Q=new URLSearchParams(location.search), touch=matchMedia('(pointer:coarse)').matches;
if(touch)document.body.classList.add('touch');
const CYCLE=480;   // seconds for one whole day and night
let seed=11; const R=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}, rr=(a,b)=>a+(b-a)*R(), gs=s=>sqrt(-2*Math.log(R()+1e-9))*cos(TAU*R())*s;

// ---- ground height: the same formula in JS and in the shaders ----
const H=(x,z)=>1.6*sin(x*.021+.6)*cos(z*.017)+.7*sin(x*.052+z*.031+1)+.28*sin(x*.13-z*.09)+.06*sin(x*.7+1.3*sin(z*.5))*cos(z*.62)+3.2*sin(x*.0083+1)*cos(z*.0071+.5);
const COMMON=`
uniform vec3 uP,uSun,uFwd; uniform float uT,uFog,uTorch; uniform int uRN; uniform vec3 uRP[3],uRD[3]; uniform sampler2D uMask;
float height(vec2 p){return 1.6*sin(p.x*.021+.6)*cos(p.y*.017)+.7*sin(p.x*.052+p.y*.031+1.)+.28*sin(p.x*.13-p.y*.09)+.06*sin(p.x*.7+1.3*sin(p.y*.5))*cos(p.y*.62)+3.2*sin(p.x*.0083+1.)*cos(p.y*.0071+.5);}
vec3 groundN(vec2 p){float e=.4;return normalize(vec3(height(p-vec2(e,0))-height(p+vec2(e,0)),2.*e,height(p-vec2(0,e))-height(p+vec2(0,e))));}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float lush(vec2 p){return .5+.25*sin(p.x*.071+1.7*sin(p.y*.043))+.25*sin(p.y*.083+1.3*sin(p.x*.057));}
float gust(vec2 p,float t){return .5+.5*sin(p.x*.11+p.y*.07-t*1.5+1.6*sin(p.y*.05-t*.35));}
vec3 horizon(vec3 d){float e=uSun.y,day=smoothstep(-.20,.12,e),side=pow(.5+.5*dot(normalize(d.xz+1e-4),normalize(uSun.xz)),3.);return mix(mix(vec3(.0045,.006,.009),vec3(.185,.19,.185),day),vec3(.43,.46,.48),smoothstep(.08,.48,e))+vec3(.30,.115,.045)*side*exp(-pow((e-.01)/.12,2.))*.8;}
`;
const G={uP:{value:new T.Vector3},uSun:{value:new T.Vector3(0,.4,-1)},uT:{value:0},uFog:{value:.012},uFwd:{value:new T.Vector3(0,0,-1)},uTorch:{value:0},uRN:{value:0},uRP:{value:[0,1,2].map(()=>new T.Vector3)},uRD:{value:[0,1,2].map(()=>new T.Vector3(0,0,-1))},uMask:{value:null}};
let kid=0;
function wire(m,o={}){const key='w'+kid++;m.customProgramCacheKey=()=>key;m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,G,o.u||{});const rep=(src,list)=>{for(const[a,b]of list){if(!src.includes(a))throw Error('missing '+a);src=src.replace(a,b)}return src};
  s.vertexShader=COMMON+'varying vec3 vD;'+(o.vh||'')+'\n'+rep(s.vertexShader,[...(o.v||[]),['#include <project_vertex>','#include <project_vertex>\nvD=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;']]);
  s.fragmentShader=COMMON+'varying vec3 vD;float nl(vec3 n,vec3 l){float d=dot(n,l);return .04+.66*max(d,0.)+.16*pow(max(d,0.),14.);}'+(o.fh||'')+'\n'+rep(s.fragmentShader,[...(o.f||[]),['#include <opaque_fragment>',(o.lit?'vec3 NW=normalize((vec4(normal,0.)*viewMatrix).xyz);':'')+(o.glow||'')+'\nfloat fd=length(vD);vec3 dd=vD/fd;float tc=dot(dd,uFwd);outgoingLight+=diffuseColor.rgb*uTorch*vec3(1.,.93,.78)*(smoothstep(.90,.985,tc)+.10*smoothstep(.6,.95,tc))*7./(1.+.028*fd*fd)'+(o.lit?'*nl(NW,-dd)':'')+';\nfor(int i=0;i<3;i++){if(i>=uRN)break;vec3 rv=cameraPosition+vD-uRP[i];float rl=length(rv),rc=dot(rv/rl,uRD[i]);outgoingLight+=diffuseColor.rgb*vec3(1.,.93,.78)*(smoothstep(.90,.985,rc)+.08*smoothstep(.6,.95,rc))*6./(1.+.028*rl*rl)'+(o.lit?'*nl(NW,-rv/rl)':'')+'*(1.-.88*smoothstep(-.05,.3,uSun.y));}\n#include <opaque_fragment>\n{gl_FragColor.rgb=mix(gl_FragColor.rgb,horizon(dd),1.-exp(-max(fd-6.,0.)*uFog));}']]);
};return m}
const FLATN=['#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'];

// ---- renderer ----
const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:Q.has('shot')});document.body.prepend(ren.domElement);
ren.toneMapping=T.ACESFilmicToneMapping;
const scene=new T.Scene, cam=new T.PerspectiveCamera(68,1,.08,4200);cam.rotation.order='YXZ';
const sun=new T.DirectionalLight(0xffffff,3);scene.add(sun,sun.target);
const moon=new T.DirectionalLight(0x8fb0ff,0);moon.position.set(-60,90,50);const hemi=new T.HemisphereLight(0xbcd2ee,0x4a4a24,1);scene.add(moon,hemi);
const L=new T.TextureLoader, tex=(n,c)=>new Promise((ok,no)=>L.load(`img/${n}.webp`,t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;if(c)t.colorSpace=T.SRGBColorSpace;ok(t)},undefined,()=>no(Error(n))));

{const t=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);t.needsUpdate=true;G.uMask.value=t}   // spare map: could mark bare ground

// ---- mesh building ----
class B{constructor(){this.p=[];this.n=[];this.u=[];this.i=[]}
 limb(pts,rad,sides,vl=2){const k=this.p.length/3,circ=max(1,round(TAU*rad[0]/.55));let up=new T.Vector3(1,0,0),Ln=0;pts.forEach((p,i)=>{const d=pts[min(i+1,pts.length-1)].clone().sub(pts[max(i-1,0)]).normalize();up.addScaledVector(d,-up.dot(d));if(up.length()<1e-3)up.set(0,0,1).addScaledVector(d,-d.z);up.normalize();const w=d.clone().cross(up);if(i)Ln+=p.distanceTo(pts[i-1]);
   for(let j=0;j<=sides;j++){const t=TAU*j/sides,nx=up.clone().multiplyScalar(cos(t)).addScaledVector(w,sin(t));this.p.push(p.x+nx.x*rad[i],p.y+nx.y*rad[i],p.z+nx.z*rad[i]);this.n.push(nx.x,nx.y,nx.z);this.u.push(j/sides*circ,Ln/vl)}});
  for(let i=0;i<pts.length-1;i++)for(let j=0;j<sides;j++){const q=k+i*(sides+1)+j;this.i.push(q,q+1,q+sides+1,q+1,q+sides+2,q+sides+1)}return this}
 quad(P,N,U=[0,0,1,0,1,1,0,1]){const k=this.p.length/3;P.forEach((p,j)=>{this.p.push(p.x,p.y,p.z);const n=N.isVector3?N:N[j];this.n.push(n.x,n.y,n.z)});this.u.push(...U);this.i.push(k,k+1,k+2,k,k+2,k+3);return this}
 geo(){const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(this.u,2));g.setIndex(this.i);return g}}
const V=(x,y,z)=>new T.Vector3(x,y,z);
function clump(n,rad,h0,h1,w,seg){const p=[],nn=[],u=[],r2=[],ix=[];for(let b=0;b<n;b++){const a=R()*TAU,r=rad*sqrt(R()),rx=cos(a)*r,rz=sin(a)*r,hh=rr(h0,h1),d=R()*TAU,dx=cos(d),dz=sin(d),bend=rr(.12,.8)*hh,ww=w*rr(.7,1.3),k=p.length/3;
  for(let s=0;s<=seg;s++){const t=s/seg;for(const q of s==seg?[0]:[-1,1]){const o=ww*.5*(1-t**2.2)*q;p.push(rx+dx*bend*t*t-dz*o,hh*(t-.22*t*t),rz+dz*bend*t*t+dx*o);const N=V(-dx*hh*(1-.44*t)-dz*q*.2,2*bend*t+.12*hh,-dz*hh*(1-.44*t)+dx*q*.2).normalize();nn.push(N.x,N.y,N.z);u.push(q*.5+.5,t);r2.push(rx,rz)}}
  for(let s=0;s<seg-1;s++)ix.push(k+2*s,k+2*s+1,k+2*s+2,k+2*s+1,k+2*s+3,k+2*s+2);ix.push(k+2*seg-2,k+2*seg-1,k+2*seg)}
 const g=new T.InstancedBufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('aRoot',new T.Float32BufferAttribute(r2,2));g.setIndex(ix);return g}
const fields=[];
function field(g,mat,tile,step){const n=floor(tile/step),c=tile/n,a=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++)a.push([(i+R())*c,(j+R())*c]);for(let i=a.length-1;i>0;i--){const j=floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 g.setAttribute('aOff',new T.InstancedBufferAttribute(new Float32Array(a.flat()),2));const m=new T.Mesh(g,mat);m.frustumCulled=false;scene.add(m);fields.push([g,a.length]);return m}
const GRASS_V=`vec2 b=aOff,w=b+floor((uP.xz-b)/uTile+.5)*uTile;float r=h1(w+7.3),r2=h1(w.yx+3.1),a=r*6.2832;mat2 RM=mat2(cos(a),sin(a),-sin(a),cos(a));vec2 lo=RM*aRoot,root=w+lo;float d=distance(root,uP.xz),lu=lush(root);
 float s=mix(.95,2.0,lu)*mix(.75,1.2,r2)*texture2D(uMask,root/480.+.5).r*(1.-smoothstep(-.12*uOut,0.,d-uOut*mix(.38,1.,h1(w+19.1))));if(uIn>0.)s*=smoothstep(0.,uIn*.16,d-uIn*mix(.18,.84,h1(w+41.7)));   // each tuft swaps at its own distance, so no ring shows
 vec2 off=(RM*position.xz-lo)*mix(.4,1.,s);float t=uv.y;off+=vec2(.912,.41)*(gust(root,uT)*.17+sin(uT*3.1+root.x*2.3+root.y*1.7+r*6.)*.035)*t*t*s;
 vec3 P=vec3(root.x+off.x,height(root)+position.y*s-.03*(1.-t),root.y+off.y);if(s<.03)P.y-=.6;
 vec3 nn=normal;nn.xz=RM*nn.xz;vec3 objectNormal=normalize(mix(nn,groundN(root)*1.2,.62));
 float dry=smoothstep(.42,.95,r2*.55+(1.-lu)*.55);vTint=mix(vec3(.098,.125,.048),vec3(.25,.205,.105),.25+dry*.7)*mix(.8,1.18,r);vT=t;`;
const grassMat=(tile,rin,rout)=>wire(new T.MeshLambertMaterial({side:T.DoubleSide}),{u:{uTile:{value:tile},uIn:{value:rin},uOut:{value:rout}},vh:'uniform float uTile,uIn,uOut;attribute vec2 aOff,aRoot;varying vec3 vTint;varying float vT;',v:[['#include <beginnormal_vertex>',GRASS_V],['#include <begin_vertex>','vec3 transformed=P;']],
 fh:'varying vec3 vTint;varying float vT;',f:[['#include <color_fragment>','float gt=clamp(vT,0.,1.);diffuseColor.rgb=vTint*mix(.26,1.22,pow(gt,.8));'],FLATN],glow:'outgoingLight+=diffuseColor.rgb*gt*pow(max(dot(normalize(vD),uSun),0.),4.)*smoothstep(-.12,.06,uSun.y)*vec3(.9,.45,.2);'});
function flower(kind,o){const g=new B,col=[],paint=(c)=>{while(col.length<g.p.length)col.push(...c)};const stem=[0,1,2,3].map(i=>V(.05*(i/3)**2,o.h*i/3,0));g.limb(stem,[.0022,.0022,.0022,.0022],3);paint(o.stem);const T0=stem[3];
 {for(let q=0;q<22;q++){const a=q*2.4,z=q/22,p=V(T0.x+.02*z,T0.y+.13*z-.05,0),e=V(p.x+cos(a)*.016,p.y+.02,sin(a)*.016),s=V(-sin(a)*.004,0,cos(a)*.004),m=p.clone().add(e).multiplyScalar(.5);g.quad([p,m.clone().add(s),e,m.clone().sub(s)],V(cos(a),.5,sin(a)).normalize())}}
 paint(o.petal);if(o.core){const u=V(.34,.94,0);g.limb([T0,T0.clone().addScaledVector(u,o.cr*.8),T0.clone().addScaledVector(u,o.cr)],[o.cr,o.cr*.7,.0003],6);paint(o.core)}
 const q=g.geo(),r=new T.InstancedBufferGeometry;for(const k of['position','normal','uv'])r.setAttribute(k,q.attributes[k]);r.setIndex(q.index);r.setAttribute('color',new T.Float32BufferAttribute(col,3));return r}
const flowerMat=(sd,thr)=>wire(new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}),{u:{uS:{value:sd},uH:{value:thr}},vh:'uniform float uS,uH;attribute vec2 aOff;',v:[['#include <beginnormal_vertex>',`vec2 w=aOff+floor((uP.xz-aOff)/76.+.5)*76.;float r=h1(w+uS),a=r*6.2832;mat2 RM=mat2(cos(a),sin(a),-sin(a),cos(a));float d=distance(w,uP.xz),p=sin(w.x*.17+uS)+sin(w.y*.2+uS*2.1)+sin((w.x+w.y)*.11+uS*.7)+(h1(w.yx+uS)-.5)*1.7;
 float s=step(uH,p)*texture2D(uMask,w/480.+.5).r*(1.-smoothstep(30.,37.,d))*mix(.85,1.4,h1(w*1.7+uS));vec3 v=position*max(s,.001);v.xz=RM*v.xz;float t=clamp(position.y/.5,0.,1.2);v.xz+=vec2(.912,.41)*(gust(w,uT)*.13+sin(uT*2.7+r*9.)*.03)*t*t*s;vec3 P=vec3(w.x+v.x,height(w)+v.y,w.y+v.z);if(s<.01)P.y-=5.;vec3 objectNormal=normalize(vec3(RM*normal.xz,normal.y+.6).xzy);`],['#include <begin_vertex>','vec3 transformed=P;']],f:[FLATN]});

// ---- sky ----
const skyMat=(cl)=>new T.ShaderMaterial({uniforms:{...G,uC:{value:cl}},side:T.BackSide,depthWrite:false,depthTest:false,vertexShader:'varying vec3 vE;void main(){vE=position;gl_Position=projectionMatrix*vec4(mat3(modelViewMatrix)*position,1.);}',fragmentShader:COMMON+`varying vec3 vE;uniform sampler2D uC;
float h3(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float cn(vec2 p){return texture2D(uC,p*.055+uT*.0011).r*.68+texture2D(uC,p*.17-uT*.0007+.4).r*.32;}
void main(){vec3 d=normalize(vE);float e=uSun.y,y=max(d.y,0.),sd=max(dot(d,uSun),0.),day=smoothstep(-.20,.12,e),noon=smoothstep(.08,.48,e);
 vec3 hor=horizon(d),zen=mix(vec3(.0025,.0035,.006),mix(vec3(.10,.108,.118),vec3(.19,.25,.33),noon),day),c=mix(hor,zen,1.-exp(-y*3.2));float vis=smoothstep(-.12,.03,e);
 float st=0.;if(e<-.05&&d.y>0.){vec3 q=floor(d*190.);st=step(.997,h3(q))*smoothstep(.42,0.,length(fract(d*190.)-.5));}
 float k=0.;if(d.y>.005){vec2 p=d.xz/(d.y+.13);float n=cn(p),n2=cn(p+uSun.xz*.5);k=smoothstep(.30,.62,n)*smoothstep(.0,.14,d.y);float lit=clamp(.5+(n-n2)*3.2,.1,1.);c=mix(c,mix(zen*mix(.45,.95,noon),hor*mix(1.15,1.35,noon),lit),k*.95);}
 c+=st*(1.-k)*vec3(.35,.4,.5)*smoothstep(-.05,-.2,e)+mix(vec3(.5,.17,.06),vec3(.9,.86,.76),noon)*vis*pow(sd,40.)*.5*(1.-k*.7);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});

// ---- game state ----
const S={mode:'load',x:0,z:0,y:H(0,0),yaw:.15,pitch:0,vx:0,vz:0,vy:0,ph:0,st:0,clock:0,torch:false,nights:0,end:0,shake:0};
let quality=touch?0:1, cap=true, drag=false, torch=0, ground, hush=1, hushAt=50; const keys={}, fwd=new T.Vector3(0,0,-1);
const snd={};let ac;
async function audio(){if(ac){ac.resume();return}try{ac=new(window.AudioContext||webkitAudioContext);const g={wind:.55,crickets:0};
  await Promise.all(['wind','crickets','step0','step1','step2','step3'].map(async n=>{const b=await ac.decodeAudioData(await(await fetch(`snd/${n}.mp3`)).arrayBuffer());if(n in g){const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.loop=true;s.loopStart=.06;s.loopEnd=b.duration-.08;v.gain.value=g[n];s.connect(v).connect(ac.destination);s.start();snd[n]=v.gain}else snd[n]=b}));drone()}catch(e){console.warn('sound off',e)}}
function drone(){const v=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=150;v.gain.value=0;for(const h of[41,43.6,61.7]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=h;o.connect(f);o.start()}f.connect(v).connect(ac.destination);snd.drone=v.gain}
const beep=(n,v=.5,r=1)=>{const b=snd[n];if(!ac||!b||!b.duration)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g).connect(ac.destination);s.start()};

async function build(){
 const[soil,soilN,clouds]=await Promise.all([tex('ground',1),tex('ground_n'),tex('clouds')]);
 const sky=new T.Mesh(new T.SphereGeometry(10,24,16),skyMat(clouds));sky.frustumCulled=false;sky.renderOrder=-10;scene.add(sky);
 // one sheet of ground that slides along under the player; its height comes from the world position, so the field never ends
 const n=260,ax=[];for(let i=0;i<=n;i++){const u=2*i/n-1;ax.push(Math.sign(u)*(abs(u)*150+750*abs(u)**4))}const pos=new Float32Array((n+1)**2*3),nor=new Float32Array((n+1)**2*3),ix=new Uint32Array(n*n*6);let k=0;
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const q=(j*(n+1)+i)*3;pos[q]=ax[i];pos[q+2]=ax[j];nor[q+1]=1}for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;ix.set([a,a+n+1,a+1,a+1,a+n+1,a+n+2],k);k+=6}
 const tg=new T.BufferGeometry;tg.setAttribute('position',new T.BufferAttribute(pos,3));tg.setAttribute('normal',new T.BufferAttribute(nor,3));tg.setIndex(new T.BufferAttribute(ix,1));
 const gm=wire(new T.MeshLambertMaterial,{u:{uA:{value:soil},uN:{value:soilN}},vh:'varying vec3 vW;',v:[['#include <beginnormal_vertex>','vW=(modelMatrix*vec4(position,1.)).xyz;vW.y=height(vW.xz);vec3 objectNormal=groundN(vW.xz);'],['#include <begin_vertex>','vec3 transformed=vec3(position.x,vW.y,position.z);']],fh:'varying vec3 vW;uniform sampler2D uA,uN;',f:[['#include <color_fragment>',`vec2 p=vW.xz;float gd=distance(vW,uP),fr=smoothstep(8.,75.,gd),lu=lush(p);vec3 so=mix(texture2D(uA,p*.31).rgb,texture2D(uA,p*.083+.3).rgb,.4)*vec3(.42,.42,.36),gg=mix(vec3(.135,.115,.058),vec3(.078,.092,.036),lu)*mix(.75,1.25,texture2D(uA,p*.021).g*3.);diffuseColor.rgb=mix(so,gg,fr*.95+.05);`],
  ['#include <normal_fragment_begin>','vec3 bn=texture2D(uN,vW.xz*.31).xyz*2.-1.;vec3 normal=normalize(vNormal+(viewMatrix*vec4(bn.x,0.,bn.y,0.)).xyz*1.1*(1.-smoothstep(8.,60.,distance(vW,uP))));vec3 nonPerturbedNormal=normal;']]});
 ground=new T.Mesh(tg,gm);ground.frustumCulled=false;scene.add(ground);
 field(clump(34,.24,.16,.52,.0085,4),grassMat(30,0,14.8),30,.25);field(clump(30,.5,.2,.56,.017,2),grassMat(96,13.5,47.5),96,.52);field(clump(40,1.5,.24,.6,.055,1),grassMat(330,43,164),330,1.65);
 for(const sd of[7,23])field(flower('seed',{h:.95,stem:[.20,.17,.085],petal:[.30,.25,.14]}),flowerMat(sd,.1),76,.8);
}

// ---- rules ----
const useTorch=()=>{if(S.mode=='play'){S.torch=!S.torch;click()}};
function click(){if(!ac)return;const b=ac.createBuffer(1,900,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<900;i++)d[i]=(random()*2-1)*exp(-i/70);const q=ac.createBufferSource(),g=ac.createGain();q.buffer=b;g.gain.value=.35;q.connect(g).connect(ac.destination);q.start()}
function move(dt,ix,iy,run,jump){let fx=-sin(S.yaw)*iy+cos(S.yaw)*ix,fz=-cos(S.yaw)*iy-sin(S.yaw)*ix;const l=hypot(fx,fz);if(l>1){fx/=l;fz/=l}const sp=run?6.2:2.7,a=1-exp(-9*dt);S.vx+=(fx*sp-S.vx)*a;S.vz+=(fz*sp-S.vz)*a;S.x+=S.vx*dt;S.z+=S.vz*dt;
 const g=H(S.x,S.z);let air=S.y>g+.04;if(jump&&!air){S.vy=3.7;air=true}if(air||S.vy>0){S.vy-=9.8*dt;S.y+=S.vy*dt;if(S.y<=g){S.y=g;S.vy=0}}else S.y=g;
 const v=hypot(S.vx,S.vz);if(!air)S.ph+=v*dt*(v>4?.62:.78);if(floor(S.ph)!=S.st&&!air&&v>.5){S.st=floor(S.ph);beep('step'+floor(random()*4),v>4?.4:.25,.88+random()*.24)}}
const phase=()=>S.clock/CYCLE*TAU+1.1, elev=()=>(9+27*sin(phase()))*PI/180, C1=new T.Color, C2=new T.Color;
function skyTick(dt){const e=elev(),az=phase()-2.9,d=G.uSun.value.set(-sin(az)*cos(e),sin(e),-cos(az)*cos(e)),day=sm(-.20,.10,d.y),noon=sm(.08,.48,d.y);
 sun.position.copy(d);sun.intensity=sm(-.05,.05,d.y)*mix(1.5,2.6,noon);sun.color.setRGB(1,mix(.5,.93,noon),mix(.26,.82,noon));moon.intensity=.32*(1-day);hemi.intensity=mix(.42,2.5,day)+1.1*noon;hemi.color.copy(C1.setRGB(.14,.18,.27)).lerp(C2.setRGB(.70,.74,.78),day);hemi.groundColor.copy(C1.setRGB(.02,.02,.02)).lerp(C2.setRGB(.17,.16,.12),day);
 ren.toneMappingExposure=mix(1.5,1.0,day);G.uFog.value=mix(mix(.026,.0125,day),.0075,noon)*(1+.18*sin(G.uT.value*.05));
 // the insects go quiet now and then
 if(S.mode=='play'&&S.clock>hushAt){hush=hush?0:1;hushAt=S.clock+(hush?rr(45,100):rr(9,20))}
 if(snd.crickets?.setTargetAtTime){const t=ac.currentTime,on=S.mode=='play'?1:.4;snd.crickets.setTargetAtTime(.10*(1-day*.6-noon*.3)*hush*on,t,hush?1.5:.12);snd.wind.setTargetAtTime((.5+.2*(1-hush))*on,t,1.5);snd.drone?.setTargetAtTime((.035*(1-noon*.7)+.05*(1-day)+(hush?0:.05))*on,t,2.5)}}
let hintT=0;function hud(dt){hintT+=dt;const h=$('ask'),dark=elev()<-.09;h.textContent=dark&&!S.torch&&hintT<1e6?(touch?'손전등 버튼을 눌러 봐':'[F] 손전등'):'';h.style.opacity=dark?1:0;if(S.torch)hintT=2e6}

// ---- menu ----
const KEYS=touch?'왼쪽 원: 이동 (끝까지 밀면 달리기) · 화면 밀기: 시점':'WASD 이동 · 마우스 시점 · Shift 달리기 · Space 점프 · F 손전등 · Esc 메뉴';
function menu(m){S.mode=m;$('menu').hidden=false;$('hud').hidden=true;$('re').hidden=m!='pause';$('go').disabled=false;$('go').textContent=m=='title'?'시작':m=='dead'?'다시 일어나기':'계속하기';$('ttl').textContent=m=='title'?'끝없는 들판':m=='dead'?'붙잡혔다':'일시정지';$('desc').textContent=m=='title'?'낮에는 멀리 서 있다. 밤에는, 아무도 보지 않을 때마다 다가온다. 손전등으로 비추면 멈춘다.':m=='dead'?`버틴 밤: ${S.nights}번 · 최고 기록: ${best}번`:friends.size?'너는 멈췄지만, 들판의 시간은 계속 흐른다.':'시간도 멈춰 있다.';$('keys').textContent=KEYS;for(const k in keys)keys[k]=0;if(document.pointerLockElement)document.exitPointerLock()}
async function play(){audio();$('menu').hidden=true;$('hud').hidden=false;if(S.mode=='dead')rise();S.mode='play';if(!born)born=Date.now();gather();tell(true);if(!touch)try{await ren.domElement.requestPointerLock()}catch{drag=true}}
function restart(){Object.assign(S,{x:0,z:0,y:H(0,0),yaw:.15,pitch:0,vx:0,vz:0,vy:0,clock:0,torch:false,nights:0,shake:0});hush=1;hushAt=50;hintT=0;met=false;M.on=false;M.wait=22;M.seen=0;mine.safe=0;mine.dark=false;born=Date.now();play()}
function setQ(q){quality=q;const f=[.28,.6,1][q];fields.forEach(([g,n])=>g.instanceCount=floor(n*f));size();$('ql').textContent='그래픽: '+['낮음','중간','높음'][q]}
function size(){const w=innerWidth,h=innerHeight;ren.setPixelRatio(min(devicePixelRatio,[touch?1.25:.8,1.25,2][quality]));ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?80:68;cam.updateProjectionMatrix()}
$('go').onclick=()=>play();$('re').onclick=restart;$('ql').onclick=()=>{auto=false;setQ((quality+1)%3)};const fpT=()=>$('fp').textContent='프레임: '+(cap?'60 제한':'제한 없음');$('fp').onclick=()=>{cap=!cap;fpT()};fpT();
addEventListener('resize',size);document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&S.mode=='play'&&!drag)menu('pause')});
addEventListener('keydown',e=>{if(S.mode=='play'&&/^(Space|Arrow|Key|Shift)/.test(e.code)&&!e.ctrlKey&&!e.metaKey)e.preventDefault();if(e.repeat)return;keys[e.code]=1;if(e.code=='KeyF')useTorch();if(e.code=='Escape'&&S.mode=='play'&&drag)menu('pause')});addEventListener('keyup',e=>keys[e.code]=0);addEventListener('blur',()=>{for(const k in keys)keys[k]=0;if(S.mode=='play'&&!Q.has('shot'))menu('pause')});
const look=(dx,dy,k)=>{S.yaw-=dx*k;S.pitch=clamp(S.pitch-dy*k,-1.45,1.45)};let held=null;
addEventListener('mousemove',e=>{if(S.mode=='play'&&(document.pointerLockElement||(drag&&held)))look(clamp(e.movementX,-300,300),clamp(e.movementY,-300,300),drag&&held?.0045:.0022)});ren.domElement.addEventListener('mousedown',()=>{held=1;if(S.mode=='play'&&!drag&&!document.pointerLockElement&&!touch)play()});addEventListener('mouseup',()=>held=null);
const joy={x:0,y:0,id:null},eye={id:null};$('stick').addEventListener('pointerdown',e=>{joy.id=e.pointerId;$('stick').setPointerCapture(e.pointerId);jm(e)});const jm=e=>{const r=$('stick').getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=max(1,hypot(x,y));joy.x=x/l;joy.y=-y/l;$('nub').style.transform=`translate(${joy.x*40}px,${-joy.y*40}px)`};
$('stick').addEventListener('pointermove',e=>e.pointerId===joy.id&&jm(e));for(const t of['pointerup','pointercancel'])$('stick').addEventListener(t,()=>{joy.id=null;joy.x=joy.y=0;$('nub').style.transform=''});
if(touch){const c=ren.domElement;c.addEventListener('pointerdown',e=>{eye.id=e.pointerId;eye.x=e.clientX;eye.y=e.clientY});c.addEventListener('pointermove',e=>{if(e.pointerId===eye.id&&S.mode=='play'){look(e.clientX-eye.x,e.clientY-eye.y,.005);eye.x=e.clientX;eye.y=e.clientY}});$('bE').onpointerdown=useTorch;$('bJ').onpointerdown=()=>{keys.Space=1;setTimeout(()=>keys.Space=0,120)};$('bM').onclick=()=>menu('pause')}

// ---- playing together ----
// Every page tells the others where its player is; the player who started first keeps the shared clock.
let room=null, born=0, met=false, sent=0; const friends=new Map, num=(v,a,b,d=0)=>typeof v=='number'&&isFinite(v)?clamp(v,a,b):d;
const COATS=[0x6b2f2a,0x2f4a63,0x6a5a2c,0x3f5a3a,0x5b3f63,0x777064], nickOf=v=>(typeof v=='string'?v:'').replace(/[^\p{L}\p{N} _-]/gu,'').trim().slice(0,10)||'누군가';
try{$('nick').value=localStorage.getItem('field-nick')||''}catch{}
$('nick').oninput=()=>{try{localStorage.setItem('field-nick',$('nick').value)}catch{}tell(true)};
// scanned-looking people: Microsoft Rocketbox avatars (MIT), packed by fig.py
const figs={}, FT={i1:Int8Array,u1:Uint8Array,u2:Uint16Array,i2:Int16Array,f4:Float32Array}, FL=new T.TextureLoader;
const ftex=(n,c)=>{const t=FL.load(`fig/${n}.webp?v=3`);t.anisotropy=4;if(/^(m_body|h_cloth)/.test(n))t.wrapS=t.wrapT=T.RepeatWrapping;if(c)t.colorSpace=T.SRGBColorSpace;return t};
const figMats=(n,groups,o={})=>groups.map(([k])=>wire(new T.MeshStandardMaterial({map:ftex(`${n}_${k}`,1),roughness:k=='head'?.62:.85,metalness:0,...(k=='opacity'?{alphaTest:.4,side:T.DoubleSide}:{normalMap:ftex(`${n}_${k}_n`)}),...o.m}),{lit:1,...o}));
function fig(n){return figs[n]??=(async()=>{const r=await fetch(`fig/${n}.bin${window.claude?'':'?v=3'}`);if(!r.ok)throw Error('fig '+n);const b=await r.arrayBuffer(),hl=new DataView(b).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,hl)));h.get=k=>{const[o,len,t]=h.a[k];return new FT[t](b,4+hl+o,len)};
 h.geo=(pre='',box=h.box)=>{const q=h.get(pre+'p'),P=new Float32Array(q.length);for(let i=0;i<q.length;i++)P[i]=box[i%3]+q[i]*box[3];const g=new T.BufferGeometry;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(h.get(pre+'n'),3,true));g.setAttribute('uv',new T.BufferAttribute(h.get('u'),2));g.setIndex(new T.BufferAttribute(h.get('i'),1));h.groups.forEach(([,s,c],i)=>g.addGroup(s,c,i));return g};
 if(h.bones){h.id=Object.fromEntries(h.bones.map((b,i)=>[b,i]));h.g=h.geo();h.g.setAttribute('skinIndex',new T.BufferAttribute(h.get('si'),4));h.g.setAttribute('skinWeight',new T.BufferAttribute(h.get('sw'),4,true));h.mats=figMats(n,h.groups);h.rq=h.get('rq');h.rp=h.get('rp');h.q={};h.p={};for(const c in h.clips){h.q[c]=h.get(c+'q');h.p[c]=h.get(c+'p')}}return h})()}
// a flashlight turned on a lathe, pointing down -z, with its grip at the origin
const TORCH=(()=>{const pr=(l,n=40)=>new T.LatheGeometry(l.map(([r,z])=>new T.Vector2(r,z)),n).rotateX(-PI/2),tube=[[0,-.078],[.0105,-.078],[.0125,-.076],[.0125,-.066],[.0118,-.0655],[.0118,-.0635],[.0128,-.063]];for(let z=-.058;z<.030;z+=.0088)tube.push([.0128,z],[.0119,z+.0010],[.0119,z+.0034],[.0128,z+.0044]);tube.push([.0128,.034],[.0118,.0345],[.0118,.038],[.0135,.040],[.0175,.050],[.0205,.056]);for(let z=.058;z<.074;z+=.0052)tube.push([.0212,z],[.0212,z+.003],[.0192,z+.0034],[.0192,z+.0048]);tube.push([.0215,.075],[.0215,.090],[.0205,.0925],[.0185,.0925],[.0180,.090]);
 return{tube:pr(tube),cup:pr([[.0035,.074],[.007,.0755],[.012,.080],[.016,.0855],[.0180,.090]]),glass:new T.CircleGeometry(.0180,36).rotateY(PI).translate(0,0,-.0895),led:new T.CircleGeometry(.0042,16).rotateY(PI).translate(0,0,-.0745),btn:new T.CylinderGeometry(.0048,.0052,.0032,20).translate(0,-.0135,-.043),clip:new T.BoxGeometry(.0045,.0012,.052).translate(0,.0148,.030)}})();
const NEAR={v:[['#include <fog_vertex>','#include <fog_vertex>\ngl_Position.z=-gl_Position.w+(gl_Position.z+gl_Position.w)*.05;']]};   // what I hold is drawn in front of the grass
function flashlight(o={}){const g=new T.Group,M=(c,r,x)=>wire(new T.MeshStandardMaterial({color:c,roughness:r,metalness:0,...x}),{lit:1,...o}),on=new T.MeshBasicMaterial({color:0xfff3d6,toneMapped:false}),halo=new T.Sprite(new T.SpriteMaterial({map:HALO,color:0xffedc4,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));
 const body=M(0x35383e,.34),cup=M(0xb9bcc0,.25,{side:T.DoubleSide}),lens=new T.MeshBasicMaterial({color:0xfff6e2,transparent:true,opacity:.1,depthWrite:false,toneMapped:false});if(o.v)for(const m of[lens,on])wire(m,{...o,glow:''});
 g.add(new T.Mesh(TORCH.tube,body),new T.Mesh(TORCH.cup,cup),new T.Mesh(TORCH.btn,M(0xb5521c,.7)),new T.Mesh(TORCH.clip,M(0x8d9094,.3)));const led=new T.Mesh(TORCH.led,on),gl=new T.Mesh(TORCH.glass,lens);halo.position.z=-.10;g.add(led,gl);if(!o.v)g.add(halo);g.traverse(m=>m.frustumCulled=false);
 g.set=(k,face=0)=>{led.visible=k>.05;lens.opacity=.10+.85*k*(.35+.65*face);halo.visible=k>.05&&face>.02;halo.material.opacity=k*face;halo.scale.setScalar(.12+.75*face)};g.set(0);return g}
const HALO=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.12,'rgba(255,255,255,.75)');g.addColorStop(.35,'rgba(255,255,255,.16)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const q0=new T.Quaternion,q1=new T.Quaternion,q2=new T.Quaternion,v0=new T.Vector3,v1=new T.Vector3,v2=new T.Vector3,m0=new T.Matrix4,m1=new T.Matrix4;
class Doll{constructor(h,mats=h.mats,geo=h.g){this.h=h;const g=this.g=new T.Group,B=this.B=h.bones.map((_,i)=>{const b=new T.Bone;b.position.fromArray(h.rp,i*3);b.quaternion.fromArray(h.rq,i*4);return b});h.par.forEach((p,i)=>(p<0?g:B[p]).add(B[i]));g.updateMatrixWorld(true);
  const m=this.m=new T.SkinnedMesh(geo,mats);m.frustumCulled=false;g.add(m);m.updateMatrixWorld(true);m.bind(new T.Skeleton(B));this.acc=new Float32Array(B.length*4);this.ph=0;this.t=random()*9;this.v=0;this.on=0;
  const H=h.hand,f=v0.fromArray(H.f),k=v1.fromArray(H.k),p=v2.fromArray(H.p);this.sg=Math.sign(v0.clone().cross(k).dot(p));this.HI=new T.Matrix4().makeBasis(f,k,p).transpose();this.cg=cos(H.g);this.sn=sin(H.g);
  const l=this.lamp=flashlight(),z=V(...H.a).negate(),y=f.clone().negate();y.addScaledVector(z,-y.dot(z)).normalize();l.position.set(...H.c);l.quaternion.setFromRotationMatrix(m0.makeBasis(y.clone().cross(z),y,z));B[h.id['R Hand']].add(l)}
 mix(list){const h=this.h,n=this.B.length,A=this.acc;A.fill(0);let y=0;for(const[c,t,w]of list){if(w<=0)continue;const q=h.q[c],N=h.clips[c][0],u=(t%1+1)%1*N,i=floor(u)%N,j=(i+1)%N,f=u-floor(u);y+=w*mix(h.p[c][i*3+1],h.p[c][j*3+1],f);
   for(let b=0;b<n;b++){const o=b*4,a=(i*n+b)*4,d=(j*n+b)*4,s=q[a]*q[d]+q[a+1]*q[d+1]+q[a+2]*q[d+2]+q[a+3]*q[d+3]<0?-1:1,e=A[o]*q[a]+A[o+1]*q[a+1]+A[o+2]*q[a+2]+A[o+3]*q[a+3]<0?-1:1;for(let k=0;k<4;k++)A[o+k]+=e*w*((1-f)*q[a+k]+f*s*q[d+k])/32767}}
  for(let b=0;b<n;b++)this.B[b].quaternion.fromArray(A,b*4).normalize();this.B[0].position.y=y;for(const i in h.grip)this.B[i].quaternion.fromArray(h.grip[i])}
 // points the right arm: upper arm and forearm directions, and where the light should shine, all in the body's own space
 arm(up,fore,aim,k){const h=this.h,B=this.B,I=h.id,ids=['R UpperArm','R Forearm','R Hand'].map(n=>I[n]),par=q1.identity();for(let i=h.par[ids[0]];i>=0;i=h.par[i])par.premultiply(B[i].quaternion);
  const put=(b,w)=>{q0.copy(par).invert().multiply(w);b.quaternion.slerp(q0,k);par.multiply(b.quaternion)};
  for(const[i,c,d]of[[ids[0],ids[1],up],[ids[1],ids[2],fore]]){const w=q2.copy(par).multiply(B[i].quaternion);v0.copy(B[c].position).normalize().applyQuaternion(w);w.premultiply(q0.setFromUnitVectors(v0,v1.copy(d).normalize()));put(B[i],w)}
  v1.copy(aim).normalize();v0.copy(fore).addScaledVector(v1,-fore.dot(v1)).normalize();   // the light crosses the palm at a slant, so the wrist stays nearly straight
  v2.copy(v1).multiplyScalar(this.sn).addScaledVector(v0,this.cg);const k2=v1.multiplyScalar(this.cg).addScaledVector(v0,-this.sn);v0.copy(v2);v2.cross(k2).multiplyScalar(this.sg);m0.makeBasis(v0,k2,v2).multiply(this.HI);const qh=q2.setFromRotationMatrix(m0).clone(),bf=B[ids[1]],bh=B[ids[2]],pf=par.clone().multiply(q0.copy(bf.quaternion).invert());
  // let the forearm share the twist of the hand
  const w=qh.clone().multiply(q0.fromArray(h.rq,ids[2]*4).invert());v0.copy(bh.position).normalize().applyQuaternion(w);w.premultiply(q0.setFromUnitVectors(v0,v1.copy(fore).normalize()));const was=par.clone();par.slerp(w,.6*k);bf.quaternion.copy(pf.invert().multiply(par));if(k<1)was.identity();put(bh,qh)}
 walk(dt,v,torch,pitch,up=0){this.v+=(v-this.v)*min(1,dt*9);v=this.v;this.t+=dt;const run=sm(2.2,4.2,v),go=sm(.08,.9,v),c=this.h.clips;this.ph+=dt*v/(mix(1.5,2.36,run)*max(1,v/mix(1.9,3.6,run))**.55);
  this.mix([['idle',this.t/c.idle[1],1-go],['walk',this.ph,go*(1-run)],['run',this.ph,go*run]]);
  this.on+=((torch?1:0)-this.on)*min(1,dt*7);const s=sin(this.ph*TAU)*.05*go,cp=cos(pitch),sp=sin(pitch);
  // the back and head lean to where they look
  for(const[n,w]of[['Spine2',.25],['Neck',.3],['Head',.35]]){const i=this.h.id[n],b=this.B[i];q1.identity();for(let j=this.h.par[i];j>=0;j=this.h.par[j])q1.premultiply(this.B[j].quaternion);q0.setFromAxisAngle(XA,pitch*w);b.quaternion.premultiply(q2.copy(q1).invert().multiply(q0).multiply(q1))}
  if(this.on>.01)this.arm(D1.set(.16,-1,.12+s),D2.set(-.10,-.62+sp*.75+s,-.80*cp-.1),D3.set(0,sp,-cp),this.on)}}
const XA=V(1,0,0),D1=V(0,0,0),D2=V(0,0,0),D3=V(0,0,0),CAST='abcd';
function person(k){const a={g:new T.Group,d:null,gone:false};scene.add(a.g);fig(CAST[k%4]).then(h=>{if(a.gone)return;a.d=new Doll(h);a.g.add(a.d.g)}).catch(e=>console.warn(e));return a}
// my own hand and flashlight: one smooth piece, posed round the light by grip.py
let mineArm=null;
async function hand(){const h=await fig('h'),g=new T.Group,lamp=flashlight(NEAR),m=new T.Mesh(h.geo(),figMats('h',h.groups,NEAR));m.frustumCulled=false;g.add(m,lamp);g.visible=false;scene.add(cam);cam.add(g);mineArm={g,lamp,up:0,lx:0,ly:0,py:S.yaw,pp:S.pitch}}
function myHand(dt){const d=mineArm;if(!d)return;d.g.visible=S.mode=='play';if(!d.g.visible)return;d.up+=((S.torch?1:0)-d.up)*min(1,dt*6);const v=min(1,hypot(S.vx,S.vz)/2.7),t=G.uT.value,b=sin(S.ph*PI)*.010*v,c=abs(cos(S.ph*PI))*.009*v,r=sin(t*1.3)*.002,nar=clamp(cam.aspect/1.6,.45,1),lo=1-d.up;
 d.g.position.set(.19*nar+b,-.262-.075*lo-c+r,-.54+.02*lo);d.g.rotation.set(.12-.16*lo,.06+.10*lo,0);d.lamp.set(torch);
 // it trails a little behind the eyes
 const dy=Math.atan2(sin(S.yaw-d.py),cos(S.yaw-d.py))||0,dp=S.pitch-d.pp||0;d.py=S.yaw;d.pp=S.pitch;d.lx=clamp(d.lx-dy*.55,-.11,.11)*Math.exp(-dt*9);d.ly=clamp(d.ly-dp*.55,-.09,.09)*Math.exp(-dt*9);d.g.rotation.y+=d.lx;d.g.rotation.x+=d.ly;d.g.position.x-=d.lx*.16;d.g.position.y+=d.ly*.16}
function meet(p){let f=friends.get(p.peer);const d=p.presence;if(!f){let k=0;for(const c of p.peer)k=(k*31+c.charCodeAt(0))>>>0;const tag=document.createElement('div');tag.className='tag on';$('tags').append(tag);f={a:person(k),tag,x:NaN,ph:0,st:0};friends.set(p.peer,f)}
 f.tx=num(d.x,-1e6,1e6);f.tz=num(d.z,-1e6,1e6);f.up=num(d.up,0,3);f.tyaw=num(d.yaw,-1e5,1e5);f.tp=num(d.pitch,-1.5,1.5);f.torch=d.torch===true;f.born=num(d.born,1,1e15,9e15);f.clock=num(d.clock,0,1e9);f.at=p.updatedAt;f.act=d.act===true;f.safe=d.safe===true;f.hf=num(d.hf,.2,1.4,.8);f.mon=Array.isArray(d.mon)&&d.mon.length==5?[num(d.mon[0],-1e6,1e6),num(d.mon[1],-1e6,1e6),num(d.mon[2],-9,9),num(d.mon[3],0,3)|0,d.mon[4]===1]:null;f.name=nickOf(d.nick);if(isNaN(f.x)||hypot(f.tx-f.x,f.tz-f.z)>30)Object.assign(f,{x:f.tx,z:f.tz,y:f.up,yaw:f.tyaw,pitch:f.tp})}
function part(id){const f=friends.get(id);if(f){f.a.gone=true;scene.remove(f.a.g);f.tag.remove();friends.delete(id)}}
function peersNow(list){const on=new Set;for(const p of list)if(!p.sameTab&&p.kind=='viewer'&&p.presence.in===true){on.add(p.peer);meet(p)}for(const id of[...friends.keys()])if(!on.has(id))part(id);gather();crowd()}
function crowd(){const n=friends.size,names=[...friends.values()].map(f=>f.name).join(', ');$('who').textContent=waking?'친구들과 잇는 중… (서버가 쉬고 있었으면 1분쯤 걸린다)':!room?'지금은 혼자 하는 중':n?`들판에 있는 사람: ${names}`:'아직 들판에 아무도 없다'}
const elder=()=>{let h=null;for(const f of friends.values())if(Date.now()-f.at<3000&&f.born<(h?h.born:born||9e15))h=f;return h};
function gather(){if(met||S.mode!='play'||!friends.size||Date.now()-born>12000)return;const h=elder();if(!h)return;met=true;const a=random()*TAU;S.x=h.tx+cos(a)*2.5;S.z=h.tz+sin(a)*2.5;S.y=H(S.x,S.z);S.vx=S.vz=0;S.yaw=Math.atan2(S.x-h.tx,S.z-h.tz);S.clock=h.clock+(Date.now()-h.at)/1000}
function tell(now){if(!room)return;const t=performance.now();if(!now&&t-sent<90)return;sent=t;const r=(v,k)=>round(v*k)/k;room.presence({in:born>0,nick:nickOf($('nick').value),x:r(S.x,100),z:r(S.z,100),up:r(max(0,S.y-H(S.x,S.z)),100),yaw:r(S.yaw,1000),pitch:r(S.pitch,100),torch:S.torch&&!(mine.flick>0),act:S.mode=='play',safe:G.uT.value<mine.safe,hf:r(halfView(),100),mon:elder()?null:[r(M.x,100),r(M.z,100),r(M.yaw,100),M.pose,M.on?1:0],born,clock:r(S.clock,10)}).catch(()=>{})}
// outside Claude the same talk goes through the football server; ?r=이름 opens a field of your own
let waking=false;const SERVER=(['localhost','127.0.0.1'].includes(location.hostname)&&Q.get('server'))||'https://random-football-cflg.onrender.com';
async function sock(){waking=true;crowd();const{io}=await import('https://cdn.jsdelivr.net/npm/socket.io-client@4.8.1/dist/socket.io.esm.min.js'),so=io(SERVER+'/field',{auth:{r:(Q.get('r')||'').slice(0,20)},transports:['websocket','polling'],timeout:60000,reconnectionDelayMax:8000}),all=new Map;let cb=null,lost=null,up=null,prev='',at=0;
 const push=()=>cb&&cb({peers:[...all.values()]}),put=(id,d)=>{if(d&&typeof d=='object')all.set(id,{peer:String(id),kind:'viewer',sameTab:false,presence:d,updatedAt:Date.now()})};
 so.on('all',l=>{all.clear();for(const[id,d]of l)put(id,d);push()});so.on('p',(id,d)=>{put(id,d);push()});so.on('gone',id=>{all.delete(id);push()});so.on('connect',()=>{waking=false;prev='';up?.(true);crowd()});so.on('disconnect',()=>{waking=true;all.clear();push()});
 return{onPeers(f,g){cb=f;lost=g},onConnection(f){up=f},async presence(d){if(!so.connected)return;const{clock,...r}=d,k=JSON.stringify(r),t=performance.now();if(t-at<115&&d.act||k==prev&&t-at<900)return;prev=k;at=t;so.volatile.emit('s',d)}}}
async function connect(){try{let r=await window.claude?.use?.('room');if(!r&&!window.claude&&Q.get('server')!='off')r=await sock();if(!r)return;const lost=()=>{room=null;for(const id of[...friends.keys()])part(id);crowd()};room=r;r.onPeers(c=>peersNow(c.peers),lost);r.onConnection?.(on=>{if(on)tell(true)});crowd();tell(true)}catch(e){waking=false;crowd();console.warn('alone',e)}}
const RV=new T.Vector3;
function company(dt){tell(false);const h=elder();if(friends.size){if(S.mode!='play'&&born)S.clock+=dt;if(h&&born){const c=h.clock+max(0,Date.now()-h.at)/1000,d=c-S.clock;S.clock=abs(d)>4?c:max(0,S.clock+d*min(1,dt))}}
 const beams=[];for(const f of friends.values()){const k=1-exp(-11*dt),px=f.x,pz=f.z;f.x+=(f.tx-f.x)*k;f.z+=(f.tz-f.z)*k;f.y+=(f.up-f.y)*k;f.yaw+=Math.atan2(sin(f.tyaw-f.yaw),cos(f.tyaw-f.yaw))*k;f.pitch+=(f.tp-f.pitch)*k;const v=dt>0?hypot(f.x-px,f.z-pz)/dt:0,gy=H(f.x,f.z)+f.y,a=f.a;f.v=mix(f.v||0,v,.2);f.ph+=v*dt*(v>4?.62:.78);
  a.g.position.set(f.x,gy,f.z);a.g.rotation.y=f.yaw;const LP=[f.x,gy+1.2,f.z];if(a.d){const near=hypot(f.x-S.x,f.z-S.z);a.g.visible=near<170;a.d.walk(dt,f.v,f.torch,f.pitch);a.g.updateMatrixWorld(true);v0.setFromMatrixPosition(a.d.lamp.matrixWorld);LP[0]=v0.x;LP[1]=v0.y;LP[2]=v0.z;v1.set(-sin(f.yaw)*cos(f.pitch),sin(f.pitch),-cos(f.yaw)*cos(f.pitch));a.d.lamp.set(f.torch?1:0,max(0,v2.copy(cam.position).sub(v0).normalize().dot(v1))**6)}
  const d=hypot(f.x-S.x,f.z-S.z);if(floor(f.ph)!=f.st&&f.v>.5){f.st=floor(f.ph);if(d<28)beep('step'+floor(random()*4),.34*(1-d/28)**2,.85+random()*.24)}
  if(f.torch)beams.push([d,f,LP]);RV.set(f.x,gy+2.02,f.z).project(cam);const seen=S.mode=='play'&&RV.z<1&&abs(RV.x)<1.05&&d<45;f.tag.style.opacity=seen?clamp((45-d)/12):0;if(seen){say(f.tag,f.name);f.tag.style.transform=`translate(-50%,-50%) translate(${(RV.x+1)/2*innerWidth}px,${(1-RV.y)/2*innerHeight}px)`}}
 beams.sort((a,b)=>a[0]-b[0]).slice(0,3).forEach(([,f,LP],i)=>{G.uRP.value[i].set(...LP);G.uRD.value[i].set(-sin(f.yaw)*cos(f.pitch),sin(f.pitch),-cos(f.yaw)*cos(f.pitch))});G.uRN.value=min(3,beams.length);
 // where everyone is, so nobody gets lost for good
 say($('mates'),[...friends.values()].map(f=>{const dx=f.x-S.x,dz=f.z-S.z,d=hypot(dx,dz),a=Math.atan2(-dx*cos(S.yaw)+dz*sin(S.yaw),-dx*sin(S.yaw)-dz*cos(S.yaw)),arrow='↑↖←↙↓↘→↗'[(round(a/(PI/4))+8)%8];return`${arrow} ${f.name} ${round(d)}m`}).join('\n'))}
const say=(e,t)=>{if(e.textContent!==t)e.textContent=t};

// ---- the one that stands in the field ----
// It only moves while nobody can see it. By day it just stands far off; after dark it comes closer.
// The player who started first moves it and tells the others where it is.
const M={on:false,x:0,z:0,yaw:0,pose:0,wait:22,seen:0,gone:0}, mine={flick:0,next:6,safe:0,heart:0,dark:false,step:0}; let body=null, poses=[];
async function raise(){const h=await fig('m'),lit={value:0};const kinds=['body','head','hand'];poses=h.box.map((box,i)=>{const g=new T.BufferGeometry,q=h.get(i+'p'),P=new Float32Array(q.length),w=h.get(i+'u'),W=new Float32Array(w.length);for(let j=0;j<q.length;j++)P[j]=box[j%3]+q[j]*box[3];for(let j=0;j<w.length;j++)W[j]=w[j]/4096;g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(h.get(i+'n'),3,true));g.setAttribute('uv',new T.BufferAttribute(W,2));g.setAttribute('color',new T.BufferAttribute(h.get(i+'c'),3,true));g.setIndex(new T.BufferAttribute(h.get(i+'i'),1));for(const[k,a,c]of h.groups[i])if(c)g.addGroup(a,c,kinds.indexOf(k));return g});const o=new T.Mesh(poses[0],figMats('m',kinds.map(k=>[k]),{m:{vertexColors:true,color:new T.Color(.66,.64,.61)},u:{uLit:lit},fh:'uniform float uLit;',glow:'outgoingLight+=diffuseColor.rgb*uLit*vec3(1.,.93,.80)*(.10+pow(max(dot(NW,normalize(-vD+vec3(0.,-.25,0.))),0.),1.6));'}));o.scale.setScalar(TALL);o.visible=false;o.frustumCulled=false;scene.add(o);body={o,eye:h.eye,lit}}
const TALL=1;
function stance(k){body.o.geometry=poses[k]}
// everyone who is walking around right now, me included
function people(){const a=[];if(S.mode=='play')a.push({x:S.x,z:S.z,y:S.y,yaw:S.yaw,pitch:S.pitch,torch:S.torch&&!(mine.flick>0),hf:halfView(),safe:G.uT.value<mine.safe});for(const f of friends.values())if(f.act&&Date.now()-f.at<3000)a.push({x:f.tx,z:f.tz,y:H(f.tx,f.tz)+f.up,yaw:f.tyaw,pitch:f.tp,torch:f.torch,hf:f.hf,safe:f.safe});return a}
const halfView=()=>Math.atan(Math.tan(cam.fov*PI/360)*cam.aspect);
function sees(p,x,z){const dx=x-p.x,dz=z-p.z,d=hypot(dx,dz);if(d>150)return false;const rel=abs(Math.atan2(sin(Math.atan2(-dx,-dz)-p.yaw),cos(Math.atan2(-dx,-dz)-p.yaw)))-Math.atan(.45/max(d,.3)),up=Math.atan2(H(x,z)+1.4-(p.y+1.66),d)-p.pitch;if(rel>p.hf||abs(up)-Math.atan(1.2/max(d,.3))>.62)return false;return elev()>-.07?true:d<5||(p.torch&&d<46&&hypot(max(rel,0),up)<.46)}
function placeNear(t,a,b,all){for(let i=0;i<40;i++){const an=R()*TAU,r=rr(a,b),x=t.x+cos(an)*r,z=t.z+sin(an)*r;if(all.every(p=>hypot(p.x-x,p.z-z)>=a*.8&&!sees(p,x,z))){Object.assign(M,{x,z,on:true,seen:0});return true}}return false}
function stalk(dt){const all=people();if(!all.length)return;const e=elev(),night=e<-.07,day=e>.13,n=floor((S.clock/CYCLE*TAU+1.1)/TAU);let t=null,bd=1e9;for(const p of all){const d=hypot(p.x-M.x,p.z-M.z)+(p.safe?1e6:0);if(d<bd){bd=d;t=p}}const d=hypot(t.x-M.x,t.z-M.z);
 if(!M.on){M.wait-=dt;if(M.wait<=0){const q=all[floor(R()*all.length)];placeNear(q,...(day?[42,62]:night?[34,46]:[42,56]),all)||(M.wait=1)}return}
 const watched=all.some(p=>sees(p,M.x,M.z));if(watched){M.seen+=dt;if(day&&(d<27||M.seen>16)){M.on=false;M.wait=rr(22,48)}return}
 if(d>120){M.on=false;M.wait=night?2:12;return}
 if(M.seen>13&&!day){M.seen=0;if(placeNear(t,18,27,all))return}
 const face=Math.atan2(M.x-t.x,M.z-t.z);M.yaw=face;if(day||t.safe)return;const stop=night?.6:24;if(d>stop){const v=night?min(7.2,4.5+.6*max(0,n)):2.6,k=min(v*dt,d-stop);M.x+=(t.x-M.x)/d*k;M.z+=(t.z-M.z)/d*k}M.pose=d<9?3:d<20?2:d<34?1:0}
const beepAt=(n,x,z,v,r=1)=>{const b=snd[n];if(!ac||!b?.duration)return;const s=ac.createBufferSource(),g=ac.createGain(),p=ac.createStereoPanner?.(),dx=x-S.x,dz=z-S.z,d=hypot(dx,dz)||1;s.buffer=b;s.playbackRate.value=r;g.gain.value=v;s.connect(g);if(p){p.pan.value=clamp((dx*cos(S.yaw)-dz*sin(S.yaw))/d,-1,1)*.85;g.connect(p).connect(ac.destination)}else g.connect(ac.destination);s.start()};
function thump(v){if(!ac)return;const t=ac.currentTime;for(const[o,k]of[[0,1],[.17,.65]]){const a=ac.createOscillator(),g=ac.createGain();a.frequency.setValueAtTime(74,t+o);a.frequency.exponentialRampToValueAtTime(34,t+o+.13);g.gain.setValueAtTime(0,t+o);g.gain.linearRampToValueAtTime(v*k,t+o+.012);g.gain.exponentialRampToValueAtTime(.001,t+o+.2);a.connect(g).connect(ac.destination);a.start(t+o);a.stop(t+o+.22)}}
function shriek(){if(!ac)return;const t=ac.currentTime,g=ac.createGain(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(2100,t+.25);f.Q.value=.8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.03);g.gain.setValueAtTime(.32,t+.8);g.gain.exponentialRampToValueAtTime(.001,t+1.35);f.connect(g).connect(ac.destination);for(const h of[233,247,311,466,493,740]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(h*1.5,t);o.frequency.linearRampToValueAtTime(h*(.9+random()*.3),t+1.3);o.connect(f);o.start(t);o.stop(t+1.4)}}
let best=0,noteT=0;try{best=+localStorage.getItem('field-best')||0}catch{}
function note(t){say($('note'),t);noteT=6}
function monster(dt){if(!body)return;const h=elder(),others=people().length>(S.mode=='play'?1:0);
 if(h&&h.mon){const[x,z,yaw,pose,on]=h.mon;Object.assign(M,{x,z,yaw,pose,on})}else if(!h&&(S.mode=='play'||others))stalk(dt);
 noteT-=dt;$('note').style.opacity=clamp(noteT);
 if(S.mode=='caught'){S.end-=dt;const k=1.35-S.end,a=S.yaw,r=mix(1.35,.36,sm(0,.28,k))-body.eye[3][2]*TALL;stance(3);body.lit.value=1.0*sm(0,.12,k);body.o.visible=true;body.o.position.set(S.x-sin(a)*r,S.y+1.69-body.eye[3][1]*TALL+random()*.015,S.z-cos(a)*r);body.o.rotation.y=a+PI+(random()-.5)*.07;S.pitch=mix(S.pitch,.03,.3);S.shake=.03;$('fade').style.opacity=sm(1.0,1.3,k);if(S.end<=0){S.shake=0;menu('dead')}return}
 body.lit.value=0;body.o.visible=M.on;if(M.on){stance(clamp(M.pose|0,0,3));body.o.position.set(M.x,H(M.x,M.z)-.03,M.z);body.o.rotation.y=M.yaw}
 if(S.mode!='play')return;$('fade').style.opacity=0;const e=elev(),night=e<-.07,d=M.on?hypot(M.x-S.x,M.z-S.z):999,me={x:S.x,z:S.z,y:S.y,yaw:S.yaw,pitch:S.pitch,torch:S.torch&&!(mine.flick>0),hf:halfView()},look=M.on&&sees(me,M.x,M.z);
 if(night)mine.dark=true;else if(mine.dark&&e>.02){mine.dark=false;S.nights++;if(S.nights>best){best=S.nights;try{localStorage.setItem('field-best',best)}catch{}}note(`밤을 ${S.nights}번 버텼다`)}
 // the light fails when you stare at it too long
 if(mine.flick>0)mine.flick-=dt;else if(night&&S.torch&&look&&d<30){mine.next-=dt;if(mine.next<=0){mine.flick=rr(.35,.75);mine.next=rr(4.5,8.5);click();tell(true)}}
 if(night&&d<32){hush=0;hushAt=S.clock+4;mine.heart-=dt;if(mine.heart<=0){mine.heart=mix(.55,1.25,clamp(d/32));thump(.5*(1-d/40))}const moved=hypot(M.x-(mine.mx??M.x),M.z-(mine.mz??M.z));mine.step+=moved;if(moved<6&&mine.step>1.3){mine.step=0;beepAt('step'+floor(random()*4),M.x,M.z,.55*(1-d/36),.62+random()*.12)}}mine.mx=M.x;mine.mz=M.z;
 if(night&&M.on&&d<1.5&&G.uT.value>mine.safe){S.mode='caught';S.end=1.35;S.yaw=Math.atan2(S.x-M.x,S.z-M.z);mine.flick=0;shriek();tell(true)}}
function rise(){const f=[...friends.values()][0];S.nights=0;S.torch=false;mine.dark=false;mine.safe=G.uT.value+12;if(f){const a=random()*TAU;S.x=f.tx+cos(a)*4;S.z=f.tz+sin(a)*4}else{S.clock=0;hush=1;hushAt=50;M.on=false;M.wait=22;M.seen=0}S.y=H(S.x,S.z);S.vx=S.vz=S.vy=0;S.pitch=0;$('fade').style.opacity=0}

// ---- loop ----
let last=0,auto=!Q.has('q'),slow=0,tn=0,ta=0;
function step(dt){const K=c=>keys[c]?1:0;if(S.mode=='play'){S.clock+=dt;move(dt,K('KeyD')+K('ArrowRight')-K('KeyA')-K('ArrowLeft')+joy.x,K('KeyW')+K('ArrowUp')-K('KeyS')-K('ArrowDown')+joy.y,K('ShiftLeft')||K('ShiftRight')||hypot(joy.x,joy.y)>.96,K('Space'));hud(dt)}else if(S.mode=='title'&&!Q.has('shot'))S.yaw+=dt*.012}
const C3=new T.Vector3;
function draw(dt=.016){const b=min(1,hypot(S.vx,S.vz)/2.7)*.022;cam.position.set(S.x,S.y+1.66+sin(S.ph*TAU)*b,S.z);cam.rotation.set(S.pitch+(random()-.5)*S.shake,S.yaw+(random()-.5)*S.shake,cos(S.ph*PI)*b*.12+(random()-.5)*S.shake);G.uP.value.set(S.x,S.y,S.z);ground.position.set(round(S.x/1.2)*1.2,0,round(S.z/1.2)*1.2);cam.getWorldDirection(C3);fwd.lerp(C3,clamp(dt*9,.02,1)).normalize();G.uFwd.value.copy(fwd);torch+=((S.torch&&!(mine.flick>0)?1:0)-torch)*min(1,dt*25);G.uTorch.value=torch*(1-.88*sm(-.05,.3,G.uSun.value.y))*(1-.05*sin(G.uT.value*13)*sin(G.uT.value*3.1));company(dt);monster(dt);myHand(dt);skyTick(dt);ren.render(scene,cam)}
function frame(t){requestAnimationFrame(frame);const el=t-last;if(cap&&el<15.2)return;last=t;const dt=min(el/1000,.1);G.uT.value+=dt;step(dt);draw(dt);
 if(S.mode=='play'&&auto){tn++;ta+=el;if(tn>=90){const ms=ta/tn;tn=ta=0;if(ms>30&&quality>0)setQ(quality-1);else if(ms>30)auto=false}}}
const hot=window.claude?.hot;hot?.snapshot?.(()=>S.mode=='load'?null:{...S,nick:$('nick').value});
async function start(d){try{await Promise.all([build(),raise(),hand()]);for(const c of'bcd')fig(c).catch(()=>{});setQ(+(Q.get('q')??quality));if(d&&d.nick)$('nick').value=nickOf(d.nick);if(d&&d.clock>0){delete d.nick;Object.assign(S,d);born=Date.now();met=true;hushAt=S.clock+40;menu('pause')}else menu('title');draw();if(Q.has('shot'))window.G={mineArm,cam,ren,pose:stance,beast:()=>body.o,scene,friendsMeet:meet,M,mine,monster,sees,people,elev,rise,friends,tell,connect,S,draw,step,H,menu,uni:G};else requestAnimationFrame(frame);crowd();connect()}catch(e){console.error(e);$('go').textContent='불러오지 못했다. 새로고침해 줘.'}}
hot?.ready?hot.ready(start):start(hot?.data);
