// The moms' reactions, from the supplied "Yell" art: overhead in the room, big-head cut-in for a meltdown.
// Timing is the art pack's: annoyed 550, mad 400, then wind up 110 and scream 220 on repeat, mad 220.
const yellF=(ms,n)=>{if(ms<550)return 0;if((ms-=550)<400)return 1;ms-=400;if(ms<n*330)return ms%330<110?2:3;return (ms-n*330)<220?1:0};
const YELLS=['ALVIN!','AGAIN?!','WHERE WERE YOU?!','TWELVE KIDS!','ANSWER ME!','UNBELIEVABLE!'];
// 0 calm, 1 annoyed, 2 mad. Heads swell with it everywhere a mom appears.
const mood=m=>{const l=lvl(m);return l>=3?2:l?1:0},puffF=ms=>ms<260?1:ms<980?2:ms<1200?1:0,REACT={};
// anything that annoys her shows on her face right away
function irk(m,n){if(n<4||!S||S.day===LAST)return;if(n>=9)RAGE[m]=performance.now()+2600;yellAt(m,n>=10?4:-1)}
function momMad(n,p){if(!S||n.kid||n.mv||!MOMS.includes(n.who)||S.day===LAST)return -1;const now=performance.now(),q=mood(n.who);if(n.yl){const ms=now-n.yl,soft=n.yn<0,f=soft?puffF(ms):yellF(ms,n.yn);if(ms>(soft?1200:1170+n.yn*330)){n.yl=0;n.yc=now+(q>1?rnd(3500,6500):rnd(4500,8000))}else{if(f===3&&n.yf!==3)snd.sfx('yell');if(f===2&&n.yf!==2)snd.sfx('step');n.yf=f;return f}}
 if(!q)return -1;if(!busy&&Math.hypot(n.x-p.x,n.y-p.y)<(q>1?130:95)&&now>(n.yc||0))roomYell(n,q>1?0:-1);return 0}
function roomYell(n,k){n.yl=performance.now();n.yn=k||rnd(4,6)|0;n.yf=-1}
const yellAt=(m,k)=>{if(mode==='room'&&room){const n=room.npc.find(n=>n.who===m);if(n)roomYell(n,k)}};
// conversation portrait: she grows out of the frame while she talks
function bigHead(c,m,lv){const g=c.getContext('2d'),row=MOMS.indexOf(m),t0=performance.now();let last=-1;const f_=()=>{if(!c.isConnected)return;const ms=performance.now()-t0;let f;if(lv>1){const u=ms%4200;f=u<180&&ms<400?1:u<2300?(u%330<110?2:3):u<2700?2:1}else{const u=ms%3600;f=u<200?0:u<420?1:u<1500?2:u<1900?1:0}if(f!==last){if(f===3&&ms<2400)snd.sfx('yell');last=f}g.clearRect(0,0,256,256);g.drawImage(IMG.yellh,f*256,row*256,256,256,f===3?Math.round(Math.sin(ms/16)*2):0,f===3?Math.round(Math.cos(ms/19)*1.4):0,256,256);requestAnimationFrame(f_)};f_()}
function drawMomMad(n,f){const j=f===3?Math.round(Math.sin(performance.now()/18)):0;cx.drawImage(IMG.yello,f*96,MOMS.indexOf(n.who)*96,96,96,Math.round(n.x)-48+j,Math.round(n.y)-90,96,96)}
// full-screen cut-in
function bigYell(m){return new Promise(ok=>{const c=$('yell'),g=c.getContext('2d'),k=Math.max(1,KB-1),w=Math.ceil(innerWidth*Math.min(devicePixelRatio||1,3)/k),h=Math.ceil(innerHeight*Math.min(devicePixelRatio||1,3)/k);c.width=w;c.height=h;c.className='on';busy++;const t0=performance.now(),N=5,row=MOMS.indexOf(m),line=pick(YELLS),W1=word('ALVIN!',Math.min(92,w*.34|0),['#fff','#ffd267','#ff994e'],'#7d1f2e'),W2=line==='ALVIN!'?null:word(line,Math.min(40,w*2.1/line.length|0),['#fff','#fff3d9','#ffb8c8'],'#7d1f2e');let last=-1,done=0;const col=MOM[m].col,dk=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),sh=(q)=>rgb(dk.map(v=>v*q));
 const end=()=>{if(done)return;done=1;c.className='';busy--;ok()};c.onclick=()=>{if(performance.now()-t0>500)end()};
 const f_=now=>{if(done)return;const ms=now-t0,f=yellF(ms,N);if(ms>1250+N*330)return end();if(f===3&&last!==3)snd.sfx('yell');if(f===2&&last!==2)snd.sfx('tap');last=f;const sx=f===3?Math.round(Math.sin(ms/14)*3):0,sy=f===3?Math.round(Math.cos(ms/17)*2):0,gx=w>h?w*.62:w*.66,gy=Math.round(h*.66);g.imageSmoothingEnabled=false;
  g.fillStyle=sh(.34);g.fillRect(0,0,w,h);const mx=gx-34,my=gy-150,n=26;for(let i=0;i<n;i++){const a=i/n*6.283+(f===3?ms*.0016:0),R=w+h;g.fillStyle=i%2?sh(.5):sh(.4);g.beginPath();g.moveTo(mx,my);g.lineTo(mx+Math.cos(a)*R,my+Math.sin(a)*R);g.lineTo(mx+Math.cos(a+6.283/n)*R,my+Math.sin(a+6.283/n)*R);g.fill()}
  for(let y=0;y<h;y+=4)for(let x=(y/4%2)*4;x<w;x+=8){const q=Math.hypot(x-mx,y-my)/(w*.95);if(q>.75&&hash(x,y)<(q-.75)*1.6){g.fillStyle='#15132e';g.fillRect(x,y,4,4)}}
  if(f===3)for(let i=0;i<9;i++){const r=((ms*.55+i*46)%420);g.strokeStyle=i%2?'#fff3d9':col;g.lineWidth=3;g.globalAlpha=Math.max(0,1-r/420);g.beginPath();g.arc(mx-20,my+30,r,2.5,3.9);g.stroke()}g.globalAlpha=1;
  g.fillStyle='rgba(21,19,46,.45)';for(const[x,r]of[[gx,58],[w*.2,42]])for(let j=-7;j<=7;j+=2){const q=r*Math.sqrt(1-j*j/60);g.fillRect(Math.round(x-q),gy+j,Math.round(q*2),2)}
  g.drawImage(IMG.yellb,f*256,row*256,256,256,Math.round(gx-128+sx),gy-240+sy,256,256);
  // Alvin, blown back
  const ax=Math.round(w*.17-(f===3?6:0)+sx*1.4);g.drawImage(IMG.big,(f<2?5:7)*192,0,192,256,ax-96,gy-240+(f===3?Math.round(Math.sin(ms/22)*2):0),192,256);
  if(f>=2){const q=f===3?1:.8,a=W1,low=gy-226-W1.height<8;if(!(low&&W2&&ms>1700))g.drawImage(a,Math.round(w/2-a.width*q/2-sx*2),Math.round((gy-226-W1.height<8?Math.min(gy+16,h-W1.height-8):gy-240-W1.height-14)+sy),Math.round(a.width*q),Math.round(a.height*q));if(W2&&ms>1700)g.drawImage(W2,Math.round(w/2-W2.width/2+sx),gy+22)}
  requestAnimationFrame(f_)};requestAnimationFrame(f_)})}
