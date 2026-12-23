import {THREE,S,A,L,wt,box,sph,cyl,cap,tor,mesh,mat,group,sign,screen,live,tex,txt,rr,grad,light,spot,cam,mix3,lerp,ss,back,clamp,person,put,mouth,talk,brow,look,wide,shut,arm,armsUp,sit,walk,dance,eyeGlow,confetti,smoke,bubble,stamp,run,rnd} from './lib.js';
S.background=grad([0,'#20264a'],[1,'#3a2f55']);
// living room
const room=group();box(9,.2,11,0x9a5a3a,0,-.1,0,room);const front=group(room);box(9,6,.2,0xe9b872,0,3,-4,front);box(9,.7,.24,0xb5573c,0,.35,-3.98,front);box(2.9,.7,.9,0x7a4428,0,.35,-3.2,front);for(const s of[-1,1])box(.2,6,11,0xdba05f,s*4.4,3,0,room);const back2=group(room);box(9,6,.2,0x7fb0a4,0,3,5.2,back2);
const rug=cyl(2.9,2.9,.04,0xb8324a,0,.03,.6,room);cyl(2.4,2.4,.05,0xf0c265,0,.035,.6,room);cyl(2.1,2.1,.06,0x2c7a7b,0,.04,.6,room);
const tv=live(960,560),TVg=group(front,0,1.95,-3.2);box(3.5,2.1,.18,0x15151b,0,0,0,TVg);screen(3.3,1.92,tv.t,0,0,.1,TVg);for(const s of[-1,1]){const a=cyl(.03,.03,1,0x888890,s*.35,1.45,0,TVg);a.rotation.z=-s*.5}
const fr=(x,y,z,c,ry=0,par=front)=>{const g=group(par,x,y,z);g.rotation.y=ry;box(1,1.2,.08,0x6b3a1e,0,0,0,g);box(.82,1.02,.1,c,0,0,0,g);sph(.2,0xb97a4e,0,.12,.04,g).scale.z=.3;return g};
fr(-3,3.9,-3.85,0xcfe3d8);fr(3,3.9,-3.85,0xe8cfd8);fr(-2.9,3.6,5.05,0xf0dca8,Math.PI,back2);
const win=group(back2,1.9,3.5,5.08);win.rotation.y=Math.PI;box(1.9,1.9,.08,0xf6ead4,0,0,0,win);const winL=mesh(new THREE.PlaneGeometry(1.65,1.65),new THREE.MeshBasicMaterial({map:tex(256,256,(g)=>{g.fillStyle='#151b3d';g.fillRect(0,0,256,256);g.fillStyle='#0c1026';for(let i=0;i<5;i++)g.fillRect(i*54,110+i%3*30,46,200);g.fillStyle='#ffe9a8';g.beginPath();g.arc(190,55,24,0,7);g.fill()})}),0,0,.05,win);
const bulb=sph(.2,mat(0xfff2c0,{emissive:0xffd98a,emissiveIntensity:2}),2.6,4.6,-1,room);cyl(.02,.02,1.4,0x333333,2.6,5.4,-1,room);
const fan=group(room,0,4.7,.6);cyl(.16,.2,.25,0xe9e2d0,0,0,0,fan);cyl(.03,.03,1.5,0xe9e2d0,0,.8,0,fan);for(let i=0;i<3;i++){const b=group(fan);b.rotation.y=i*2.094;box(1.6,.03,.3,0xe9e2d0,.95,0,0,b)}
const sofa=group(room,0,0,1.9);box(4.4,.55,1.1,0x2f6f9a,0,.32,0,sofa);box(4.4,1,.3,0x2a6289,0,.95,.6,sofa);for(const s of[-1,1])box(.35,.9,1.2,0x2a6289,s*2.2,.5,0,sofa);
// power house
const pg=group();box(10,.2,10,0x6d7480,0,-.1,0,pg);box(10,6.5,.2,0x8fa39a,0,3.2,-3,pg);box(10,1.6,.24,0x53706a,0,.8,-2.98,pg);for(const s of[-1,1])box(.2,6.5,10,0x7f948b,s*4.4,3.2,0,pg);
const bs=sign(3.6,.85,'BIJLI GHAR','Mohalla No. 5','#c0392b','#fff',0,4.35,-2.8,pg);
const panel=group(pg,1.55,2,-2.75);box(2.3,2.9,.3,0x4b5563,0,0,0,panel);const leds=[...Array(9)].map((_,i)=>sph(.1,mat(0x2ee06a,{emissive:0x2ee06a,emissiveIntensity:1.4}),-.7+i%3*.7,1-(i/3|0)*.42,.18,panel));box(.35,1.2,.06,0x1b1f27,0,-.75,.17,panel);
const lever=group(panel,0,-.75,.2);cyl(.06,.06,.95,0xc9ced6,0,.45,.12,lever);sph(.19,mat(0xe5243b,{roughness:.3}),0,.98,.12,lever);
const cw=group(pg,-2,2.85,-2.85);box(1.9,1.7,.1,0xf0e6d0,0,0,0,cw);const city=on=>tex(256,230,(g)=>{g.fillStyle=on?'#2a3270':'#0b0d1c';g.fillRect(0,0,256,230);for(let i=0;i<6;i++){g.fillStyle=on?'#1b2047':'#05060d';const h=90+(i*37)%80;g.fillRect(i*43,230-h,38,h);if(on){g.fillStyle='#ffd872';for(let y=0;y<4;y++)for(let x=0;x<2;x++)g.fillRect(i*43+7+x*15,240-h+y*22,8,11)}}});const cOn=city(1),cOff=city(0);const cityM=new THREE.MeshBasicMaterial({map:cOn});mesh(new THREE.PlaneGeometry(1.65,1.45),cityM,0,0,.06,cw);
const old=group(pg,-2,0,-1.9);box(1.4,.8,.8,0x7a4428,0,.4,0,old);const crt=group(old,0,1.25,0);crt.rotation.z=.07;box(1.3,1,.7,0x8a5a34,0,0,0,crt);mesh(new THREE.PlaneGeometry(.95,.75),mat(0xffffff,{map:tex(256,200,g=>{g.fillStyle='#23262b';g.fillRect(0,0,256,200);g.strokeStyle='#dfe6ea';g.lineWidth=4;for(let i=0;i<9;i++){g.beginPath();g.moveTo(120,95);let a=i*.7,x=120,y=95;for(let k=0;k<3;k++){x+=Math.cos(a)*45;y+=Math.sin(a)*45;a+=(i%2?.4:-.4);g.lineTo(x,y)}g.stroke()}})}),-.1,0,.36,crt);
const gift=group(pg);box(2.3,1.45,.2,0x15151b,0,0,0,gift);const gs=screen(2.12,1.27,tv.t,0,0,.11,gift);box(.16,1.5,.26,0xe5243b,0,0,0,gift);box(2.35,.16,.26,0xe5243b,0,.0,0,gift);for(const s of[-1,1])tor(.2,.07,0xff5a6a,s*.2,.85,.05,gift);
// cast
const papa=person({top:0xf4efe2,kurta:1,belly:1,mus:1,pants:0xe8e2d2,skin:0xb06f45}),mummy=person({top:0xc2377a,kurta:1,bun:1,dupatta:0xffc23c,pants:0x7a2350}),beta=person({top:0x2b8fd8,skin:0xc08458}),dadi=person({top:0xe8e8f2,kurta:1,bun:1,hair:0xe6e2da,specs:1,dupatta:0xc9b8e8});
const sharma=person({top:0x9fb4c8,belly:1,mus:1,specs:1,cap:'bald',pants:0x4a4038,skin:0xb97a4e});
const fam=[[papa,-1.5],[mummy,-.5],[dadi,.5],[beta,1.5]];
function drawTV(t,mode){const{g,w,h}=tv;if(mode==='off'){g.fillStyle='#08080c';g.fillRect(0,0,w,h)}else if(mode==='ad'){const l=g.createLinearGradient(0,0,w,h);l.addColorStop(0,'#ff7ac0');l.addColorStop(1,'#ffd23c');g.fillStyle=l;g.fillRect(0,0,w,h);txt(g,'AD BREAK',w/2,190,130,'#fff');txt(g,'Chamak Sabun 50% OFF',w/2,380,66,'#4a1040')}
 else{g.fillStyle='#7cc4ee';g.fillRect(0,0,w,170);for(let i=0;i<120;i++){g.fillStyle=['#e5533d','#f7c948','#fff','#3d7de5'][i%4];g.fillRect((i*53)%w,95+(i*29)%70,12,12)}g.fillStyle='#3da24a';g.fillRect(0,165,w,h);g.fillStyle='#d9b77a';g.beginPath();g.moveTo(400,190);g.lineTo(560,190);g.lineTo(680,500);g.lineTo(280,500);g.fill();
  const man=(x,y,k,c,sw)=>{g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=c;g.fillRect(-18,-60,36,60);g.fillRect(-16,0,13,42);g.fillRect(3,0,13,42);g.fillStyle='#b97a4e';g.beginPath();g.arc(0,-80,20,0,7);g.fill();g.save();g.translate(14,-35);g.rotate(sw);g.fillStyle='#f0d9a0';g.fillRect(0,-8,75,16);g.restore();g.restore()};
  const c=(t%1.9)/1.9;man(480,250,.9,'#ffce3a',c<.5?-2+c*2:-.6);man(470,440,1.5,'#2b5fd8',c>.6?-1.6:1);const y=c<.6?lerp(235,420,c/.6):lerp(420,60,(c-.6)/.4),x=c<.6?490:lerp(490,850,(c-.6)/.4);g.fillStyle='#fff';g.beginPath();g.arc(x,y,c<.6?8+c*8:14,0,7);g.fill();
  rr(g,30,h-86,w-60,70,16,'#101a3a');txt(g,'MOHALLA XI  187/6',60,h-50,40,'#fff','left');txt(g,'1 BALL  6 RUN',w-60,h-50,40,'#ffd23c','right')}tv.t.needsUpdate=true}
const GUL=wt(4,2)+.05,PULL=wt(8,2),ADCUT=wt(12,2)+.1;
const family=(t,f)=>fam.forEach(([p,x],i)=>{put(p,x,-.12,1.75,Math.PI);sit(p);f?.(p,i)});
run({hook:'(Last over aur bijli) 😭',outro:['Tumhare yahan bhi','aisa hota hai? 😂'],
sfx:[['impact/fs-222517-dramatic-hit',GUL,.6],['kit/pop',A.ghar+1.55,.6],['kit/click',PULL,1],['kit/impact',PULL+.05,.8],['ding/kenney-interface-confirmation-002',A.gift+.9,.7],['ding/kenney-interface-confirmation-001',A.end+.1,.6],['kit/click',ADCUT,1],['kit/impact',ADCUT,.6]],
pose({t,s,u,q}){const inRoom=['room','tense','dark','end','ads'].includes(s);room.visible=inRoom;pg.visible=!inRoom;const dark=s==='dark'&&t>GUL||s==='ads'&&t>ADCUT;
 drawTV(t,dark?'off':s==='ads'?'ad':'match');bulb.material.emissiveIntensity=dark?0:2;bulb.material.color.set(dark?0x55524a:0xfff2c0);fan.rotation.y=dark?1:t*9;back2.visible=!(s==='room'||s==='ads'&&!dark);front.visible=!back2.visible;sofa.rotation.y=0;cityM.map=cOn;gift.visible=false;lever.rotation.x=0;leds.forEach(l=>l.material.emissiveIntensity=1.4);old.visible=true;
 bs.visible=s!=='lever';TVg.visible=true;
 if(s==='room'){light({h:1.5,k:2.2,p:[4,9,7]});spot.position.set(0,2.4,-1.4);spot.color.set(0x8fd0ff);spot.intensity=9;family(t,(p,i)=>{p.b.position.y=Math.abs(Math.sin(t*5+i))*.05;p.h.rotation.y=Math.sin(t*1.5+i*2)*.5;if(i===3)armsUp(p,10,2.4)});cam(mix3([1.4,4.3,9.6],[0,3.5,7.4],ss(0,1,q)),[0,1.75,-2.4],50)}
 if(s==='tense'||s==='dark'){TVg.visible=false;light(dark?{h:.13,hc:0x7c8cff,k:.1,kc:0x8fa0ff,p:[3,8,-6]}:{h:1.1,k:1.8,p:[3,9,-7]});spot.position.set(0,2,-1.6);spot.color.set(0x8fd0ff);spot.intensity=dark?0:16+Math.sin(t*17)*4;eyeGlow(dark?1:0);
  family(t,(p,i)=>{p.b.rotation.x=.16;wide(p,dark?1.3:1.25);if(dark){const b=((t*1.1+i*.33)%1.3)<.13;if(b&&t>GUL+.35)shut(p);mouth(p,.02);look(p,Math.sin(t*4+i*2),0);brow(p,-.25)}else{brow(p,.4,.33);arm(p,0,-2.2,-.35);arm(p,1,-2.2,-.35);p.b.position.x=Math.sin(t*22+i)*.012;mouth(p,.25)}});
  cam(mix3([0,2.4,-6.4],[0,1.9,-4.6],s==='dark'?.8+q*.2:q*.8),[0,1.45,1.8],54);}
 if(s==='ghar'||s==='lever'){light({h:1.35,hc:0xeaf6ff,k:2.6});const lv=s==='lever';
  if(!lv){put(sharma,-.7,0,-1.1,-.5);brow(sharma,.45,.3);mouth(sharma,.12);sharma.h.rotation.set(.2,-.35,Math.sin(t*3)*.08);arm(sharma,1,0,2.7+Math.sin(t*11)*.08);arm(sharma,0,-1.3,.2);smoke(-2,1.9,-1.8,0x5a5a62,.8);crt.position.x=Math.sin(t*30)*.012;cam(mix3([-.2,2.7,6.6],[-.8,2.3,4.6],ss(0,1,q)),[-.75,2.1,-1.6],50)}
  else{const k=ss(PULL-.12,PULL+.1,t);put(sharma,.75,0,-1.55,lerp(.1,.35,k));lever.rotation.x=lerp(0,2.3,k);arm(sharma,1,lerp(-2.5,-1.0,k),.45);if(k<.5){brow(sharma,-.3);talk(sharma,.5);look(sharma,1,.3)}else{brow(sharma,-.55,.33);mouth(sharma,1);sharma.h.rotation.set(-.25,-.2,Math.sin(t*20)*.05);cityM.map=cOff;leds.forEach(l=>l.material.emissiveIntensity=0);light({h:.7,hc:0xffc0b0,k:2.2,kc:0xff8a7a,p:[3,4,8]})}
   const j=t>PULL?Math.exp(-(t-PULL)*5)*.12:0;cam([lerp(.6,.35,q)+Math.sin(t*60)*j,2.2+Math.cos(t*50)*j,lerp(4.6,3.5,q)],[.45,2,-2],50)}}
 if(s==='gift'){light({h:1.5,k:2.8});old.visible=false;const k=ss(0,1.1,u);gift.visible=true;gift.position.set(lerp(-4.6,-.75,k),1+Math.abs(Math.sin(t*9))*.05*(1-k),-.1);
  put(papa,gift.position.x-1.0,0,-.5,lerp(1.3,.3,k));put(beta,gift.position.x+.65,0,-.75,lerp(1.3,.2,k));put(mummy,gift.position.x-.35,0,-1.1,.2);for(const p of[papa,beta,mummy]){k<1?walk(p):p.b.position.y=Math.abs(Math.sin(t*9+p.id))*.12;mouth(p,.7);arm(p,0,-1.3,.2);arm(p,1,-1.3,.2)}
  put(sharma,1.6,0,-.9,-.35);if(u>.9){dance(sharma);brow(sharma,.2,.33);confetti(u-.95,-.5,.9)}else{wide(sharma);mouth(sharma,.6)}
  cam(mix3([.2,2.8,8.2],[.1,2.5,7.2],q),[.05,1.95,-1],50)}
 if(s==='end'){light({h:1.5,k:2.4,p:[3,9,-7]});TVg.visible=false;spot.position.set(0,2,-1.6);spot.color.set(0x8fd0ff);spot.intensity=10;fam.forEach(([p,x],i)=>{put(p,x,0,.7+(i%2)*.4,Math.PI);dance(p)});confetti(u,.4,.9);cam(mix3([0,2.7,-7.6],[0,2.3,-6.4],q),[0,1.7,1.2],54)}
 if(s==='ads'){if(!dark){light({h:1.4,k:2.2,p:[4,9,7]});family(t,(p,i)=>{});cam([0,3.5,7.2],[0,1.75,-2.6],50)}
  else{TVg.visible=false;light({h:.2,hc:0x7c8cff,k:.15,p:[3,8,-6]});eyeGlow(1);family(t,(p,i)=>{p.b.rotation.x=.1;wide(p,1.15);armsUp(p,9,2.3);p.b.position.y=Math.abs(Math.sin(t*7+i))*.14;mouth(p,.9);p.h.rotation.z=Math.sin(t*4+i)*.12});cam([0,2,-5],[0,1.45,1.8],54)}}
},
overlay({t,s}){if(s==='ghar')bubble(A.ghar+1.55,t,'TV kharab 📺💔',470,'#1a1512',-1);if(s==='lever'&&t<PULL)bubble(A.lever+.1,t,'Main nahi? 😤',470);if(s==='lever'&&t>=PULL)stamp(PULL+.05,t,'BATTI GUL!',480);if(s==='ads'&&t>ADCUT)stamp(ADCUT+.1,t,'Ads? Batti gul! 😎',480,'#1f9d55')}});
