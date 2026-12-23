import * as THREE from 'three';
import TL from 'timeline';
const W=1080,H=1920;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
const S=new THREE.Scene();S.fog=new THREE.Fog(0xf3b98a,35,110);
const C=new THREE.PerspectiveCamera(52,W/H,.1,300);
// ---- helpers
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const back=(a,b,x)=>{const t=clamp((x-a)/(b-a))-1;return 1+2.7*t*t*t+1.7*t*t};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...o});
const mesh=(g,m,x=0,y=0,z=0,p=S)=>{const o=new THREE.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const box=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
const sph=(r,m,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,28,20),m,x,y,z,p);
const cyl=(a,b,h,m,x,y,z,p)=>mesh(new THREE.CylinderGeometry(a,b,h,24),m,x,y,z,p);
const cap=(r,l,m,x,y,z,p)=>mesh(new THREE.CapsuleGeometry(r,l,6,16),m,x,y,z,p);
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
const F='Mont, "Noto Color Emoji", sans-serif';
const txt=(g,s,x,y,px,col,al='center')=>{g.font=`700 ${px}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)};
const rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
// ---- light + sky
S.add(new THREE.HemisphereLight(0xffe2c4,0x7a6a78,1.5));
const sun=new THREE.DirectionalLight(0xffc98a,3.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:18,bottom:-14,near:1,far:70});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
S.background=tex(16,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#3d6fb4');l.addColorStop(.3,'#8fb0d6');l.addColorStop(.46,'#ffd0a0');l.addColorStop(.56,'#ffb27a');l.addColorStop(1,'#d98a62');g.fillStyle=l;g.fillRect(0,0,w,h)});
// ---- road with two real holes
const SM={x:.4,z:-6,rx:.75,rz:.6},BG={x:0,z:-24,rx:3.3,rz:2.7};
const hole=[];const rim=(h,k=1,n=46)=>{const a=[];for(let i=0;i<n;i++){const t=i/n*Math.PI*2,j=1+.07*Math.sin(t*5+h.z)+.05*Math.sin(t*9+1)+.03*Math.sin(t*14);a.push(new THREE.Vector2(h.x+Math.cos(t)*h.rx*j*k,-h.z+Math.sin(t)*h.rz*j*k))}return a};
const asphalt=tex(1024,1024,(g,w,h)=>{g.fillStyle='#55535a';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=60+rnd()*60|0;g.fillStyle=`rgba(${v},${v},${v+5},.5)`;g.fillRect(rnd()*w,rnd()*h,2.5,2.5)}for(let i=0;i<14;i++){g.strokeStyle='rgba(30,28,32,.55)';g.lineWidth=2+rnd()*2;g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);for(let k=0;k<9;k++){x+=(rnd()-.5)*90;y+=(rnd()-.5)*90;g.lineTo(x,y)}g.stroke()}});
asphalt.wrapS=asphalt.wrapT=THREE.RepeatWrapping;asphalt.repeat.set(.11,.11);
const rs=new THREE.Shape([[-4.6,-30],[4.6,-30],[4.6,130],[-4.6,130]].map(p=>new THREE.Vector2(...p)));
[SM,BG].forEach(h=>rs.holes.push(new THREE.Path(rim(h).reverse())));
const road=mesh(new THREE.ShapeGeometry(rs),mat(0xffffff,{map:asphalt,roughness:.95}));road.rotation.x=-Math.PI/2;road.castShadow=false;
function pit(h,depth){const a=rim(h),b=rim(h,.72),v=[],ix=[],n=a.length;for(let i=0;i<n;i++){v.push(a[i].x,0,-a[i].y,b[i].x,-depth,-b[i].y)}v.push(h.x,-depth*1.1,h.z);for(let i=0;i<n;i++){const j=(i+1)%n;ix.push(2*i,2*i+1,2*j,2*j,2*i+1,2*j+1,2*i+1,2*n,2*j+1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();mesh(g,mat(0x7d5638,{side:THREE.DoubleSide,flatShading:true}),0,0,0);
 // broken edge + rubble
 const o=rim(h,1.1),e=new THREE.Shape(o);e.holes.push(new THREE.Path(rim(h,.99).reverse()));const m=mesh(new THREE.ShapeGeometry(e),mat(0x3a3539),0,.012,0);m.rotation.x=-Math.PI/2;
 for(let i=0;i<(h.rx>1?34:14);i++){const t=rnd()*6.28,k=1.1+rnd()*.3,s=(.04+rnd()*.1)*(h.rx>1?1.5:1);const r=mesh(new THREE.DodecahedronGeometry(s),mat([0x6b625f,0x4a464b,0x8a6a50][i%3],{flatShading:true}),h.x+Math.cos(t)*h.rx*k,s*.5,h.z+Math.sin(t)*h.rz*k);r.rotation.set(t,k*5,t)}}
pit(SM,.42);const n0=S.children.length;pit(BG,1.5);hole.push(...S.children.slice(n0));
const wg=new THREE.ShapeGeometry(new THREE.Shape(rim(BG,.93)));
const water=mesh(wg,mat(0x4fb4c4,{roughness:.12,metalness:.15,transparent:true,opacity:.9}),0,-.28,0);water.rotation.x=-Math.PI/2;water.castShadow=false;
const ripples=[...Array(5)].map((_,i)=>{const r=mesh(new THREE.TorusGeometry(1,.02,6,60),new THREE.MeshBasicMaterial({color:0xe8ffff,transparent:true}),0,-.255,BG.z);r.rotation.x=Math.PI/2;r.castShadow=false;return r});
for(let z=24;z>-125;z-=5.2){if(Math.abs(z-BG.z)<4.2||Math.abs(z-SM.z)<2)continue;const d=box(.16,.01,2.2,mat(0xe9e2d2),0,.012,z);d.castShadow=false}
// ---- street
for(const s of[-1,1]){box(3.4,.22,160,0xb99a86,s*6.4,.09,-50);for(let z=28;z>-120;z-=1.5)box(.24,.3,1.46,(Math.round(z/1.5)&1)?0xf2ead8:0xd8a02c,s*4.72,.13,z)}
mesh(new THREE.PlaneGeometry(260,260),0xb98c68,0,-1.7,-60).rotation.x=-Math.PI/2;
const shops=[['BABLU TYRE & PUNCTURE','#c0392b'],['GUPTA CHAI WALE','#1e7d4f'],['VERMA MOBILE','#2456a8'],['LUCKY SALON','#8e3b8c'],['SHREE KIRANA','#d9791a'],['PINTU PHOTO STUDIO','#0e7c86']];
const walls=[0xe8b98a,0xd98f7a,0x9fc3b4,0xe9d3a0,0xb8a4c9,0xc9d0a4];
for(const s of[-1,1])for(let i=0;i<19;i++){const z=22-i*6.6,h=6+rnd()*5,k=(i*5+(s>0?2:0))%6,x=s*(8.1+4),g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=s>0?-Math.PI/2:Math.PI/2;S.add(g);
 box(6.5,h,8,walls[(i+(s>0?3:0))%6],0,h/2,0,g);box(6.7,.3,8.2,0xf4e6cf,0,h,0,g);
 // front is local +z
 const sh=tex(64,128,(c)=>{c.fillStyle='#7d8792';c.fillRect(0,0,64,128);c.fillStyle='#646d78';for(let y=0;y<128;y+=8)c.fillRect(0,y,64,3)});
 if(i%3){box(4.6,2.6,.1,mat(0xffffff,{map:sh}),0,1.4,4.02,g)}else{box(4.6,2.6,.1,mat(0x3b2a22,{emissive:0xffa040,emissiveIntensity:.25}),0,1.4,4.02,g);box(4.2,.9,.8,0xa5683a,0,.6,4.3,g);for(let q=0;q<6;q++)cyl(.18,.18,.4,[0xe74c3c,0xf1c40f,0x2ecc71][q%3],-1.7+q*.68,1.25,4.3,g)}
 const [nm,co]=shops[k];const st=tex(1024,190,(c,w,hh)=>{c.fillStyle=co;c.fillRect(0,0,w,hh);c.strokeStyle='#fff3d0';c.lineWidth=8;c.strokeRect(10,10,w-20,hh-20);c.font=`700 90px ${F}`;const m=c.measureText(nm).width;txt(c,nm,w/2,hh/2+4,Math.min(90,90*900/m),'#fff6df')});
 box(5.8,1.05,.25,mat(0xffffff,{map:st}),0,3.4,4.15,g);const aw=box(5.6,.08,1.3,[0xd35445,0x3f8f6b,0xe0a030][i%3],0,2.75,4.6,g);aw.rotation.x=.25;
 for(let f=0;f<Math.floor((h-4.2)/2.2);f++)for(const wx of[-1.8,0,1.8]){box(1.05,1.25,.12,0xf6ead4,wx,5.1+f*2.3,4.02,g);box(.85,1.05,.16,rnd()>.5?mat(0xffd27a,{emissive:0xffb347,emissiveIntensity:.8}):0x3d5a73,wx,5.1+f*2.3,4.03,g)}
 if(i%4===1){cyl(.7,.7,1.3,0x1b1b1f,1.5,h+.8,1,g)}}
for(const s of[-1,1])for(let i=0;i<8;i++){const z=14-i*14+(s>0?6:0);cyl(.07,.1,7,0x6d6a70,s*5.3,3.5,z);box(1.6,.1,.1,0x6d6a70,s*5.3,6.6,z);if(i%2==0){const tz=z-5;cyl(.14,.2,2.4,0x6b4a32,s*7.2,1.2,tz);for(let q=0;q<5;q++)mesh(new THREE.IcosahedronGeometry(.75+rnd()*.35,1),mat([0x4e7d3a,0x5f9145,0x41702f][q%3],{flatShading:true}),s*7.2+(rnd()-.5)*1.2,2.9+rnd()*1.1,tz+(rnd()-.5)*1.2)}}
for(const s of[-1,1])for(const o of[-.6,.6]){const pts=[];for(let i=0;i<8;i++)for(let k=0;k<8;k++){const z=14-(i+k/8)*14+(s>0?6:0);pts.push(new THREE.Vector3(s*5.3+o,6.6-Math.sin(k/8*Math.PI)*.6,z))}const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x2a2528}));S.add(l)}
// ---- people (original chunky characters)
function person(o){const g=new THREE.Group(),b=new THREE.Group();g.add(b);S.add(g);const sk=mat(o.skin||0xb97a4e),top=mat(o.top),pa=mat(o.pants||0x2d3550);
 const legs=[-1,1].map(s=>{const l=new THREE.Group();l.position.set(s*.17,.72,0);b.add(l);cap(.12,.42,pa,0,-.32,0,l);const f=sph(.14,o.shoe||0x3a2a22,0,-.64,.07,l);f.scale.set(1,.6,1.5);return l});
 if(o.kurta){const k=cyl(.3,.44,.95,top,0,1.0,0,b)}else cap(.31,.42,top,0,1.08,0,b);
 if(o.belly){const y=sph(.36,top,0,1.05,.1,b)}
 const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.35,1.42,0);b.add(a);cap(.1,.42,top,0,-.27,0,a);sph(.12,sk,0,-.6,0,a);a.rotation.z=s*.25;return a});
 const h=new THREE.Group();h.position.y=1.98;b.add(h);const hd=sph(.46,sk,0,0,0,h);hd.scale.set(1,1.02,.95);sph(.1,sk,0,-.04,.46,h);for(const s of[-1,1])sph(.11,sk,s*.46,-.02,0,h);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(s*.17,.08,.38);h.add(e);const w=sph(.115,0xffffff,0,0,0,e);w.scale.z=.6;sph(.055,0x17120f,0,0,.065,e);return e});
 const brows=[-1,1].map(s=>{const w=box(.2,.045,.05,o.hair||0x1b1412,s*.17,.27,.42,h);w.rotation.z=-s*.1;return w});
 const mouth=sph(.13,0x5a1518,0,-.23,.4,h);mouth.scale.set(1,.3,.35);const teeth=box(.15,.035,.03,0xffffff,0,-.195,.45,h);
 if(o.mus){for(const s of[-1,1]){const m=cap(.045,.14,o.hair||0x1b1412,s*.1,-.145,.45,h);m.rotation.z=s*1.25}}
 if(o.cap==='topi'){const t=mesh(new THREE.CylinderGeometry(.4,.47,.26,30),0xfffdf5,0,.38,-.03,h);t.scale.z=.85;g.userData.cap=t}
 else if(o.cap==='helmet'){const t=mesh(new THREE.SphereGeometry(.54,30,18,0,6.29,0,1.45),o.capc||0xe8a020,0,.06,-.03,h);{const q=mesh(new THREE.TorusGeometry(.545,.045,8,40,Math.PI*.93),0xffffff,0,.06,-.03,h);q.rotation.y=Math.PI/2;q.rotation.x=0}}
 else{const t=mesh(new THREE.SphereGeometry(.49,30,18,0,6.29,0,1.25),o.hair||0x1b1412,0,.05,-.05,h);if(o.bun)sph(.2,o.hair||0x1b1412,0,.3,-.45,h)}
 return{g,b,h,arms,legs,eyes,brows,mouth,teeth}}
const mouthOpen=(p,v)=>{p.mouth.scale.y=.25+v*.95;p.mouth.position.y=-.23-v*.05;p.teeth.visible=v>.15};
const blink=(p,t,o=0)=>{const k=((t+o)%2.7)<.12?.12:1;p.eyes.forEach(e=>e.scale.y=k)};
const neta=person({top:0xfaf6ea,kurta:1,belly:1,pants:0xf3eedd,cap:'topi',keep:1,mus:1,skin:0xb06f45,shoe:0x6b3a22});
const vest=cyl(.33,.41,.62,0x7a3b2a,0,1.12,-.02,neta.b);vest.scale.set(1.05,1,1.02);
for(let i=0;i<22;i++){const a=i/22*6.283;sph(.075,i%2?0xf39c12:0xf7c948,Math.sin(a)*.3,1.35+Math.cos(a)*.3-(.1),.36+Math.cos(a)*-.06,neta.b)}
const boy=person({top:0x2f8f83,pants:0x3b4a72,skin:0xc08458});
const rider=person({top:0xd6455d,pants:0x26304d,cap:'helmet',skin:0xb97a4e});
const crowd=[[0x5b7fd1,0],[0xe08a3c,1],[0x9b59b6,0],[0x4c9a5a,1]].map(([c,b],i)=>{const p=person({top:c,bun:b,kurta:b,skin:[0xb97a4e,0xc98f63,0x9c6240,0xb97a4e][i],mus:!b});p.g.position.set([-3.5,-2.5,2.5,3.5][i],0,[-27.5,-28.4,-28.4,-27.5][i]);p.g.rotation.y=[.5,.25,-.25,-.5][i];return p});
// ---- props
const chap=new THREE.Group();S.add(chap);{const sp=new THREE.Shape();sp.absellipse(0,.25,.17,.27,0,Math.PI);sp.absellipse(0,-.28,.13,.2,Math.PI,2*Math.PI);const g=new THREE.ExtrudeGeometry(sp,{depth:.06,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2});const a=mesh(g,0x2b6fd0,0,0,0,chap);a.rotation.x=-Math.PI/2;const w=mesh(g,0xf7f7f2,0,.055,0,chap);w.rotation.x=-Math.PI/2;w.scale.set(.96,.97,.4);
 for(const s of[-1,1]){const c=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,.09,-.3),new THREE.Vector3(s*.16,.27,-.12),new THREE.Vector3(s*.15,.08,.1));mesh(new THREE.TubeGeometry(c,16,.022,8),0x2b6fd0,0,0,0,chap)}chap.scale.setScalar(1.7)}
const ribbon=new THREE.Group();S.add(ribbon);const RZ=-20.6;for(const s of[-1,1]){cyl(.07,.07,1.5,0xd9b23a,s*2.7,.75,RZ,ribbon);sph(.13,0xd9b23a,s*2.7,1.55,RZ,ribbon)}
const rib=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(s*2.7,1.2,RZ);ribbon.add(g);const m=box(2.7,.22,.03,mat(0xe02338,{emissive:0x500010}),-s*1.35,0,0,g);return g});const bow=new THREE.Group();bow.position.set(0,1.2,RZ+.05);ribbon.add(bow);for(const s of[-1,1]){const m=mesh(new THREE.TorusGeometry(.2,.07,10,20),0xe02338,s*.2,0,0,bow);m.scale.y=.7}sph(.1,0xff5a6a,0,0,.05,bow);
const ban=new THREE.Group();S.add(ban);for(const s of[-1,1])cyl(.09,.09,4.6,0x8b5a34,s*2.75,2.3,-29.6,ban);
box(5.5,1.7,.1,mat(0xffffff,{map:tex(1400,430,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);l.addColorStop(0,'#127a8c');l.addColorStop(1,'#0b4f6c');g.fillStyle=l;g.fillRect(0,0,w,h);g.strokeStyle='#ffd34d';g.lineWidth=14;g.strokeRect(16,16,w-32,h-32);txt(g,'SARKARI SWIMMING POOL',w/2,140,92,'#ffffff');txt(g,'Udghatan: Neta Ji 🏊',w/2,300,84,'#ffd34d')}),emissive:0xffffff,emissiveIntensity:.0}),0,3.6,-29.55,ban);
const duck=new THREE.Group();S.add(duck);{const r=mesh(new THREE.TorusGeometry(.42,.17,14,30),0xffd23c,0,0,0,duck);r.rotation.x=Math.PI/2;sph(.2,0xffd23c,0,.42,.42,duck);cyl(.1,.13,.3,0xffd23c,0,.2,.42,duck);const b=mesh(new THREE.ConeGeometry(.08,.18,12),0xff7a1a,0,.4,.66,duck);b.rotation.x=Math.PI/2;for(const s of[-1,1])sph(.035,0x111111,s*.1,.48,.58,duck)}
const conf=[...Array(90)].map((_,i)=>{const m=mesh(new THREE.PlaneGeometry(.12,.18),new THREE.MeshBasicMaterial({color:[0xff4d6d,0xffd23c,0x3ddc97,0x4dabf7,0xffffff][i%5],side:2}));m.castShadow=false;m.userData={a:rnd()*6.28,v:1.5+rnd()*2.5,u:4+rnd()*3.5,s:rnd()*9,x:(rnd()<.5?-1:1)*2.6};return m});
const drops=[...Array(130)].map((_,i)=>{const m=sph(.05+rnd()*.09,mat(0x9be4ee,{roughness:.1,emissive:0x2a7f90,emissiveIntensity:.4}),0,0,0);m.castShadow=false;m.userData={a:rnd()*6.28,v:.6+rnd()*2.6,u:3.5+rnd()*5};return m});
// scooter
const sc=new THREE.Group();S.add(sc);{const p=mat(0x36b5a2,{roughness:.35});for(const z of[-.72,.72]){const w=mesh(new THREE.TorusGeometry(.24,.1,12,26),0x1c1c20,0,.33,z,sc);w.rotation.y=Math.PI/2;const c=cyl(.13,.13,.14,0xc9ccd2,0,.33,z,sc);c.rotation.z=Math.PI/2}
 const bd=cap(.27,.6,p,0,.66,-.5,sc);bd.rotation.x=Math.PI/2;box(.42,.09,.75,p,0,.35,.2,sc);const f=box(.5,.85,.1,p,0,.78,.62,sc);f.rotation.x=-.2;box(.38,.13,.85,0x2a1d1a,0,.98,-.45,sc);const hb=cyl(.03,.03,.85,0x33333a,0,1.3,.5,sc);hb.rotation.z=Math.PI/2;sph(.14,mat(0xfff2c0,{emissive:0xffe08a,emissiveIntensity:1.5}),0,1.22,.6,sc)}
// medal, podium, bandage, loose cap, new road
const medal=new THREE.Group();rider.b.add(medal);for(const k of[-1,1]){const m=box(.07,.42,.03,0xffffff,k*.12,1.42,.31,medal);m.rotation.z=k*.45;m.rotation.x=-.12}{const m=cyl(.2,.2,.06,mat(0xffc928,{metalness:.3,roughness:.25,emissive:0x8a5a00}),0,1.17,.42,medal);m.rotation.x=Math.PI/2}
const pod=new THREE.Group();S.add(pod);box(1.5,.6,1.1,0xf2ead8,0,.3,0,pod);{const m=box(1.1,.5,.02,mat(0xffffff,{map:tex(440,200,(g,w,h)=>{g.fillStyle='#d2222d';g.fillRect(0,0,w,h);txt(g,'No. 1 🏆',w/2,h/2+4,92,'#fff')})}),0,.3,.57,pod)}
const swim=mesh(new THREE.TorusGeometry(.5,.16,14,34),0xff7fb0,0,.78,0,rider.b);swim.rotation.x=Math.PI/2;
const band=new THREE.Group();neta.h.add(band);for(const z of[.7,-.7]){const m=box(.32,.09,.03,0xffe9cf,.24,.2,.43,band);m.rotation.z=z;m.rotation.y=.4}{const m=cyl(.13,.13,.4,0xffffff,0,-.3,0,neta.arms[0]);m.name='cast'}
const topi=mesh(new THREE.CylinderGeometry(.4,.47,.26,30),0xfffdf5);
const patch=mesh(new THREE.PlaneGeometry(9.2,11),mat(0x1d1d22,{roughness:.55}),0,.022,-24);patch.rotation.x=-Math.PI/2;patch.castShadow=false;
const dash2=[0,1,2,3,4].map(i=>{const m=i<3?box(.2,.012,1.9,0xffffff,0,.035,-20-i*3.2):box(.14,.012,11,0xffffff,i<4?-4.2:4.2,.035,-24);m.castShadow=false;return m});
const mkban=(a,b)=>tex(1400,430,(g,w,h)=>{g.fillStyle='#1b7a3d';g.fillRect(0,0,w,h);g.strokeStyle='#ffd34d';g.lineWidth=14;g.strokeRect(16,16,w-32,h-32);txt(g,a,w/2,140,100,'#fff');txt(g,b,w/2,300,84,'#ffd34d')});
const ban2=box(5.5,1.7,.1,mat(0xffffff,{map:mkban('NAYI SADAK READY!','Sirf 24 ghante mein ✅')}),0,3.6,-29.5,ban);
// ---- timeline
const L=TL.lines,A={},Z={};L.forEach(l=>{A[l.scene]??=l.start;Z[l.scene]=l.end});
const order=['road','small','pool','neta','crash','medal','slip','end'];
const wt=(ln,w)=>L[ln].words[w].t; // time of a word
const CUT=wt(6,3),FALL=wt(11,2),SLIP=wt(15,2),TOTAL=TL.duration,OUT=L.at(-1).end+.35;
export const cues={chappal:A.small+1.0,cut:CUT,fall:FALL,medal:wt(12,2),slip:SLIP,end:A.end,out:OUT,neta:A.neta,vaada:L[9].start,scenes:A};
const sceneAt=t=>{let s='road';for(const k of order)if(t>=A[k]-.12)s=k;return s};
// ---- per-frame state
const v3=(...a)=>new THREE.Vector3(...a);
function cam(p,l,f=52){C.position.copy(p);C.fov=f;C.updateProjectionMatrix();C.lookAt(l)}
const vis=(o,b)=>{o.visible=b};
function pose(t){const s=sceneAt(t),u=t-A[s];const next=order[order.indexOf(s)+1],D=(next?A[next]:TOTAL)-A[s],q=clamp(u/D);
 const talk=Math.abs(Math.sin(t*13));
 vis(neta.g,s!=='small');vis(boy.g,s==='small'||s==='road');vis(rider.g,['crash','medal','end'].includes(s));vis(sc,s==='crash');vis(chap,s==='small');vis(ribbon,['pool','road'].includes(s));vis(ban,true);
 crowd.forEach((p,i)=>{vis(p.g,true);const c=(s==='pool'&&t>CUT)||s==='medal'||s==='end';p.b.position.y=c?Math.abs(Math.sin(t*9+i))*.22:0;p.arms.forEach((a,k)=>{a.rotation.x=-1.4;a.rotation.z=(k?-1:1)*(c?.15+.35*Math.abs(Math.sin(t*16+i)):.3)});mouthOpen(p,c?.8:.05);blink(p,t,i*.6)});
 const fin=s==='end';vis(duck,true);vis(medal,s==='medal'&&t>cues.medal||fin);vis(swim,s==='medal');vis(pod,s==='medal');vis(band,fin);neta.arms[0].children.forEach(m=>{if(m.name==='cast')m.visible=fin});vis(topi,s==='slip'&&t>SLIP);neta.g.userData.cap.visible=!topi.visible;
 vis(patch,fin);dash2.forEach(m=>vis(m,fin));ban2.visible=fin;hole.forEach(m=>vis(m,!fin));
 // idle neta
 neta.g.position.set(0,0,-27.7);neta.g.rotation.set(0,0,0);neta.b.rotation.set(0,0,0);neta.h.rotation.set(0,0,0);neta.eyes.forEach(e=>e.scale.set(1,1,1));blink(neta,t);mouthOpen(neta,.05);neta.arms[0].rotation.set(0,0,-.25);neta.arms[1].rotation.set(0,0,.25);
 neta.brows.forEach((b,i)=>{b.position.y=.27;b.rotation.z=(i?-1:1)*.1});
 duck.position.set(-1.5+Math.sin(t*.6)*.25,-.14+Math.sin(t*2.2)*.04,-23.3);duck.rotation.set(Math.sin(t*2)*.06,.5+Math.sin(t*.5)*.4,0);
 ripples.forEach((r,i)=>{const k=((t*.35+i/5)%1);r.scale.setScalar(.2+k*2.1);r.material.opacity=(1-k)*.35;r.position.x=0});
 conf.forEach(m=>vis(m,false));drops.forEach(m=>{vis(m,false);m.scale.setScalar(1)});
 rib.forEach(r=>{r.rotation.set(0,0,0)});bow.position.y=1.2;bow.visible=true;
 let sunZ=-20;
 if(s==='road'){const k=ss(0,1,q)*.55+q*.45;cam(v3(lerp(-.9,.2,k),lerp(1.5,2.5,k),lerp(8,-.4,k)),v3(.15,lerp(1.5,.2,k),lerp(-14,-7.5,k)),58);sunZ=-2;boy.g.position.set(-2.2,0,-6.6);boy.g.rotation.y=.9;boy.h.rotation.set(.35,.3,0);blink(boy,t);mouthOpen(boy,.1)}
 if(s==='small'){sunZ=-6;const h=cues.chappal-A.small,f=clamp((u-h+.42)/.42);const bx=lerp(-2.4,-.75,ss(0,h-.25,u));boy.g.position.set(bx,0,-7.1);boy.g.rotation.y=lerp(1.4,.25,ss(h-.4,h,u));
  const walk=u<h-.3;boy.legs.forEach((l,i)=>l.rotation.x=walk?Math.sin(u*14+(i?Math.PI:0))*.7:0);
  if(u>h-.3){boy.legs[1].rotation.x=-1.15;boy.b.position.y=Math.abs(Math.sin((u-h)*8))*.22;boy.arms[0].rotation.z=-1.6-Math.sin(u*14)*.4;boy.arms[1].rotation.z=1.6+Math.sin(u*14)*.4;mouthOpen(boy,.8);boy.h.rotation.set(.3,.2,0)}else{boy.b.position.y=0;mouthOpen(boy,.05);boy.arms.forEach((a,i)=>a.rotation.set(Math.sin(u*14+(i?0:Math.PI))*.6,0,(i?1:-1)*.25));boy.h.rotation.set(0,0,0)}
  blink(boy,t);const b=u>h?Math.exp(-(u-h)*6)*Math.sin((u-h)*22)*.18:0;chap.visible=u>h-.42;chap.position.set(lerp(-.4,.4,f),lerp(1.2,.02,f*f)+Math.max(0,b),lerp(-6.7,-5.95,f));chap.rotation.set(lerp(-3,.95,f)+b,lerp(2,.5,f),lerp(1,.15,f));
  cam(v3(lerp(.9,.7,q),lerp(2.3,2.1,q),lerp(.3,-.6,q)),v3(-.15,lerp(1.05,.95,q),-6.4),54)}
 if(s==='pool'){const k=ss(0,1,q);cam(v3(lerp(2.6,0,k),lerp(4.6,3.4,k),lerp(-12.5,-14.8,k)),v3(0,lerp(.3,1.75,k),-25),52);sunZ=-24;mouthOpen(neta,talk*.8);const c=t-CUT;
  neta.arms[0].rotation.z=-1.9-Math.sin(t*6)*.25;neta.arms[1].rotation.z=.4;if(c>0){neta.arms[1].rotation.z=2.2+Math.sin(t*12)*.3;neta.arms[0].rotation.z=-2.2-Math.sin(t*12)*.3;rib.forEach((r,i)=>{r.rotation.z=(i?1:-1)*Math.min(1.45,c*c*9)});bow.position.y=Math.max(.15,1.2-c*c*5);
   conf.forEach(m=>{const d=m.userData;m.visible=true;m.position.set(d.x+Math.cos(d.a)*d.v*c*.8,1+d.u*c-3.1*c*c,-21.5+Math.sin(d.a)*d.v*c);m.rotation.set(d.s+c*8,d.s*2+c*6,c*5);if(m.position.y<.02)m.position.y=.02})}}
 if(s==='neta'){sunZ=-26;const k=ss(0,1,q);neta.h.rotation.set(-.08,Math.sin(t*1.6)*.12,Math.sin(t*2)*.07);neta.arms[1].rotation.set(0,0,2.75+Math.sin(t*11)*.07);neta.arms[0].rotation.set(-.6,0,-.3);const p=t>cues.vaada;mouthOpen(neta,p?.95:talk*.45);neta.eyes.forEach(e=>{if(p)e.scale.setScalar(1.35)});neta.brows.forEach((b,i)=>{b.position.y=p?.36:.27;b.rotation.z=(i?-1:1)*(p?.4:.15)});ban.visible=false;
  cam(v3(lerp(.5,.1,k),1.95,lerp(-22.6,-23.7,k)),v3(0,2.1,-27.7),44);crowd.forEach(p=>vis(p.g,false))}
 if(s==='crash'){const tf=FALL,z0=-9,k=clamp((t-A.crash+.12)/(tf-A.crash+.12));const fz=t-tf;sunZ=-19;ribbon.visible=false;
  sc.rotation.set(0,Math.PI,0);sc.position.set(.2+Math.sin(t*5)*.12*(1-k),Math.abs(Math.sin(t*20))*.03,lerp(z0,-21.4,k));
  rider.g.position.set(sc.position.x,sc.position.y+.35,sc.position.z+.38);rider.g.rotation.set(0,Math.PI,0);rider.b.rotation.set(.1,0,0);rider.legs.forEach((l,i)=>l.rotation.set(-1.25,0,(i?1:-1)*.12));rider.arms.forEach((a,i)=>a.rotation.set(-1.2,0,(i?-1:1)*.05));mouthOpen(rider,.9);
  if(fz>0){sc.rotation.x=Math.min(1.25,fz*4.5);sc.position.y=-Math.min(1.35,fz*fz*7+fz*.5);sc.position.z=-21.4-fz*1.1;
   rider.g.position.set(.2+fz*.8,.4+4.6*fz-7*fz*fz,-21-fz*3);rider.g.rotation.set(-fz*7,Math.PI,fz*1.5);rider.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*(2+Math.sin(t*25)*.4)));rider.legs.forEach((l,i)=>l.rotation.set(Math.sin(t*20+i*3)*.7,0,0));
   splash(t-tf-.28,.2,-22.8,1);splash(t-tf-.85,.9,-23.6,.8,65);mouthOpen(neta,.9);neta.arms[0].rotation.z=-2.4;neta.arms[1].rotation.z=2.4;if(rider.g.position.y<-2.2)rider.g.visible=false;if(sc.position.y<-1.3&&fz>.7)sc.visible=false}
  const j=fz>.25?Math.exp(-(fz-.25)*5)*.16:0;cam(v3(3.3-k*.8+Math.sin(t*60)*j,2.7+Math.cos(t*53)*j,lerp(-5.2,-14.6,ss(0,1,k))),v3(0,lerp(1.2,.7,k),lerp(-11,-23,ss(0,1,k))),54)}
 const dance=(p,o)=>{p.legs.forEach((l,i)=>l.rotation.set(Math.sin(t*8+i*3.1+o)*.45,0,0));p.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*(2.5+Math.sin(t*16+o)*.3)));p.b.rotation.z=Math.sin(t*8+o)*.12;p.b.position.y=Math.abs(Math.sin(t*8+o))*.22;mouthOpen(p,.9)};
 rider.b.position.y=0;neta.b.position.y=0;if(s!=='crash')rider.legs.forEach(l=>l.rotation.set(0,0,0));neta.legs.forEach(l=>l.rotation.set(0,0,0));
 if(s==='medal'){sunZ=-19;pod.position.set(.65,0,-18.6);rider.g.position.set(.65,.6,-18.6);rider.g.rotation.set(0,-.12,0);rider.b.rotation.set(0,0,Math.sin(t*3)*.04);blink(rider,t,.4);rider.h.rotation.set(t>cues.medal?.12:0,Math.sin(t*1.3)*.15,0);mouthOpen(rider,.1);rider.brows.forEach((b,i)=>b.rotation.z=(i?-1:1)*.4);rider.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.75));
  neta.g.position.set(-.85,0,-18.2);neta.g.rotation.y=.45;const m=t>cues.medal;neta.arms[1].rotation.set(m?-.3:-1.9,0,m?2.3+Math.sin(t*14)*.25:.5);neta.arms[0].rotation.set(0,0,m?-2.3-Math.sin(t*14)*.25:-.4);mouthOpen(neta,m?.9:talk*.7);
  const k=back(cues.medal,cues.medal+.3,t);medal.scale.setScalar(Math.max(.01,k));if(m)confetti(t-cues.medal,-18.4,1.4);
  for(let i=0;i<26;i++){const m=drops[i],c=(t*1.3+i*.137)%1;m.visible=true;m.scale.setScalar(.6);m.position.set(.65+Math.sin(i*2.4)*.5,2.6-c*c*2,-18.6+Math.cos(i*2.4)*.42)}
  cam(v3(lerp(.5,-.1,q),lerp(2.3,2.1,q),lerp(-11.2,-12,q)),v3(-.05,1.35,-18.6),50)}
 if(s==='slip'){sunZ=-22;const c=t-SLIP,k=clamp((t-A.slip+.12)/(SLIP-A.slip+.12));neta.g.position.set(lerp(-3.3,-.6,k),0,-20.8);neta.g.rotation.y=lerp(1.35,.9,k);neta.legs.forEach((l,i)=>l.rotation.x=Math.sin(t*13+i*3.14)*.65);neta.arms[1].rotation.z=2.5+Math.sin(t*12)*.3;neta.h.rotation.y=-.6;mouthOpen(neta,.6);
  if(c>0){neta.g.position.set(-.6+c*1.0,3.4*c-8*c*c,-20.8-c*3.6);neta.g.rotation.set(-c*6,.9+c*4,c*3);neta.arms.forEach((a,i)=>a.rotation.z=(i?1:-1)*(2.2+Math.sin(t*28)*.6));neta.eyes.forEach(e=>e.scale.setScalar(1.4));mouthOpen(neta,1);if(neta.g.position.y<-2.4)neta.g.visible=false;
   splash(c-.5,0,-22.9,1.15);splash(c-.62,.1,-23,.9,65);const y=1.9+4.4*c-4.2*c*c;topi.position.set(-.5+c*.5,Math.max(-.12+Math.sin(t*2.5)*.03,y),-21-Math.min(c,1.7)*1.1);topi.rotation.set(y>0?c*6:.1,c,y>0?c*4:.08)}
  const j=c>.5?Math.exp(-(c-.5)*5)*.16:0;cam(v3(lerp(-.6,.1,q)+Math.sin(t*60)*j,2.9+Math.cos(t*51)*j,-14.3),v3(lerp(-.7,0,k),.85,-22.4),52)}
 if(s==='end'){sunZ=-23;const k=ss(0,1.6,u);dance(neta,0);dance(rider,1.5);blink(rider,t);rider.brows.forEach((b,i)=>b.rotation.z=(i?-1:1)*.15);medal.scale.setScalar(1);neta.g.position.set(-.95,0,-22.2);neta.g.rotation.y=.2;rider.g.position.set(.95,0,-22.2);rider.g.rotation.set(0,-.2,0);rider.b.rotation.x=0;rider.h.rotation.set(0,0,0);
  duck.position.set(0,.17+Math.abs(Math.sin(t*8))*.12,-20.9);duck.rotation.set(0,Math.sin(t*4)*.5,0);confetti((u%2.4),-21.5,1);cam(v3(Math.sin(u*.5)*.8,lerp(4.4,2.7,k),lerp(-10.5,-13.6,k)),v3(0,lerp(.6,1.75,k),-23),52)}
 sun.position.set(-11,17,sunZ+13);sun.target.position.set(0,0,sunZ);
}
function confetti(c,z,k){conf.forEach(m=>{const d=m.userData;m.visible=true;m.position.set(d.x*k+Math.cos(d.a)*d.v*c*.8,Math.max(.03,1+d.u*c-3.1*c*c),z+Math.sin(d.a)*d.v*c*.7);m.rotation.set(d.s+c*8,d.s*2+c*6,c*5)})}
function splash(c,x,z,k,from=0){if(c<0||c>1.6)return;for(let i=from;i<(from?130:from+65);i++){const m=drops[i],d=m.userData,y=-.2+d.u*k*c-6*c*c;m.visible=y>-.35;m.position.set(x+Math.cos(d.a)*d.v*c*k,y,z+Math.sin(d.a)*d.v*c*k)}}
// ---- 2D overlay
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.appendChild(out);const G=out.getContext('2d');
const st=(s,x,y,px,col,lw)=>{G.font=`700 ${px}px ${F}`;G.textAlign='left';G.textBaseline='middle';G.lineJoin='round';G.lineWidth=lw;G.strokeStyle='#0b0b0e';G.strokeText(s,x,y);G.fillStyle=col;G.fillText(s,x,y)};
const stc=(s,x,y,px,col,lw)=>{G.font=`700 ${px}px ${F}`;st(s,x-G.measureText(s).width/2,y,px,col,lw)};
function overlay(t){const s=sceneAt(t);
 if(s==='neta'){const a=L[8].start,k=back(A.neta+.75,A.neta+1.1,t);if(t>A.neta+.75){G.save();G.translate(540,455);G.scale(k,k);G.fillStyle='#fffdf6';G.strokeStyle='#1a1512';G.lineWidth=8;G.beginPath();G.roundRect(-400,-135,800,270,130);G.fill();G.stroke();for(const[x,y,r]of[[170,175,32],[125,232,19]]){G.beginPath();G.arc(x,y,r,0,7);G.fill();G.stroke()}
   if(t<cues.vaada){txt(G,t<a+.75?'Gaddha bhar diya ✅':'Agla chunav 🗳️',0,4,66,'#1a1512')}else{const z=1+.06*Math.sin(t*22);G.scale(z,z);txt(G,'VAADA = ❓',0,4,96,'#d2222d')}G.restore()}}
 stc('(Gaddha nahi, pool hai) 😭',540,235,56,'#fff',13);{
  const l=L.find((l,i)=>t>=l.start-.04&&t<(L[i+1]?Math.min(l.end+.22,L[i+1].start-.04):l.end+.35));
  if(l){const px=68,sp=20;G.font=`700 ${px}px ${F}`;const rows=[[]];let w=0;const cur=l.words.reduce((a,x,i)=>t>=x.t-.02?i:a,0);l.words.forEach((x,i)=>{const m=G.measureText(x.w).width;if(w+m>860&&rows.at(-1).length){rows.push([]);w=0}rows.at(-1).push([x.w,m,i]);w+=m+sp});
   const pop=.9+.1*back(l.start-.04,l.start+.14,t);G.save();G.translate(540,1440);G.scale(pop,pop);rows.forEach((r,ri)=>{let x=-(r.reduce((a,b)=>a+b[1]+sp,-sp))/2;const y=(ri-(rows.length-1)/2)*88;for(const[w,m,i]of r){st(w,x,y,px,i===cur?'#ffd62e':'#fff',16);x+=m+sp}});G.restore()}}
 if(t>OUT){const k=back(OUT,OUT+.4,t);G.save();G.translate(540,1440);G.scale(k,k);rr(G,-440,-105,880,210,50,'#ffd62e');txt(G,'Tumhare yahan bhi hai',0,-38,60,'#1a1512');txt(G,'aisa pool? 😂',0,42,60,'#1a1512');G.restore()}
}
window.dur=TOTAL;window.cues=cues;
window.frame=t=>{pose(t);R.render(S,C);G.drawImage(R.domElement,0,0,W,H);overlay(t);return out.toDataURL('image/jpeg',.94)};
document.fonts.load('700 40px Mont').then(()=>{window.ready=1});
