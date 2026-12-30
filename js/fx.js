// ---------- feedback: sounds by surface, counting cash, popping chips, tap sparks and the moment a door opens
const RUGS=/Rug$|kMat/;
function stepS(x,y){if(room&&mode==='room'){const p=room.p,f=room.d.floor,rug=room.props.some(q=>RUGS.test(q.k)&&Math.abs(q.x-p.x)<ATL[q.k][2]/2-4&&p.y>q.y-ATL[q.k][5]+6&&p.y<q.y-ATL[q.k][5]+ATL[q.k][3]-2);return snd.sfx(rug||f==='rubber'?'fr':/tile|marble/.test(f)?'fc':'fw')}
 let road=isRoad(x,y);for(const[a,b]of[[30,0],[-30,0],[0,30],[0,-30]])road=road||isRoad(x+a,y+b);snd.sfx(road?'fc':'fg')}
// cash rolls to its new value, with a flash of green or red
let shown=null,cashS=null,rollT=0;
function cashFx(){if(cashS!==S){cashS=S;shown=S.cash}const e=$('cash');if(shown===S.cash){set(e,`<b class="${S.cash<0?'late':''}">${usd(S.cash)}</b>`)}else if(!rollT){rollT=1;const up=S.cash>shown;snd.sfx(up?'coin':S.cash-shown<-900?'lose$':'pay');e.classList.remove('up','dn');void e.offsetWidth;e.classList.add(up?'up':'dn')}}
function fxStep(dt){if(S&&rollT){const d=S.cash-shown,s=Math.max(7,Math.abs(d)*Math.min(1,dt*7));shown=Math.abs(d)<=s||calm?S.cash:Math.round(shown+Math.sign(d)*s);if(shown===S.cash)rollT=0;set($('cash'),`<b class="${shown<0?'late':''}">${usd(shown)}</b>`)}
 const go=S&&mode==='drive'&&!foot.on&&!fighting()&&!busy;snd.engine(go?clamp(Math.abs(car.v)/330,0,1)*.92+.08:0,go&&car.boost>0)}
// result chips land one after another
function chipFx(ch){[...ch.children].forEach((c,i)=>{c.style.animationDelay=i*85+'ms';if(i<5)setTimeout(()=>ch.isConnected&&snd.sfx(c.className==='up'?'chipup':'chipdn'),i*95+30)})}
// the goal of the whole game deserves a moment
function doorFx(){if(!S||!S.moms||S.doors||S.day===LAST)return;if(!S.od){S.od=MOMS.filter(m=>wants(m)>=DOOR);return}if(busy||enc||fighting()||rung||ban&&performance.now()<ban.until)return;
 for(const m of MOMS){const w=wants(m),k=S.od.includes(m);if(!k&&w>=DOOR){S.od.push(m);snd.sfx('dooropen');ban={t:'HER DOOR IS OPEN!',m,sub:`${m} wants you there on Christmas. ${doorsN()} of 6.`,until:performance.now()+3800,good:1};confetti(mode==='room'?RW/2:W/2+(mode==='drive'?cam.x:0),mode==='room'?room.p.y-40:HH*.4+cam.y,36);return}if(k&&w<DOOR-4){S.od.splice(S.od.indexOf(m),1);snd.sfx('melt');toast(`${m} closed her door again. It is at ${Math.round(w)}%.`,'alert');return}}}
// pixel sparks where you tap a button
document.addEventListener('pointerdown',e=>{if(calm)return;const b=e.target.closest&&e.target.closest('.btn,#act,#ph,#boost,#px,.apps button,#xpad button,#fpad button,#rail button,.hh,.tk,#next');if(!b||b.disabled)return;const s=document.createElement('i');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);setTimeout(()=>s.remove(),340)},true);
