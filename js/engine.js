// Canvas, input, sprites, light and sound.
const $=i=>document.getElementById(i),cv=$('c');let cx=cv.getContext('2d',{alpha:false});
let W=234,HH=506,K=5,CS=1;                      // internal pixels, device scale
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>v<a?a:v>b?b:v,hash=(x,y)=>{let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let bg=cv,light=document.createElement('canvas'),lx=light.getContext('2d');
let zoom=1,KB=5;
// rooms and mini-games use the base scale; the street view pulls the camera back
function resize(){const d=Math.min(devicePixelRatio||1,3),w=innerWidth*d,h=innerHeight*d;KB=Math.max(1,Math.round(Math.min(w/232,h/(h>w?430:290))));K=Math.max(KB>1?2:1,Math.round(KB*zoom));W=Math.ceil(w/K);HH=Math.ceil(h/K);CS=K/d;
 cv.width=light.width=W;cv.height=light.height=HH;cv.style.width=W*CS+'px';cv.style.height=HH*CS+'px';lx.imageSmoothingEnabled=false}
addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,300));resize();
const IMG={};
const load=(k,s)=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>{IMG[k]=i;ok()};i.onerror=()=>no(Error('missing '+s));i.src='assets/'+s});
// ---------- sprites
function prop(id,x,y){const a=ATL[id];if(a)cx.drawImage(IMG.props,a[0],a[1],a[2],a[3],Math.round(x-a[4]),Math.round(y-a[5]),a[2],a[3])}
const WHO={Alvin:0,act:1,Melody:2,Brielle:3,Zara:4,London:5,Alyssa:6,Keisha:7};
function man(who,col,row,x,y,alpha=1){if(alpha<1)cx.globalAlpha=alpha;cx.drawImage(IMG.chars,WHO[who]*192+col*48,row*64,48,64,Math.round(x)-24,Math.round(y)-60,48,64);cx.globalAlpha=1}
function shadow(x,y,r){cx.fillStyle='rgba(21,19,46,.32)';for(let j=-2;j<=2;j++){const w=Math.round(r*Math.sqrt(1-j*j/7));cx.fillRect(Math.round(x)-w,Math.round(y)+j,w*2,1)}}
const EM='swirl,music,faceSad,drop,circle,stars,laugh,faceHappy,dots3,cash,star,idea,_,dots2,bars,sleeps,hearts,exclamations,dots1,anger,sleep,heartBroken,exclamation,cross,alert,question,heart,drops,cloud,faceAngry'.split(',');
function emote(n,x,y){const i=EM.indexOf(n);if(i>=0)cx.drawImage(IMG.emotes,i%5*16,(i/5|0)*16,16,16,Math.round(x)-8,Math.round(y)-16,16,16)}
const IC=['alert','bolt','cash','check','clock','gift','heart','home','message','pause','phone','star'];
function icon(n,x,y){cx.drawImage(IMG.icons,IC.indexOf(n)*16,0,16,16,Math.round(x),Math.round(y),16,16)}
// crisp pixel text: draw once, threshold, cache
const TX={};
function label(s,col='#fff3d9',size=8,out='#15132e'){const k=s+col+size+out;if(TX[k])return TX[k];const c=document.createElement('canvas'),g=c.getContext('2d',{willReadFrequently:true}),f=`${size}px Silkscreen`;g.font=f;const w=Math.ceil(g.measureText(s).width)+4;c.width=w;c.height=size+4;g.font=f;g.textBaseline='alphabetic';g.fillStyle='#fff';g.fillText(s,2,size);
 const d=g.getImageData(0,0,w,size+4),n=g.createImageData(w,size+4),P=x=>(x.length<5?[1,2,3].map(i=>parseInt(x[i]+x[i],16)):[1,3,5].map(i=>parseInt(x.slice(i,i+2),16))),a=P(col),b=out&&P(out),on=(x,y)=>x>=0&&y>=0&&x<w&&y<size+4&&d.data[(y*w+x)*4+3]>110;
 for(let y=0;y<size+4;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;let q=null;if(on(x,y))q=a;else if(b&&(on(x-1,y)||on(x+1,y)||on(x,y-1)||on(x,y+1)))q=b;if(q){n.data[i]=q[0];n.data[i+1]=q[1];n.data[i+2]=q[2];n.data[i+3]=255}}
 g.putImageData(n,0,0);return TX[k]=c}
function txt(s,x,y,col,size,al='c',out){const t=label(String(s),col,size,out);cx.drawImage(t,Math.round(al==='c'?x-t.width/2:al==='r'?x-t.width:x),Math.round(y));return t.width}
function rect(c,x,y,w,h){cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function panel(x,y,w,h,c='#15132e',b){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);const box=(q,i)=>{rect(q,x+2+i,y+i,w-4-i*2,h-i*2);rect(q,x+i,y+2+i,w-i*2,h-4-i*2)},nv=c==='#15132e';if(nv){box('#0b0c2e',0);if(w>30&&h>18){box(b||'#3f90f3',1);rect('#bfeaff',x+4,y+1,w-8,1);rect('#1b45ad',x+4,y+h-3,w-8,2);box('#0b0c2e',3);rect('#1b2d86',x+5,y+4,w-10,h-8);rect('#23399c',x+5,y+4,w-10,Math.max(1,(h-8)*.4|0))}else if(b)box(b,1),box('#1b2d86',2);return}
 box(b||'#0b0c2e',0);if(w>10&&h>10){box(c,1);rect('rgba(255,255,255,.42)',x+3,y+1,w-6,1);rect('rgba(11,12,46,.34)',x+3,y+h-3,w-6,2)}else box(c,b?1:0)}
// ---------- particles (pooled)
const PT=[];
function puff(x,y,n,o={}){for(let i=0;i<n;i++){let p=PT.find(q=>q.l<=0);if(!p){if(PT.length>260)return;PT.push(p={})}const a=rnd(6.28),v=rnd(o.v||30);p.x=x;p.y=y;p.vx=Math.cos(a)*v+(o.vx||0);p.vy=Math.sin(a)*v+(o.vy||0);p.g=o.g||0;p.l=p.m=rnd(.4,1)*(o.l||.7);p.c=pick(o.c||['#fff3d9']);p.s=o.s||2;p.t=o.t}}
const confetti=(x,y,n=40)=>puff(x,y,n,{v:90,vy:-50,g:120,l:1.6,s:2,c:['#bb95ff','#ffd267','#ff6861','#ff83cb','#58e3cb','#ff994e']});
function particles(dt,ox=0,oy=0){for(const p of PT)if(p.l>0){p.l-=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.l<p.m*.3&&(p.l*30|0)%2)continue;if(p.t)txt(p.t,p.x-ox,p.y-oy,p.c);else rect(p.c,p.x-ox,p.y-oy,p.s,p.s)}}
const floaty=(t,x,y,c)=>puff(x,y,1,{v:1,vy:-22,l:1.8,t,c:[c||'#fff3d9']});
// sprite-sheet effects from pixelfx
const BU=[];
const burst=(k,x,y,d=0)=>{if(BU.length<24)BU.push({k,x,y,t:-d})};
function bursts(dt,ox=0,oy=0){for(const b of BU){b.t+=dt;const f=FXA[b.k];if(b.t<0)continue;const i=b.t/f[4]*f[3]|0;if(i>=f[3]){b.dead=1;continue}cx.drawImage(IMG.fx,i%f[5]*f[1],f[0]+(i/f[5]|0)*f[2],f[1],f[2],Math.round(b.x-ox-f[1]/2),Math.round(b.y-oy-f[2]/2),f[1],f[2])}for(let i=BU.length;i--;)if(BU[i].dead)BU.splice(i,1)}
// ---------- light: low-res multiply buffer with stepped (pixel) falloff
const GL={};
function glow(r,col){const k=r+col;if(GL[k])return GL[k];const c=document.createElement('canvas');c.width=c.height=r*2;const g=c.getContext('2d'),P=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),d=g.createImageData(r*2,r*2),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){let v=1-Math.hypot(x-r+.5,y-r+.5)/r;if(v<=0)continue;v=v*v*(3-2*v);const q=v*5,s=(Math.floor(q)+((q%1)*16>B[(y&3)*4+(x&3)]?1:0))/5,i=(y*r*2+x)*4;for(let j=0;j<3;j++)d.data[i+j]=P[j]*s;d.data[i+3]=255}
 g.putImageData(d,0,0);return GL[k]=c}
function ambient(col){lx.globalCompositeOperation='source-over';lx.fillStyle=col;lx.fillRect(0,0,W,HH);lx.globalCompositeOperation='lighter'}
function lamp(x,y,r,col){if(x<-r||y<-r||x>W+r||y>HH+r)return;lx.drawImage(glow(r,col),Math.round(x-r),Math.round(y-r))}
function cone(x,y,a,len,spread,col){lx.fillStyle=col;for(let i=3;i>0;i--){const l=len*(.55+i*.15),s=spread*(.5+i*.17);lx.globalAlpha=.34;lx.beginPath();lx.moveTo(x,y);lx.lineTo(x+Math.cos(a-s)*l,y+Math.sin(a-s)*l);lx.lineTo(x+Math.cos(a+s)*l,y+Math.sin(a+s)*l);lx.fill()}lx.globalAlpha=1}
function applyLight(){cx.globalCompositeOperation='multiply';cx.drawImage(light,0,0);cx.globalCompositeOperation='source-over'}
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),rgb=a=>`rgb(${a.map(v=>v|0)})`;
// colour of the sky light through the day
const SKY=[[0,[74,66,140]],[300,[80,72,150]],[390,[255,196,170]],[480,[255,238,222]],[660,[255,255,255]],[930,[255,250,236]],[1020,[255,206,150]],[1110,[214,130,150]],[1200,[104,86,160]],[1440,[74,66,140]],[2000,[74,66,140]]];
function sky(m){m%=1440;for(let i=1;i<SKY.length;i++)if(m<=SKY[i][0]){const a=SKY[i-1],b=SKY[i];return mix(a[1],b[1],(m-a[0])/(b[0]-a[0]))}return SKY[0][1]}
const dark=m=>{m%=1440;return m<330?1:m<420?1-(m-330)/90:m<1050?0:m<1170?(m-1050)/120:1};
// ---------- input: floating stick, keyboard, taps
const inp={x:0,y:0,on:false,sx:0,sy:0,px:0,py:0,id:null,taps:[],keys:{},held:new Map};
const toG=e=>[e.clientX/CS,e.clientY/CS];
cv.addEventListener('pointerdown',e=>{snd.wake();const[x,y]=toG(e);inp.taps.push([x,y]);inp.held.set(e.pointerId,[x,y]);if(inp.id===null){inp.id=e.pointerId;inp.sx=inp.px=x;inp.sy=inp.py=y;inp.on=true}try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
cv.addEventListener('pointermove',e=>{const[x,y]=toG(e);if(inp.held.has(e.pointerId))inp.held.set(e.pointerId,[x,y]);if(e.pointerId!==inp.id)return;inp.px=x;inp.py=y;const dx=x-inp.sx,dy=y-inp.sy,d=Math.hypot(dx,dy),M=22;if(d>M*1.7){inp.sx=x-dx/d*M*1.7;inp.sy=y-dy/d*M*1.7}});
const up=e=>{inp.held.delete(e.pointerId);if(e.pointerId===inp.id){inp.id=null;inp.on=false}};['pointerup','pointercancel','lostpointercapture'].forEach(t=>cv.addEventListener(t,up));
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('button')&&(e.key==='Enter'||e.key===' '))return;inp.keys[e.key.toLowerCase()]=1;if(e.key.startsWith('Arrow')||e.key===' ')e.preventDefault();if(e.repeat)return;onKey(e.key.toLowerCase())});
addEventListener('keyup',e=>{delete inp.keys[e.key.toLowerCase()]});addEventListener('blur',()=>{inp.keys={};inp.id=null;inp.on=false;inp.held.clear()});
let onKey=()=>{};
function stick(){let x=0,y=0;const k=inp.keys;if(k.arrowleft||k.a)x--;if(k.arrowright||k.d)x++;if(k.arrowup||k.w)y--;if(k.arrowdown||k.s)y++;if(x||y){const d=Math.hypot(x,y);return[x/d,y/d,1]}
 if(inp.on){const dx=inp.px-inp.sx,dy=inp.py-inp.sy,d=Math.hypot(dx,dy);if(d>4)return[dx/d,dy/d,Math.min(1,d/20)]}return[0,0,0]}
function drawStick(){if(!inp.on)return;const x=inp.sx,y=inp.sy;cx.globalAlpha=.4;for(let i=0;i<24;i++){const a=i/24*6.283;rect('#fff3d9',x+Math.cos(a)*22,y+Math.sin(a)*22,2,2)}const s=stick();cx.globalAlpha=.75;panel(x+s[0]*s[2]*20-7,y+s[1]*s[2]*20-7,14,14,'#fff3d9');cx.globalAlpha=1}
// ---------- sound: everything is synthesised, plus a few Kenney jingles (CC0)
// sound sheet: name -> [start, length] takes, cut from the owner's packs by tools/sfx.py
const SHEET={"tap":[[0.06,0.022]],"ok":[[0.1517,0.163]],"no":[[0.3843,0.139]],"start":[[0.5928,0.306]],"open":[[0.9691,0.147]],"close":[[1.1856,0.148]],"page":[[1.4034,0.6],[2.0734,0.395],[2.538,0.23]],"chipup":[[2.8376,0.5]],"chipdn":[[3.4076,0.139]],"coin":[[3.6161,0.6]],"pay":[[4.2861,0.7],[5.0561,0.319]],"buy":[[5.4454,0.122],[5.6372,0.353]],"lose$":[[6.0603,0.8]],"door":[[6.9303,0.8],[7.8003,0.8]],"door2":[[8.6703,0.455],[9.1954,0.5]],"level":[[9.7654,1.731]],"dooropen":[[11.5667,1.413]],"big":[[13.0493,0.93]],"melt":[[14.0488,1.051]],"died":[[15.1697,1.564]],"gain":[[16.8036,1.0]],"hug":[[17.8736,1.0]],"boost":[[18.9436,0.8]],"crash":[[19.8136,0.165],[20.0484,0.114]],"glass":[[20.2328,0.238],[20.5411,0.244]],"land":[[20.8554,0.441],[21.3663,0.466],[21.902,0.5]],"crown":[[22.472,1.227]],"fc":[[23.7686,0.103],[23.9416,0.105],[24.1164,0.11],[24.2963,0.108]],"fg":[[24.4739,0.147],[24.6907,0.15],[24.9107,0.157],[25.1373,0.139]],"fw":[[25.3466,0.26],[25.6768,0.249],[25.9955,0.248],[26.3139,0.249]],"fr":[[26.6326,0.096],[26.7988,0.142],[27.0106,0.142],[27.2225,0.081]],"swing":[[27.3735,0.38],[27.8231,0.441]],"spell":[[28.3346,0.98]],"bark":[[29.3849,0.103],[29.558,0.148]],"wake":[[29.7759,0.505]],"gift":[[30.3512,0.557],[30.9779,0.477]],"fall":[[31.5245,0.5]]},VARY=/^(f[cgwr]|land|crash|swing|bark|page|buy|pay)$/;
const snd=(()=>{let sheet=null,eng=null,mus=true,last={},ac,mg,sg,on=true,cur=null,want=null,nextT=0,step=0,buf={},noise;
 const wake=()=>{if(!on)return;if(!ac){try{ac=new(window.AudioContext||webkitAudioContext)}catch(e){return}mg=ac.createGain();mg.gain.value=mus?.17:0;mg.connect(ac.destination);sg=ac.createGain();sg.gain.value=.34;sg.connect(ac.destination);noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   for(const n of['win','lose','event','p1','p2','p3','soft','bell','vr0','vr1','vr2','vf','vw','vl'])fetch(`assets/${n}.mp3`).then(r=>r.arrayBuffer()).then(b=>new Promise((a,z)=>ac.decodeAudioData(b,a,z))).then(b=>buf[n]=b).catch(()=>{})}
  if(!sheet){sheet=1;fetch('assets/sfx.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((a,z)=>ac.decodeAudioData(b,a,z))).then(b=>sheet=b).catch(()=>{sheet=1})}
  if(ac.state!=='running')ac.resume().catch(()=>{})};
 const tone=(f,t,d,ty,v,to,out)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(out||sg);o.start(t);o.stop(t+d+.02)};
 const hit=(t,d,v,f,out,ty='highpass')=>{const s=ac.createBufferSource(),g=ac.createGain(),q=ac.createBiquadFilter();s.buffer=noise;q.type=ty;q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(q).connect(g).connect(out||sg);s.start(t,rnd(.4));s.stop(t+d+.02)};
 const N=n=>440*Math.pow(2,(n-69)/12);
 // songs: chord roots with shapes, bass pattern, lead lines. 16 steps per bar. original grooves, plus one public-domain carol for Christmas
 const m7=[0,3,7,10],M7=[0,4,7,11],d7=[0,4,7,10];
 const SONG={
  title:{bpm:88,sw:.22,ch:[[53,M7],[52,m7],[50,m7],[48,M7],[53,M7],[52,m7],[50,m7],[55,d7]],bass:'0..0..5.0.0.7...',lead:'9.7.5...4.5.....|7...4.2.0.......|5.7.9...12.9.7...|7.......4.5.7...|9.7.5...4.5.7.9.|7...4.7.12......|14.12.9.7...5...|7.....5.4.2.....',k:'x..x..x...x..x..',s:'....x.......x..x',h:'x.xxx.x.x.xxx.x.',key:60},
  drive:{bpm:106,sw:.16,ch:[[45,m7],[45,m7],[50,m7],[52,m7],[45,m7],[43,d7],[41,M7],[40,d7]],bass:'0.0..0.7..10.0.7.',lead:'0...3.5.7...5.3.|0.......10.12.10...|5...7.8.7...5.3.|7...5...3.2.....|12...10.7.5.3.5.7.|10...8.7...5.....|8.7.5.3.5...0...|2...4.....8.7...',k:'x...x...x...x.x.',s:'....x.......x...',h:'..x...x...x...xx',key:69},
  home:{bpm:80,sw:.25,ch:[[48,M7],[45,m7],[50,m7],[55,d7]],bass:'0.....0...7.....',lead:'4...7...11...7...|9...7...4.2.....|5...9...12...9...|11...9...7.5.....',k:'x.......x.x.....',s:'....x.......x...',h:'x...x...x...x...',key:60},
  mini:{bpm:134,sw:0,ch:[[52,m7],[52,m7],[48,M7],[50,d7]],bass:'0.12.0.12.0.12.0.12.',lead:'0.0.3.0.7.0.3.5.|7.7.10.7.12.10.7.5.|8.8.7.8.3.0.3.5.|2.2.5.2.9.7.5.2.',k:'x...x...x...x...',s:'....x.......x.xx',h:'x.x.x.x.x.x.x.x.',key:64},
  fight:{bpm:148,sw:0,ch:[[48,M7],[48,M7],[43,d7],[43,d7],[43,d7],[48,M7]],bass:'0.0.7.0.0.0.7.10.',lead:'4.4.7.......4.4.|7.......4.7.12...|11...9...9...7...|2.4.5.2.....2.4.|5.......2.5.11.9.|7...11...12.......',k:'x...x...x...x.x.',s:'....x.......x..x',h:'x.xxx.xxx.xxx.xx',key:69},
  xmas:{bpm:86,sw:.08,ch:[[53,M7],[48,d7],[53,M7],[48,d7],[48,d7],[48,M7],[53,M7],[48,d7]],bass:'0...7...0...7...',lead:'12..10 9.7.5.7.9.5.|7 9 10 7 9..7 5.4.5...|12..10 9.7.5.7.9.5.|7 9 10 7 9..7 5.4.5...|7..9 10.7.9..10 12.7.|9 11 12.14 16 17.16.14.12...|12..10 9.7.5.7.9.5.|14 14 14 14 12..10 9.7.5...',k:'x.....x.x.....x.',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',key:60,bell:1}};
 for(const k in SONG){const s=SONG[k];const fix=l=>{const r=[];for(const q of l.match(/\d+|\./g))r.push(q==='.'?null:+q);while(r.length<16)r.push(null);return r.slice(0,16)};s.L=s.lead.split('|').map(fix);s.B=fix(s.bass)}
 function sched(){if(!ac||!cur||ac.state!=='running')return;const s=SONG[cur],q=60/s.bpm/4;if(nextT<ac.currentTime)nextT=ac.currentTime+.05;while(nextT<ac.currentTime+.18){const i=step%16,b=step/16|0,c=s.ch[b%s.ch.length],t=nextT+(i%2?q*s.sw:0),L=s.L[b%s.L.length][i],B=s.B[i];
   if(B!==null)tone(N(c[0]-12+B),t,q*2.6,'triangle',.62,0,mg);if(L!==null&&(b%16<12||s.bell)){tone(N(s.key+L),t,q*3.4,'square',.13,0,mg);tone(N(s.key+L)*1.004,t+.012,q*3,'square',.07,0,mg)}
   if(i===0||i===6||i===10)c[1].forEach((n,j)=>tone(N(c[0]+12+n),t+j*.012,q*2.4,'sawtooth',.045,0,mg));
   if(s.k[i]==='x')tone(130,t,.13,'sine',.8,42,mg);if(s.s[i]==='x'){hit(t,.13,.26,1600,mg);tone(210,t,.07,'triangle',.25,120,mg)}if(s.h[i]==='x')hit(t,s.bell?.05:.03,s.bell?.13:.08,s.bell?6200:8000,mg);
   nextT+=q;step++}}
 setInterval(sched,45);
 const S={sting:t=>{for(const[f,d]of[[196,0],[196,.12],[262,.24]])tone(f,t+d,.12,'sawtooth',.26);for(const f of[311,392,523])tone(f,t+.36,.6,'sawtooth',.13);hit(t+.36,.4,.4,1200,null,'bandpass')},yell:t=>{for(const[f,v]of[[430,.2],[648,.13],[871,.09],[1310,.05]]){tone(f*.82,t,.07,'sawtooth',v,f);tone(f,t+.06,.2,'sawtooth',v,f*.86)}hit(t,.24,.22,1500,null,'bandpass')},whoosh:t=>hit(t,.2,.5,700,null,'bandpass'),ring2:t=>{[523,622,784,1047].forEach((f,i)=>tone(f,t+i*.09,.3,'triangle',.22))},tap:t=>tone(520,t,.05,'square',.22,760),ok:t=>{tone(660,t,.07,'square',.22);tone(990,t+.07,.12,'square',.22)},no:t=>{tone(220,t,.11,'square',.26,160);tone(150,t+.1,.18,'square',.26,90)},coin:t=>{tone(988,t,.06,'square',.2);tone(1319,t+.06,.2,'square',.2)},pay:t=>{for(let i=0;i<4;i++)tone(900-i*120,t+i*.05,.06,'square',.16)},bump:t=>{hit(t,.16,.7,300,null,'lowpass');tone(120,t,.14,'triangle',.5,50)},door2:t=>{hit(t,.06,.5,500,null,'lowpass');hit(t+.07,.09,.6,260,null,'lowpass')},honk:t=>{tone(392,t,.2,'sawtooth',.2);tone(494,t,.2,'sawtooth',.2)},door:t=>{tone(784,t,.18,'triangle',.4);tone(622,t+.16,.3,'triangle',.4)},flash:t=>{hit(t,.09,.4,3000)},gulp:t=>{tone(300,t,.09,'sine',.5,520);tone(340,t+.12,.1,'sine',.5,620)},drum:t=>{hit(t,.09,.5,900);tone(180,t,.1,'triangle',.5,90)},kazoo:t=>{tone(330,t,.22,'sawtooth',.22,392);tone(334,t,.22,'square',.1,396)},horn:t=>{for(const f of[466,470,587])tone(f,t,.5,'sawtooth',.16)},gong:t=>{for(const f of[98,147,233,311])tone(f,t,1.8,'sine',.22)},step:t=>hit(t,.025,.1,1200),ring:t=>{for(let i=0;i<8;i++)tone(i%2?1175:932,t+i*.055,.05,'square',.2);for(let i=0;i<8;i++)tone(i%2?1175:932,t+.6+i*.055,.05,'square',.2)},crowd:t=>{for(let i=0;i<5;i++)hit(t+i*.09,.3,.22,900+i*200,null,'bandpass')},haha:t=>{for(let i=0;i<4;i++)hit(t+i*.11,.09,.35,1100,null,'bandpass')},splat:t=>{hit(t,.3,.8,500,null,'lowpass');tone(260,t,.25,'sine',.5,60)},frog:t=>{tone(180,t,.06,'square',.25,260);tone(180,t+.09,.1,'square',.25,320)}};
 return{wake,sfx(n){if(!on||!ac||ac.state!=='running')return;const now=ac.currentTime;if(now-(last[n]??-1)<.09)return;last[n]=now;if(SHEET[n]&&sheet&&sheet!==1){const q=pick(SHEET[n]),b=ac.createBufferSource();b.buffer=sheet;if(VARY.test(n))b.playbackRate.value=rnd(.93,1.08);b.connect(sg);b.start(0,q[0],q[1]);return}if(buf[n]){const b=ac.createBufferSource();b.buffer=buf[n];b.connect(sg);b.start();return}if(S[n])S[n](ac.currentTime)},blip(p){if(on&&ac&&ac.state==='running')tone(p,ac.currentTime,.035,'square',.07)},
  music(n){if(cur!==n){cur=n;step=0;nextT=0}},toggle(){on=!on;if(ac)on?ac.resume():ac.suspend();else if(on)wake();return on},get on(){return on},engine(v,b){if(!ac||ac.state!=='running')return;if(!eng){if(v<=0)return;const g=ac.createGain(),f=ac.createBiquadFilter(),o=ac.createOscillator(),p=ac.createOscillator();g.gain.value=0;f.type='lowpass';f.frequency.value=260;o.type='sawtooth';p.type='square';o.connect(f);p.connect(f);f.connect(g).connect(sg);o.start();p.start();eng={g,f,o,p}}const t=ac.currentTime,h=38+v*62+(b?16:0);eng.o.frequency.setTargetAtTime(h,t,.09);eng.p.frequency.setTargetAtTime(h*.5,t,.09);eng.f.frequency.setTargetAtTime(170+v*340+(b?160:0),t,.1);eng.g.gain.setTargetAtTime(on&&v>0?.1+v*.09:0,t,.12)},musicToggle(){mus=!mus;if(mg)mg.gain.value=mus?.17:0;return mus},get mus(){return mus},pause(h){if(ac&&on)h?ac.suspend():ac.resume()}}})();
document.addEventListener('visibilitychange',()=>snd.pause(document.hidden));addEventListener('pointerdown',()=>snd.wake(),{passive:true});
