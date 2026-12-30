// SLEEP collects at zero energy: the street fades into a side-view fight. Win and Alvin gets a second wind.
// Until he sleeps in a real bed, Sleep comes back bigger every time.
const FOES=[{n:'SLEEP',hp:85,d:7,w:.85,gap:[.7,1.2],need:3,cast:1.7,tap:4,orb:165},{n:'BIG SLEEP',hp:115,d:9,w:.7,gap:[.55,1],need:4,cast:1.6,tap:5,orb:195},{n:'DEEP SLEEP',hp:145,d:11,w:.6,gap:[.45,.85],need:5,cast:1.6,tap:6,orb:225,dbl:1}];
let duel=null;const fa={};
const fighting=()=>!!duel;
function prepDuel(){const mk_=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return[v,v.getContext('2d')]},I=IMG.yello,[v,g]=mk_(I.width,I.height);g.drawImage(I,0,0);g.globalCompositeOperation='source-in';g.fillStyle='rgb(128,128,66)';g.fillRect(0,0,v.width,v.height);IMG.yello_n=v}
const WD={},word_=(s,c,big)=>{if(!duel)return;duel.wd={c:WD[s+c]||(WD[s+c]=word(s,big?46:30,['#fff',c,c],'#5a1a3a')),t:big?1.5:.85}};
function begin(){const d=duel;Object.assign(d,{mode:'fight',st:'intro',ft:1.5,atk:0,n:0,hs:0,cr:0});Object.assign(fa,{pt:0,pi:0,pf:0,hurt:0,nod:0,duck:0,dt:9,lunge:0,pend:0,hits:0,ht:0,dir:1,back:0,wake:0,shake:0});inp.duck=0;$('toast').className='panel';action(null);view();ui();snd.music('fight');snd.sfx('vr'+d.lv)}
// ---- Alvin's side
const sx_=x=>Math.round(W/2+(x-duel.ox)*(W>420?2.3:1.95)),sg=()=>Math.round(Math.min(HH*.655,HH-104)),sv=(x,h,y=duel.oy)=>[sx_(x),sg()+(y-duel.oy)*1.1-h*2.55];
const fb=(k,x,h)=>{const q=sv(x,h);burst(k,q[0],q[1])},fp=(x,h,n,o)=>{const q=sv(x,h);puff(q[0],q[1],n,o)},ff=(t,x,h,c)=>{const q=sv(x,h);floaty(t,q[0],q[1],c)};
const reach=(x,y)=>Math.abs(duel.x-foot.x)<x&&Math.abs(duel.y-foot.y)<y;
function punch(){if(!fighting()||busy||duel.mode!=='fight'||duel.st==='intro')return;if(fa.nod>0){fa.nod--;fa.shake=.12;snd.sfx('tap');if(fa.nod<=0){fa.wake=.45;word_('AWAKE!','#58e3cb');duel.st='idle';duel.ft=.8}return}
 if(fa.hurt>0||fa.duck||fa.pt>.07)return;fa.pi=(fa.pi+1)%3;fa.up=fa.pi===0;fa.pt=fa.up?.32:.22;fa.pend=.05;fa.lunge=Math.abs(duel.x-foot.x)>62?.13:0}
function land(){const d=duel;if(d.orb&&Math.abs(d.orb.x-foot.x-fa.dir*30)<46&&Math.abs(d.orb.y-foot.y)<34){fb('pop',d.orb.x,40);d.orb=null;d.m=Math.min(100,d.m+25);word_('POPPED!','#ffd267');snd.sfx('p3');d.st='dizzy';d.ft=1.4;return}
 if(!reach(98,38)||d.mode!=='fight'){snd.sfx('step');return}const dz=d.st==='dizzy',sp=d.st==='cast',wu=d.st==='wind'||d.st==='swing';let v=dz?4.6:sp?1.6:wu?.6:d.n++%2?.5:1.6;const guard=v<=.6;if(fa.up)v*=1.7;hitFoe(v,fa.up||dz,guard);if(sp&&--d.need<=0&&duel.mode==='fight'){d.st='dizzy';d.ft=1.5;word_('SPELL BROKEN!','#ffd267');snd.sfx('no')}}
function espresso(){if(!fighting()||busy||duel.mode!=='fight'||duel.m<100||fa.nod>0||fa.hurt>0)return;const d=duel;d.m=0;d.orb=null;d.y=foot.y+1;d.x=foot.x+fa.dir*66;fa.pt=.55;fa.up=1;fa.pend=0;S.en=clamp(S.en+8,0,100);S.buzz=S.min+40;snd.sfx('gulp');word_('ESPRESSO UPPERCUT!','#ffd267');hitFoe(22,1);if(d.mode==='fight'){d.st='dizzy';d.ft=1.5}flash=.25}
function hitFoe(v,big,guard){const d=duel,x=d.x-d_()*9+rnd(-5,5),h=(big?60:50)+d.hv+rnd(-6,6);d.hp-=v;d.m=Math.min(100,d.m+3);fa.hits++;fa.ht=1.2;if(guard){snd.sfx('soft');fp(x,h,4,{c:['#ffd267'],v:60})}else{d.fh=big?.24:.13;d.hs=big?.06:.025;d.x=clamp(d.x+fa.dir*(big?7:2),d.ox-60,d.ox+78);snd.sfx(big?'p3':pick(['p1','p2']));fb(big&&rnd()<.5?'pow':'pop',x,h);fp(x,h,big?14:6,{c:['#ffd267','#fff3d9','#bb95ff'],v:big?150:90,g:200,l:.8})}if(d.hp<=0)beat()}
const d_=()=>fa.dir;
function ouch(v,w){const d=duel;S.en=Math.max(0,S.en-v);fa.hurt=.42;fa.hits=0;fa.back=.12;d.hs=.05;flash=.12;snd.sfx('p3');fb('poof',foot.x,44);ff('-'+v,foot.x,88,'#ff7184');word_(w||pick(['MOONED!','DROWSY!','LIGHTS OUT!']),'#ff83cb')}
// ---- the fight, live on the street
function updateDuel(dt,sx,sy,m){const d=duel,F=d.F,A=foot;d.f+=(1-d.f)*Math.min(1,dt*3);if(d.wd)d.wd.t-=dt;fa.shake-=dt;if(d.hs>0){d.hs-=dt;return}
 const walk=(vx,vy)=>{A.x=clamp(A.x+vx*dt,d.ox-74,d.ox+58);A.y=clamp(A.y+vy*dt,d.oy-9,d.oy+12)};
 fa.pt-=dt;fa.hurt-=dt;fa.wake-=dt;fa.ht-=dt;if(fa.ht<0)fa.hits=0;A.mv=0;
 if(d.mode==='ko'){d.kt+=dt;d.hv*=.9;if(d.kt>.55&&!d.said){d.said=1;snd.sfx('vw')}if(d.kt>2.1)won();return}
 if(d.mode==='lost'){d.kt+=dt;if(d.kt>.5&&!d.said){d.said=1;snd.sfx('vl')}if(d.kt>2)fell();return}
 const duck=!!(inp.duck||inp.keys.k||inp.keys.shift)&&fa.hurt<=0&&fa.nod<=0&&fa.pt<=0;if(duck&&!fa.duck)fa.dt=0;fa.duck=duck;fa.dt+=dt;if(duck&&fa.dt>1.8)S.en-=dt*3;
 if(fa.lunge>0){fa.lunge-=dt;if(Math.abs(d.x-A.x)>58||Math.abs(d.y-A.y)>8)walk(Math.sign(d.x-A.x)*(Math.abs(d.x-A.x)>58?330:0),clamp((d.y-1-A.y)*9,-200,200))}else if(fa.back>0){fa.back-=dt;walk(-fa.dir*120,0)}else if(m&&!duck&&fa.nod<=0&&fa.hurt<=0&&fa.pt<.05){walk(sx*104*m,sy*92*m);A.mv=1}
 if(fa.pend>0&&(fa.pend-=dt*.6)<=0)land();if(d.mode!=='fight')return;
 if(d.st!=='swing')fa.dir=d.x>=A.x?1:-1;d.dir=-fa.dir;d.fh-=dt;d.ft-=dt;d.hv+=((d.st==='swing'&&fa.duck?26:d.st==='dizzy'?-2:3+Math.sin(performance.now()/300)*3)-d.hv)*Math.min(1,dt*14);
 const go=(gap,sp)=>{const tx=A.x+fa.dir*gap,ty=A.y+1,ex=tx-d.x,ey=ty-d.y;d.x=clamp(d.x+clamp(ex*4,-sp,sp)*dt,d.ox-60,d.ox+78);d.y=clamp(d.y+clamp(ey*4,-sp,sp)*dt,d.oy-10,d.oy+13)};
 if(d.st==='intro'){if(d.ft<.7&&!d.bell){d.bell=1;snd.sfx('bell');snd.sfx('vf');word_('FIGHT!','#ff6861',1)}if(d.ft<=0){d.st='idle';d.ft=.7}}
 else if(d.st==='idle'){go(66,95+d.lv*18);d.far=reach(96,30)?0:(d.far||0)+dt;if(d.ft<=0&&(!d.far||d.far>1.8)&&fa.nod<=0){const q=++d.atk;if(d.far||q===3||q>3&&rnd()<.3){d.st='cast';d.ft=F.cast;d.need=F.need;d.far=0;snd.sfx('ring2')}else{d.st='wind';d.ft=F.w*rnd(.9,1.2);d.sw=F.dbl&&rnd()<.5?2:1;snd.sfx('tap')}}}
 else if(d.st==='wind'){go(66,60);if(d.ft<=0){d.st='swing';d.ft=.36;d.hit=0;snd.sfx('swing')}}
 else if(d.st==='swing'){if(!d.hit&&d.ft<.27){d.hit=1;if(!reach(112,34)){word_('MISSED!','#58e3cb');d.res=.9}else if(fa.duck){const P=fa.dt<.32;d.m=Math.min(100,d.m+(P?34:22));word_(P?'PERFECT DUCK!':'DUCKED!',P?'#ffd267':'#58e3cb');d.res=P?1.9:1.35}else{ouch(F.d);d.res=0;d.sw=1}if(S.en<=0)return lose()}
  if(d.ft<=0){if(d.sw>1){d.sw--;d.st='wind';d.ft=.34}else if(d.res){d.st='dizzy';d.ft=d.res}else{d.st='idle';d.ft=rnd(...F.gap)}}}
 else if(d.st==='cast'){go(80,46);if(d.ft<=0){snd.sfx('spell');const a=Math.atan2(A.y-d.y,A.x-d.x);d.orb={x:d.x-fa.dir*42,y:d.y,vx:Math.cos(a)*F.orb,vy:Math.sin(a)*F.orb*.6,t:0};d.st='idle';d.ft=1.6;snd.sfx('whoosh')}}
 else if(d.st==='dizzy'&&d.ft<=0){d.st='idle';d.ft=rnd(...F.gap)*.7}
 const o=d.orb;if(o){o.t+=dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(rnd()<.4)fp(o.x,40,1,{c:['#bb95ff','#fff'],v:24,l:.6});if(Math.abs(o.x-A.x)<20&&Math.abs(o.y-A.y)<20){d.orb=null;ouch(Math.round(F.d*.6),'TAP TO WAKE UP!');fa.nod=F.tap;fa.hurt=0;d.st='idle';d.ft=1.4}else if(o.t>2.2)d.orb=null}
 if(fa.nod>0)S.en-=dt*(3+d.lv);if(S.en<=0)return lose();}
function beat(){const d=duel;d.hp=0;d.mode='ko';d.kt=0;d.said=0;d.orb=null;d.hs=.14;flash=.3;word_('K.O.!','#ffd267',1);snd.sfx('bell');for(let i=0;i<3;i++)fb('pow',d.x-14+i*14,66-i*14);fp(d.x,50,40,{c:['#ffd267','#bb95ff','#fff'],v:210,g:150,l:1.4})}
const WINS=['You knocked out Sleep and stole his coffee. Second wind!','BIG SLEEP is down! You have never felt so alive, or been so close to the opposite.','You beat DEEP SLEEP. Your doctor would like a word. Several words.'];
async function won(){if(duel.end)return;duel.end=1;const d=duel,e=[68,58,50][d.lv];busy++;snd.sfx('win');await fade(1);S.zl=d.lv+1;S.en=e;fameUp(2);S.min+=6;back(d);await fade(0);busy--;floaty(`ENERGY ${e}`,me.x,me.y-70,'#58e3cb');toast(WINS[d.lv]);save()}
function back(d){duel=null;if(d.car){foot.on=0;car.v=0}else{foot.x=d.ox;foot.y=d.oy}view();snd.music(song());ui()}
function lose(){const d=duel;S.en=0;d.mode='lost';d.kt=0;d.said=0;d.orb=null;fa.nod=0;word_('NIGHT NIGHT','#58c8e3',1);snd.sfx('bell')}
function fell(){if(duel.end)return;duel.end=1;const d=duel;S.en=1;collapse('Sleep tucked you in on the sidewalk. You wake up at Bayside Hospital with a juice box and a bill.',()=>back(d))}
async function lastStand(){if(ending||busy||fighting())return;busy++;enc=null;snaps.length=0;snd.sfx('gong');floaty('ZZZ...',me.x,me.y-70,'#58c8e3');if(foot.on&&mode==='drive')await play('yawn',{hold:1});await fade(1);rest_();if(ending){busy--;return}const lv=Math.min(2,S.zl||0),F=FOES[lv],c=!foot.on;if(c){car.v=0;foot.on=1;foot.x=car.x;foot.y=car.y+24}
 duel={lv,F,hp:F.hp,m:0,ox:foot.x,oy:foot.y,x:foot.x+64,y:foot.y+1,dir:-1,hv:0,f:1,car:c,sky:rnd(6.28)};foot.x-=44;S.en=44;begin();await fade(0);busy--;ui();if(!S.flags.duel){S.flags.duel=1;await say('Alvin7','That is SLEEP. He has been after me since the first set of twins. PUNCH him! When the scythe goes up, hold DUCK. If he starts a spell, hit him until it breaks.')}}
// ---- drawing: the supplied 256 px fighters on a painted street
function drawSide(){const d=duel,t=performance.now()/1000,st=d.st,f4=t*6|0,gy=sg(),dk=.72,cxm=W/2,land=W>HH;
 const sk0=[18,20,62],sk1=[58,74,140],sk2=[214,120,150],hz=gy-30;for(let y=0;y<hz;y+=3){const k=y/hz;rect(rgb(k<.6?mix(sk0,sk1,k/.6):mix(sk1,sk2,(k-.6)/.4)),0,y,W,3)}for(let i=0;i<60;i++)if(Math.sin(t*2+i*2.7)>-.5)rect('#fff3d9',hash(i,1)*W,hash(i,2)*hz*.6,2,2);
 const mx=cxm+W*.27,my=Math.max(92,hz*.24);for(let j=-28;j<28;j+=2){const w=Math.sqrt(784-j*j);rect('#fff0b8',mx-w,my+j,w*2,2)}for(let j=-25;j<25;j+=2){const w=Math.sqrt(625-j*j);rect(rgb(mix(sk0,sk1,(my+j-6)/hz/.6)),mx+12-w,my+j-6,w*2,2)}
 const cam_=((foot.x+d.x)/2-d.ox)*1.1,sxo=Math.round(cxm-480-cam_);cx.drawImage(IMG.stage,sxo,gy-272);if(HH>gy+128)rect('#474558',0,gy+126,W,HH);
 ambient('#8a90d0');for(const[x,r,c]of[[300,120,'#ffc070'],[560,120,'#ffc070'],[208,130,'#ffb060'],[416,120,'#ffb060'],[740,150,'#ff9a70'],[905,120,'#ffb060']])lamp(sxo+x+8,gy-88,r,c);lamp(sx_(d.x),gy-120,130,['#9a70ff','#50b0ff','#ff6050'][d.lv]);lamp(sx_(foot.x),gy-80,120,'#ffe0b0');applyLight();
 // poses
 let r=0,c=f4%4,k=0;if(d.mode==='ko'){r=3;c=d.kt<.22?0:d.kt<.45?1:d.kt<.75?2:3}else if(d.mode==='fight'){if(d.fh>0&&st!=='swing'){r=3;c=d.fh>.12?1:0;k=5}else if(st==='wind'){r=1;c=d.ft>.45?0:1}else if(st==='swing'){r=1;c=d.ft>.09?2:3}else if(st==='cast'){r=2;const u=1-d.ft/d.F.cast;c=u<.3?0:u<.62?1:u<.86?2:3}else if(st==='dizzy'){r=3;c=(t*3|0)%2}}
 const lun=st==='swing'&&d.mode==='fight'?(d.ft>.09?34:10):0,bx=Math.min(W-84-d.lv*9,sx_(d.x)+k-lun+(st==='dizzy'?Math.round(Math.sin(t*6)*4):0)),hv=(d.mode==='ko'&&d.kt>.45?0:4+Math.sin(t*3)*5)+(d.hv||0)*2.4,by=gy+(d.y-d.oy)*1.1;
 let ar=0,ac=f4%4;if(d.mode==='ko'){ar=d.kt<.5||(t*3|0)%2?2:0;ac=ar?2:0}else if(d.mode==='lost'){ar=3;ac=d.kt<.3?1:2}else if(fa.nod>0){ar=3;ac=fa.nod>2?2:1}else if(fa.hurt>0||fa.wake>0){ar=3;ac=3}else if(fa.duck){ar=2;ac=0;if(fa.dt>1.8){ar=3;ac=1}}else if(fa.pt>0){if(fa.up){ar=2;ac=fa.pt>.27?1:fa.pt>.06?2:3}else{ar=1;ac=fa.pt>.19?1:fa.pt>.05?2:3}}else if(S.en<12&&(t*.8|0)%3===0){ar=3;ac=0}
 const ax=sx_(foot.x)+(fa.shake>0?Math.round(Math.sin(t*80)*3):0)-(fa.hurt>0?10:0)+(fa.pt>.05?10:0),ay=gy+(foot.y-d.oy)*1.1;
 const shd=(x,y,q)=>{cx.fillStyle='rgba(16,10,30,.45)';for(let j=-6;j<=6;j+=2){const w=q*Math.sqrt(1-j*j/44);cx.fillRect(Math.round(x-w)+4,Math.round(y)+j,Math.round(w*2),2)}};shd(ax,ay,46);shd(bx,by,44+d.lv*5);
 const C=d.lv?320:256,B=()=>cx.drawImage(IMG['sleepb'+d.lv],c*C,r*C,C,C,Math.round(bx-C/2),Math.round(by-hv-(d.lv?300:240)),C,C),A=()=>cx.drawImage(IMG.alvinb,ac*256,ar*256,256,256,Math.round(ax-128),Math.round(ay-240),256,256);if(fa.pt>0||d.mode==='ko'){B();A()}else{A();B()}
 if(d.orb){const o=d.orb,q=Math.round(sin_(t)),K=[1,1.09,1.18][d.lv],w=Math.round(62*K),ox=Math.round(C/2-128*K+5*K),oy_=Math.round((d.lv?300:240)-240*K+110*K);cx.drawImage(IMG['sleepb'+d.lv],3*C+ox,2*C+oy_,w,w,sx_(o.x)-(w>>1),gy-130+q,w,w)}
 bursts(1/60);particles(1/60);
 // heavy eyelids
 const lid=d.mode==='lost'?Math.min(1,d.kt*1.4):fa.nod>0?.55:Math.max(0,(18-S.en)/18*.4);d.lid=(d.lid||0)+(lid-(d.lid||0))*.12;if(d.lid>.02){const q=d.lid*HH*.5;cx.fillStyle='#15132e';for(let i=0;i<W;i+=6){const e=Math.max(0,q*(1-Math.pow((i-W/2)/(W/2),2)*.3));cx.fillRect(i,0,6,Math.round(e));cx.fillRect(i,HH-Math.round(e*.8),6,HH)}}
 // bars
 const top=land?10:Math.round(20+14/CS),w=Math.min(200,(W-60)/2|0),L=cxm-22-w,R=cxm+22,hp=clamp(S.en/44,0,1),fp_=clamp(d.hp/d.F.hp,0,1);d.s1=(d.s1??hp)+(hp-(d.s1??hp))*.07;d.s2=(d.s2??fp_)+(fp_-(d.s2??fp_))*.07;
 for(const[x,v,s,c1,c2,rev]of[[L,hp,d.s1,hp<.3?'#ff5a5a':'#58e3cb',hp<.3?'#ffb0a0':'#c8fff2',1],[R,fp_,d.s2,'#d05ae0','#f8b8ff',0]]){rect('#0b0c2e',x-3,top-5,w+6,26);rect('#0b0c2e',x-5,top-3,w+10,22);rect('#3f90f3',x-3,top-3,w+6,22);rect('#bfeaff',x-3,top-3,w+6,1);rect('#1b45ad',x-3,top+17,w+6,2);rect('#0b0c2e',x-1,top-1,w+2,18);rect('#24306e',x,top,w,16);const q=Math.round(w*v),z=Math.round(w*s);rect('#fff',rev?x+w-z:x,top+1,z,14);rect(c1,rev?x+w-q:x,top+1,q,14);rect(c2,rev?x+w-q:x,top+2,q,3);rect('rgba(21,19,46,.35)',rev?x+w-q:x,top+11,q,4)}
 panel(cxm-19,top-9,38,34,'#ffb71f','#0b0c2e');txt('VS',cxm,top,'#fff',16);txt('ALVIN',L,top+24,'#fff3d9',16,'l');txt(d.F.n,R+w,top+24,'#f8b8ff',16,'r');
 if(d.mode==='fight'){if(st==='wind'||st==='swing'&&!d.hit){const q=(t*12|0)%2,land_=ay-284<top+30,x=land_?ax-120:ax-17,y=land_?ay-200:ay-284;panel(x-2,y-2,38,48,'#15132e');panel(x,y,34,44,q?'#fff':'#ff5a5a');rect(q?'#ff5a5a':'#fff',x+13,y+7,8,20);rect(q?'#ff5a5a':'#fff',x+13,y+31,8,7)}
  if(st==='cast'){const lo=by-312<top+44,ux=lo?Math.min(bx+150,W-60):bx,uy=lo?by-150:by-292;for(let i=0;i<d.need;i++){panel(ux-d.need*12+i*24,uy,22,22,'#2f74e6','#0b0c2e');icon('bolt',ux-d.need*12+i*24+3,uy+3)}txt('BREAK IT!',Math.min(ux,W-66),uy-20,'#ffd267',16)}
  if(st==='dizzy')for(let i=0;i<4;i++){const an=t*5+i*1.57;icon('star',bx-10+Math.cos(an)*46-8,by-214-d.lv*14+Math.sin(an)*11)}
  if(fa.hits>2)txt(fa.hits+' HITS',14,ay-262,'#ffd267',16,'l')}
 if(fa.nod>0||d.mode==='lost')for(let i=0;i<4;i++){const u=(t*.7+i/4)%1;txt('Z',ax+30+u*44+Math.sin(u*9)*5,ay-180-u*90,'#58c8e3',24)}
 if(d.wd&&d.wd.t>0){const q=Math.max(0,1-d.wd.t*8)*8,c_=d.wd.c;cx.drawImage(c_,Math.round(W/2-c_.width/2),Math.round((land?56:Math.max(top+52,gy-330))+q))}
 if(flash>0){cx.globalAlpha=Math.min(1,flash*2);rect('#fff',0,0,W,HH);cx.globalAlpha=1}}
const sin_=t=>Math.sin(t*9)*4;
