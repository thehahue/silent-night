import {sprite} from './sprites.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const backdrop = document.createElement('canvas');
let g, left, right, bottom, top, seed;
let bulbs = [];
const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const num = n => Math.floor(random()*n);
const pick = arr => arr[num(arr.length)];
const snow = '#e2f6ff', ice = '#98c3eb', night = '#11162c', wood = '#4d2632', gold = '#ffcb60';
const roomColors = ['#994c3e','#49606c','#544a75','#326664','#8f4650','#32607b'];
export const route = ['KAMIN','KATZE','KIND','HUND','OMA','BAUM'];
// Standpunkte auf den beiden Stockwerken
const points = [[66,169],[179,169],[289,169],[300,260],[172,260],[93,260]];
const quiet = matchMedia('(prefers-reduced-motion: reduce)').matches;

function box(x,y,w,h,c) {
  g.fillStyle=c;
  g.fillRect(Math.floor(x),Math.floor(y),Math.floor(w),Math.floor(h));
}
function disc(x,y,r,c) {
  for(let i=-r;i<=r;i++){
    const dx=Math.round(Math.sqrt(r*r-i*i));
    box(x-dx,y+i,2*dx+1,1,c);
  }
}
function glow(x,y,r,color) {
  const gradient=g.createRadialGradient(x,y,0,x,y,r);
  gradient.addColorStop(0,color);
  gradient.addColorStop(1,'transparent');
  g.save();
  g.globalCompositeOperation='lighter';
  g.fillStyle=gradient;
  g.fillRect(x-r,y-r,r*2,r*2);
  g.restore();
}
function star(x,y,r,c) {
  box(x-r,y,2*r+1,1,c);
  box(x,y-r,1,2*r+1,c);
  if(r>2) box(x-1,y-1,3,3,c);
}
function pine(x,y,h,near) {
  const dark=near?'#10213b':'#233e65', mid=near?'#175064':'#345781';
  box(x-h*.03,y-h*.85,h*.06,h*.85,dark);
  for(let j=0;j<5;j++){
    const width=Math.round(h*(.09+.033*j)), height=Math.round(h*(.23+.028*j));
    const yy=y-h+Math.round(h*j*.145);
    for(let i=0;i<height;i+=2){
      const size=Math.round(i*width/height)+num(3);
      box(x-size,yy+i,size*2+1,3,dark);
      if(i<height*.8) box(x-size,yy+i,size+num(size+1),2,mid);
      if(i<height*.63){
        box(x-size-1,yy+i,size*2+2,2,near?'#7fa7d6':'#577db2');
        box(x-size-1,yy+i,size+num(size+1),2,near?'#c3e1fc':'#89a8de');
      }
    }
  }
}
function landscape() {
  const sky=g.createLinearGradient(0,top,0,262);
  ['#081536','#182e60','#335c96','#939ed0'].forEach((v,i)=>sky.addColorStop(i/3,v));
  box(left,top,right-left,280-top,sky);
  for(let i=0;i<(right-left)*.48;i++) {
    const x=left+num(right-left),y=top+num(202-top);
    if(i%11===0) star(x,y,1+num(3),'#ffedb9');
    else box(x,y,1,1,pick(['#688aba','#e2f6ff','#b3ccf4']));
  }
  const mx=Math.min(39,left+Math.round((55-left)*.48)),my=top+47;
  glow(mx,my,76,'#668dc3a0');
  disc(mx,my,20,'#fff6ce');
  disc(mx-3,my-3,16,'#fffbe0');
  for(const [x,y,r] of [[11,5,3],[6,11,2],[-9,-9,3],[-13,-3,1]]) disc(mx+x,my+y,r,'#f5e9c7');
  for(let j=0;j<2;j++){
    for(let x=left;x<right;x+=2){
      const y=159+30*j+Math.sin(x*.038+j)*18+Math.cos(x*.063)*12+num(3);
      box(x,y,2,260-y,j?'#28447a':'#415f95');
      box(x,y,2,3,j?'#5e83b6':'#7893c2');
    }
  }
  for(let x=left;x<right;x+=10+num(14)) pine(x,228+num(12),45+num(52),false);
  box(left,226,right-left,bottom-225,'#7fa9d9');
  for(let x=left;x<right;x+=24+num(18)){
    const y=211+num(15);
    box(x,y,27,19,'#233053');
    for(let i=0;i<12;i++){
      box(x-3+i,y-i,33-2*i,1,'#2d3967');
      box(x-4+i,y-i-2,3,3,ice);
      box(x+28-i,y-i-2,3,3,ice);
    }
    for(let k=4;k<=19;k+=7) if(num(3)) {
      box(x+k,y+5,4,6,gold);
      glow(x+k,y+8,12,'#f2872e77');
    }
  }
  for(let x=left;x<right;x++) {
    const y=237+Math.sin(x*.045)*5;
    box(x,y,1,bottom-y+2,'#aacbef');
    box(x,y,1,2,'#c7e4ff');
  }
  for(let i=0;i<8;i++){
    pine(-30-i*31,255+num(14),95+num(78),true);
    pine(416+i*33,248+num(20),94+num(88),true);
  }
  for(let x=left;x<right;x++){
    const y=262+Math.sin(x*.028)*5;
    box(x,y,1,bottom-y+2,'#cce8ff');
    box(x,y,1,3,snow);
  }
  for(let i=0;i<500;i++) box(left+num(right-left),269+num(bottom-269),2+num(10),1,pick([ice,snow,'#b1d4f5']));
  for(let x=left;x<right;x+=18){
    box(x,254,19,4,'#352337');
    box(x,253,19,2,snow);
    box(x,247,6,23,'#392131');
    box(x+1,248,3,20,'#784053');
    box(x-1,245,8,4,ice);
    box(x,244,6,3,snow);
    disc(x+2,271,4,'#cee8ff');
  }
  // Laterne am Zaun
  box(422,218,4,52,night);box(417,204,14,20,night);
  box(419,207,10,14,gold);box(421,207,6,14,'#fff5b4');
  box(415,203,18,3,night);box(418,200,12,3,night);box(422,197,4,4,night);
  glow(424,213,37,'#ffb32a99');glow(422,269,29,'#ffe79d70');
  if(left < -112) {
    pine(left+12,294,179,true);
    pine(right-8,292,204,true);
  }
}

// Zwischen den Tannen und vor dem Haus. Bei schmalem Bild bleibt Platz für die Arme.
let snowStops, snowLeg=0, legStart=0, trick='wave';

function snowman(t) {
  const from=snowStops[snowLeg], to=snowStops[(snowLeg+1)%snowStops.length];
  const hops=Math.ceil(Math.abs(to-from)/32);
  const elapsed=t-legStart;
  const hopTime=.56, travel=hops*hopTime;

  // Kurze Bodenpause nach jedem Sprung, dann im Bogen weiter.
  const step=elapsed>=travel?hops:elapsed/hopTime;
  const phase=step%1;
  const flight=Math.min(1,phase/.76);
  const jump=4*flight*(1-flight);
  const progress=(Math.floor(step)+flight)/hops;
  const x=Math.round(from+(to-from)*progress);
  const front=292+Math.min(bottom-300,66)*(.65-.35*Math.cos(x*.032));
  const side=Math.min(1,Math.max(-x,x-390,0)/80);
  const y=Math.round(front-(front-276)*side);
  const action=Math.max(0,Math.min(1,(elapsed-travel-.15)/1.9));
  g.save();
  g.translate(x,y);
  g.scale(to>from?1:-1,1);
  drawSnowman(phase,jump,action);
  g.restore();

  if(elapsed>=travel+2.2){
    snowLeg=(snowLeg+1)%snowStops.length;
    legStart=t;
    const choices=['wave','hat','ball'].filter(name=>name!==trick);
    trick=choices[Math.floor(Math.random()*choices.length)];
  }
}

function drawSnowman(phase,jump,action) {
  const pose=Math.sin(Math.PI*action);
  const wave=trick==='wave'?Math.min(1,pose*2):0;
  const hat=trick==='hat'?pose:0;
  const toss=trick==='ball'?pose:0;

  const shadow=14-Math.round(5*jump);
  box(-shadow,0,2*shadow,3,'#77a4d788');
  if(phase>.76){
    const puff=(phase-.76)/.24;
    for(const dir of [-1,1]){
      disc(dir*(9+8*puff),-2-4*Math.sin(puff*Math.PI),1,snow);
      box(dir*(11+12*puff),-2*puff,2,2,ice);
    }
  }
  g.translate(0,-Math.round(12*jump));
  // Zweigarme mit roten Fäustlingen
  for(const dir of [-1,1]){
    const angle=-.35+.6*jump+1.25*hat+.55*toss+
      (dir===1?wave*(.95+.5*Math.sin(action*6*Math.PI)):0);
    const dx=dir*Math.cos(angle), dy=-Math.sin(angle);
    for(let i=0;i<12;i++) box(dir*9+i*dx-1,-15+i*dy,2,2,wood);
    const ax=Math.round(dir*9+12*dx), ay=Math.round(-15+12*dy);
    disc(ax,ay,3,'#a31e3e');disc(ax-1,ay-1,2,'#ed3c47');
    box(ax-dir*3-1,ay-2,2,3,'#ed3c47');
  }
  disc(0,-10,12,'#719acb');disc(-1,-11,11,ice);disc(-2,-12,10,snow);
  box(0,-14,2,2,night);box(0,-8,2,2,night);
  disc(0,-27,9,'#719acb');disc(-1,-28,8,snow);
  box(-4,-30,2,2,night);box(3,-30,2,2,night);
  box(1,-27,7,3,'#ef8032');box(7,-27,4,2,'#ffac48');
  box(-4,-25,1,1,night);box(-2,-24,4,1,night);box(3,-25,1,1,night);
  box(-10,-21,18,4,'#b62747');box(-9,-21,16,2,'#ed3c47');
  for(let i=0;i<10;i++) box(-7-i*jump,-19+i*(1-jump*.7),4,2,'#ed3c47');

  // Der Zylinder hebt ab, oder der Schneeball fliegt hin und zurück.
  const brim=-35-Math.round(22*hat);
  box(-11,brim,21,3,night);box(-7,brim-8,12,9,night);box(-7,brim-3,12,2,'#d33a43');
  if(hat>.5){
    for(let i=-1;i<=1;i++) star(i*7,brim+9+3*Math.abs(i),Math.round(2*hat),gold);
  }
  if(toss>0 && action<1){
    const p=(action*2)%1;
    const bx=Math.round((action<.5?1:-1)*(21-42*p));
    const by=Math.round(-16-7*toss-38*4*p*(1-p));
    disc(bx,by,4,'#719acb');disc(bx,by-1,3,snow);
  }
}

function lights(x,y,w,drop,count) {
  for(let i=0;i<w;i++){
    box(x+i,y+Math.sin(i*Math.PI/w)*drop,1,1,night);
  }
  for(let j=0;j<count;j++){
    const dx=Math.round((j+.5)*w/count);
    const yy=Math.round(y+Math.sin(dx*Math.PI/w)*drop);
    box(x+dx,yy,1,3,night);
    bulbs.push([x+dx,yy+3,['#ff5358','#ffce46','#62efae','#8bbdff'][j%4]]);
  }
}
function roof() {
  // Kamin aus Backsteinen
  box(28,24,31,53,wood);
  for(let j=0;j<7;j++) for(let i=0;i<3;i++){
    box(30+i*9,28+j*7,8,6,pick(['#863844','#a54842','#c65d4a']));
  }
  box(24,22,39,9,wood);box(25,22,36,5,'#be5250');
  box(23,18,41,6,ice);box(24,17,39,5,snow);box(29,22,4,5,snow);
  // Verschneite Dachziegel
  for(let x=-15;x<405;x++){
    const y=9+Math.floor(Math.abs(195-x)*.315);
    box(x,y,1,82-y,'#48233b');
    box(x,y,1,6,'#a4caed');
    box(x,y-2,1,5,snow);
    if(num(7)===0) box(x,y+3,1,num(6),ice);
    for(let k=1;y+6+k*7<80;k++){
      box(x,y+5+k*7,1,5,((x+7*k)%16)?'#783044':'#51203a');
      box(x,y+5+k*7,1,1,'#a54850');
    }
  }
  box(-15,77,420,12,night);
  box(-14,77,418,6,'#843c37');
  box(-14,75,418,4,ice);box(-14,74,418,3,snow);
  for(let i=-13;i<400;i+=4+num(8)) {
    box(i,77,2,2+num(6),ice);
    box(i,77,1,1+num(4),snow);
  }
  for(let j=0;j<6;j++) lights(-12+j*69,81,69,6,7);
  // Dachfenster mit Kranz
  disc(195,47,24,wood);
  disc(195,47,21,'#c77345');disc(195,47,19,'#43283b');
  disc(195,47,16,'#ffb347');disc(195,47,13,'#ffe899');
  box(193,31,4,33,wood);box(179,45,33,4,wood);
  glow(195,47,40,'#ff9b353e');
  for(let i=0;i<32;i++){
    const x=Math.round(195+19*Math.cos(i*.19635)),y=Math.round(47+19*Math.sin(i*.19635));
    disc(x,y,4,i%2?'#166055':'#214334');
    box(x-1,y-2,3,2,i%4?'#429861':'#ef4241');
    if(i%4===2) bulbs.push([x,y,gold]);
  }
  box(185,60,8,9,'#dd293a');box(197,60,8,9,'#dd293a');box(192,62,6,5,'#ff5153');
}
function panel(x,y,w,h) {
  box(x-2,y-2,w+4,h+4,wood);box(x,y,w,h,'#b7673c');
  box(x+2,y+2,w-4,h-4,'#65353a');
}
function windowPane(x,y,w,h) {
  panel(x,y,w,h);
  box(x+3,y+3,w-6,h-6,'#183261');
  for(let i=0;i<22;i++) box(x+4+num(w-8),y+4+num(h-8),1,1,ice);
  for(let i=0;i<w-6;i++) box(x+3+i,y+h-5-num(3),1,4,ice);
  box(x+w/2-1,y+2,3,h-4,wood);box(x+2,y+h/2,w-4,3,wood);
  box(x-4,y+h,w+8,3,wood);box(x-4,y+h,w+8,1,'#ce8662');
  for(const a of [x-4,x+w+1]){
    box(a,y-1,5,h-3,'#93263e');box(a,y,2,h-4,'#d6484c');
    box(a,y+18,5,3,gold);
  }
}
function lamp(x,y) {
  box(x-2,y,4,21,'#482237');box(x-7,y+20,14,3,wood);
  for(let i=0;i<11;i++) box(x-7-i/3,y+i,15+2*i/3,1,i<9?'#ffbf57':'#ef7042');
  box(x-6,y+2,3,6,'#ffe897');
  glow(x,y+9,35,'#ff9c3177');
}
function rug(x,y,w,c) {
  box(x,y,w,4,'#ffc579');
  box(x+3,y,w-6,4,c);
  box(x+6,y+1,w-12,1,'#f59462');
}
function tree() {
  box(49,239,9,20,wood);
  box(43,250,21,10,'#b14b33');
  for(let j=0;j<4;j++) {
    const y=189+j*12,h=21+j*2,w=13+j*6;
    for(let i=0;i<h;i++){
      const dx=Math.floor(i*w/h)+num(2);
      box(53-dx,y+i,2*dx+1,1,i>h-4?'#143d3b':'#14634b');
      box(53-dx,y+i,dx+num(3),1,i>h-4?'#115041':'#23855b');
    }
    lights(54-w,y+h-9,2*w-2,4,3+j*2);
    for(let i=0;i<j+2;i++) disc(55-w+num(2*w-3),y+h-6+num(6),2,i%2?'#e0433e':'#fabe4d');
  }
  star(53,191,7,'#ffc43c');star(53,191,4,'#ffffbf');
  glow(53,191,23,'#ffb41888');
}
function house() {
  box(-3,81,396,195,night);
  for(let i=0;i<6;i++) {
    const x=6+128*(i%3),y=i<3?89:180;
    box(x,y,122,80,roomColors[i]);
    for(let j=0;j<122;j+=8) box(x+j,y,2,80,'#160d2b1f');
    for(let j=0;j<120;j+=8) for(let k=0;k<4;k++){
      box(x+j+3,y+9+k*14,2,2,'#ffefcc20');
    }
    box(x,y+58,122,22,'#502933');
    for(let j=0;j<122;j+=8) box(x+j,y+61,6,18,'#814137');
    box(x,y+58,122,2,'#ba6951');
    box(x,y,122,8,'#1b0e2d44');
    box(x,y+80,122,3,'#ed9a65');box(x,y+83,122,3,'#8f4736');
    box(x-5,y,3,81,'#7d423a');
    box(x-4,y,1,78,'#b97553');
  }
  for(const y of [170,261]) {
    box(-6,y+5,402,6,night);box(-4,y+6,398,2,'#814532');
    box(-5,y+5,400,1,'#cb7753');
  }
  box(388,89,2,171,'#93534b');
  // Kaminzimmer
  rug(40,166,60,'#a42d49');
  box(17,89,29,79,wood);
  for(let i=0;i<9;i++) for(let j=0;j<3;j++) box(19+9*j,91+i*6,8,5,pick(['#a95b48','#853841','#b1493c']));
  panel(13,135,37,32);box(18,141,27,26,night);box(10,131,43,6,wood);box(9,130,45,3,'#db8351');
  for(let j=0;j<2;j++) {
    box(17+21*j,134,5,10,'#d42241');box(17+21*j,142,8,4,'#ea3639');box(17+21*j,134,6,3,snow);
  }
  windowPane(84,105,30,34);
  // Flur
  windowPane(165,103,48,36);
  panel(142,112,12,35);disc(148,117,6,'#f2bd6d');box(147,114,1,4,wood);box(148,117,3,1,wood);
  panel(222,110,24,57);
  for(let i=0;i<3;i++){
    for(let j=0;j<5;j++) box(225+3*j,119+17*i+num(3),3,9,pick(['#c6484e',gold,'#86b4a1','#6b80b1']));
    box(223,128+17*i,22,2,'#b67450');
  }
  rug(147,166,72,'#91394d');
  // Kinderzimmer
  windowPane(308,100,29,29);lamp(363,113);
  panel(351,136,24,30);
  for(let j=0;j<7;j++) star(268+num(34),101+num(28),2,'#ffd27e');
  // Wohnzimmer
  windowPane(74,193,35,34);rug(18,257,93,'#982343');tree();
  // Omas Stube
  windowPane(157,191,27,32);panel(209,192,25,20);
  box(212,195,19,14,'#67829f');disc(225,199,3,'#ffe8ac');box(212,205,19,4,snow);
  lamp(147,225);panel(137,248,20,10);
  // Küche
  windowPane(298,193,31,28);
  panel(340,195,35,30);panel(342,229,37,29);
  box(355,195,2,30,wood);box(350,211,3,2,gold);box(360,211,3,2,gold);
  box(339,226,41,4,'#a7c7c9');box(349,218,7,8,'#f04744');
  for(let i=0;i<10;i++) {
    box(259,177+i*8,32-i*2.7,8,'#542c3c');
    box(259,178+i*8,32-i*2.7,2,'#cc8450');
  }
  rug(305,257,46,'#386d84');
  roof();
  for(let x=-7;x<395;x+=5+num(7)) disc(x,274+num(3),3+num(4),snow);
}

let state, previous, changed=0, flakes;
export function showState(spiel) {
  previous=state || spiel;
  state=spiel;
  changed=performance.now();
}
function resize() {
  const scale=Math.min(canvas.clientHeight/300,canvas.clientWidth/438);
  const w=Math.ceil(canvas.clientWidth/scale), h=Math.ceil(canvas.clientHeight/scale);
  if(!Number.isFinite(w) || !Number.isFinite(h)) return;
  canvas.width=backdrop.width=w;
  canvas.height=backdrop.height=h;
  left=Math.floor((390-w)/2);
  top=Math.floor((300-h)/2);
  right=left+w;
  bottom=top+h;
  const edge=Math.max(left+32,Math.round(left*.65),-160);
  snowStops=[edge,130,390-edge,260];
  seed=578;
  bulbs=[];
  g=backdrop.getContext('2d');
  g.translate(-left,-top);
  landscape();
  house();
  flakes=Array.from({length:Math.round(w*h/670)},()=>[num(w),num(h),6+num(20)]);
}
function sleepers(t,alarm) {
  const bob=quiet?0:Math.round(Math.sin(t*3));
  const first=state?Math.max(0,route.indexOf(state.ort)-1):0;
  const awake=i=>alarm>=0 && alarm>=((i-first+4)%4)*210;
  // Kinderbett und Bettdecke
  box(314,152,61,15,wood);
  box(314,137,5,30,'#ae6944');box(371,136,5,31,'#b27648');
  box(319,146,52,10,snow);
  sprite(g,'kid',346,awake(1)?126:135+bob,2);
  box(319,148,42,12,'#bc3e53');box(319,148,42,3,'#ec7c76');
  for(let x=322;x<359;x+=8) box(x,148,2,12,'#f19579');
  // Schaukelstuhl
  box(198,223,32,31,wood);box(195,241,38,10,'#b84d39');
  box(200,254,3,5,wood);box(224,254,3,5,wood);
  sprite(g,'granny',199,awake(3)?217:222+bob,2);
  if(awake(3)){
    box(229,219,3,26,wood);box(227,221,7,17,'#e7954d');
  }
  sprite(g,'cat',189,151-(awake(0)?8:bob),2);
  sprite(g,'dog',316,239-(awake(2)?7:bob),2);
  // Quietschente
  disc(361,255,4,'#ffb429');disc(358,251,3,gold);box(354,252,4,2,'#ee6d35');box(357,250,1,1,night);

  [[202,144],[357,125],[331,231],[213,214]].forEach(([x,y],i)=>{
    const up=awake(i);
    const offset=quiet?0:Math.floor((t*4+i*3)%10);
    g.font='16px Jersey, monospace';
    g.textAlign='center';
    g.fillStyle=up?'#ffeb69':snow;
    g.fillText(up?['MIAU!','HÄ?','WAU!','SANTA!'][i]:'z',x,y-offset);
    if(!up) g.fillText('Z',x+6,y-6-offset);
  });
}
function santa(elapsed,t) {
  const from=route.indexOf(previous.ort),to=route.indexOf(state.ort);
  const progress=quiet?1:Math.min(1,elapsed/450);
  let [x,y]=points[to];
  if(progress<1 && from!==to){
    const [u,v]=points[from];
    x=u+(x-u)*progress;
    y=v+(y-v)*progress;
    if(v!==points[to][1]) x-=Math.sin(progress*Math.PI)*18;
    y-=Math.abs(Math.sin(progress*Math.PI*3))*4;
  }
  if(state.geliefert) {
    sprite(g,'gift',48,239,2);
    if(state.aktion==='ABLEGEN' && elapsed<1000) {
      for(let i=0;i<8;i++){
        star(61+Math.cos(i*.79)*elapsed*.04,248+Math.sin(i*.79)*elapsed*.04,2,gold);
      }
    }
  }
  if(state.aktion==='KEKS' && progress<1){
    sprite(g,'cookie',x-6,y-39-21*Math.sin(progress*Math.PI));
  }
  if(state.status==='GEWONNEN' && !quiet && elapsed>450){
    const lift=Math.min(1,(elapsed-450)/850);
    x-=23*Math.min(1,lift*4);
    y-=(180-top)*lift*lift;
    for(let i=0;i<10;i++) star(x+Math.sin(t*4+i)*13,y+i*4,i%3,gold);
  } else {
    box(x-17,y-1,33,2,'#100d2277');
  }
  const dy=quiet?0:Math.round(Math.sin(t*3));
  sprite(g,'santa',x-20,y-46+dy,2,state.geliefert);
  if(state.status==='LAEUFT'){
    const yy=y-61+dy*2;
    glow(x,yy,12,'#ffbc3370');
    for(let i=0;i<6;i++) box(x-6+i,yy+i,13-i*2,1,i<2?'#fff5b1':gold);
  }
  if(progress<1 && state.aktion==='WARTEN') star(x+21,y-38,4,gold);
}
function frame(now) {
  const t=quiet?0:now/1000;
  g=ctx;
  g.setTransform(1,0,0,1,0,0);
  g.drawImage(backdrop,0,0);
  g.translate(-left,-top);
  for(let j=0;j<5;j++){
    const d=(j*6+10*t)%30;
    disc(Math.round(42-Math.sin(d/10)*7-d*.3),Math.round(15-d),3+Math.floor(d/7),'#aac8f23a');
  }
  for(const [x,y,c] of bulbs){
    box(x-1,y,3,3,c);
    box(x,y,1,1,'#fffee9');
    glow(x,y,7+2*Math.sin(t*2+x),c+'88');
  }
  for(let i=0;i<7;i++){
    const h=Math.round(7+Math.sin(7*t+i*2)*4);
    box(22+3*i,165-h,3,h,'#fa5722');box(22+3*i,169-h,3,h-4,'#ffce42');
  }
  glow(32,158,37,'#ff6119aa');
  const elapsed=now-changed;
  const alarm=state?.status==='ENTDECKT' ? elapsed-(quiet?0:450) : -1;
  if(alarm>=0){
    for(let i=0;i<6;i++)if(alarm>i*100) {
      const x=6+128*(i%3),y=i<3?89:180;
      box(x,y,122,80,'#ffbe4a33');
      glow(x+62,y+25,53,'#ffbd5566');
    }
  }
  sleepers(t,alarm);
  if(state) santa(elapsed,t);
  snowman(t);
  for(const [x,y,s] of flakes){
    const px=left+(x+Math.sin(t*.6+y)*6+canvas.width+t*3)%canvas.width;
    const py=top+(y+t*s)%canvas.height;
    if(px>-4 && px<394 && py>74 && py<272) continue;
    const size=s>22?2:1;
    box(px,py,size,size,s>14?'#f4fcffdc':'#cce8ff88');
  }
}
let lastFrame=-100;
function tick(now){
  if(now-lastFrame>(quiet?200:32)){
    frame(now);
    lastFrame=now;
  }
  requestAnimationFrame(tick);
}
new ResizeObserver(resize).observe(canvas);
resize();
requestAnimationFrame(tick);
