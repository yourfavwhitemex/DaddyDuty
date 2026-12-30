// Every building has an inside. Rooms are data; the art is pack characters plus Kenney kits rendered to pixels.
let RW=232,RH=330,WH=68;// swapped for a moment when a mini-game paints its set
const R={
Melody:{wall:'#5b3796',trim:'#ffd267',floor:'marble',fc:['#d9c8f5','#c6b1ea'],deco:[['win',58,34],['star',116],['win',174,34]],p:[['mRug',116,205],['mStairL',26,112],['plant',206,112],['piano',64,168],['mSofa',176,150],['mTable',58,262],['mTable',174,262],['mLamp',212,196],['xtree',116,104]],glow:[[116,90,80,'#ffd267'],[212,170,50,'#ffcf8a']]},
Brielle:{wall:'#d9a441',trim:'#fff3d9',floor:'wood',fc:['#c98d56','#b87b47'],deco:[['cal',46],['win',116,44],['sash',188]],p:[['bRug',116,210],['bCubby',34,92],['bCubby',80,92],['bCase',194,94],['bagR',30,132],['bagB',64,132],['bagG',98,132],['bTable',178,190],['bChair',160,172],['bChairB',194,212],['laptop',178,186],['bSofa',62,218],['drums',192,276],['coat',22,190],['xtree',38,290]],glow:[[116,110,90,'#ffe9b0']]},
Zara:{wall:'#3a1a30',trim:'#ff6861',floor:'dark',fc:['#33283f','#2b2137'],gloss:1,deco:[['city',50,72],['city',182,72],['onair',116]],p:[['zRug',116,196],['booth',116,150],['speaker',36,140],['speaker',196,140],['zSofa',58,248],['zGlass',58,206],['zCab',196,250],['zTv',196,246],['stool',150,210],['plant',20,290],['xtree',206,300]],glow:[[60,90,70,'#ff6861'],[172,90,70,'#ff6861'],[116,150,60,'#ff8f6b']]},
London:{wall:'#f0a6cf',trim:'#fff',floor:'tile',fc:['#fff3f9','#ffd9ee'],gloss:1,deco:[['pool',72,90],['neon',178,'LOVE']],p:[['lRug',116,214],['ring',176,150],['lSofa',116,216],['lTable',116,262],['vanity',28,96],['rack',204,120],['bags',204,228],['mannequin',28,166],['bear',40,256],['xtreeS',196,292]],glow:[[176,130,80,'#ffe0f5'],[72,90,80,'#bfeaff']]},
Alyssa:{wall:'#7fc7b8',trim:'#fff3d9',floor:'wood',fc:['#e2c89a','#d5b884'],deco:[['sea',116,120],['curtain',44],['curtain',188]],p:[['aRug',116,206],['aCush',86,196],['aCush',146,196],['gong',196,124],['basket',150,250],['plant',24,112],['plant',210,190],['plant1',26,196],['aChair',40,248],['aShelf',50,96],['plant3',50,84],['aTable',116,212],['xtree',204,288]],glow:[[116,90,110,'#ffe9c0']]},
Keisha:{wall:'#e07b34',trim:'#33283f',floor:'rubber',fc:['#4a4258','#433b51'],deco:[['clock',116],['banner',50,'NO'],['banner',184,'EXCUSES']],p:[['kMat',82,216],['kMat',150,216],['dumb',52,106],['trophy',180,100],['tread',30,184],['tread',204,184],['ball',38,270],['kBar',188,276],['kBlend',188,270],['kFridge',216,276],['kBench',116,274],['xtreeS',86,292]],glow:[[116,100,100,'#ffe0b0']]},
Hospital:{wall:'#a9d6e8',trim:'#fff',floor:'tile',fc:['#f4fbff','#dceef5'],gloss:1,deco:[['cross',116],['win',44,34],['win',188,34]],p:[['hBed',50,156],['iv',84,140],['hBed',182,156],['iv',216,140],['hCab',30,92],['hSink',58,92],['hCab',86,92],['hDesk',178,250],['hChair',30,250],['hChair',58,250],['plant',24,296]],glow:[[116,110,130,'#eaffff']]},
Studio:{wall:'#2c3f78',trim:'#ffd267',floor:'stage',fc:['#5a4668','#51405f'],deco:[['bank',116]],p:[['zRug',116,132],['sDesk',116,128],['spot',30,120],['spot',202,120],['camera',72,196],['camera',160,196],['sCouch',58,268],['sBlank',52,262],['sVan',206,250],['sChair',196,286],['monitor',214,190],['box',20,220],['sCof',150,290]],glow:[[116,120,80,'#fff3b0'],[30,100,40,'#fff3b0'],[202,100,40,'#fff3b0']]},
Mall:{wall:'#3a9d94',trim:'#fff3d9',floor:'tile',fc:['#f7efe0','#e9dcc6'],gloss:1,deco:[['neon',116,'GALLERIA'],['win',34,30],['win',198,30]],p:[['shelf',36,120],['shelf',80,120],['shelf2',192,120],['gacha',214,190],['flowers',28,206],['bags',204,250],['ctable',60,264],['cart',160,236],['register',116,168],['xtree',116,240],['pA',92,256],['pB',140,254]],glow:[[116,100,120,'#fff3d9']]},
School:{wall:'#7fae6a',trim:'#fff3d9',floor:'wood',fc:['#d6a56a','#c9965b'],deco:[['board',116],['win',28,30],['win',204,30]],p:[['teacher',60,118],['globe',74,112],['books',46,112],...[[56,176],[116,176],[176,176],[56,230],[116,230],[176,230]].flatMap(([x,y])=>[['scDesk',x,y],['scChair',x,y+20]]),['scCase',212,96],['xtreeS',24,300]],glow:[[116,110,130,'#fff3d9']]},
Bakery:{wall:'#f3b7c4',trim:'#fff',floor:'tile',fc:['#fff6ee','#ffdfe6'],deco:[['neon',116,'SUGAR BAE'],['win',34,34],['win',198,34]],p:[['stove',50,92],['kcab',80,92],['fridge',214,96],['bkBar',72,150],['bkBar',107,150],['bkBar',142,150],['bread',196,170],['coffee',74,144],['cake',107,144],['donut',146,144],['cTable',50,240],['cTable',180,250],['cChair',50,222],['cChair',180,232],['xtreeS',26,296]],glow:[[116,110,130,'#fff3d9']]},
Club:{wall:'#5a2030',trim:'#ffd267',floor:'dark',fc:['#3b2838','#33222f'],deco:[['brick'],['neon',116,'PUNCHLINE']],p:[['mic',116,120],['stool',142,120],['spot',30,110],['spot',202,110],...[[50,196],[116,206],[182,196],[70,252],[162,252]].flatMap(([x,y])=>[['cChair',x-14,y-14],['cTable',x,y]]),['cBar',206,300],['cBar',171,300]],glow:[[116,110,60,'#fff3b0'],[50,190,30,'#ffcf8a'],[116,200,30,'#ffcf8a'],[182,190,30,'#ffcf8a'],[70,246,30,'#ffcf8a'],[162,246,30,'#ffcf8a']]}};
const RUG=/Rug$|kMat/,SOFT=/^(p[ABCD]|bag|frappe|plant[13]|laptop|books|globe|coffee|cake|donut|cLamp|sBlank|zTv|kBlend)/;
const MAT={marble:1,tile:1};
let room=null;
// surfaces painted like the supplied art: dark seams, lit top-left edges, worn patches and visible brush clusters
const hexA=c=>c.length<6?[1,2,3].map(i=>parseInt(c[i]+c[i],16)):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),tone=(c,k,w=0)=>{const a=typeof c==='string'?hexA(c):c;return rgb(a.map((v,i)=>clamp(v*k+w*[10,4,-8][i],0,255)))};
function grain(g,x,y,w,h,amp){const im=g.getImageData(x,y,w,h),q=im.data;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const n=(hash((i>>1)+j*.37|0,j)*.5+hash(i>>3,j>>2)*.5-.5)*amp,k=(j*w+i)*4;for(let c=0;c<3;c++)q[k+c]=clamp(q[k+c]*(1+n),0,255)}g.putImageData(im,x,y)}
function floorArt(g,d){const[a,b]=d.fc,w=RW,h=RH,f=(c,x,y,W2,H2)=>{g.fillStyle=c;g.fillRect(x|0,y|0,W2|0,H2|0)},A=hexA(a),B=hexA(b),light=(A[0]+A[1]+A[2])/3>150;f(a,0,WH,w,h-WH);
 if(d.floor==='tile'||d.floor==='marble'){const m=d.floor==='marble',s=m?29:16,gr=m?'#8a5fae':tone(b,.58);for(let y=WH,r=0;y<h;y+=s,r++)for(let x=0,c=0;x<w;x+=s,c++){const q=hash(c*7+r,r*3+c),k=.95+q*.10,t=(c+r)%2?B:A;f(gr,x,y,s,s);f(tone(t,k),x+1,y+1,s-1,s-1);f(tone(t,k*1.09,1),x+1,y+1,s-1,1);f(tone(t,k*1.07,1),x+1,y+1,1,s-1);f(tone(t,k*.84,-1),x+1,y+s-1,s-1,1);f(tone(t,k*.86,-1),x+s-1,y+1,1,s-1);
   if(d.gloss){f('rgba(255,255,255,.5)',x+3,y+3,3,1);f('rgba(255,255,255,.4)',x+3,y+4,1,2)}if(q>.93){f(gr,x+s-4,y+s-3,3,2);f(gr,x+s-3,y+s-4,2,1)}if(q<.05)for(let i=0;i<s-4;i++)f(tone(t,.72),x+2+i,y+3+i*.6+Math.sin(i)*1.4,1,1)}
  if(m)for(let i=0;i<34;i++){let x=rnd(w),y=rnd(WH,h),v=rnd(-1,1);const c=i%3?'rgba(120,80,170,.30)':'rgba(255,255,255,.65)';for(let q=0;q<16;q++){f(c,x,y,2,1);x+=rnd(.5,2.6);y+=v+rnd(-1,1)}}}
 else if(d.floor==='rubber'){for(let y=WH;y<h;y+=33)for(let x=-8;x<w;x+=33){const k=.92+hash(x,y)*.16;f(tone(A,.45),x,y,33,33);f(tone(A,k),x+1,y+1,32,32);f(tone(A,k*1.18),x+1,y+1,32,1);f(tone(A,k*.75),x+1,y+32,32,1)}for(let i=0;i<1500;i++)f(pick([tone(B,.7),tone(A,1.45),'#ff994e','#58e3cb','#8d86a8']),rnd(w),rnd(WH,h),1,1);for(const o of[6,14])for(const[x,y,W2,H2]of[[o,WH+20,3,h-WH-31],[w-o-3,WH+20,3,h-WH-31],[o,h-13-o,w-o*2,3]]){f('#7a3416',x,y,W2,H2);f('#ff994e',x,y,W2-1,H2-1);for(let i=0;i<26;i++)f(tone(A,.95),x+rnd(W2),y+rnd(H2),2,1)}}
 else{const ph=d.floor==='stage'?15:12;for(let y=WH,r=0;y<h;y+=ph,r++){let x=-(hash(r,1)*50|0);while(x<w){const len=44+(hash(r,x)*40|0),q=hash(x,r),t=mix(A,B,q),k=.93+hash(r+3,x)*.16;f(tone(t,k),x,y,len,ph);f(tone(t,k*1.16,1),x,y+1,len,1);f(tone(t,k*.80,-1),x,y+ph-2,len,1);f(tone(t,light?.42:.38),x,y+ph-1,len,1);f(tone(t,light?.42:.38),x,y,1,ph);f(tone(t,k*1.12),x+1,y+1,1,ph-3);
    for(let i=0;i<9;i++){const gx=x+3+hash(i,x+r)*(len-14),gy=y+3+(hash(r,i+x)*(ph-6)|0),gl=5+hash(i,r)*16;f(tone(t,k*(i%2?.86:1.09)),gx,gy,Math.min(gl,x+len-2-gx),1)}if(q>.72){const kx=x+10+q*18,ky=y+ph/2-1;f(tone(t,k*.62),kx,ky-1,4,3);f(tone(t,k*.45),kx+1,ky,2,1);f(tone(t,k*.8),kx-3,ky-2,9,1);f(tone(t,k*.8),kx-3,ky+2,9,1)}f(tone(t,.4),x+3,y+3,1,1);f(tone(t,.4),x+3,y+ph-4,1,1);x+=len}}
  if(d.floor==='stage')for(const[x,y]of[[116,176],[58,222],[176,222]]){f('#15132e',x-8,y-2,17,5);f('#15132e',x-2,y-8,5,17);f('#ffd267',x-7,y-1,15,3);f('#ffd267',x-1,y-7,3,15)}}
 grain(g,0,WH,w,h-WH,light?.09:.16);
 for(let i=0;i<16;i++){g.fillStyle=`rgba(24,12,44,${.34*Math.pow(1-i/16,1.5)})`;g.fillRect(0,WH+i,w,1)}for(let i=0;i<11;i++){g.fillStyle=`rgba(24,12,44,${.24*(1-i/11)})`;g.fillRect(i,WH,1,h);g.fillRect(w-1-i,WH,1,h);g.fillRect(0,h-1-i,w,1)}}
function wallArt(g,d,id){const f=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)},w=hexA(d.wall),T=hexA(d.trim);f(d.wall,0,0,RW,WH);
 for(let x=0,i=0;x<RW;x+=13,i++){f(tone(w,i%2?1.08:.94),x,0,13,WH);f(tone(w,.80),x,0,1,WH);f(tone(w,1.18),x+1,0,1,WH);for(let y=9+(i%2)*8;y<WH-22;y+=16){const c=tone(w,i%2?.86:1.22);f(c,x+6,y,2,6);f(c,x+4,y+2,6,2);f(tone(w,i%2?1.2:.84),x+6,y+2,2,2)}}
 // crown moulding, wainscot panels, skirting
 f('#15102a',0,0,RW,1);f(tone(T,1.05),0,1,RW,2);f(tone(T,.78),0,3,RW,1);f(tone(T,.55),0,4,RW,1);f('rgba(24,12,44,.35)',0,5,RW,4);f('rgba(24,12,44,.18)',0,9,RW,4);
 const y0=WH-20;f('#15102a',0,y0-1,RW,1);f(tone(T,1.1),0,y0,RW,2);f(tone(T,.7),0,y0+2,RW,1);f(tone(w,.62),0,y0+3,RW,WH-y0-3);for(let x=3;x<RW;x+=29){f(tone(w,.40),x,y0+5,24,9);f(tone(w,.82),x+1,y0+6,22,7);f(tone(w,1.05),x+1,y0+6,22,1);f(tone(w,.55),x+1,y0+12,22,1)}
 f('#15102a',0,WH-6,RW,1);f(tone(T,1.08),0,WH-5,RW,2);f(tone(T,.82),0,WH-3,RW,2);f('#15102a',0,WH-1,RW,1);grain(g,0,0,RW,WH,.12);
 const tx=(s,x,y,c,z)=>{const t=label(s,c,z||8,'#15132e');g.drawImage(t,Math.round(x-t.width/2),y)};
 for(const[t,x,a]of d.deco){const fr=(x,y,W2,H2,c=d.trim)=>{f('rgba(24,12,44,.35)',x+2,y+3,W2+2,H2+1);f('#15102a',x-2,y-2,W2+4,H2+4);f(c,x,y,W2,H2);f('rgba(255,255,255,.45)',x,y,W2,1);f('rgba(255,255,255,.3)',x,y,1,H2);f('rgba(24,12,44,.35)',x,y+H2-1,W2,1);f('rgba(24,12,44,.3)',x+W2-1,y,1,H2)};
  if(t==='win'||t==='city'||t==='sea'||t==='pool'){d.wins=d.wins||[];const y=t==='win'?12:8,hh=t==='win'?36:46;fr(x-a/2-3,y-3,a+6,hh+6);d.wins.push([t,x-a/2,y,a,hh])}
  if(t==='star'){fr(x-13,12,26,30);f('#5b3796',x-11,14,22,26);tx('No.1',x,20,'#ffd267')}
  if(t==='cal'){fr(x-26,10,52,40,'#fff3d9');for(let i=0;i<5;i++)for(let j=0;j<7;j++)f(['#ff7184','#58e3cb','#ffd267','#bb95ff'][(i*7+j*3)%4],x-23+j*7,17+i*6,5,4);f('#c93440',x-26,10,52,4)}
  if(t==='sash'){fr(x-24,16,48,30,'#a8693c');f('#7d4a28',x-21,19,42,24);for(let i=0;i<30;i++)f('#ffd267',x-19+i*1.26,21+i*.62,3,5);f('#fff',x+8,22,5,5);f('#ffd267',x+9,23,3,3)}
  if(t==='onair'){fr(x-23,20,46,16,'#c93440');tx('ON AIR',x,22,'#fff3d9')}
  if(t==='curtain'){for(let i=0;i<5;i++)f(i%2?'#fff3d9':'#efe0c0',x-12+i*5,4,5,56-(i%2)*2)}
  if(t==='clock'){fr(x-22,8,44,22,'#15132e');tx('5:00',x,12,'#ff994e')}
  if(t==='banner'){fr(x-32,16,64,20,'#33283f');tx(a,x,20,'#ff994e')}
  if(t==='cross'){fr(x-14,12,28,28,'#fff');f('#ff4f5e',x-3,16,6,20);f('#ff4f5e',x-10,23,20,6)}
  if(t==='neon'){tx(a,x,18,d.neon||'#fff3d9',16);d.ne=[x,28]}
  if(t==='bank'){fr(x-92,6,184,44,'#15132e');for(let i=0;i<22;i++){f(i%2?'#ffd267':'#ff6861',x-89+i*8.2,8,3,3);f(i%2?'#ff6861':'#ffd267',x-89+i*8.2,45,3,3)}tx('BANK ON IT!',x,18,'#ffd267',16)}
  if(t==='board'){fr(x-58,8,116,42,'#a8693c');f('#2f5a48',x-54,12,108,34);tx('MY DAD IS',x,16,'#fff3d9');tx('ON TV',x,29,'#ffd267')}
  if(t==='brick')for(let j=0;j<8;j++)for(let i=-1;i<16;i++){const x=i*16+(j%2)*8,y=j*8,k=.82+hash(i,j)*.4;f('#2a0e18',x,y,16,8);f(tone('#8a3444',k),x,y,15,7);f(tone('#8a3444',k*1.3),x,y,15,1);f(tone('#8a3444',k*.66),x,y+6,15,1)}}}
const holiday=/^(xtree|p[ABCD]$)/;
function openRoom(id,opt={}){const d=R[id];d.wins=null;const c=document.createElement('canvas');c.width=RW;c.height=RH;const g=c.getContext('2d');floorArt(g,d);wallArt(g,d,id);
 // door mat
 g.fillStyle='rgba(24,12,44,.35)';g.fillRect(RW/2-20,RH-14,44,14);g.fillStyle='#15132e';g.fillRect(RW/2-21,RH-12,42,12);g.fillStyle=d.trim;g.fillRect(RW/2-19,RH-10,38,10);g.fillStyle=d.wall;g.fillRect(RW/2-16,RH-8,32,8);
 room={id,d,bg:c,props:[],solid:[],npc:[],hot:[],p:{x:RW/2,y:RH-26,dir:3,f:0,mv:0},t:0};
 const add=(k,x,y)=>{const a=ATL[k];if(!a)return;const o={k,x,y,z:y+(RUG.test(k)?-999:a[7]/2)};if(/^(laptop|books|globe|coffee|cake|donut|cLamp|zTv|kBlend|sBlank)/.test(k)){o.z+=12;o.y-=/zTv/.test(k)?20:/sBlank/.test(k)?8:22}room.props.push(o);if(!RUG.test(k)&&!SOFT.test(k))room.solid.push([x-a[6]/2,y-a[7]/2,x+a[6]/2,y+a[7]/2])};
 for(const[k,x,y]of d.p)add(k,x,y);room.add=add;
 const put=(who,x,y,isKid)=>{for(let i=0;i<60;i++){if(!blocked(x,y,9))break;x=rnd(26,RW-26);y=rnd(100,RH-50)}room.npc.push({who,kid:isKid,x,y,tx:x,ty:y,w:rnd(2,6),dir:0,f:0,h:0,em:null,et:rnd(2,8)})};room.put=put;
 if(MOM[id]&&!opt.empty){put(id,116,230);MOM[id].kids.forEach((k,i)=>{if(whereIs(k)===id)put(k,50+i*62,246+i*8,1)});
  {const n=S.day===LAST?9:Math.min(5,1+(S.day>>1));for(let i=0;i<n;i++){const t=d.p.find(q=>q[0].startsWith('xtree'));if(t)add(['pA','pB','pC','pD'][i%4],clamp(t[1]+(i%3-1)*19,14,RW-14),t[2]+8+(i/3|0)*8)}}}
 if(opt.all){MOMS.forEach((m,i)=>put(m,30+i*34,132+(i%2)*24));KIDS.forEach((k,i)=>put(k,22+(i%6)*37,214+(i/6|0)*42,1))}
 {const o=S&&S.rx&&S.day<LAST&&S.rx.out[S.day];if(o&&o[1]===id&&!opt.all)put(o[0],96,232,1)}const ap=liveAt(id);if(ap&&!MOM[id]&&ap.k){put(ap.m,150,140);ap.k.forEach((k,i)=>put(k,50+i*44,150,1))}
 for(const h of(HOT[id]||[]))room.hot.push(h);staffRoom(id,put)}
function blocked(x,y,r=6){if(x<12||x>RW-12||y<WH+14||y>RH-6)return true;for(const s of room.solid)if(x>s[0]-r&&x<s[2]+r&&y>s[1]-3&&y<s[3]+5)return true;return false}
function updateRoom(dt){const p=room.p,[sx,sy,m]=stick();room.t+=dt;
 if(m&&!busy){if(AX.p)rest_();const v=78*m*dt,nx=p.x+sx*v,ny=p.y+sy*v;const free=blocked(p.x,p.y);if(free||!blocked(nx,p.y))p.x=clamp(nx,12,RW-12);if(free||!blocked(p.x,ny))p.y=clamp(ny,WH+14,RH-4);p.dir=Math.abs(sx)>Math.abs(sy)?(sx<0?1:2):(sy<0?3:0);p.f+=dt*8*m;p.mv=1;if((p.st=(p.st||0)+dt)>.24){p.st=0;stepS()}}else p.mv=0;
 for(const n of room.npc){n.et-=dt;if(n.et<0){n.em=n.em?null:MOM[n.who]?moodEmote(n.who):pick(['music','faceHappy','star','laugh','swirl','question','heart']);n.et=n.em?1.8:rnd(4,10)}
  if(n.stay){n.dir=n.d0;n.mv=0;continue}if(busy&&n.talk){n.dir=0;n.mv=0;continue}n.w-=dt;if(n.w<0){n.w=rnd(2,6);for(let i=0;i<8;i++){const x=n.x+rnd(-60,60),y=n.y+rnd(-50,50);if(!blocked(x,y,9)){n.tx=x;n.ty=y;break}}}
  const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);n.mv=d>2;if(n.mv){const v=(n.kid?34:24)*dt*(n.who==='Jett'?2:1)*(n.rush?4:1);if(n.rush&&d<4)n.rush=0;const v_=0,nx=n.x+dx/d*v,ny=n.y+dy/d*v;if(!n.rush&&(blocked(nx,ny,7)||AX.p&&crowds(nx,ny)&&!crowds(n.x,n.y))){n.tx=n.x;n.ty=n.y}else{n.x=nx;n.y=ny}n.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);n.f+=n.kid?v/4.8:dt*7;n.h+=dt*11}}
 if(busy)return;
 let b=null,bd=34;for(const n of room.npc){const d=Math.hypot(n.x-p.x,n.y-p.y);if(d<bd&&!n.mute){bd=d;b={t:'Talk',s:n.who,f:()=>n.ped!==undefined?talkIn(n):talk(n),n}}}
 for(const h of room.hot){const d=Math.hypot(h.x-p.x,h.y-p.y);if(d<(h.r||34)&&d<bd+4){bd=d;b={t:h.t,s:h.s,f:h.f}}}
 if(p.y>RH-20&&Math.abs(p.x-RW/2)<24&&room.t>1.2)b={t:'Leave',s:'Back to the car',f:leave};
 action(b);if(p.y>RH-7&&sy>.5&&room.t>1.2&&Math.abs(p.x-RW/2)<24)leave()}
function drawRoom(){const r=room,d=r.d,p=r.p,t=performance.now()/1000;const base=RH<HH-60?Math.max(54,(HH-RH)*.36):clamp(HH*.5-p.y,HH-RH-40,46);
 // slide the room up while people talk, so the box never covers him
 {const o=AX.p&&AX.p.at,y=o?o[1]+(AX.p.mid?18:0):p.y,e=$('dlg').className==='on'&&$('dlg').firstElementChild,to=e?Math.min(0,e.getBoundingClientRect().top/CS-20/CS-(base+y)):0;r.lift=(r.lift||0)+(to-(r.lift||0))*.16}
 const oy=r.oy=Math.round(base+r.lift),ox=Math.round((W-RW)/2);
 rect('#15132e',0,0,W,HH);for(let y=0;y<HH;y+=12)for(let x=(y/12%2)*6;x<W;x+=12)rect('#1d1a3a',x,y,2,2);
 if(oy+RH<HH-70)txt(PL[r.id].n,W/2,oy+RH+12,MOM[r.id]?MOM[r.id].col:'#fff3d9',16);
 rect('#0c0a1e',ox-3,oy-3,RW+6,RH+6);cx.drawImage(r.bg,ox,oy);cx.save();cx.beginPath();cx.rect(ox,oy,RW,RH);cx.clip();cx.translate(ox,oy);
 const s=sky(S.min),dk=dark(S.min),day=rgb(mix([70,60,150],[126,205,255],1-dk)),lit=mix([255,255,255],s,.6);
 for(const[k,x,y,w,h]of d.wins||[]){rect(day,x,y,w,h);rect(rgb(mix(dk>.5?[40,34,96]:[255,226,190],lit,.3)),x,y+h*.55,w,h*.45);
  if(k==='city')for(let i=0;i<w;i+=9){const q=10+hash(i,x)*26;rect(dk>.5?'#1c1838':'#6b7fb0',x+i,y+h-q,8,q);for(let j=3;j<q-2;j+=5)if(hash(i+j,x)>.4)rect(dk>.3?'#ffd267':'#cfe0ff',x+i+2+(j%2)*3,y+h-q+j,2,2)}
  if(k==='sea'||k==='pool'){rect(dk>.5?'#1d3f73':'#2f9fcf',x,y+h*.5,w,h*.5);for(let i=0;i<14;i++)if(Math.sin(t*1.5+i*2)>.2)rect('rgba(255,255,255,.7)',x+hash(i,3)*(w-6),y+h*.55+hash(i,7)*h*.4,5,1);if(k==='sea'){const sy2=y+6+dk*10;rect(dk>.5?'#fff3d9':'#fff0a8',x+w*.7,sy2,9,9)}}
  if(k==='win'&&dk>.5)for(let i=0;i<4;i++)rect('#fff3d9',x+4+hash(i,x)*(w-8),y+3+hash(x,i)*14,1,1);
  rect(d.trim,x+w/2-1,y,2,h);if(w>50){rect(d.trim,x+w/4,y,1,h);rect(d.trim,x+w*.75,y,1,h)}}
 const L=[];for(const q of r.props)L.push([q.z,()=>prop(q.k,q.x,q.y),q]);
 const ref=d.gloss;const pers=(z,f,g)=>L.push([z,f,null,g]);
 for(const n of r.npc)n.my_=momMad(n,p);for(const n of r.npc)pers(n.y+(n.my_>1?44:0),()=>{const my_=n.my_;shadow(n.x,n.y,n.kid?7:my_>=0?13:10);if(n.ped!==undefined){const dr=busy&&n.talk&&!n.fn||!n.mv&&!n.stay&&n.dir%3?0:n.dir;pedIn(n.ped,dr,n.x,n.y,busy&&n.stay&&n.fn,wfr(n,n.rush?7:3.6,dr),n)}else if(my_>=0)drawMomMad(n,my_);else if(n.kid){if(n.mv)kid(n.who,n.x,n.y,n.dir,n.f);else kidIdle(n.who,r.t,n.x,n.y)}else if(n.who==='Alyssa'&&!n.mv&&!busy&&(r.t+2)%11<5)act('calm',r.t*2.4|0,n.x,n.y);else if(n.mv)man(n.who,(n.f|0)%4,n.dir,n.x,n.y);else lung(cx,IMG.chars,WHO[n.who]*192,0,Math.round(n.x)-24,Math.round(n.y)-60,airy(n))},()=>n.ped!==undefined?pedIn(n.ped,n.dir,n.x,0):n.kid?kid(n.who,n.x,0,n.mv?n.dir:0):man(n.who,0,0,n.x,0));
 if(!r.hide)pers(AX.p&&AX.p.z||p.y,()=>roomAlvin(r,p),()=>man('Alvin',0,p.dir,p.x,0));
 L.sort((a,b)=>a[0]-b[0]);
 for(const q of L)if(q[0]<-500)q[1]();
 // soft contact shadows, then polished-floor reflections
 for(const q of r.props)if(!RUG.test(q.k)&&!SOFT.test(q.k)){const a=ATL[q.k];const w=Math.min(a[6],a[2]-2),b=q.y+a[3]-a[5],x=q.x-a[4]+a[2]/2;cx.fillStyle='rgba(21,19,46,.22)';cx.fillRect(Math.round(x-w/2-2),Math.round(b-5),w+7,6);cx.fillRect(Math.round(x-w/2),Math.round(b+1),w+4,2)}
 if(ref)for(const n of[...r.npc,...(r.hide?[]:[p])]){cx.save();cx.globalAlpha=.16;cx.translate(0,n.y);cx.scale(1,-1);const q=L.find(l=>l[3]&&l[0]===n.y);if(q)q[3]();cx.restore()}
 for(const q of L)if(q[0]>=-500)q[1]();
 for(const h of r.hot)if(!busy&&Math.hypot(h.x-p.x,h.y-p.y)<80)emote(h.e||'star',h.x,h.y-(h.up||30)+Math.sin(t*4)*2);
 for(const n of r.npc)if(n.em&&!busy)emote(n.em,n.x,n.y-(n.kid?({Kit:30,Otis:30,Nico:30,June:46,Iris:46,Theo:46,Sol:46}[n.who]||38):54));
 if(!busy&&r.near){const n=r.near;txt(n.ped!==undefined?n.who.toUpperCase():n.who,clamp(n.x,60,RW-60),n.y+3,MOM[n.who]?MOM[n.who].col:'#fff3d9')}
 particles(0);cx.restore();
 ambient(rgb(mix(mix([255,255,255],s,.28),[118,100,170],dk*.62)));for(const[x,y,q,c]of d.glow||[])if(dk>.1)lamp(x+ox,y+oy,q,c);
 if(dk<.5&&d.wins)for(const[k,x,,w]of d.wins)for(let i=0;i<5;i++)lamp(x+w/2+ox+i*7,oy+WH+14+i*17,30,'#2a2016');
 for(const q of r.props)if(/xtree/.test(q.k)&&dk>.1)lamp(q.x+ox,q.y+oy-24,34,(t*2|0)%2?'#ff9a6a':'#8ad6a0');
 if(dk<=.1&&d.id!=='x'){}applyLight();
 for(const q of r.props)if(/xtree/.test(q.k))for(let i=0;i<7;i++)if((t*3+i|0)%3)rect(['#ffd267','#ff7184','#58e3cb'][i%3],q.x+ox+Math.sin(i*2.4)*(4+i*2),q.y+oy-54+i*8,2,2);
 if(d.ne){const c=glow(40,'#5a3048');cx.globalCompositeOperation='lighter';cx.drawImage(c,ox+d.ne[0]-40,oy+d.ne[1]-40);cx.globalCompositeOperation='source-over'}}
function moodEmote(m){const q=S.moms[m];return q.f>75?'anger':q.f>50?'faceAngry':q.r>65?'heart':q.q<25?'dots3':'faceHappy'}
