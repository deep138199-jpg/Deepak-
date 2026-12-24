// Shared 3D cartoon kit: renderer, toon-ish characters, captions, timeline. Every frame is a pure function of t.
import * as THREE from 'three';
import TL from 'timeline';
export {THREE};
export const W=1080,H=1920;
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
export const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(52,W/H,.3,300);
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
export const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
export const back=(a,b,x)=>{const t=clamp((x-a)/(b-a))-1;return 1+2.7*t*t*t+1.7*t*t};
let seed=11;export const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
export const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...o});
export const mesh=(g,m,x=0,y=0,z=0,p=S)=>{const o=new THREE.Mesh(g,typeof m==='object'?m:mat(m));o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
// large slabs are subdivided: the software rasteriser can misdraw a huge triangle that crosses the near plane
const seg=v=>v>5?Math.min(24,Math.ceil(v/1.5)):1;
export const box=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d,seg(w),seg(h),seg(d)),m,x,y,z,p);
export const sph=(r,m,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,28,20),m,x,y,z,p);
export const cyl=(a,b,h,m,x,y,z,p)=>mesh(new THREE.CylinderGeometry(a,b,h,28),m,x,y,z,p);
export const cap=(r,l,m,x,y,z,p)=>mesh(new THREE.CapsuleGeometry(r,l,6,16),m,x,y,z,p);
export const tor=(r,t,m,x,y,z,p)=>mesh(new THREE.TorusGeometry(r,t,12,36),m,x,y,z,p);
export const group=(p=S,x=0,y=0,z=0)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
export const F='Mont, "Noto Color Emoji", sans-serif';
export const txt=(g,s,x,y,px,col,al='center')=>{g.font=`700 ${px}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)};
export const rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
export function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t}
export function live(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return{g:c.getContext('2d'),t,w,h}}
export const screen=(w,h,t,x,y,z,p)=>{const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}),x,y,z,p);m.castShadow=m.receiveShadow=false;return m};
export const sign=(w,h,a,b,bg,fg,x,y,z,p,o={})=>{const g=group(p,x,y,z);box(w+.12,h+.12,.08,o.frame||0xf2d9a0,0,0,-.05,g);const k=1200,q=Math.round(k*h/w);const m=mesh(new THREE.PlaneGeometry(w,h),mat(0xffffff,{map:tex(k,q,(c,W2,H2)=>{c.fillStyle=bg;c.fillRect(0,0,W2,H2);const fit=(s,y,px,col)=>{c.font=`700 ${px}px ${F}`;const m=c.measureText(s).width;txt(c,s,W2/2,y,Math.min(px,px*W2*.9/m),col)};if(b){fit(a,H2*.34,H2*.34,fg);fit(b,H2*.72,H2*.24,'#ffd34d')}else fit(a,H2*.53,H2*.55,fg)}),...(o.glow?{emissive:0xffffff,emissiveIntensity:.35}:{})}),0,0,0,g);return g};
export const grad=(...st)=>tex(16,512,(g,w,h)=>{const l=g.createLinearGradient(0,0,0,h);st.forEach(([p,c])=>l.addColorStop(p,c));g.fillStyle=l;g.fillRect(0,0,w,h)});
// lights
const hemi=new THREE.HemisphereLight(0xffffff,0x7a6a78,1.4);S.add(hemi);
const key=new THREE.DirectionalLight(0xffffff,3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-11,right:11,top:12,bottom:-11,near:1,far:60});key.shadow.bias=-.0006;key.shadow.normalBias=.03;S.add(key,key.target);
export const spot=new THREE.PointLight(0xffffff,0,20);S.add(spot);
export function light({h=1.4,hc=0xfff1de,hg=0x8a7480,k=2.8,kc=0xffe2b8,p=[-6,11,8],at=[0,0,0]}={}){hemi.intensity=h;hemi.color.set(hc);hemi.groundColor.set(hg);key.intensity=k;key.color.set(kc);key.position.set(at[0]+p[0],at[1]+p[1],at[2]+p[2]);key.target.position.set(...at);spot.intensity=0}
export const cam=(p,l,f=50)=>{C.position.set(...p);C.fov=f;C.updateProjectionMatrix();C.lookAt(...l)};
export const mix3=(a,b,k)=>a.map((v,i)=>lerp(v,b[i],k));
// characters
const eyeM=mat(0xffffff,{emissive:0xffffff,emissiveIntensity:0}),pupM=new THREE.MeshBasicMaterial({color:0x120d0b});
export const eyeGlow=v=>{eyeM.emissiveIntensity=v};
const people=[];
export function person(o){const g=group(),b=group(g),sk=mat(o.skin||0xb97a4e),top=mat(o.top),pa=mat(o.pants||0x2d3550),hair=mat(o.hair||0x1b1412);
 const legs=[-1,1].map(s=>{const l=group(b,s*.17,.72,0);cap(.12,.42,pa,0,-.32,0,l);const f=sph(.14,o.shoe||0x3a2a22,0,-.64,.07,l);f.scale.set(1,.6,1.5);return l});
 if(o.kurta)cyl(.3,.44,.95,top,0,1,0,b);else cap(.31,.42,top,0,1.08,0,b);
 if(o.belly)sph(.4,top,0,1.02,.1,b);
 if(o.vest){const v=cyl(.33,.41,.62,o.vest,0,1.12,-.02,b);v.scale.set(1.05,1,1.02)}
 if(o.dupatta){const d=tor(.33,.075,o.dupatta,0,1.38,.02,b);d.rotation.x=1.35;const e=box(.16,.8,.05,o.dupatta,.2,1,.4,b);e.rotation.z=.12;e.rotation.x=-.1}
 if(o.badge){box(.16,.1,.03,0xffd34d,.15,1.3,.32,b);const bl=cyl(.37,.37,.09,0x2a1a10,0,.78,0,b)}
 const arms=[-1,1].map(s=>{const a=group(b,s*.35,1.42,0);cap(.1,.42,top,0,-.27,0,a);sph(.12,sk,0,-.6,0,a);const hand=group(a,0,-.68,0);a.userData.hand=hand;return a});
 const h=group(b,0,1.98,0),hd=sph(.46,sk,0,0,0,h);hd.scale.set(1,1.02,.95);sph(.1,sk,0,-.04,.46,h);for(const s of[-1,1])sph(.11,sk,s*.46,-.02,0,h);
 const eyes=[-1,1].map(s=>{const e=group(h,s*.17,.08,.38);const w=sph(.115,eyeM,0,0,0,e);w.scale.z=.6;const pu=sph(.055,pupM,0,0,.065,e);e.userData.p=pu;return e});
 const brows=[-1,1].map(s=>box(.2,.045,.05,hair,s*.17,.27,.42,h));
 const mouth=sph(.13,0x5a1518,0,-.23,.4,h),teeth=box(.15,.035,.03,0xffffff,0,-.195,.45,h);
 if(o.mus)for(const s of[-1,1]){const m=cap(.045,.14,hair,s*.1,-.145,.45,h);m.rotation.z=s*1.25}
 if(o.specs){for(const s of[-1,1])tor(.14,.018,0x2a1a10,s*.17,.08,.47,h);box(.08,.02,.02,0x2a1a10,0,.09,.49,h)}
 const beard=group(h);{const wm=mat(0xf5f2ea);const a=mesh(new THREE.ConeGeometry(.3,.95,20),wm,0,-.62,.24,beard);a.rotation.x=Math.PI-.12;for(const s of[-1,1]){const m=cap(.05,.16,wm,s*.1,-.14,.46,beard);m.rotation.z=s*1.25;const q=box(.21,.055,.06,wm,s*.17,.29,.43,beard)}mesh(new THREE.SphereGeometry(.5,30,18,0,6.29,0,1.3),wm,0,.05,-.05,beard)}beard.visible=false;
 let hat;const dome=(r,m,a)=>mesh(new THREE.SphereGeometry(r,30,18,0,6.29,0,a),m,0,.05,-.05,h);
 if(o.cap==='topi'){hat=cyl(.4,.47,.26,0xfffdf5,0,.38,-.03,h);hat.scale.z=.85}
 else if(o.cap==='bald'){hat=group(h);for(const s of[-1,1])sph(.15,hair,s*.4,.12,-.12,hat);const q=cyl(.47,.47,.22,hair,0,.02,-.06,hat);q.scale.set(1,1,.93)}
 else if(o.cap==='guard'){hat=group(h);dome(.49,0x23406e,1.2);const q=cyl(.55,.48,.16,0x23406e,0,.42,-.03,hat);const v=cyl(.3,.3,.04,0x14141a,0,.33,.34,hat);v.scale.z=.8;sph(.07,0xffd34d,0,.43,.5,hat)}
 else if(o.cap==='pagdi'){hat=group(h);const m=mat(o.capc||0xd42a4a);for(let i=0;i<4;i++){const q=tor(.43-i*.07,.12,m,0,.3+i*.1,-.04,hat);q.rotation.x=1.45+(i%2?.18:-.18)}sph(.32,m,0,.5,-.04,hat);sph(.07,0xffd34d,0,.45,.45,hat);const f=mesh(new THREE.ConeGeometry(.07,.35,10),0xffe28a,0,.75,.38,hat);if(o.sehra)for(let i=-4;i<=4;i++)if(Math.abs(i)>1)for(let k=0;k<6;k++)sph(.035,k%2?0xffb52e:0xfff2c0,i*.085,.2-k*.1,.5-Math.abs(i)*.03,hat)}
 else{hat=dome(.49,hair,1.25);if(o.bun)sph(.2,hair,0,.3,-.45,h)}
 const p={g,b,h,arms,legs,eyes,brows,mouth,teeth,beard,hat,o,id:people.length};people.push(p);return p}
const T={t:0};
export function resetPeople(t){T.t=t;eyeGlow(0);for(const p of people){p.g.visible=false;p.g.rotation.set(0,0,0);p.g.scale.setScalar(1);p.b.position.set(0,0,0);p.b.rotation.set(0,0,0);p.h.rotation.set(0,0,0);p.arms.forEach((a,i)=>a.rotation.set(0,0,(i?1:-1)*.25));p.legs.forEach(l=>l.rotation.set(0,0,0));p.beard.visible=false;look(p,0,0);brow(p,.1);mouth(p,.05);const k=((t+p.id*.7)%2.9)<.12?.12:1;p.eyes.forEach(e=>e.scale.set(1,k,1))}}
export const put=(p,x,y,z,ry=0)=>{p.g.visible=true;p.g.position.set(x,y,z);p.g.rotation.y=ry;return p};
export const mouth=(p,v)=>{p.mouth.scale.set(1,.25+v*.95,.35);p.mouth.position.y=-.23-v*.05;p.teeth.visible=v>.15};
export const talk=(p,v=.75)=>mouth(p,Math.abs(Math.sin(T.t*13))*v);
export const brow=(p,a,y=.27)=>p.brows.forEach((b,i)=>{b.rotation.z=(i?-1:1)*a;b.position.y=y}); // + = worried, - = angry
export const look=(p,x,y)=>p.eyes.forEach(e=>e.userData.p.position.set(x*.05,y*.05,.065));
export const wide=(p,k=1.35)=>p.eyes.forEach(e=>e.scale.setScalar(k));
export const shut=p=>p.eyes.forEach(e=>e.scale.set(1,.1,1));
export const arm=(p,i,rx,out=.25)=>p.arms[i].rotation.set(rx,0,(i?1:-1)*out); // out: 0 down .. 2.6 up; rx -1.5 forward
export const armsUp=(p,sp=14,a=2.5)=>[0,1].forEach(i=>arm(p,i,0,a+Math.sin(T.t*sp+p.id)*.3));
export const sit=p=>p.legs.forEach((l,i)=>l.rotation.set(-1.5,0,(i?1:-1)*.12));
export const walk=(p,sp=12,a=.65)=>{p.legs.forEach((l,i)=>l.rotation.x=Math.sin(T.t*sp+i*3.14+p.id)*a);p.b.position.y=Math.abs(Math.cos(T.t*sp+p.id))*.05*a*2};
export const dance=(p,o=p.id*1.3)=>{p.legs.forEach((l,i)=>l.rotation.x=Math.sin(T.t*8+i*3.1+o)*.45);armsUp(p,16);p.b.rotation.z=Math.sin(T.t*8+o)*.12;p.b.position.y=Math.abs(Math.sin(T.t*8+o))*.22;mouth(p,.9)};
// particles
const conf=[...Array(90)].map((_,i)=>{const m=mesh(new THREE.PlaneGeometry(.12,.18),new THREE.MeshBasicMaterial({color:[0xff4d6d,0xffd23c,0x3ddc97,0x4dabf7,0xffffff][i%5],side:2}));m.castShadow=false;m.userData={a:rnd()*6.28,v:1+rnd()*2.4,u:4+rnd()*3.5,s:rnd()*9,x:(rnd()<.5?-1:1)*2.2};return m});
export const confetti=(c,z=0,k=1)=>{if(c<0)return;conf.forEach(m=>{const d=m.userData;m.visible=true;m.position.set(d.x*k+Math.cos(d.a)*d.v*c*.8,Math.max(.03,1+d.u*c-3.1*c*c),z+Math.sin(d.a)*d.v*c*.7);m.rotation.set(d.s+c*8,d.s*2+c*6,c*5)})};
const puffs=[...Array(24)].map(()=>{const m=sph(.2,mat(0xffffff,{transparent:true,roughness:1}),0,0,0);m.castShadow=false;m.userData={a:rnd()*6.28,r:rnd(),o:rnd()};return m});
export const smoke=(x,y,z,c=0x55555c,k=1)=>puffs.forEach(m=>{const d=m.userData,q=(T.t*.6+d.o)%1;m.visible=true;m.material.color.set(c);m.material.opacity=(1-q)*.7;m.scale.setScalar(k*(.5+q*1.6));m.position.set(x+Math.sin(d.a+q*2)*.25*k*(1+q),y+q*1.6*k,z+Math.cos(d.a)*.2*k)});
// timeline + overlay
export const L=TL.lines,A={},Z={},order=[];L.forEach(l=>{if(!(l.scene in A)){A[l.scene]=l.start;order.push(l.scene)}Z[l.scene]=l.end});
export const wt=(ln,w)=>L[ln].words[w].t;
const PRE=.12,TOTAL=TL.duration,OUT=L.at(-1).end+.35;
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.appendChild(out);const G=out.getContext('2d');
const st=(s,x,y,px,col,lw)=>{G.font=`700 ${px}px ${F}`;G.textAlign='left';G.textBaseline='middle';G.lineJoin='round';G.lineWidth=lw;G.strokeStyle='#0b0b0e';G.strokeText(s,x,y);G.fillStyle=col;G.fillText(s,x,y)};
export const stc=(s,x,y,px,col='#fff',lw=13)=>{G.font=`700 ${px}px ${F}`;st(s,x-G.measureText(s).width/2,y,px,col,lw)};
export const bubble=(t0,t,lines,y=460,col='#1a1512',tail=1)=>{if(t<t0)return;const k=back(t0,t0+.35,t);G.save();G.translate(540,y);G.scale(k,k);G.fillStyle='#fffdf6';G.strokeStyle='#1a1512';G.lineWidth=8;G.beginPath();G.roundRect(-400,-125,800,250,120);G.fill();G.stroke();for(const[x,yy,r]of[[170,165,30],[125,220,18]]){G.beginPath();G.arc(x*tail,yy,r,0,7);G.fill();G.stroke()}txt(G,lines,0,4,70,col);G.restore()};
export const stamp=(t0,t,s,y=470,bg='#d2222d',fg='#fff',rot=-.05)=>{if(t<t0)return;const k=back(t0,t0+.3,t);G.save();G.translate(540,y);G.rotate(rot);G.scale(k,k);G.font=`700 78px ${F}`;const w=G.measureText(s).width+90;{const f=Math.min(1,960/w);G.scale(f,f)}rr(G,-w/2,-75,w,150,34,bg);txt(G,s,0,4,78,fg);G.restore()};
export function run({hook,outro,pose,overlay,sfx=[]}){
 const whoosh=order.slice(1).map(s=>['kit/whoosh',A[s]-.18,.3]);
 window.cues=[...whoosh,...sfx,['kit/pop',OUT,.8]];window.dur=TOTAL;
 window.frame=t=>{let s=order[0];for(const k of order)if(t>=A[k]-PRE)s=k;const n=order[order.indexOf(s)+1],D=(n?A[n]:TOTAL)-A[s],u=t-A[s]+PRE,q=clamp(u/D);
  resetPeople(t);conf.forEach(m=>m.visible=false);puffs.forEach(m=>m.visible=false);light();pose({t,s,u,q,D});people.forEach(p=>p.brows.forEach(b=>b.visible=!p.beard.visible));R.render(S,C);G.drawImage(R.domElement,0,0,W,H);
  overlay?.({t,s,u,q});G.font=`700 54px ${F}`;{const w=G.measureText(hook).width+70;rr(G,540-w/2,190,w,92,46,'rgba(10,10,16,.62)')}stc(hook,540,237,54,'#fff',8);
  const l=L.find((l,i)=>t>=l.start-.04&&t<(L[i+1]?Math.min(l.end+.22,L[i+1].start-.04):l.end+.3));
  if(l){const px=68,sp=20;G.font=`700 ${px}px ${F}`;const rows=[[]];let w=0;const cur=l.words.reduce((a,x,i)=>t>=x.t-.02?i:a,0);l.words.forEach((x,i)=>{const m=G.measureText(x.w).width;if(w+m>860&&rows.at(-1).length){rows.push([]);w=0}rows.at(-1).push([x.w,m,i]);w+=m+sp});
   const pop=.9+.1*back(l.start-.04,l.start+.14,t);G.save();G.translate(540,1440);G.scale(pop,pop);rows.forEach((r,ri)=>{let x=-(r.reduce((a,b)=>a+b[1]+sp,-sp))/2;const y=(ri-(rows.length-1)/2)*88;for(const[w,m,i]of r){st(w,x,y,px,i===cur?'#ffd62e':'#fff',16);x+=m+sp}});G.restore()}
  if(t>OUT){const k=back(OUT,OUT+.4,t);G.save();G.translate(540,1440);G.scale(k,k);rr(G,-450,-105,900,210,50,'#ffd62e');txt(G,outro[0],0,-38,58,'#1a1512');txt(G,outro[1],0,42,58,'#1a1512');G.restore()}
  return out.toDataURL('image/jpeg',.94)};
 document.fonts.load(`700 40px Mont`).then(()=>{window.ready=1})}
