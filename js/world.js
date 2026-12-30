// The open city, built from the uploaded coastal map at walking scale (3x its layout).
// Scene and surface maps are drawn small, then lit on the GPU: normals, lamps, water, grade.
const MW=4608,MH=3072,GC=16,GW=MW/GC,GH=MH/GC,TS=.3,CW=MW/2,CHH=MH/2;
let code,grid,FLD={},LAMPS=[],TREEL=[];
const LEAFY=/^(tr|jac|cyp|palm)/,TALL=/^(t\d|b\d|h\d|s\d|m\d|xt|tr|jac|cyp|palm|lighth|gaz|hut|arch)/;
const at=(x,y)=>x<0||y<0||x>=MW||y>=MH?250:code[(y>>1)*CW+(x>>1)],isRoad=(x,y)=>at(x|0,y|0)===215,wet=(x,y)=>at(x|0,y|0)===250;
// static props and solid boxes live in buckets
const BK=256,BW=MW/BK,BUCK=[],SB=128,SW_=MW/SB,SOL=[];
function buildWorld(){const c=document.createElement('canvas');c.width=CW;c.height=CHH;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(IMG.code,0,0);const d=g.getImageData(0,0,CW,CHH).data;code=new Uint8Array(CW*CHH);for(let i=0;i<code.length;i++)code[i]=d[i*4];
 // surface map: neutral normal, material code in blue
 const im=g.createImageData(CW,CHH);for(let i=0;i<code.length;i++){im.data[i*4]=im.data[i*4+1]=128;im.data[i*4+2]=code[i];im.data[i*4+3]=255}g.putImageData(im,0,0);IMG.surf=c;
 for(let i=0;i<BW*(MH/BK);i++)BUCK[i]=[];for(let i=0;i<SW_*(MH/SB);i++)SOL[i]=[];const put=(o,x,y)=>BUCK[clamp(y/BK|0,0,MH/BK-1)*BW+clamp(x/BK|0,0,BW-1)].push(o);
 for(let i=0;i<CP.length;i+=3){const k=CK[CP[i]],a=TOWN[k],x=CP[i+1],y=CP[i+2],o={a,k,x,y,z:y+a[9]+a[7]/2-2,t:TALL.test(k)};if(/^car_/.test(k)){o.z=y+8;const m=k.split('_');o.c=[{suv:'silver',hatch:'navy',truck:'van'}[m[1]]||m[1],m[2]*Math.PI/8]}put(o,x,y);if(k==='lamp')LAMPS.push([x+12,y-32]);if(k==='xt'||k==='palm3')TREEL.push([x,y-40,k])}
 PLACES.forEach((p,i)=>{const[x,y]=DOORS[p.id];p.bx=x;p.by=y-200;p.dx=x;p.dy=y;const j=['Melody','Brielle','Zara','London','Alyssa','Keisha','Studio','School','Bakery','Hospital','Mall','Club'].indexOf(p.id);put({dest:j,x,y,z:y-14,t:1,a:[j%4*256,(j>>2)*256,256,256,128,240]},x,y);
  let b=1e9;for(let v=-260;v<=300;v+=4)for(let u=-300;u<=300;u+=4){const q=u*u+v*v+(v<0?9000:0);if(q<b&&isRoad(x+u,y+v)&&isRoad(x+u+10,y+v)&&isRoad(x+u-10,y+v)){b=q;p.x=x+u;p.y=y+v}}});
 for(let i=0;i<CSOL.length;i+=4){const s=[CSOL[i],CSOL[i+1],CSOL[i+2],CSOL[i+3]];for(let y=s[1]/SB|0;y<=s[3]/SB;y++)for(let x=s[0]/SB|0;x<=s[2]/SB;x++)if(SOL[y*SW_+x])SOL[y*SW_+x].push(s)}
 grid=new Uint8Array(GW*GH);for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const X=x*GC+8,Y=y*GC+8;grid[y*GW+x]=isRoad(X,Y)&&!solid(X,Y,14)?1:solid(X,Y,14)?0:6}
 car.x=PL.Studio.x;car.y=PL.Studio.y;for(let i=0;i<12;i++)spawnCar(i)}
function solid(x,y,r=8){if(x<r||y<r||x>MW-r||y>MH-r)return true;if(wet(x,y)||wet(x-r,y)||wet(x+r,y)||wet(x,y+r*.6))return true;const l=SOL[(y/SB|0)*SW_+(x/SB|0)];for(const s of l)if((r!==14||s[2]-s[0]>13)&&x>s[0]-r&&x<s[2]+r&&y>s[1]-r*.7&&y<s[3]+r*.7)return true;return false}
const cell=(x,y)=>clamp(y/GC|0,0,GH-1)*GW+clamp(x/GC|0,0,GW-1);
// cheapest-path field: roads cost 1, everything walkable costs 5
function field(x,y,keep){const f=keep||new Uint16Array(GW*GH);f.fill(65535);const Q=Array.from({length:24},()=>[]);let s=cell(x,y);if(!grid[s]){let b=1e9,n=s;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const k=s+j*GW+i;if(grid[k]&&i*i+j*j<b){b=i*i+j*j;n=k}}s=n}f[s]=0;Q[0].push(s);let c=0,empty=0;
 while(empty<24){const q=Q[c%24];if(!q.length){c++;empty++;continue}empty=0;while(q.length){const v=q.pop();if(f[v]!==c)continue;const X=v%GW;if(X===0||X===GW-1)continue;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const n=v+j*GW+i;if(n<0||n>=f.length||!grid[n])continue;if(i&&j&&(!grid[v+i]||!grid[v+j*GW]))continue;const w=c+(i&&j?3:2)*grid[n];if(w<f[n]){f[n]=w;Q[w%24].push(n)}}}}return f}
const fieldTo=id=>FLD[id]||(FLD[id]=field(PL[id].x,PL[id].y));
function ahead(f,x,y,n){let c=cell(x,y);if(f[c]===65535){let b=1e9,k=c;for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const m=c+j*GW+i;if(m>=0&&m<f.length&&f[m]<65535&&i*i+j*j<b){b=i*i+j*j;k=m}}c=k}
 for(let i=0;i<n;i++){let b=f[c],k=c;for(let j=-1;j<=1;j++)for(let a=-1;a<=1;a++){const m=c+j*GW+a;if(m>=0&&m<f.length&&f[m]<b){b=f[m];k=m}}if(k===c)break;c=k}return[c%GW*GC+8,(c/GW|0)*GC+8,f[c]]}
const car={x:0,y:0,a:1.57,v:0,boost:0,bump:0,vx:0,vy:0},cars=[],pick_=[],peds=[];let gps=null,papz=null,cam={x:0,y:0},pf=null,pft=0,flash=0;
const foot={on:0,x:0,y:0,dir:0,f:0,mv:0},me={get x(){return foot.on?foot.x:car.x},get y(){return foot.on?foot.y:car.y}};
const routeMin=(id,x=me.x,y=me.y)=>{const f=ahead(fieldTo(id),x,y,0)[2];return Math.max(1,Math.round(f/2*GC/(foot.on?100:200)/TS/1.35))};
const KINDS=['taxi','silver','van','navy','taxi','police','van','silver'];
function spawnCar(i){for(let t=0;t<50;t++){const x=rnd(80,MW-80),y=rnd(80,2500);if(isRoad(x,y)&&Math.hypot(x-car.x,y-car.y)>300){cars[i]={x,y,a:0,v:rnd(95,150),k:KINDS[i%KINDS.length],to:pick(PLACES).id,st:0};return}}cars[i]={x:PL.Mall.x,y:PL.Mall.y,a:0,v:110,k:'taxi',to:'Zara',st:0}}
function stepCar(c,dt,f,sp,lane){const n=ahead(f,c.x,c.y,5);let tx=n[0],ty=n[1];const w=Math.atan2(ty-c.y,tx-c.x);if(c.k&&!foot.on&&Math.abs(car.x-c.x)+Math.abs(car.y-c.y)<260)lane=27;tx+=Math.cos(w+1.57)*lane;ty+=Math.sin(w+1.57)*lane;let d=Math.atan2(ty-c.y,tx-c.x)-c.a;d=Math.atan2(Math.sin(d),Math.cos(d));c.a+=clamp(d,-4*dt,4*dt);let s=sp*(Math.abs(d)>1?.4:1);
 if(c.k)for(const o of cars)if(o!==c){const dx=o.x-c.x,dy=o.y-c.y;if(dx*dx+dy*dy<5600&&dx*Math.cos(c.a)+dy*Math.sin(c.a)>20)s*=.25}
 if(c.k&&!foot.on&&mode==='drive'){const dx=car.x-c.x,dy=car.y-c.y,q=Math.hypot(dx,dy);if(q<74&&dx*Math.cos(c.a)+dy*Math.sin(c.a)>q*.85)s*=.15;else if(q<190)s*=.6}if(c.hold>0){c.hold-=dt;s=0}const nx=c.x+Math.cos(c.a)*s*dt,ny=c.y+Math.sin(c.a)*s*dt;if(at(nx|0,ny|0)>200&&at(nx|0,ny|0)<240){c.x=nx;c.y=ny;c.st=0}else{c.a+=d*.5;c.st+=dt;if(c.st>.7){c.x=n[0];c.y=n[1];c.st=0}}return n[2]}
// who is out today, and what they think of Alvin
const FOLKS=[['Devin in purple',['Twelve kids? I have one cat and I am late on the cat.','I saw you on three billboards and in two arguments today.']],['Track coach',['You run like a man who missed four pickups.','Your girl Jett lapped my whole team. Then she sent an invoice.']],['Skater kid',['Your car is still running, man.','A small girl sold me this kazoo. Is she with you?']],['Lifestyle influencer',['Can you be sad in my video? You already have the face.','I did a whole post about your calendar. It hit two million.']],['Grandma Pearl',['You look thin. All of you. The whole operation.','I knit twelve little hats for you. I ran out of yarn at nine.']],['Rec league legend',['Two more kids and you can sub out the whole starting five.','Keisha talks about you during squats. Everyone goes lower.']],['Family lawyer',['I have your file. I had to buy a second cabinet.','Is that your calendar? Oh, that is a legal document.']],['Coffee guy',['You are our top customer. We named a loan after you.','I saw your order. That is not a drink. That is a cry for help.']],['Surf instructor',['Bro. Twelve? Like... waves?','The ocean says you owe a kid named Nico some money.']]];
const freshK=()=>{const n=FOLKS.map((_,k)=>k>39||DUTY.includes(k)?99:peds.filter(p=>p.k===k).length+rnd(.9));return n.indexOf(Math.min(...n))};
function spawnPed(near){for(let t=0;t<30;t++){const a=rnd(6.28),r=near?rnd(230,520):rnd(60,480),x=me.x+Math.cos(a)*r,y=me.y+Math.sin(a)*r;if(x<30||y<60||x>MW-30||y>MH-30||isRoad(x,y)||solid(x,y,10))continue;return{x,y,k:freshK(),tx:x,ty:y,w:rnd(3),dir:0,f:0,j:0,said:0}}return null}
function updatePeds(dt){while(peds.length<14){const p=spawnPed(peds.length>8);if(!p)break;peds.push(p)}for(let i=peds.length;i--;){const p=peds[i];if(Math.hypot(p.x-me.x,p.y-me.y)>680){peds.splice(i,1);continue}p.j=Math.max(0,p.j-dt*2);if(!p.mv)p.w-=dt;if(p.w<0){p.w=(p.lz??=rnd()<.2)?rnd(4,9):rnd(.5,2.4);const a=p.h_===undefined||rnd()<.3?rnd(6.28):p.h_+rnd(-.7,.7),r=rnd(90,260),x=p.x+Math.cos(a)*r,y=p.y+Math.sin(a)*r;if(!isRoad(x,y)&&!solid(x,y,10)&&!isRoad((x+p.x)/2,(y+p.y)/2)){p.tx=x;p.ty=y;p.h_=a}else{p.w=.15;p.h_=undefined}}
  if(p.wait>0){p.wait-=dt;p.mv=0;continue}const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy);p.mv=d>3;if(p.mv)p.sd=0;else if(p.dir%3&&(p.sd=(p.sd||0)+dt)>.3)p.dir=p.k%4===1?3:0;if(p.mv){const v=(p.run>0?120:34)*dt;p.run-=dt;const nx=p.x+dx/d*v,ny=p.y+dy/d*v;if(solid(nx,ny,7)||!(p.run>0)&&isRoad(nx,ny)&&!isRoad(p.x,p.y)){p.tx=p.x;p.ty=p.y;p.w=.1;p.h_=undefined}else{p.x=nx;p.y=ny}p.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);p.f+=dt*7}
  // nobody gets hurt: people hop clear of the car
  if(!foot.on&&car.v>50){const q=Math.hypot(p.x-car.x,p.y-car.y);if(q<62){const a=Math.atan2(p.y-car.y,p.x-car.x);p.tx=p.x+Math.cos(a)*90;p.ty=p.y+Math.sin(a)*90;p.run=1;if(!p.j){p.j=1;floaty(pick(['HEY!','WHOA!','SLOW DOWN!','ALVIN?!']),p.x,p.y-60)}if(q<30){p.x+=Math.cos(a)*dt*260;p.y+=Math.sin(a)*dt*260}}}}}
function getOut(){for(const s of[1,-1])for(let r=30;r<90;r+=10){const x=car.x+Math.cos(car.a+1.57*s)*r,y=car.y+Math.sin(car.a+1.57*s)*r;if(!solid(x,y,9)){foot.on=1;foot.x=x;foot.y=y;foot.dir=0;car.v=0;snd.sfx('door2');gpsF=null;view();action(null);return}}toast('No room to open the door here.')}
function getIn(){foot.on=0;car.v=0;snd.sfx('door2');gpsF=null;view();action(null)}
let gpsF=null;
function nearPlace(){let n=null;for(const p of PLACES){const d=foot.on?Math.hypot(p.dx-foot.x,(p.dy-foot.y)*1.2)-20:Math.min(Math.hypot(p.x-car.x,p.y-car.y),Math.hypot(p.dx-car.x,p.dy+16-car.y));if(d<(foot.on?46:74)&&(!n||d<n.d))n={p,d}}return n}
// easy steering: point roughly where you want to go and the car finds the road, holds its lane and eases into bends
let easy=1,arrowA=null;
const turnTo=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function clearRoad(a,max){const c=Math.cos(a),s=Math.sin(a);let r=12;for(;r<max;r+=12)if(at((car.x+c*r)|0,(car.y+s*r)|0)!==215)break;return r}
const routeDir=n=>{if(!gps)return null;if(!gpsF||gpsF.id!==gps)gpsF={id:gps,f:fieldTo(gps)};const q=ahead(gpsF.f,me.x,me.y,n);return q[2]>8||Math.hypot(q[0]-me.x,q[1]-me.y)>20?Math.atan2(q[1]-me.y,q[0]-me.x):null};
function steerHelp(t,fast){let best=t,k=1,near=at(car.x|0,car.y|0)>200;const g=routeDir(near?5:4);if(!near)for(let i=0;i<8&&!near;i++)near=isRoad(car.x+Math.cos(i*.785)*30,car.y+Math.sin(i*.785)*30);
 // with a route set, any thumb direction except clearly backwards means "keep going"
 const go=g!==null&&Math.abs(turnTo(t,g))<2.45;if(!near)return[go?g:t,1];
 const look=fast?190:150;let bs=-9;
 for(let i=-15;i<=15;i++){const o=i*.1,a=(go?g:t)+o,len=clearRoad(a,look)/look,v=go?len*.55-Math.abs(o)*.95:len*1.35-Math.abs(o)*.34-Math.abs(turnTo(a,car.a))*.12;if(v>bs){bs=v;best=a;k=len}}
 // hold the right-hand lane
 const c=Math.cos(best),s=Math.sin(best),fx_=car.x+c*46,fy=car.y+s*46,side=q=>{let r=4;for(;r<64;r+=4)if(at((fx_-s*q*r)|0,(fy+c*q*r)|0)!==215)break;return r},L=side(-1),R=side(1);if(L<64&&R<64)best+=clamp((R-L+22)*.011,-.42,.42);
 // see traffic early: slow behind it and lean around it
 let slow=1;for(const o of cars){const dx=o.x-car.x,dy=o.y-car.y,d=Math.hypot(dx,dy);if(d>150||d<1)continue;const e=turnTo(Math.atan2(dy,dx),best);if(Math.abs(e)<.5){const same=Math.cos(o.a-best)>.2;best+=(e>=0?-1:1)*(1-d/150)*.75;if(d<105)slow=Math.min(slow,same?.72:.6)}}
 return[best,slow*(k<.45?.62:k<.7?.82:1)]}
function updateDrive(dt){let[sx,sy,m]=stick();if(fighting())return updateDuel(dt,sx,sy,m);if(encHold())return updateEnc(dt,sx,sy,m);
 if(!foot.on&&easy&&gps){if(!m&&inp.on&&(inp.hold=(inp.hold||0)+dt)>.12){const g=routeDir(5);if(g!==null){sx=Math.cos(g);sy=Math.sin(g);m=1}}else if(!inp.on)inp.hold=0;if(m)m=1}
 updatePeds(dt);updateStreet(dt);car.bump-=dt;
 for(const c of cars){if(stepCar(c,dt,fieldTo(c.to),c.v,16)<10)c.to=pick(PLACES).id}
 const n=nearPlace();let act=n?{t:'Go in',s:n.p.n,f:()=>enter(n.p.id)}:null;
 if(foot.on){const F=foot;if(m){if(AX.p)rest_();const run=inp.boost&&S.en>3?1.6:1,v=118*m*run*dt;if(run>1)S.en-=dt*1.4;const nx=F.x+sx*v,ny=F.y+sy*v,st=solid(F.x,F.y,7);if(st||!solid(nx,F.y,7))F.x=clamp(nx,10,MW-10);if(st||!solid(F.x,ny,7))F.y=clamp(ny,30,MH-10);F.dir=Math.abs(sx)>Math.abs(sy)?(sx<0?1:2):(sy<0?3:0);F.f+=dt*9*m*run;F.mv=1;if((F.st=(F.st||0)+dt)>.24/run){F.st=0;stepS(F.x,F.y)}}else F.mv=0;
  let b=act?0:46;for(const p of peds){const d=Math.hypot(p.x-F.x,p.y-F.y);if(d<b){b=d;act={t:cat(p.k)===6?(p.k===39?'Browse':'Buy a snack'):'Say hi',s:FOLKS[p.k][0],f:()=>hi(p)}}}for(const d of dogs){const q=Math.hypot(d.x-F.x,d.y-F.y);if(q<Math.min(b,30)){b=q;act={t:'Pet',s:DOGS[d.k],f:()=>petDog(d)}}}
  const dc=Math.hypot(car.x-F.x,car.y-F.y);if(!act&&dc<58)act={t:'Drive',s:'Your car',f:getIn}}
 else{const b=(inp.boost||inp.keys.shift)&&S.en>4&&m,road=at(car.x|0,car.y|0)>200;let top=(S.buzz>S.min?245:215)*bend('speed')*(b?1.55:1)*(S.en<12?.75:1)*(road?1:.6);if(b){S.en-=dt*2.2;car.boost=.3}else car.boost-=dt;
  if(m){let t=Math.atan2(sy,sx);if(easy){const q=steerHelp(t,b);t=q[0];top*=q[1]}let d=t-car.a;d=Math.atan2(Math.sin(d),Math.cos(d));const turn=(Math.abs(d)>1.6?7.5:5.2)*dt;car.a+=clamp(d*Math.min(1,dt*11),-turn,turn);car.v+=(top*m*(Math.abs(d)>1.6?.3:Math.abs(d)>.7?.62:1)-car.v)*Math.min(1,dt*(car.v>top?5:2.6))}else car.v*=Math.pow(.02,dt);
  car.vx=Math.cos(car.a)*car.v;car.vy=Math.sin(car.a)*car.v;
  if(Math.abs(car.v)>3){let ok=0;const inside=solid(car.x,car.y,14);for(const o of[0,.3,-.3,.65,-.65,1,-1,1.35,-1.35]){const a=car.a+o,s=car.v*Math.cos(o)*dt,nx=car.x+Math.cos(a)*s,ny=car.y+Math.sin(a)*s;if(!solid(nx,ny,14)||(inside&&!solid(nx,ny,4))){car.x=nx;car.y=ny;if(Math.abs(o)>.5)car.v*=1-dt*2.5;ok=1;break}}if(ok)car.stk=0;else{if(car.v>170){car.v*=-.25;snd.sfx('crash');burst('poof',car.x,car.y)}else car.v*=.7;if((car.stk=(car.stk||0)+dt)>.3){out:for(let r=8;r<90;r+=8)for(let i=0;i<12;i++){const a=car.a+(i%2?1:-1)*(i>>1)*.55;if(!solid(car.x+Math.cos(a)*r,car.y+Math.sin(a)*r,14)){car.x+=Math.cos(a)*r;car.y+=Math.sin(a)*r;car.stk=0;break out}}}}}
  if(!road&&car.v>90&&!calm&&rnd()<.4)puff(car.x-car.vx*.08,car.y-car.vy*.08+8,1,{c:['#d6b883','#a98a58','#8fcb58'],v:20,l:.5});
  for(const c of cars){const dx=c.x-car.x,dy=c.y-car.y,q=dx*dx+dy*dy,co=Math.cos(c.a),si=Math.sin(c.a);if(q<2600&&Math.abs(dx*co+dy*si)<44&&Math.abs(dy*co-dx*si)<21){// light contact just shoulders the other car aside; only a full-speed hit costs money
   const d=Math.sqrt(q)||1,k=dt*150,nx=c.x+dx/d*k,ny=c.y+dy/d*k;if(!solid(nx,ny,12)){c.x=nx;c.y=ny}c.hold=.5;if(car.bump<0){car.bump=2;if(car.v>240){car.v*=.5;snd.sfx('crash');burst('pow',(c.x+car.x)/2,(c.y+car.y)/2-10);money(-100);floaty('-$100',car.x,car.y-40,'#ff7184');summon(7,c.x+(c.x<car.x?-44:44),c.y+16,5);floaty(pick(['MY BUMPER!','ARE YOU KIDDING ME?!']),c.x,c.y-64)}else{car.v*=.86;snd.sfx('honk');floaty(pick(['HEY!','ALVIN!','REALLY?']),c.x,c.y-40)}}}}
  if(!act&&Math.abs(car.v)<30)act={t:'Get out',s:'Stretch your legs',f:getOut}}
 if(papz){pft-=dt;if(pft<0){pf=field(me.x,me.y,pf);pft=.8}papz.t+=dt;stepCar(papz,dt,pf,papz.t>22?0:255,0);const d=Math.hypot(papz.x-me.x,papz.y-me.y);if(d<46){snd.sfx('flash');flash=.5;fameUp(3);S.min+=12;toast('Paparazzi! You posed for 12 minutes. You always pose. Fame up.');MOMS.forEach(k=>fx1(k,'f',2));papz=null}else if(papz.t>24){papz=null;toast('You lost the paparazzi.')}}
 else if(!duel&&!enc&&!rung&&S.min>S.nextPap&&S.day<LAST){S.nextPap=S.min+rnd(220,420)/bend('pap');const f=field(me.x,me.y),o=PLACES.filter(p=>{const d=f[cell(p.x,p.y)];return d>70&&d<230});if(o.length){const p=pick(o);papz={x:p.x,y:p.y,a:0,t:0,st:0};pft=0;toast('Paparazzi on your tail! Outrun them or get inside.','alert');snd.sfx('flash')}}
 for(let g=0;pick_.length<16&&g<40;g++){const x=rnd(60,MW-60),y=rnd(60,2550);if(isRoad(x,y)&&Math.hypot(x-me.x,y-me.y)>420)pick_.push({x,y,k:rnd()<.55?'coffee':'cash'})}
 for(let i=pick_.length;i--;){const p=pick_[i];if(Math.hypot(p.x-me.x,p.y-me.y)<34){pick_.splice(i,1);if(p.k==='coffee'){S.en=clamp(S.en+8,0,100);S.buzz=S.min+40;snd.sfx('gulp');floaty('COFFEE +8',p.x,p.y-20,'#58e3cb')}else{const n=pick([100,200,200,500]);money(n);snd.sfx('coin');floaty('+$'+n,p.x,p.y-20,'#ffd267')}burst('pop',p.x,p.y)}}
 action(act);if(enc)chaseEnc(dt);director(dt);if(S.en<=0)lastStand()}
async function hi(p){p.wait=3;if(p.k>8)return role(p);if(p.said){floaty(pick(['Still me.','We did this.','Bye, Alvin.']),p.x,p.y-60);return}p.said=1;if(rnd()<.45){snd.sfx('flash');flash=.35;fameUp(1);S.min+=3;floaty('SELFIE! FAME +1',p.x,p.y-64,'#ffd267');play('thumbs')}else await say('Ped'+p.k,pick(FOLKS[p.k][1]),null,FOLKS[p.k][0])}
const carF=a=>((Math.round(a/(Math.PI/8))%16)+16)%16;

// ---------- drawing: scene (s) and surface (a) at low resolution, light on the GPU, crisp labels on top
const mk=()=>{const c=document.createElement('canvas');return[c,c.getContext('2d')]},[sc,s2]=mk(),[ac_,a2]=mk(),gc=$('g'),oc=$('o'),o2=oc.getContext('2d'),mainX=cx;
let gl=null,U={},T_=[];
function initGL(){try{gl=gc.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false})}catch(e){}if(!gl)return;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 try{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FRAG));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link');gl.useProgram(p);
 const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 for(const n of['uS','uA','uR','uC','uT','uSun','uSky','uAmb','uNight','uLow','uP','uQ','uK','uB','uMe'])U[n]=gl.getUniformLocation(p,n);
 for(let i=0;i<2;i++){T_[i]=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,T_[i]);for(const[a,c]of[[gl.TEXTURE_MIN_FILTER,gl.NEAREST],[gl.TEXTURE_MAG_FILTER,gl.NEAREST],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,c)}gl.uniform1i(U.uS,0);gl.uniform1i(U.uA,1)}catch(e){console.warn('Lighting shader off:',e.message);gl=null}
 gc.addEventListener('webglcontextlost',e=>{e.preventDefault();gl=null});gc.addEventListener('webglcontextrestored',initGL)}
const NL=22,FRAG=`precision highp float;varying vec2 v;uniform sampler2D uS,uA;uniform vec2 uR,uC,uB,uMe;uniform float uT,uNight,uLow;uniform vec3 uSun,uSky,uAmb;uniform vec4 uP[${NL}];uniform vec4 uQ[${NL}];uniform vec3 uK[${NL}];
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float bay(vec2 p){vec2 q=floor(mod(p,4.));float a=mod(q.x+q.y*2.,4.);return fract((q.x*5.+q.y*7.+a*3.)/16.)+.03;}
void main(){vec2 px=floor(v*uR),w=px+uC;vec4 a=texture2D(uA,v);vec3 c=texture2D(uS,v).rgb;float m=a.b*255.;
 // motion blur follows the car, never touches it
 float far=smoothstep(34.,120.,length(px-uMe));if(dot(uB,uB)>1.){vec3 b=c;for(int i=1;i<5;i++)b+=texture2D(uS,v-uB*far*float(i)*.25/uR).rgb;c=b/5.;}
 vec3 N=vec3(a.r*2.-1.,1.-a.g*2.,0.);if(abs(a.r-.502)<.006&&abs(a.g-.502)<.006){vec2 e=1./uR;float l=dot(c,vec3(.33)),x=dot(texture2D(uS,v+vec2(e.x,0.)).rgb,vec3(.33)),y=dot(texture2D(uS,v+vec2(0.,e.y)).rgb,vec3(.33));N.xy=vec2(l-x,l-y)*1.4;}
 float water=step(240.,m),road=step(210.,m)*(1.-water),leaf=step(8.,m)*step(m,40.),em=step(60.,m)*step(m,180.)*m/170.;
 vec3 spec=vec3(0.);
 if(water>.5){vec2 q=vec2(w.x*.045,w.y*.11);float r1=n(q+vec2(uT*.35,uT*.2)),r2=n(q*2.3-vec2(uT*.5,-uT*.3)),r=r1*.6+r2*.4;N.xy=vec2(r1-r2,r-.5)*.9;
  c*=.9+.22*floor(r*4.)/3.;vec2 rv=(px+vec2((r-.5)*9.,-30.-r2*10.))/uR;if(texture2D(uA,rv).b*255.<240.&&rv.y>0.)c=mix(c,texture2D(uS,rv).rgb*vec3(.75,.9,1.),.3);
  c=mix(c,uSky,.13+.12*uLow);spec=uSun*step(.80-.05*uLow,r)*step(.62,n(w*.16+uT*.4))*(.55*(1.-uNight)+.1);}
 vec3 L=normalize(vec3(-.5,-.55,.65));float Z=sqrt(max(0.,1.-dot(N.xy,N.xy)));float d=dot(vec3(N.xy,Z),L);
 float day=mix(.80,1.17,smoothstep(.05,1.05,d));if(water>.5)day=1.;float cl=smoothstep(.56,.70,n(w*.0042+vec2(uT*.012,0.))*.7+n(w*.013+vec2(uT*.02,1.))*.3);day*=1.-.17*cl*(1.-uNight);
 vec3 li=uAmb*day;float leafy=leaf*max(0.,-d+.55)*uLow;li+=uSun*leafy*vec3(.5,.55,.1);
 float by=bay(px);vec3 air=vec3(0.);
 for(int i=0;i<${NL};i++){vec4 P=uP[i];if(P.z<1.)continue;vec2 t=P.xy-px;float D=length(t*vec2(1.,1.18));float s=clamp(1.-D/P.z,0.,1.);s*=s*(3.-2.*s);vec4 Q=uQ[i];if(Q.z>0.){float k=dot(normalize(-t),Q.xy);s*=smoothstep(Q.z,Q.z+.12,k);}
  if(s>0.){s=floor(s*7.+by)/7.;float f=.55+.6*max(0.,dot(vec3(N.xy,Z),normalize(vec3(t,46.))));li+=uK[i]*s*f*P.w;air+=uK[i]*s*P.w*(Q.z>0.?.10:.035);}
  if(road+water>.5&&Q.z==0.){vec2 g=vec2(t.x+(water>.5?N.x*10.:0.),t.y);float k=exp(-g.x*g.x/(water>.5?60.:26.))*smoothstep(P.z*1.7,0.,-g.y)*step(g.y,4.);spec+=uK[i]*k*P.w*(water>.5?.45:.13);}}
 vec3 o=c*li;o+=mix(c,vec3(1.,.82,.5),.45)*em*uNight*1.15;o+=spec+air*uNight;
 // low sun rakes through as soft shafts
 float ray=n(vec2(w.x*.012+w.y*.007+uT*.01,3.));o+=uSun*uLow*.10*floor(smoothstep(.45,.85,ray)*4.+by)/4.;
 float lum=dot(o,vec3(.3,.59,.11));o=mix(vec3(lum),o,1.07);o=mix(o*vec3(.95,.93,1.09),o*vec3(1.03,1.,.95),smoothstep(.12,.7,lum));
 gl_FragColor=vec4(o,1.);}`;
function img(I,N,sx,sy,w,h,x,y,al=1){x=Math.round(x);y=Math.round(y);if(al<1){s2.globalAlpha=al}s2.drawImage(I,sx,sy,w,h,x,y,w,h);if(al<1)s2.globalAlpha=1;if(gl&&N&&al>.6)a2.drawImage(N,sx,sy,w,h,x,y,w,h)}
const spr=(k,x,y,al)=>{const a=TOWN[k];img(IMG.town,IMG.town_n,a[0],a[1],a[2],a[3],x-a[4],y-a[5],al)};
const sman=(I,N,c,r,x,y)=>img(I,N,c*48,r*64,48,64,x-24,y-60);
const sshadow=(x,y,r,h=.34)=>{s2.fillStyle=`rgba(41,30,66,${h})`;for(let j=-3;j<=3;j++){const w=Math.round(r*Math.sqrt(1-j*j/12));s2.fillRect(Math.round(x)-w+3,Math.round(y)+j,w*2,1)}};
function drawCity(px,py,m,live){if(shakeT>0){shakeT-=1/60;px+=Math.round(rnd(-4,4)*Math.min(1,shakeT*5));py+=Math.round(rnd(-3,3)*Math.min(1,shakeT*5))}const X=Math.round(clamp(px-W/2,0,MW-W)),Y=Math.round(clamp(py-HH/2,0,MH-HH)),t=performance.now()/1000,dk=dark(m);cam.x=X;cam.y=Y;
 if(sc.width!==W||sc.height!==HH){for(const c of[sc,ac_,gc,oc]){c.width=W;c.height=HH}for(const c of[gc,oc]){c.style.width=W*CS+'px';c.style.height=HH*CS+'px'}}s2.imageSmoothingEnabled=a2.imageSmoothingEnabled=false;
 for(let j=0;j<2;j++)for(let i=0;i<3;i++){const x=i*1536-X,y=j*1536-Y;if(x<W&&y<HH&&x>-1536&&y>-1536){const ax=Math.max(0,-x),ay=Math.max(0,-y),w=Math.min(1536-ax,W-x-ax),h=Math.min(1536-ay,HH-y-ay);s2.drawImage(IMG['city'+(j*3+i)],ax,ay,w,h,x+ax,y+ay,w,h)}}
 if(gl)a2.drawImage(IMG.surf,X/2,Y/2,W/2,HH/2,0,0,W,HH);
 // everything upright, sorted by its feet
 const L=[],vis=[];for(let y=Math.max(0,(Y-60)/BK|0);y<=Math.min(MH/BK-1,(Y+HH+340)/BK|0);y++)for(let x=Math.max(0,(X-160)/BK|0);x<=Math.min(BW-1,(X+W+160)/BK|0);x++)for(const o of BUCK[y*BW+x]){const a=o.a,l=o.x-a[4]-X,tp=o.y-a[5]-Y;if(l>W||tp>HH||l+a[2]<0||tp+a[3]<0)continue;L.push(o)}
 const hx=me.x,hy=me.y,on=(x,y)=>x>X-80&&x<X+W+80&&y>Y-80&&y<Y+HH+110;
 const D=(z,f)=>L.push({z,f});
 for(const c of cars)if(on(c.x,c.y))D(c.y+10,()=>{sshadow(c.x-X,c.y-Y+8,26);carS(c.k,c.a,c.x-X,c.y-Y)});
 if(live){for(const p of peds)if(on(p.x,p.y))D(p.y,()=>{sshadow(p.x-X,p.y-Y,10);drawPed(p,p.x-X,p.y-Y)});
  for(const d of dogs)if(on(d.x,d.y))D(d.y,()=>{sshadow(d.x-X,d.y-Y,9);drawDog(d,d.x-X,d.y-Y)});
  if(papz)D(papz.y+10,()=>{sshadow(papz.x-X,papz.y-Y+8,26);carS('van',papz.a,papz.x-X,papz.y-Y)});
  D(car.y+10,()=>{sshadow(car.x-X,car.y-Y+8,26);carS('me',car.a,car.x-X,car.y-Y)});
  drawEnc(D,X,Y,on);if(foot.on)D(foot.y,()=>{streetAlvin(X,Y)})}
 L.sort((a,b)=>a.z-b.z);for(const o of L){if(o.f){o.f();continue}const a=o.a,x=o.x-a[4]-X,y=o.y-a[5]-Y;let al=1;if(live&&o.t&&o.z>hy){const u=hx-X,v2=hy-Y-22;const e=encHold()?-22:6;if(u>x+e&&u<x+a[2]-e&&v2>y+4-(e<0?16:0)&&v2<y+a[3]-8)al=.42}if(live&&al===1&&o.t&&enc&&encHold())for(const w of enc.w){const u=w.x-X,v2=w.y-Y-26;if(o.z>w.y&&u>x-14&&u<x+a[2]+14&&v2>y-10&&v2<y+a[3])al=.42}
  if(o.c)carS(o.c[0],o.c[1],o.x-X,o.y-Y,al);else if(o.dest!==undefined)img(IMG.dest,IMG.dest_n,a[0],a[1],256,256,x,y,al);else img(IMG.town,IMG.town_n,a[0],a[1],a[2],a[3],x+(LEAFY.test(o.k)&&!calm&&Math.sin(t*1.1+o.x*.05)>.93?1:0),y,al)}
 if(live)for(const p of pick_)if(on(p.x,p.y)){const x=p.x-X,y=p.y-Y+Math.sin(t*4+p.x)*3;sshadow(x,p.y-Y+9,8);if(p.k==='cash')s2.drawImage(IMG.icons,32,0,16,16,Math.round(x)-16,Math.round(y)-24,32,32);else{const a=ATL.frappe;s2.drawImage(IMG.props,a[0],a[1],a[2],a[3],Math.round(x-a[2]*.75),Math.round(y-a[3]*1.5+6),a[2]*1.5|0,a[3]*1.5|0)}}
 // ---- light
 const sk=sky(m),low=m%1440>300&&m%1440<520?1-Math.abs(m%1440-400)/120:m%1440>930&&m%1440<1150?1-Math.abs(m%1440-1050)/115:0;let nl=0;const P=new Float32Array(NL*4),Q=new Float32Array(NL*4),C=new Float32Array(NL*3),hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
 const add=(x,y,r,c,i,dir,cs)=>{x-=X;y-=Y;if(nl>=NL||x<-r||y<-r||x>W+r||y>HH+r)return;P.set([x,y,r,i],nl*4);Q.set([dir!==undefined?Math.cos(dir):0,dir!==undefined?Math.sin(dir):0,cs||0,0],nl*4);C.set(hex(c),nl*3);nl++};
 if(dk>.04){if(live&&!foot.on)add(car.x+Math.cos(car.a)*20,car.y+Math.sin(car.a)*20,230,'#fff0cc',1.1*dk,car.a,.78);else if(live)add(foot.x,foot.y-20,90,'#ffe0b0',.5*dk);
  for(const p of PLACES)add(p.dx,p.dy-60,170,p.mom?MOM[p.id].col:COLP[p.id],.75*dk);for(const c of cars)if(on(c.x,c.y))add(c.x+Math.cos(c.a)*20,c.y+Math.sin(c.a)*20,150,'#ffe9b0',.75*dk,c.a,.8);
  for(const q of TREEL)if(q[2]==='xt')add(q[0],q[1],210,(t*1.4|0)%2?'#ffb070':'#9af0c0',.7*dk);const lm=LAMPS.filter(l=>on(l[0],l[1])).sort((a,b)=>Math.hypot(a[0]-hx,a[1]-hy)-Math.hypot(b[0]-hx,b[1]-hy));for(const l of lm)add(l[0],l[1]+26,112,'#ffb868',.62*dk);
  add(1402*3,(796*3)-160,340,'#fff3d9',.9*dk,t*.7%6.283,.93)}
 if(live){for(const p of snaps)if(p.fl>.1)add(p.x,p.y-30,170,'#ffffff',1.2);if(enc&&encHold())for(const w of enc.w)if(w.st==='scream')add(w.x,w.y-30,130,MOM[w.m].col,.5)}
 const dr=live&&!foot.on&&(car.boost>0&&car.v>260)&&!calm;
 cx=o2;o2.clearRect(0,0,W,HH);
 if(gl){gl.viewport(0,0,W,HH);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T_[0]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sc);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,T_[1]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,ac_);
  const g=mix(sk.map(v=>v/255),[1,1,1],.12*(1-dk));gl.uniform2f(U.uR,W,HH);gl.uniform2f(U.uC,X,Y);gl.uniform1f(U.uT,t%1000);gl.uniform3f(U.uAmb,...g);gl.uniform3f(U.uSun,...mix([1,.94,.8],[1,.62,.34],low).map(v=>v*(1-dk*.8)));gl.uniform3f(U.uSky,...mix(mix([.62,.86,1],[1,.66,.5],low),[.10,.09,.28],dk));gl.uniform1f(U.uNight,dk);gl.uniform1f(U.uLow,low*(1-dk*.7));gl.uniform2f(U.uB,dr?car.vx*.05:0,dr?car.vy*.05:0);gl.uniform2f(U.uMe,hx-X,hy-Y);gl.uniform4fv(U.uP,P);gl.uniform4fv(U.uQ,Q);gl.uniform3fv(U.uK,C);gl.drawArrays(gl.TRIANGLES,0,3)}
 else{o2.drawImage(sc,0,0);ambient(rgb(sk));for(let i=0;i<nl;i++)if(!Q[i*4+2])lamp(P[i*4],P[i*4+1],Math.round(P[i*4+2]/20)*20,'#ffcf8a');applyLight()}
 // ---- crisp layer: tree lights, route, names, markers
 if(dk>.3)for(const q of TREEL)if(on(q[0],q[1]))for(let i=0;i<9;i++)if((t*2.4+i|0)%3)rect(['#ffd267','#ff7184','#58e3cb'][i%3],q[2]==='xt'?q[0]-X+Math.sin(i*2.4)*(6+i*4):q[0]-X+Math.sin(i*2)*3,q[2]==='xt'?q[1]-Y-70+i*13:q[1]-Y-30+i*8,3,3);
 if(!live)return;
 const big_=foot.on?8:16;
 if(gps&&!encHold()){if(!gpsF||gpsF.id!==gps)gpsF={id:gps,f:fieldTo(gps)};let x=hx,y=hy;const R=[[x,y]];for(let i=0;i<44;i++){const n=ahead(gpsF.f,x,y,2);if(n[2]<=4)break;x=n[0];y=n[1];R.push([x,y])}for(let k=0;k<2;k++)for(let i=1;i<R.length-1;i++){R[i][0]=(R[i-1][0]+R[i][0]*2+R[i+1][0])/4;R[i][1]=(R[i-1][1]+R[i][1]*2+R[i+1][1])/4}
  cx.lineCap='round';cx.lineJoin='round';for(const[c,w,a]of[['#15132e',9,.55],['#58e3cb',5,.95]]){cx.globalAlpha=a;cx.strokeStyle=c;cx.lineWidth=w;cx.setLineDash([12,10]);cx.lineDashOffset=-(t*26%22);cx.beginPath();R.forEach((p,i)=>i>1&&(i===2?cx.moveTo(p[0]-X|0,p[1]-Y|0):cx.lineTo(p[0]-X|0,p[1]-Y|0)));cx.stroke()}cx.setLineDash([]);cx.globalAlpha=1}
 for(const p of PLACES){const x=p.dx-X,y=p.by-Y;if(x<-120||x>W+120||y<-60||y>HH+40)continue;const ap=S.ap.find(a=>a.at===p.id&&!a.done&&a.d===S.day&&S.min>=a.a-30&&S.min<=a.b),b=Math.sin(t*4)*3;if(ap||gps===p.id){const i=EM.indexOf(ap?'exclamation':'star');cx.drawImage(IMG.emotes,i%5*16,(i/5|0)*16,16,16,Math.round(x-16),Math.round(y-42+b),32,32)}txt(p.n,x,y-8,p.mom?MOM[p.id].col:'#fff3d9',big_)}
 if(papz&&(t*5|0)%4===0){const i=EM.indexOf('stars');cx.drawImage(IMG.emotes,i%5*16,(i/5|0)*16,16,16,Math.round(papz.x-X-16),Math.round(papz.y-Y-60),32,32)}
 {const by=hy-Y-(foot.on?72:46)+Math.sin(t*5)*2,s=foot.on?1:1.6;for(const[c,g]of[['#15132e',2],['#ffd267',0]])for(let i=0;i<6;i++)rect(c,hx-X-(6-i)*s-g,by+i*s-g,(6-i)*2*s+g*2,s+g*2)}
 encHud(X,Y,t);
 if(flash>0){cx.globalAlpha=Math.min(1,flash*2);rect('#fff',0,0,W,HH);cx.globalAlpha=1}
 if(gps&&!encHold()){const a=routeDir(foot.on?5:9);if(a!==null){arrowA=arrowA===null?a:arrowA+turnTo(a,arrowA)*.18;const r=(foot.on?44:62)+Math.sin(t*6)*3;cx.save();cx.translate(hx-X+Math.cos(arrowA)*r,hy-Y-(foot.on?26:4)+Math.sin(arrowA)*r);cx.rotate(arrowA);const z=foot.on?.8:1.15;cx.scale(z,z);for(const[c,g]of[['#15132e',4],['#58e3cb',0]]){cx.fillStyle=c;cx.beginPath();cx.moveTo(14+g,0);cx.lineTo(-9-g,-12-g);cx.lineTo(-3,0);cx.lineTo(-9-g,12+g);cx.fill()}cx.restore()}else arrowA=null}
 if(S.en<22){const c=(1-S.en/22)*(.5+.5*Math.sin(t*1.3))*HH*.3;cx.fillStyle='#15132e';for(let i=0;i<W;i+=6){const e=c*(1-Math.pow((i-W/2)/(W/2),2)*.35);cx.fillRect(i,0,6,Math.round(e));cx.fillRect(i,HH-Math.round(e),6,HH)}}}
