// ---------- Alvin's extra animations: resting, sitting, tired, dad, drama and carrying. Rows match assets/alvinx.webp
const AX={p:null,carry:0,still:0,scene:0,skip:0};
const SEQ={lie:[[0,0,260],[0,1,260],[0,2,260],[0,3,260]],sleep:[[1,0,900],[1,1,900],[1,0,900],[1,2,1100],[1,1,700],[1,3,260]],wake:[[2,0,700],[2,1,420],[2,2,750],[2,3,900]],
 bed:[[18,0,900],[18,1,900],[18,2,1100],[18,1,700]],bedWake:[[19,1,900]],chat:[[3,0,900],[3,1,700],[3,0,500],[3,1,600],[3,2,900]],dine:[[4,0,900],[4,1,800],[4,0,500],[4,2,900]],nod:[[3,1,900],[3,0,700],[3,3,1600]],
 weary:[[5,0,1500],[5,1,900],[5,0,900],[5,2,1100],[5,3,450]],yawn:[[5,1,420],[5,2,420]],faint:[[6,0,280],[6,1,280],[6,2,220],[6,3,900]],
 kneel:[[7,0,9e5]],hug:[[7,1,650],[7,2,1500],[7,3,700]],five:[[7,3,500],[8,3,700]],gift:[[8,0,9e5]],sip:[[8,1,500],[8,2,800],[8,1,300],[8,2,800],[8,3,700]],thumbs:[[8,3,900]],beg:[[9,1,9e5]],sorry:[[9,0,900],[9,1,1100]],pay:[[10,0,500],[10,3,1400]]};
const BEDS={Studio:[58,250],Hospital:[50,146,1],Melody:[176,136],Brielle:[62,206],Zara:[58,236],London:[116,204],Alyssa:[116,204],Keisha:[82,214]},SEAT={Melody:[166,164],Brielle:[52,232],Zara:[46,262],London:[100,230],Alyssa:[86,206],Keisha:[82,226]};
const wait=ms=>new Promise(r=>{const t=performance.now(),f=()=>AX.skip||performance.now()-t>=ms?r():setTimeout(f,30);f()});
// give him room: whoever is standing on the spot steps aside, and nobody wanders through a scene
const spotOf=()=>AX.p&&AX.p.at||[room.p.x,room.p.y],crowds=(x,y)=>{const s=spotOf();return Math.abs(x-s[0])<40&&y-s[1]>-14&&y-s[1]<58};
function makeRoom(now){if(!room)return;for(const n of room.npc){if(n.stay||n.talk||n.with||!crowds(n.x,n.y))continue;const s=spotOf();let b=null;for(const[dx,dy]of[[60,10],[-60,10],[70,-30],[-70,-30],[0,-60],[60,50],[-60,50],[0,84]]){const x=clamp(s[0]+dx,20,RW-20),y=clamp(s[1]+dy,WH+22,RH-20);if(!blocked(x,y,7)&&!crowds(x,y)&&!room.npc.some(q=>q!==n&&Math.hypot(q.x-x,q.y-y)<24)){b=[x,y];break}}if(!b)continue;n.tx=b[0];n.ty=b[1];n.w=3;if(now){n.x=b[0];n.y=b[1]}else n.rush=1}}
function play(s,o={}){const q=SEQ[s]||s;AX.p={q,t:performance.now(),n:q.reduce((a,b)=>a+b[2],0),...o};makeRoom(iris>.9);return o.loop?null:wait(AX.p.n)}
const rest_=()=>{AX.p=null;AX.still=0};
function poseNow(){const p=AX.p;if(!p)return null;let t=performance.now()-p.t;if(t>=p.n){if(p.loop)t%=p.n;else if(p.hold){const e=p.q[p.q.length-1];return[e[0],e[1],p]}else{AX.p=null;return null}}for(const e of p.q){if((t-=e[2])<0)return[e[0],e[1],p]}return null}
// run a scene with him posed, then let go
const POSES={hug:'hug',gift:'gift',five:'hug'};async function during(s,f,o={}){play(s,{loop:1,...o});if(POSES[s])snd.sfx(POSES[s]);try{return await f()}finally{rest_()}}
// same, but move him to a seat or a bed behind a quick wipe
async function settle(s,o,f,before){busy++;await fade(1);play(s,{loop:1,...o});if(before)before();ui();await fade(0);busy--;try{return await f()}finally{busy++;await fade(1);rest_();await fade(0);busy--;ui()}}
const beside=(m,x,y)=>{const n=room&&room.npc.find(n=>n.who===m);if(n){n.x=n.tx=x;n.y=n.ty=y;n.w=4;n.with=1;setTimeout(()=>n.with=0,60)}};
const sitWith=(m,s,f)=>{const q=SEAT[m];if(!q||!room)return f();return settle(s,{at:q,z:q[1]+30},f,()=>{beside(m,q[0]+36,q[1]+10);room.p.x=q[0];room.p.y=q[1]+16})};
// he wakes up where he fell asleep
async function wakeUp(id,talk_){const b=BEDS[id];if(!b)return;busy++;AX.scene=1;AX.skip=0;foot.on=0;openRoom(id);mode='room';const o={at:[b[0],b[1]],mid:1,z:b[1]+40,loop:1};room.p.x=b[0];room.p.y=b[1]+34;play(b[2]?'bed':'sleep',o);ui();view();await fade(0);
 if(talk_)await talk_();else await wait(1300);const w={at:[b[0]+(b[2]?34:0),b[1]+(b[2]?46:30)],z:b[1]+60,hold:1};snd.sfx('wake');if(b[2])await play('bedWake',{...o,loop:0,hold:1});await play(b[2]?SEQ.wake.slice(1):SEQ.wake.slice(1),w);
 await fade(1);AX.scene=AX.skip=0;rest_();room=null;mode='drive';busy--;view();ui()}
document.addEventListener('pointerdown',()=>{if(AX.scene)AX.skip=1},true);
const axBlit=(c,r,x,y,mid)=>cx.drawImage(IMG.alvinx,c*64,r*64,64,64,Math.round(x)-32,Math.round(y)-(mid?32:60),64,64);
const weary=mv=>{const n=performance.now();if(mv||busy||S.en>=25){AX.still=n;return null}const t=n-AX.still-2200;if(t<0)return null;let k=t%4850;for(const e of SEQ.weary)if((k-=e[2])<0)return e;return null};
function roomAlvin(r,p){const P=poseNow();if(P){const o=P[2],a=o.at||[p.x,p.y];if(!o.mid)shadow(a[0],a[1],11);axBlit(P[1],P[0],a[0],a[1],o.mid);if(o.mid&&P[0]!==0&&P[0]!==19){const t=performance.now()/1000;for(let i=0;i<2;i++){const u=(t*.45+i/2)%1;txt('Z',a[0]-18+u*16+Math.sin(u*8)*3,a[1]-24-u*26,'#8fd8ff',u>.5?16:8)}}return}
 shadow(p.x,p.y,10);const e=!p.mv&&r.npc.some(n=>n.my_===3&&Math.hypot(n.x-p.x,n.y-p.y)<110)?[9,2]:weary(p.mv);if(e)return axBlit(e[1],e[0],p.x,p.y);if(AX.carry)return axBlit(p.mv?(p.f|0)%4:0,11+p.dir,p.x,p.y);man('Alvin',p.mv?(p.f|0)%4:0,p.dir,p.x,p.y)}
// out on the street, arguments pick the pose
function streetPose(){const P=poseNow();if(P)return P;if(encHold()){const e=enc,w=e.w[0],L=w&&w.x<foot.x;if(e.kb>0)return[e.kx<0?15:9,3];if(e.pay>0){const k=.95-e.pay;return[L?16:10,k<.16?0:k<.34?1:k<.68?2:3]}if(e.ap>0)return[9,e.ap>.8?0:1];if(!foot.mv){if(e.w.some(w=>w.st==='scream'&&Math.hypot(w.x-foot.x,w.y-foot.y)<130))return[9,2];if(e.w.some(w=>w.st==='wind'))return[9,0]}return null}
 const y=weary(foot.mv);return y||(AX.carry||S.day===LAST&&S.plan==='six'?[11+foot.dir,foot.mv?(foot.f|0)%4:0]:null)}
function streetAlvin(X,Y){sshadow(foot.x-X,foot.y-Y,11);const P=streetPose();if(P)img(IMG.alvinx,IMG.alvinx_n,P[1]*64,P[0]*64,64,64,foot.x-X-32,foot.y-Y-60);else sman(IMG.chars,IMG.chars_n,foot.mv?(foot.f|0)%4:0,foot.dir,foot.x-X,foot.y-Y)}
