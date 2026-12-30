// ---------- the intro: a short story, then a guided first drive. Also the pages behind How to play.
const big_=(who,x,y,s=1,fr=0)=>{const m=MOMS.indexOf(who),c=m>=0?m:fr,r=m>=0?1:0;cx.drawImage(IMG.big,c*192,r*256,192,256,Math.round(x-96*s),Math.round(y-240*s),Math.round(192*s),Math.round(256*s))};
const pap_=(k,d,f,x,y)=>cx.drawImage(IMG.peds,576+f*48,(k*4+d)*64,48,64,Math.round(x)-24,Math.round(y)-60,48,64),ped_=(k,d,x,y,f=2)=>pedIn(k,d,x,y,0,f);
const car_=(k,f,x,y,s=1)=>cx.drawImage(IMG.cars,f*84,CARS.indexOf(k)*84,84,84,Math.round(x-42*s),Math.round(y-42*s),84*s,84*s);
const head_=(m,f,x,y)=>cx.drawImage(IMG.yello,f*96,MOMS.indexOf(m)*96,96,96,Math.round(x)-48,Math.round(y)-90,96,96);
const ico_=(n,x,y)=>cx.drawImage(IMG.ico,ICO.indexOf(n)*34,0,34,34,Math.round(x)-17,Math.round(y)-17,34,34);
// a slice of the real city as the backdrop
const TWN={},town_=(x,y,w,h)=>{const k=x+','+y+','+W;let c=TWN[k];if(!c){c=TWN[k]=document.createElement('canvas');c.width=W;c.height=HH;const o=cx,mx=cam.x,my=cam.y;drawCity(x,y,H(14),false);c.getContext('2d').drawImage(sc,0,0);cx=o;cam.x=mx;cam.y=my}cx.drawImage(c,Math.round((w-c.width)/2),Math.round((h-c.height)/2))};
const comb_=(w,h)=>{rect('#1b2d86',0,0,w,h);for(let y=-14;y<h+20;y+=24)for(let x=-10;x<w+30;x+=36){const o=((x+10)/36|0)%2?12:0;cx.fillStyle='#223a9c';for(let j=0;j<20;j++){const k=Math.abs(j-10);cx.fillRect(Math.round(x+k*.55),y+o+j,Math.round(30-k*1.1),1)}}};

const SC={
 alvin(w,h,t){comb_(w,h);const x=w/2,L=Math.min(60,w/4);for(const[s,f]of[[-1,2],[1,1]])for(let i=0;i<2;i++){const px=x+s*(L+4+i*32),on=((t*1.7+i*.5+(s>0?.25:0))%1)<.16;pap_((i*2+(s>0?1:0))%4,f,on?3:2,px,h-14-i*10);if(on){cx.fillStyle='rgba(255,255,255,.16)';cx.fillRect(0,0,w,h)}}big_('Alvin',x,h+62,.75,(t/2.2|0)%2?1:0)},
 moms(w,h,t){comb_(w,h);const g=w/6.2,k=1.35,n=(t/k|0)%6,q=t%k,f=calm?2:q<.13?1:q<.26?2:q<.98?3:q<1.12?2:q<1.24?1:0,X=i=>w/2+(i-2.5)*g;
  // one at a time: swell, scream, shrink, next
  MOMS.forEach((m,i)=>{if(i!==n)head_(m,0,X(i),h-26)});if(f===3)for(let r=0;r<3;r++){const R=((q-.26)*150+r*18)%62+26,x=clamp(X(n),36,w-36);cx.globalAlpha=clamp((88-R)/50,0,.85);for(let a=0;a<30;a++)rect(r%2?'#fff':MOM[MOMS[n]].col,x+Math.cos(a*.2094)*R,h-56+Math.sin(a*.2094)*R*.8,3,3);cx.globalAlpha=1}
  head_(MOMS[n],f,(f===3?clamp(X(n),36,w-36)+(calm?0:Math.sin(t*60)*1.4):X(n)),h-(f>1?22:26));MOMS.forEach((m,i)=>txt(m.toUpperCase(),X(i),h-(i%2?11:20),i===n?'#ffd83c':'#fff'))},
 kids(w,h,t){town_(PL.School.x,PL.School.y-20,w,h);const y=h-22;KIDS.forEach((k,i)=>{const x=((i*31+t*70)%(w+260))-40;kid(k,x-((i%2)*8),y-(i%3)*15+20,2,t*11+i)});const ax=((12*31+20+t*70)%(w+260))-40;man('Alvin',(t*8|0)%4,2,ax,y+8)},
 days(w,h,t){comb_(w,h);const c=6,bw=Math.min(50,w/6-5),bh=42,x0=w/2-(c*(bw+5)-5)/2;for(let i=0;i<12;i++){const x=x0+(i%c)*(bw+5),y=h/2-bh-4+(i/c|0)*(bh+7),n=(t*2.4|0)%15,done=i<n,xm=i===11;panel(x,y,bw,bh,xm?'#36a03a':done?'#ff5a4e':'#2f74e6','#0b0c2e');txt(DAYS[i].toUpperCase(),x+bw/2,y+3,'#fff',8);txt(String(14+i),x+bw/2,y+14,xm?'#ffd83c':'#fff',16);if(xm)icon('gift',x+bw/2-8,y+bh-13+Math.sin(t*5)*2);else if(done)icon('check',x+bw-15,y+bh-15)}},
 loop(w,h,t){comb_(w,h);const L=[['wheel','DRIVE'],['clock','SHOW UP'],['heart','STAY CALM'],['home','SLEEP']],g=w/4,a=(t*.9|0)%4;L.forEach((q,i)=>{const x=g*(i+.5),y=h/2-8,o=i===a;if(i<3){txt('>',x+g/2,y-6,'#ffd83c',16)}panel(x-26,y-26+(o?-5:0),52,52,o?'#ffb71f':'#2f74e6','#0b0c2e');ico_(q[0],x,y+(o?-5:0));txt(q[1],x,y+34,o?'#ffd83c':'#fff',8)})},
 drive(w,h,t){town_(PL.Mall.x,PL.Mall.y+6,w,h);const x=w/2-20,y=h/2+6;for(let i=0;i<7;i++){const q=((t*1.4+i/7)%1);rect('#58f0e0',x+20+q*w*.5,y+4,10,4)}car_('me',0,x-26,y);const r=18+Math.sin(t*4)*3;for(let i=0;i<20;i++){const n=i/20*6.283;rect('#fff',x+58+Math.cos(n)*r,y+34+Math.sin(n)*r*.8,3,3)}panel(x+50,y+27,16,16,'#ffd83c','#0b0c2e')},
 walk(w,h,t){town_(PL.Bakery.dx,PL.Bakery.dy+8,w,h);const y=h-10;man('Alvin',(t*7|0)%4,2,w*.3+((t*30)%40),y);ped_(4,1,w*.68,y,(t*8|0)%8);cx.drawImage(IMG.walk,58%5*384+((t*9|0)%8)*48,(58/5|0)*256+64,48,64,Math.round(w*.84)-24,y-58,48,64);panel(w*.68-34,y-88,68,20,'#ffb71f','#0b0c2e');txt('SAY HI',w*.68,y-84,'#fff',8)},
 moods(w,h,t){comb_(w,h);const L=[['Melody','#58d653','HAPPY',0],['Brielle','#ffd02e','ANNOYED',0],['Zara','#ff962e','SUSPECT',1],['London','#ff4a55','FURIOUS',2],['Alyssa','#ff4a55','RAGE',3]],g=w/5;L.forEach((q,i)=>{const x=g*(i+.5),y=h/2+20;panel(x-20,y-42,40,44,q[1],'#0b0c2e');head_(q[0],q[3],x+(i===4?Math.sin(t*60)*1.5:0),y+(i>2?6:2));txt(q[2],x,y+10+(i%2)*11,'#fff',8)})},
 phone(w,h,t){comb_(w,h);const L=['heart','cal','map','kids','cash','pause'],N=['MOMS','CALENDAR','MAPS','KIDS','BANK','SETUP'],g=Math.min(66,w/6);L.forEach((n,i)=>{const x=w/2+(i-2.5)*g,y=h/2-8,o=((t*1.2|0)%6)===i?-5:0;panel(x-18,y-20+o,36,40,'#2f74e6','#8fe6ff');ico_(n,x,y+o);txt(N[i],x,y+24+(i%2)*11,o?'#ffd83c':'#fff',8)})},
 drama(w,h,t){town_(PL.London.x,PL.London.y+16,w,h);const x=w*.32,y=h-14,f=(t*1.1%2);axBlit(f<1?0:f<1.3?2:3,f<1.3?9:15,x-20-(f>1.3?(f-1.3)*50:0),y);head_('London',f<.7?1:f<1?2:3,x+80,y);if(f>=1)for(let k=0;k<3;k++){const r=(f-1)*120-k*14;if(r>8)for(let i=0;i<26;i++){const a=i/26*6.283;rect(k?'#ff83cb':'#fff',x+80+Math.cos(a)*r,y-20+Math.sin(a)*r*.7,4,4)}}car_('London',4,w-34,h/2+4)},
 sleep(w,h,t){cx.drawImage(IMG.stage,0,IMG.stage.height*.35,IMG.stage.width,IMG.stage.width*h/w,0,0,w,h);cx.fillStyle='rgba(11,12,46,.25)';cx.fillRect(0,0,w,h);const f=(t*2|0)%4,s=.5;cx.drawImage(IMG.alvinb,(f===1?1:0)*256,0,256,256,Math.round(w*.34-128*s),Math.round(h-8-240*s),256*s,256*s);cx.drawImage(IMG.sleepb0,(t*3|0)%2*256,0,256,256,Math.round(w*.68-128*s),Math.round(h-8-240*s+Math.sin(t*3)*4),256*s,256*s)},
 xmas(w,h,t){comb_(w,h);for(let i=0;i<34;i++)rect('#fff',(hash(i,1)*w+Math.sin(t+i)*6)%w,(hash(i,2)*h+t*(14+hash(i,3)*22))%h,2,2);const g=Math.min(54,w/6.4);MOMS.forEach((m,i)=>{const x=w/2+(i-2.5)*g+(i<3?-14:14);man(m,0,0,x,h-20+(i%2)*4);icon('gift',x-8,h-88+Math.sin(t*4+i)*3)});axBlit((t*5|0)%4,11,w/2,h-6)}
};
const STORY=[['alvin','Meet Alvin Banks','He is on TV. He tells jokes for a living. He is very rich and very, very tired.'],
 ['moms','Six moms','They all have his number. They all have each other\'s numbers. When a head gets big, run.'],
 ['kids','Twelve kids','Every one of them is waiting for Dad to show up. Every one of them wants something different for Christmas.'],
 ['days','Twelve days','It is December 14. On Christmas morning, each mom decides if you get in. Treat her right and her door opens. Get all six, with the right gift for every kid.'],
 ['loop','A day on Daddy Duty','Drive to what you promised. Show up on time. Keep six people calm. Sleep before Sleep finds you.']];
const BOOK=[['drive','Drive','Hold your thumb anywhere and the car follows the teal line. Drag to steer yourself. Hold Floor It for speed. It burns energy.'],
 ['walk','Get out and walk','Stop, get out, and tap the gold button to go in, talk, buy a snack or pet a dog. Stand by security and nobody takes your picture.'],
 ['days','Show up','The ticket at the top is your next booking. On free time it suggests what would help most. Tap it for GPS.'],
 ['moods','Six moods','The faces show who is about to blow. Tap one to see her Christmas bar. Get it to 65 percent and her door opens. It tells you what helps.'],
 ['phone','Your phone','Moms, calendar, maps, kids, bank. Ask each kid what they want, then shop at the Galleria. The right gifts can open a closed door.'],
 ['drama','When she pulls up','Stay out of the sound waves. The bottom buttons change: apologize, run, or throw money. Photos make the other five suspicious.'],
 ['sleep','When you hit zero','You fight Sleep. Tap Punch, hold Duck when the scythe goes up, and hit him to break a spell. Win and your energy comes back.'],
 ['xmas','Christmas morning','Pass out three times and you spend Christmas in the hospital, but a full night on the Studio couch heals one. Otherwise, you choose the door.']];
let pgT=0;
function pages(L,o={}){busy++;ui();return new Promise(ok=>{const m=$('modal');let i=0,raf=0,t0=performance.now();m.className='on';m.innerHTML=`<div class="card panel pgs"><h2></h2><div class="scn"><canvas></canvas></div><p></p><div class="dots">${L.map(()=>'<u></u>').join('')}</div><div class="nav"><button class="btn" data-n="-1"><span></span></button><button class="btn go" data-n="1"><span></span></button></div></div>`;
 const q=s=>m.querySelector(s),c=q('canvas'),g=c.getContext('2d'),B=m.querySelectorAll('.nav .btn');
 const show=()=>{q('h2').textContent=L[i][1];q('p').textContent=L[i][2];m.querySelectorAll('.dots u').forEach((u,k)=>u.className=k===i?'on':'');B[0].firstElementChild.textContent=i?'Back':o.skip||'Close';B[1].firstElementChild.textContent=i<L.length-1?'Next':o.end||'Got it';t0=performance.now()};
 const done=r=>{cancelAnimationFrame(raf);removeEventListener('keydown',key,true);m.className='';m.innerHTML='';busy--;ui();ok(r)};
 const go=d=>{snd.sfx('page');if(d<0&&!i)return done(0);if(d>0&&i===L.length-1)return done(1);i+=d;show()};
 const key=e=>{if(e.key==='ArrowRight'||e.key==='Enter'||e.key===' ')go(1);else if(e.key==='ArrowLeft')i&&go(-1);else if(e.key==='Escape')done(0);else return;e.preventDefault();e.stopPropagation()};addEventListener('keydown',key,true);
 B.forEach(b=>b.onclick=()=>go(+b.dataset.n));let sx=null;m.firstElementChild.onpointerdown=e=>sx=e.clientX;m.firstElementChild.onpointerup=e=>{if(sx!==null&&Math.abs(e.clientX-sx)>60){const d=e.clientX<sx?1:-1;if(!(d<0&&!i)&&!(d>0&&i===L.length-1))go(d)}sx=null};
 const fr=()=>{raf=requestAnimationFrame(fr);const r=c.parentElement.getBoundingClientRect(),dp=Math.min(3,devicePixelRatio||1),z=Math.max(1,Math.round(Math.min(r.width/226,r.height/112)*dp)/dp),w=Math.ceil(r.width/z),h=Math.ceil(r.height/z);if(c.width!==w||c.height!==h){c.width=w;c.height=h}g.imageSmoothingEnabled=false;const k=cx;cx=g;try{SC[L[i][0]](w,h,calm?0.4:(performance.now()-t0)/1000+.3)}finally{cx=k}};
 show();fr()})}
const help=()=>pages(BOOK,{end:'Got it'});
// ---- the guided drive: one instruction at a time, pointing at the real control
const guide={on:0,i:0,d:0,b:0,x:0,y:0,seen:0};
const STEPS=[
 {k:'clock',t:'Your next stop',x:()=>`This ticket is your next booking. GPS is set to ${gps?PL[gps].n:'it'}. The clock waits while you learn.`,el:'#next',ok:'Got it'},
 {k:'wheel',t:'Drive',x:()=>matchMedia('(pointer:fine)').matches?'Hold the mouse on the road, or use the arrow keys. The car follows the teal line.':'Hold your thumb on the road. The car follows the teal line for you.',spot:1,done:()=>guide.d>300},
 {k:'bolt',t:'Floor it',x:()=>'Hold this while you drive. You go faster, and it burns the yellow energy bar up top.',el:'#boost',done:()=>guide.b>1.1},
 {k:'heart',t:'Six moms, six moods',x:()=>'Green is happy. Red is trouble. Tap any face to check on her.',el:'#rail',done:()=>guide.seen},
 {k:'flame',t:'Her meters',x:()=>'The Christmas bar is the goal: 65 percent opens her door. Showing up, telling the truth and sending support all fill it.',el:'#rail',ok:'Got it'},
 {k:'home',t:'Go in',x:()=>gps?`Follow the line to ${PL[gps].n}. When you pull up, tap the gold button.`:'Pull up to any building and tap the gold button.',el:()=>/^Go in/.test($('act').textContent)&&$('act').classList.contains('on')?'#act':null,done:()=>mode==='room'},
 {k:'message',t:'Walk and talk',x:()=>'Walk Alvin the same way you drive. The gold button changes to whatever is in front of you.',el:()=>$('act').classList.contains('on')?'#act':null,done:()=>guide.seen>1},
 {k:'star',t:'You are on your own',x:()=>'Leave by the door at the bottom. Somebody is always waiting for you. If drama pulls up, watch the bottom buttons.',ok:'Let\'s go'}];
function startGuide(i=0){guide.on=1;guide.i=i;guide.d=guide.b=guide.seen=0;guide.x=car.x;guide.y=car.y;if(!gps){const a=nextAp();gps=a?a.at:'Mall'}S.flags.gs=1;ui()}
function endGuide(){guide.on=0;S.flags.gd=1;$('coach').className='panel';$('spot').className='';save()}
function nextStep(){snd.sfx('ok');guide.i++;guide.d=guide.b=0;guide.seen=guide.i>4?1:0;if(guide.i>=STEPS.length)endGuide();guide.h=null}
const guideHold=()=>guide.on&&guide.i<5;
function stepGuide(dt){const c=$('coach'),s=$('spot');if(!guide.on)return;if(!S||S.day!==0&&!guide.re||mode==='title')return endGuide();
 const st=STEPS[guide.i],pl=mode==='drive'||mode==='room';
 if(guide.i===3&&$('phone').className==='on')guide.open=1;else if(guide.i===3&&guide.open&&!busy){guide.open=0;guide.seen=1}
 if(guide.i===6&&$('dlg').className==='on')guide.tk=1;else if(guide.i===6&&guide.tk&&!busy){guide.tk=0;guide.seen=2}
 if(guide.i===6&&mode==='drive')guide.seen=2;
 if(!pl||busy||fighting()||enc||(guide.i<5&&mode==='room')){if(guide.i<5&&mode==='room'){guide.i=6;guide.h=null}c.className='panel';s.className='';return}
 if(mode==='drive'){const d=Math.hypot(me.x-guide.x,me.y-guide.y);if(d<60)guide.d+=d;guide.x=me.x;guide.y=me.y;if(inp.boost||inp.keys.shift)guide.b+=dt}
 if(st.done&&st.done())return nextStep();
 const h=`<i class="i34" style="--i:${ICO.indexOf(st.k)}"></i><div><b>${st.t}</b><p>${esc(st.x())}</p></div><div class="cb">${st.ok?`<button class="btn go" data-g="1"><span>${esc(st.ok)}</span></button>`:`<span class="stp">${guide.i+1} of ${STEPS.length}</span>`}<button class="skp" data-g="0">Skip intro</button></div>`;
 if(guide.h!==h){guide.h=h;c.innerHTML=h}c.className='panel on';
 let r=null;const e=typeof st.el==='function'?st.el():st.el;if(e){const q=document.querySelector(e);r=q&&q.getBoundingClientRect();if(r&&!r.width)r=null}
 if(st.spot&&!inp.on){const z=92;r={left:innerWidth*(innerHeight<innerWidth?.6:.5)-z/2,top:innerHeight*(innerHeight<innerWidth?.62:.66)-z/2,width:z,height:z}}
 if(r){s.className='on'+(st.spot?' th':'');s.style.cssText=`left:${r.left-7}px;top:${r.top-7}px;width:${r.width+14}px;height:${r.height+14}px`}else s.className=''}
$('coach').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;if(b.dataset.g==='1')nextStep();else{snd.sfx('tap');endGuide();toast('How to play is in Settings if you need it.')}};
