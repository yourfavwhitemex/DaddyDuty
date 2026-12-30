// the supplied world cast: eight working roles with gesture poses, two dogs, and the vehicles
const CARS=['me','taxi','van','police','Melody','Brielle','Zara','London','Alyssa','Keisha','silver','navy'];
const carS=(k,a,x,y,al)=>img(IMG.cars,IMG.cars_n,carF(a)*84,Math.max(0,CARS.indexOf(k))*84,84,84,x-42,y-42,al);
// [name, lines] in sheet order: 4 security, 5 fans, 4 delivery, 5 police, 5 celebrities, 4 crew, 4 vendors, 5 angry drivers
FOLKS.push(['Big Moe, security',['I guard doors for a living. You have six. I could not do it.','Stand by me and nobody gets a picture. That one is free.']],
['Marcus, security',['Earpiece says there is a woman in heels asking for you. All exits.','I do not see you. That is a service I offer.']],
['Chief, security',['I did two tours and a boy band. Your Saturday scares me.','Walk behind me. Slower. You are walking like a guilty man.']],
['Cap, security',['No photos near me. No drama near me either.','I have a list of people to keep away from you. It is your phone contacts.']],
['Superfan in a jersey',['ALVIN! I named my fish after your kids! All twelve fish!','I have your rookie card. You were not in a sport. I made it.']],
['Superfan with a notebook',['I wrote you a poem. It is mostly the word "tired."','Sign this! And this! And this one is a parking ticket.']],
['Superfan on his phone',['Say hi to the stream! Six of them are watching. You know which six.','Bro, you are trending. Do not look why.']],
['Superfan with pink hair',['London follows me back! She says you are late.','Can I get a selfie? Look less sad. A little less. Perfect.']],
['Superfan from the gym',['You lift, bro? Oh, twelve car seats. That counts.','My mom loves you. My dad has questions.']],
['Pizza guy',['Large pepperoni for a Mr. Banks? You ordered six. To six houses.','You look hungry. Have the slice that fell.']],
['Bike courier',['Four texts, one summons, two glitter cards. Sign here.','I ride thirty miles a day and I still see you more places than me.']],
['Parcel courier',['I have six packages for you at six addresses. I know your life, man.','You dropped this. It is a tiny frog boot.']],
['Mail carrier',['Your mailbox is full of drawings. I looked. They are good.','Santa letters. Twelve of them. All of them say "Dad."']],
['Officer Reyes',['Sir, I have clocked you at every speed.','Six women called about one car today. It is your car.']],
['Officer Bankston',['No relation. I had it checked.','You are not in trouble with me. With me.']],
['Officer Dale',['I have twenty years on the force and I have never seen a car seat in a coupe.','Move along. Quickly. She is two blocks back.']],
['Officer Quick',['I had you at ninety by the school. Then I saw the recital sign.','Seat belt. Signal. Apology. In that order.']],
['Sergeant Boone',['We have a board at the station with string on it. It is your schedule.','Drive safe, Mr. Banks. Twelve people are counting on it.']],
['Cool Dez',['Alvin! We should do a song. You yawn, I will rap over it.','I have one kid and a nanny and I cried on Tuesday.']],
['Uncle Sterling',['In my day we had one scandal and we made it last.','Son, sit down before you fall down.']],
['Young Renny',['You are the realest. I would never. But you are the realest.','Put me on the show! I will be on time. One of us should be.']],
['Sasha Gold',['Darling, you look expensive and exhausted.','We are both hiding from somebody. Act natural.']],
['Major Mogul',['ANOTHER ONE? Another kid? No? Okay. Just checking.','They do not want you to nap. So nap!']],
['Camera operator',['Keep walking. Act natural. Not that natural.','We have enough footage for nine seasons and one trial.']],
['Boom operator',['I can hear your phone from here. It is off, and I can hear it.','Say that again, but sadder. The mic loves sad.']],
['Handheld camera',['I got the whole thing. Even the part where you hid.','Blink twice if you want this cut.']],
['Clapper operator',['Alvin Banks, take four hundred. And... go.','Season finale is Christmas morning. No pressure.']],
['Hot dog stand',['']],['Snack stand',['']],['Drinks stand',['']],['Sunglasses stand',['']],
['Angry driver',['You hit me with a car, and now you want to chat?','Look at my bumper. LOOK at it.']],
['Angry driver',['My insurance has your picture on the wall.','Twelve kids and not one of them taught you to brake?']],
['Angry driver',['I was going to the game. Now I am going to court.','You owe me a door and an apology. Door first.']],
['Angry driver',['I was calm for eleven years until today.','Do you know how long I waxed that?']],
['Angry driver',['I drove forty years without a scratch, young man.','I watch your show. I am going to stop.']]);
const cat=k=>k<9?-1:k<13?0:k<18?1:k<22?2:k<27?3:k<32?4:k<36?5:k<40?6:k<45?7:8,POSE={9:0,13:1,18:2,22:3,27:4,32:5,36:6,40:7},DOGS=['Bulldog','Pit bull','Rottweiler','Pug','Golden retriever','Shepherd'];
const VEND={36:['Hot dogs! Hot dogs! Sir, you look like you ate standing up.','Hot dog','$6, +8 energy','$-6 e+8'],37:['Chips, candy, regret. What do you need?','Bag of chips','$5, +6 energy','$-5 e+6'],38:['Ice cold! I have one that is basically legal lightning.','Cold brew','$8, +10 energy','$-8 e+10'],39:['Big ones, dark ones, "I was never here" ones.','Disguise shades','$40, no photos for an hour','$-40']};
const dogs=[];
// walks: 8 frames, advanced by distance. Standing still uses the frame with both feet down
const stride=(o,step)=>{const d=o.lx===undefined?0:Math.hypot(o.x-o.lx,o.y-o.ly);o.lx=o.x;o.ly=o.y;if(d<14)o.wd=(o.wd||0)+d/step;return(o.wd|0)%8},wfr=(o,step,dir)=>{const f=stride(o,step);return o.mv?f:2};
// anyone standing still breathes: the upper body settles a pixel and comes back, each on their own clock
const airy=(o,s)=>!o.mv&&!calm&&((performance.now()/1000+(o.bz??=rnd(9)))%1.9)<.8,lung=(c,I,sx,sy,x,y,b)=>{if(!b)return c.drawImage(I,sx,sy,48,64,x,y,48,64);c.drawImage(I,sx,sy+46,48,18,x,y+46,48,18);c.drawImage(I,sx,sy,48,46,x,y+1,48,46)};
const strideOut=(k,dir,o,x,y,nc,nr)=>{const f=wfr(o,o.run>0?8:3.6,dir);x=Math.round(x)-24;y=Math.round(y)-60;lung(s2,IMG.walk,k%5*384+f*48,(k/5|0)*256+dir*64,x,y,airy(o));if(gl)a2.drawImage(IMG.peds_n,nc*48,nr*64,48,64,x,y,48,64)};
const drawDog=(d,x,y)=>{const fast=d.v>88;if(d.mv&&fast){stride(d,6);return sman(IMG.peds,IMG.peds_n,16+d.dir,d.k*2+(d.f|0)%2,x,y)}const f=stride(d,4.5);strideDog(d,d.mv?f:0,x,y)},strideDog=(d,f,x,y)=>{const k=54+d.k;x=Math.round(x)-24;y=Math.round(y)-60;s2.drawImage(IMG.walk,k%5*384+f*48,(k/5|0)*256+d.dir*64,48,64,x,y,48,64);if(gl)a2.drawImage(IMG.peds_n,(16+d.dir)*48,d.k*128,48,64,x,y,48,64)};
const drawPed=(p,x,y)=>{if(p.act>0&&POSE[p.k]!==undefined){img(IMG.peds,IMG.peds_n,960+((performance.now()/250|0)%2)*64,POSE[p.k]*64,64,64,x-32,y-60);return}strideOut(p.k,p.dir,p,x,y-Math.abs(Math.sin(p.j*3.14))*16,(p.k>>4)*4+p.dir,p.k&15)};
async function role(p){p.act=3.4;p.dir=0;const n=FOLKS[p.k][0],W_='Ped'+p.k,c=cat(p.k);
 if(c===6){const V=VEND[p.k],r=await ask(W_,(S.vd||0)>S.min?'Back already? I respect it. I also worry.':V[0],[[V[1],V[2]],'Not today'],n);if(r===0){const two=S.vd>S.min;S.vd=S.min+45;if(p.k===39){S.shade=S.min+60;fx(V[3]);floaty('INCOGNITO',me.x,me.y-70,'#ffd83c');toast('Shades on. No photographer can place you for an hour.')}else{if(p.k===38)S.buzz=S.min+40;snd.sfx('gulp');await during('sip',()=>say(W_,two?'Slower this time.':'There he is. I saw your left eye open.',fx(two?V[3].replace(/e\+\d+/,'e+3'):V[3]),n))}save()}return}
 if(p.said){floaty(c===1?'ONE MORE!!':pick(['Still me.','We did this.','Bye, Alvin.']),p.x,p.y-60);return}p.said=1;
 if(c===1||c===4){const v=c===4?4:2;snd.sfx('flash');flash=.35;fameUp(v);S.min+=3;floaty('SELFIE! FAME +'+v,p.x,p.y-64,'#ffd267');play('thumbs')}
 await say(W_,pick(FOLKS[p.k][1]),p.k===18?fx('e+4'):null,n)}
// a role can turn up because of what just happened
function summon(c,x,y,t){let k,p=peds.find(q=>cat(q.k)===c&&Math.hypot(q.x-x,q.y-y)<700);if(!p){k=pick(FOLKS.map((_,i)=>i).filter(i=>cat(i)===c));p={k,x,y,tx:x,ty:y,w:9,dir:0,f:0,j:0,said:0};peds.push(p)}for(const[a,b]of[[0,0],[34,0],[-34,0],[0,40],[0,-40],[60,30],[-60,30]])if(!solid(x+a,y+b,8)){p.x=x+a;p.y=y+b;break}p.tx=p.x;p.ty=p.y;p.dir=0;p.act=p.wait=t;p.mv=0;return p}
const guarded=()=>peds.some(p=>cat(p.k)===0&&Math.hypot(p.x-me.x,p.y-me.y)<96&&foot.on);
function updateStreet(dt){for(const p of peds){if(p.act>0)p.act-=dt;else if(p.k>8&&!p.mv&&p.dir===0&&rnd()<dt*.12)p.act=p.wait=1.6}
 if(!foot.on&&car.v>262&&S.min>(S.cop||0)){const p=peds.find(p=>cat(p.k)===3&&Math.hypot(p.x-car.x,p.y-car.y)<150);if(p){S.cop=S.min+40;p.act=p.wait=2;p.dir=0;floaty('SLOW IT DOWN, SIR!',p.x,p.y-62,'#8fd0ff');snd.sfx('no')}}
 if(encHold()&&!enc.crew){enc.crew=1;if(rnd()<.6){const a=rnd(6.28);summon(5,me.x+Math.cos(a)*120,me.y+Math.sin(a)*90,30);if(rnd()<.6)summon(5,me.x-Math.cos(a)*110,me.y-Math.sin(a)*90,30);floaty('KEEP ROLLING!',me.x,me.y-104,'#ffd267')}}
 if(!encHold())for(const p of peds)if(cat(p.k)===5&&p.wait>4)p.wait=p.act=.6;
 // dogs trot along behind somebody
 if(dogs.length<3){let k;do k=rnd(6)|0;while(dogs.some(d=>d.k===k));const o=pick(peds.filter(p=>!dogs.some(d=>d.o===p)&&cat(p.k)!==7&&Math.hypot(p.x-me.x,p.y-me.y)>200));if(o)dogs.push({k,o,x:o.x+16,y:o.y+6,dir:0,f:0,w:0,ox:20,oy:8,pet:0})}
 for(let i=dogs.length;i--;){const d=dogs[i];if(!peds.includes(d.o)){if(Math.hypot(d.x-me.x,d.y-me.y)>620){dogs.splice(i,1);continue}const n=peds.filter(p=>cat(p.k)!==7).sort((a,b)=>Math.hypot(a.x-d.x,a.y-d.y)-Math.hypot(b.x-d.x,b.y-d.y))[0];if(n)d.o=n}
  if((d.w-=dt)<0){d.w=rnd(1.2,4);const a=rnd(6.28),r=rnd(18,52);d.ox=Math.cos(a)*r;d.oy=Math.sin(a)*r*.7}if(d.sit>0){d.sit-=dt;d.mv=0;continue}
  const c=foot.on&&foot.mv&&inp.boost&&Math.hypot(foot.x-d.x,foot.y-d.y)<150,tx=c?foot.x-20:d.o.x+d.ox,ty=c?foot.y+12:d.o.y+d.oy,dx=tx-d.x,dy=ty-d.y,q=Math.hypot(dx,dy);d.mv=q>5;if(d.mv){const vv=Math.min(c||d.run>0?170:q>70?120:62,q/dt),v=(d.v=vv)*dt,nx=d.x+dx/q*v,ny=d.y+dy/q*v;if(solid(nx,ny,4)&&!solid(d.x,d.y,4)){d.w=0;d.mv=0}else{d.x=nx;d.y=ny}d.dir=Math.abs(dx)>Math.abs(dy)?(dx<0?1:2):(dy<0?3:0);d.f+=dt/.12}d.run-=dt;
  if(!foot.on&&car.v>50){const r=Math.hypot(d.x-car.x,d.y-car.y);if(r<66){const a=Math.atan2(d.y-car.y,d.x-car.x);d.x+=Math.cos(a)*dt*280;d.y+=Math.sin(a)*dt*280;d.run=1}}}}
const petDog=d=>{d.sit=2;play([[7,0,1300]]);d.dir=0;snd.sfx('bark');burst('heart',d.x,d.y-20);if(d.pet)return floaty('GOOD DOG.',d.x,d.y-40);d.pet=1;S.en=clamp(S.en+3,0,100);floaty('GOOD DOG. +3 ENERGY',d.x,d.y-40,'#8fe88a')};
// ---- people who work inside. Same supplied cast, given a job
FOLKS[6]=['Principal Hart',['']];FOLKS[28]=['Uncle Sterling',['']];FOLKS[31]=['Your agent',['']];FOLKS[35]=['Stage manager',['']];
FOLKS[45]=['Hal, Sugar Bae',['']];FOLKS[46]=['Dr. Vance',['']];FOLKS[47]=['Galleria clerk',['']];
FOLKS[48]=['Tiny, the doorman',['Six women asked what time you go on. I said "comedy is subjective."','You are on the list. You are also on several other lists.']];
FOLKS[49]=['Studio camera',['I have shot you awake exactly twice.','Your good side is the one that is not on the phone.']];
const DUTY=[6,28,31,35],as_=w=>w==='Nurse'?'Ped46':w==='Officer Dale'?'Ped24':w==='Agent'?'Ped31':w==='Clerk'?'Ped'+({School:6,Mall:47}[room&&room.id]||45):w;
const pedIn=(k,d,x,y,act,f,o)=>{x=Math.round(x);y=Math.round(y);if(!act||k<45)lung(cx,IMG.walk,k%5*384+(f??2)*48,(k/5|0)*256+d*64,x-24,y-60,o&&airy(o));else if(act)cx.drawImage(IMG.staff,192+((performance.now()/500|0)%2)*64,(k-45)*64,64,64,x-32,y-60,64,64);else cx.drawImage(IMG.staff,d*48,(k-45)*64,48,64,x-24,y-60,48,64)};
// [who, x, y, facing, what happens when you talk to them]
const STAFF={Bakery:[[45,107,126,0,()=>bakery()]],Hospital:[[46,116,146,0,()=>drip()]],Mall:[[47,116,146,0,()=>shopMoms()]],School:[[6,96,128,0,()=>school()],[1,204,140,0]],
Studio:[[49,96,208,3],[35,150,178,0,()=>stage()],[33,186,206,1]],Club:[[28,188,284,0,()=>openMic()],[48,76,306,0]]},GUESTS={Bakery:2,Hospital:2,Mall:4,School:1,Studio:0,Club:1};
function staffRoom(id,put){const L=STAFF[id];if(!L)return;for(const[k,x,y,dir,f]of L)room.npc.push({who:FOLKS[k][0],ped:k,fn:f,stay:1,d0:dir,x,y,tx:x,ty:y,w:9,dir,f:0,h:0,em:null,et:rnd(3,9)});
 const pool=FOLKS.map((_,k)=>k).filter(k=>k<32&&!DUTY.includes(k)&&k!==1&&!(k>8&&k<13)).sort(()=>rnd()-.5);
 const seat=(k,x,y)=>room.npc.push({who:FOLKS[k][0],ped:k,stay:1,d0:3,x,y,tx:x,ty:y,w:9,dir:3,f:0,h:0,em:null,et:rnd(2,9)});
 if(id==='Club'&&S.min>=H(17))for(const[x,y]of[[66,204],[132,214],[166,204],[86,262],[146,262],[36,206]])seat(pool.pop(),x,y);
 else for(let i=0;i<GUESTS[id];i++){const k=pool.pop();put('g',rnd(40,RW-40),rnd(200,RH-50));Object.assign(room.npc[room.npc.length-1],{who:FOLKS[k][0],ped:k})}}
async function talkIn(n){n.talk=1;try{if(n.fn)await n.fn();else if(n.said)floaty(pick(['Still me.','We did this.','Bye, Alvin.']),n.x,n.y-60);else{n.said=1;await say('Ped'+n.ped,pick(FOLKS[n.ped][1]),null,n.who)}}finally{n.talk=0;ui();save()}}
