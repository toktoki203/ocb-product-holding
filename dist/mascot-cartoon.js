/* An · O-Banker. Original SVG artwork and gestures for the member card. */
(()=>{
'use strict';
const times={still:0,hello:2380,goal:1150,win:1620};
const count=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const num=v=>Number(v.toFixed(3));
const el=(tag,attrs,c='')=>'<'+tag+Object.entries(attrs).map(([k,v])=>' '+k+'="'+v+'"').join('')+'>'+c+'</'+tag+'>';
const path=(d,fill,extra={})=>el('path',{d,fill,...extra});
const line=(d,stroke,width=4)=>path(d,'none',{stroke,'stroke-width':width});
const oval=(cx,cy,rx,ry,fill,extra={})=>el('ellipse',{cx,cy,rx,ry,fill,...extra});
const dot=(x,y,r,f)=>oval(x,y,r,r,f);
const group=(c,attrs={})=>el('g',attrs,c);
const move=(x,y)=>'translate('+num(x)+' '+num(y)+')';
const rot=(deg,x=0,y=0)=>'rotate('+num(deg)+' '+x+' '+y+')';
const transform=(tr,c)=>group(c,{transform:tr});
const mirror=content=>content+transform('translate(360 0) scale(-1 1)',content);
const part=(name,c)=>group(c,{'data-oc':name});
const cream='#fff8e6',ink='#382328',light='#fffdf4';
function colors(prefix) {
 let defs='';
 const stops=a=>a.map((c,i)=>el('stop',{offset:i/(a.length-1),'stop-color':c})).join('');
 const paint=k=>'url(#'+prefix+'-'+k+')';
 function linear(k,a,slant=false){defs+=el('linearGradient',{id:prefix+'-'+k,x1:'0%',y1:'0%',x2:slant?'84%':'0%',y2:'100%'},stops(a))}
 function radial(k,a,cx=38,cy=28,r=77){defs+=el('radialGradient',{id:prefix+'-'+k,cx:cx+'%',cy:cy+'%',r:r+'%'},stops(a))}
 linear('pin',['#fff4b0','#ffd553','#eda332'],true);
 linear('jacket',['#18886d','#08614e','#043d36'],true);
 linear('lapel',['#39af8b','#087157'],true);
 radial('boot',['#3f5c55','#182f30','#102024']);
 radial('skin',['#fff2d7','#ffdcbb','#f1a181'],43,29,75);
 radial('hair',['#62423d','#36232b','#251b25'],30,20,78);
 radial('iris',['#412933','#2c1c22','#6e4131'],48,32,67);
 linear('suitSleeve',['#239074','#0b7059','#075442'],true);
 linear('shirt',['#fffff2','#e1f2dc']);
 return {defs:el('defs',{},defs),paint};
}
function star(x,y,r,f=light){
 return transform(move(x,y)+' scale('+r/10+')',path('M0-11 Q1-2 10 0 Q1 2 0 11 Q-1 2-10 0 Q-1-2 0-11',f));
}
function rosette(p,x,y,s=1) {
 const inner=dot(0,0,12,'#b36c20')+dot(0,-1,11,p('pin'))+dot(0,-1,8,'#e99925')+
 path('M0-8 2-3 7-3 3 0 4 5 0 2-4 5-3 0-7-3-2-3Z',cream)+oval(-5,-8,3,1,cream);
 return transform(move(x,y)+' scale('+s+')',inner);
}
function eyes(p){
 const x=136,y=164,w=13.2,h=17.4;
 const gaze=oval(x,y,w+1,h+1,ink)+oval(x,y+1,w,h,p('iris'))+
    oval(x-3.6,y-6,w*.36,w*.36,'#ffffff')+dot(x+4,y+5,w*.158,'#fff1d5');
 const closed=line(`M${x-w-1} ${y+2}q${w+1}-19 ${2*w+2} 0`,ink,6);
 return part('brows',mirror(line(`M${x-10} ${y-h-12}q9-6 18-2`,'#673633',4)))+
  part('look',part('open',gaze+transform(move(360-2*x,0),gaze))+part('happy',mirror(closed)));
}
function cheeks(x,y,r) {
 return mirror(oval(x,y,r,r*.49,'#fa8470',{opacity:'.82'})+
  group(line(`M${x-3} ${y-2}l-2 4m8-4-2 4`,'#ffccc0',2.5),{opacity:'.9'}));
}
function mouth(y){
 const smile=line(`M169 ${y}q11 12 22 0`,ink,4.8);
 const laugh=transform(move(180,y-2),path('M-15 0Q0 3 15 0 C14 23-14 23-15 0Z','#5e2927')+path('M-10 12 Q0 6 10 12Q0 22-10 12','#ff8272'));
 return part('smile',smile)+part('laugh',laugh);
}
function flowerPin(p,x,y,s=1){
 return transform(move(x,y)+' scale('+s+')',count(7,i=>transform(rot(360*i/7),oval(0,-8,5.3,8,p('pin'))))+dot(0,0,7,'#b96423')+dot(-1,-1,4,'#ffbe53')+dot(-2,-3,1.8,cream));
}
// Wrist anchors and cuffs are computed from the same elbow every frame.
const curved=(key,fill,extra={})=>el('path',{'data-oc':key,fill,...extra});
function armPieces(p){
 const top=curved('upper','#095441');
 const sleeve=curved('lower',p('suitSleeve'));
 const cuff=part('cuff',
  path('M-13 1L-12-3Q0-7 12-3L13 2 12 7Q0 10-12 7Z','#fffae4')+
  path('M-14 5Q0 8 14 5L14.7 11Q1 14-14.7 11Z','#0a5e4b')+
  dot(9.2,15.3,2.35,p('pin')));
 const palm=curved('palm',p('skin'),{stroke:'#d58e68','stroke-width':1.2})+
     part('crease',line('M-9-16Q-3-15-2-8','#e69571',1.8)+
      line('M0-22Q7-22 10-20','#f3ac8a',1.5))+
     part('fold',line('M-8-15Q-5-19 2-17','#db9170',1.85));
 return {top,front:sleeve+part('hand',palm)+cuff};
}
const mix=(a,b,t)=>a+(b-a)*t;
const deg=Math.PI/180,pt=(x,y)=>num(x)+' '+num(y);
function arc(a,b,c,d,t){
 const u=1-t;return a*u*u*u+3*u*u*t*b+3*u*t*t*c+t*t*t*d;
}
// A tapered stroke with a round elbow. It stays tangent when the projected
// forearm shortens. The narrow end always overlaps the cuff and palm.
function limb(a,b,r0,r1){
 const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
 const ux=dx/len,uy=dy/len;
 const p=(x,y)=>pt(a[0]+x*ux-y*uy,a[1]+x*uy+y*ux);
 return 'M'+p(0,-r0)+' Q'+p(len*.53,-(r0+r1)*.52)+' '+p(len,-r1)+
  ' A'+r1+' '+r1+' 0 0 1 '+p(len,r1)+' Q'+p(len*.56,(r0+r1)*.52)+' '+p(0,r0)+
  ' A'+r0+' '+r0+' 0 0 1 '+p(0,-r0)+'Z';
}
// The finger roots stay in a single silhouette. Offset opening times keep
// the small fingers from popping in together when the palm faces the viewer.
function palmPath(open){
 const f=(a,b,t=open)=>num(mix(a,b,t));
 const a=ease(open),b=ease((open-.055)/.945),c=ease((open-.13)/.87),d=ease((open-.21)/.79);
 const point=(x,y,x2,y2,t)=>f(x,x2,t)+' '+f(y,y2,t);
 return 'M-9 3 Q-9-1 -12-4 C'+point(-14,-6,-15,-8)+' '+point(-15,-9,-25,-18)+' '+point(-14,-12,-24,-23)+
  ' Q'+point(-13,-16,-21,-29)+' '+point(-9,-14,-15,-22)+' L'+point(-10,-17,-12,-19)+
  ' L'+point(-10,-20,-16,-39,a)+' C'+point(-10,-23,-17,-46,a)+' '+point(-5,-24,-9,-48,a)+' '+point(-4,-21,-7,-41,a)+
  ' L'+point(-4,-20.8,-4,-30)+' L'+point(-4,-21,-5,-45,b)+
  ' C'+point(-4,-25,-5,-52,b)+' '+point(2,-25,4,-52,b)+' '+point(2,-21,4,-45,b)+
  ' L'+point(2,-20.8,4,-30)+' L'+point(2,-21,6,-42,c)+
  ' C'+point(3,-24,7,-48,c)+' '+point(8,-23,15,-47,c)+' '+point(8,-20,14,-40,c)+
  ' L'+point(8,-19.2,12,-27)+' L'+point(8,-19,16,-34,d)+
  ' C'+point(9,-22,19,-39,d)+' '+point(13,-20,25,-36,d)+' '+point(13,-16,23,-31,d)+
  ' L'+point(13,-10,18,-15)+' Q'+point(14,-6,17,-7)+' 10-2 L9 3Q1 5-9 3Z';
}
function armPose(t,release=0){
 // Raise in a shallow arc. The shoulder leads, then the elbow sweeps out.
 // The projected forearm is shortest when the palm points at the viewer.
 const span=(start,rise,end,fall)=>ease((t-start)/rise)*(1-ease((t-end)/fall));
 const fading=1-ease(release),lead=span(.038,.236,.704,.242)*(1-ease(release/.91));
 const fore=span(.076,.216,.74,.213)*(1-ease((release-.08)/.92));
 const lift=span(.107,.19,.74,.218)*(1-ease((release-.09)/.91));
 const reach=span(.158,.147,.73,.158)*(1-ease((release-.05)/.71));
 const prep=Math.sin(Math.PI*sat(t/.153))*fading;
 const settle=Math.sin(Math.PI*sat((t-.902)/.098))*fading;
 const duration=.236;
 const sweep=lag=>{
   const u=(t-.247-lag)/duration;
   const fade=span(.208+lag,.104,.684+lag,.118);
   return Math.sin(u*2*Math.PI)*fade*(1-.145*Math.max(0,u))*fading;
 };
 const elbowSway=sweep(-.022), foreSway=sweep(0), wristSway=sweep(.024);
 const shoulder=[224,250];
 const ex=arc(241,266,286,280,lead);
 const ey=arc(285,291,270,244,lead);
 const elbow=[ex+elbowSway*1.8-prep*2,ey+1.1*elbowSway+prep*2.7+settle*1.5];
 const angle=mix(-100,26,fore)+foreSway*7-prep*3+12*Math.sin(Math.PI*fore);
 const distance=mix(40,49,fore)-18*Math.sin(fore*Math.PI)**2;
 const unit=[Math.sin(angle*deg),-Math.cos(angle*deg)];
 const wrist=[elbow[0]+distance*unit[0],elbow[1]+distance*unit[1]];
 const rawAngle=mix(-94,11,lift)+wristSway*24-prep*3+settle*4+12*Math.sin(Math.PI*lift);
 // Smoothly decelerate at the limit rather than hitting a hard stop.
 const offset=rawAngle-angle;
 const handAngle=angle+Math.sign(offset)*(Math.abs(offset)<22?Math.abs(offset):22+8*Math.tanh((Math.abs(offset)-22)/8));
 const foreEnd=[wrist[0]-6*unit[0],wrist[1]-6*unit[1]];
 const hand=move(...wrist)+' '+rot(handAngle)+' scale('+num(.8+.2*reach)+' '+num(.95+.05*reach)+')';
 return {lead,foreSway,attrs:{
  upper:{d:limb(shoulder,elbow,19.3,17.7)},lower:{d:limb(elbow,foreEnd,18.3,13)},
  hand:{transform:hand},cuff:{transform:move(...wrist)+' '+rot(angle)},
  palm:{d:palmPath(reach)},crease:{opacity:num(reach)},fold:{opacity:num(1-reach)}
 }};
}

function banker(p,male){
 const arm=armPieces(p);
 const shoe=path('M135 306Q137 298 154 298L180 306 176 359Q170 366 139 358Z','#123c37')+
 path('M134 344Q125 345 119 357Q115 369 129 370H172Q178 369 177 361L175 346Q157 349 134 344',p('boot'))+
 line('M126 356Q131 349 143 350','#6a8077',3)+line('M124 365H173','#0e2928',4);
 const legs=mirror(shoe)+
 (male?'':path('M132 274L228 274 242 327Q180 344 118 327Z','#11483e')+line('M132 326Q180 336 228 326','#276859',3));
 const suit=arm.top+path('M147 231 Q108 232 101 281C97 301 124 312 133 290L159 254Z',p('jacket'))+
 path('M103 275 Q115 282 134 268L140 287 123 300Q100 306 103 275Z','#0c5d50')+
 path('M145 225Q180 217 215 225C234 242 228 269 237 305Q208 321 180 310Q147 320 123 305Q130 276 128 252Q128 235 145 225',p('jacket'))+
 path('M145 222L180 307 215 222Z',p('shirt'))+
 path('M158 218H202V248Q180 262 158 248Z',p('skin'))+
 mirror(path('M150 225L130 254 145 260 139 268 180 310 159 224Z',p('lapel'))+
 path('M149 229L157 266 180 246 161 227Z',light))+
 (male?path('M169 248L191 248 185 260 190 281 180 303 170 281 175 260Z',p('pin'))+line('M175 262L185 262','#ce882c',2):
 path('M170 247Q198 257 209 278L187 274L174 257Z','#d68828')+
 path('M198 236Q185 259 159 261L164 246Z',p('pin'))+path('M155 238Q175 256 185 257L179 270Q159 255 155 238',p('pin'))+
 path('M175 254L150 280 169 276 183 257Z','#f8bc3e')+dot(178,256,6,'#ffe185'))+
 rosette(p,218,267,.68)+dot(188,301,3.9,'#ffc956')+

 path('M105 285Q101 270 121 271L170 284 164 304Q115 309 105 285Z','#16725e')+
 path('M161 282L167 304 177 301 172 282Z',cream)+
 path('M171 286Q181 276 189 283C204 282 205 301 186 301Q176 301 173 297Z',p('skin'),{stroke:'#dc936f','stroke-width':.8})+
 line('M179 288Q183 285 189 289','#e6a37f',2);
 const backHair=male?path('M85 173C46 112 88 34 174 32C257 20 311 100 271 176Z',p('hair')):
 path('M76 98C53 144 79 185 57 220Q71 259 133 248L222 245Q286 256 302 215C277 186 301 138 284 89Q183-18 76 98',p('hair'))+
 line('M82 183Q85 215 74 219Q88 233 111 231','#603b37',4)+
 line('M271 181Q267 209 280 215Q271 230 250 231','#553636',4);
 const fringe=male?path('M79 165Q49 100 85 68Q77 58 78 48Q101 56 131 36C171 9 213 27 224 47Q278 36 287 97Q291 132 273 164Q247 152 239 92Q204 133 148 123Q176 111 178 91Q144 132 101 133L92 169Z',p('hair'))+
 path('M91 91Q117 42 168 48Q130 53 120 77L125 63Q111 81 91 91','#765045')+line('M150 49Q178 37 198 51','#815749',4)+line('M245 64Q269 76 270 104','#64433e',4):
 path('M77 178C41 122 66 42 141 28Q184 11 222 36Q280 39 293 116Q292 147 269 176L254 160Q258 115 216 82Q184 128 102 134Q90 164 93 191Q79 184 77 178',p('hair'))+
 path('M85 114Q119 111 152 85Q113 101 93 99Q117 60 166 48Q108 49 85 114','#795042',{opacity:'.58'})+
 line('M104 85Q130 56 166 52','#8c5c48',5)+line('M110 98L127 91','#9f7058',3)+
 line('M240 60Q264 73 272 104','#6c4440',5)+
 part('clip',flowerPin(p,257,104,1.12)+path('M268 98Q272 78 285 84Q282 98 268 98','#64ca88'));
 const head=backHair+mirror(oval(88,173,19,22,p('skin'))+oval(88,175,10,13,'#f5aa8b'))+
 path('M90 127Q97 65 179 64Q264 66 270 146L269 176C269 226 222 242 180 242C126 242 85 216 90 166Z',p('skin'))+
 cheeks(115,190,17)+path(male?'M95 125Q153 90 228 81L249 115Q240 111 238 104Q208 138 155 126Q171 120 174 111Q144 139 96 139Z':'M95 139Q183 133 216 89Q246 119 255 154L255 98 204 69 94 100Z','#eb9e74',{opacity:'.42'})+fringe+eyes(p)+mouth(197)+
 line('M178 184Q180 186 182 184','#e99977',3)+
 (male?'':mirror(dot(87,194,6.5,p('pin'))+dot(85,191,2.1,light)));
 return legs+part('torso',suit+part('head',head)+arm.front);
}

function flair(p){
 const confetti=count(12,i=>{
  const c=['#fdb93c','#6edaa2','#ffa67c','#ffde6a'][i%4];
  return part('pop'+i,i%3?el('rect',{x:-4,y:-9,width:8,height:18,rx:3,fill:c}):star(0,0,16,c));
 });
 return confetti+part('sparkL',star(0,0,19,'#ffcd4a')+star(20,-16,8,'#fff8b4'))+
 part('sparkR',star(0,0,16,'#ffcf48')+dot(10,16,4,cream))+
 part('hint',dot(0,0,24,'#07614e')+dot(0,-1,20,p('pin'))+path('M-7-11Q-2-13 2-10Q8-8 11-10L11 1Q7 4 2 1Q-3-1-7 1Z','#064639')+line('M-7-10V10','#064639',3));
}
function make(variant){
 const {defs,paint:p}=colors('ocb-an');
 const actor=banker(p,variant==='male');
 return el('svg',{xmlns:'http://www.w3.org/2000/svg',viewBox:'0 0 360 400',width:360,height:400,fill:'none',
  'aria-hidden':'true',focusable:'false','stroke-linejoin':'round','stroke-linecap':'round'},
  defs+part('shadow',oval(180,368,110,13,'#082e29',{opacity:.14}))+part('actor',actor)+flair(p));
}
const sat=x=>Math.min(1,Math.max(0,x));
const ease=x=>sat(x)**2*(3-2*sat(x));
function tween(t,pts) {
 for(let i=2;i<pts.length;i+=2)if(t<=pts[i])
 return pts[i-1]+(pts[i+1]-pts[i-1])*ease((t-pts[i-2])/(pts[i]-pts[i-2]));
 return pts[pts.length-1];
}
const around=(x,y,sx,sy)=>move(x,y)+' scale('+num(sx)+' '+num(sy)+') '+move(-x,-y);
function pose(action,elapsed,release=0){
 const t=times[action]?sat(elapsed/times[action]):0;
 const wave=(...pts)=>tween(t,pts), phase=t*Math.PI;
 const h=action==='hello',g=action==='goal',w=action==='win';
 const fade=1-ease(release),rig=armPose(h?t:0,release),lead=rig.lead;
 const hello=h?fade*wave(0,0,.079,-.19,.322,1,.505,.84,.662,.94,.913,-.09,1,0):0;
 const nod=h?fade*wave(0,0,.086,1,.285,-.29,.46,.22,.66,-.13,.89,.4,1,0):0;
 const closeEyes=h?wave(0,0,.07,0,.096,1,.135,0,.715,0,.74,.94,.78,0,1,0):0;
 const goal=g?wave(0,0,.16,.28,.34,1,.66,1,.87,-.06,1,0):0;
 const win=w?wave(0,0,.11,-.29,.26,1,.42,.75,.53,1,.72,.14,.79,.28,1,0):0;
 const bounce=w?wave(0,0,.11,1,.28,-.55,.45,.4,.6,-.19,.79,.09,1,0):0;
 const anticipation=fade*wave(0,0,.13,1,.24,0,.77,0,.86,.5,1,0);
 const blink=h?closeEyes*fade:g?wave(0,0,.08,.99,.18,0,.71,0,.8,.92,.91,0,1,0):w?wave(0,0,.11,.96,.21,0,.73,0,.8,.98,.89,0,1,0):0;
 const happy=w?wave(0,0,.11,0,.16,1,.75,1,.81,0,1,0):0;
 const squint=.12*lead;
 const laugh=w?wave(0,0,.145,0,.235,1,.71,1,.82,0,1,0):h?fade*wave(0,0,.118,0,.285,1,.45,.87,.62,1,.785,.74,.923,0,1,0):0;
 const spin=-4.8*hello+1.08*rig.foreSway-7*goal+5*win;
 const dx=-4*hello-goal*6-win*2;
 const dy=nod*8+goal*3+7*bounce;
 const flex=hello+goal+win;
 const wiggle=h?(Math.sin(phase*5.5-.36)*.65*flex+.35*rig.foreSway):Math.sin(phase*5.5)*flex;
 const tilt=-1.45*hello+rig.foreSway*.36;
 const state={...rig.attrs,torso:{transform:move(-1.5*lead,2*nod)+' '+rot(tilt,180,312)},
  actor:{transform:move(0,w?-9*Math.sin(Math.PI*sat((t-.13)/.3))**2:0)},shadow:{transform:around(180,368,1-.08*win,1)},
  head:{transform:move(dx,dy)+' '+rot(spin,180,206)},
  open:{transform:around(180,164,1,Math.max(.03,(1-blink)*(1-.88*happy)-squint)),opacity:num(1-sat(happy*1.4))},happy:{opacity:num(sat((happy-.32)*1.55))},
  look:{transform:move(-6*goal+hello*1.5,2*goal-3*win-.75*hello)},
  smile:{opacity:num(1-sat(laugh*6))},laugh:{opacity:num(sat(laugh*6)),transform:around(180,197,.74+.26*laugh,.22+.78*laugh)},
  brows:{transform:move(-goal*3,-flex*4+3*anticipation)},
  clip:{transform:rot(-15*wiggle,256,108)}
 };
 const sparkle=(x,y,u,angle)=>({transform:move(x,y)+' '+rot(angle)+' scale('+num(Math.max(.001,u))+')',opacity:num(sat(u*3))});
 const pulse=(delay,length)=>Math.sin(Math.PI*sat((t-delay)/length));
 state.sparkL=sparkle(41,112,h?fade*pulse(.21,.57):w?pulse(.12,.6):0,spin);
 state.sparkR=sparkle(313,58,h?fade*pulse(.39,.55):w?pulse(.29,.61):0,-2*spin);
 const hint=g?wave(0,0,.15,0,.35,1.08,.5,1,.72,1,.91,0,1,0):0;
 state.hint=sparkle(33,199-18*hint,hint,-8*(1-hint));
 for(let i=0;i<12;i++){
  const u=w?sat((t-.124-(i%4)*.021)/(.58+(i%3)*.063)):0;
  const a=(i%2?-1:1),j=i>>1;
  const x=180+a*(65+((j*17)%58)+(34+j*4)*Math.sin(u*2.5)+u*7);
  const yy=139+j*16-(370+(j%3)*57)*u+427*u*u;
  state['pop'+i]=sparkle(x,yy,Math.sin(u*Math.PI)**.65,j*36+a*u*255);
 }
 return state;
}

// Own only the companion. Ranking avatars and the neutral pose keep their artwork.
const stage=document.getElementById('character');
const button=document.getElementById('mascotTalk');
const speech=document.getElementById('speech');
const toast=document.getElementById('toast');
const motion=window.holdingMotion||matchMedia('(prefers-reduced-motion: reduce)');
const waveInterval=5000;
const total=window.productHoldingSpecs?.length||products.length;
let complete=myHolding>=total, pendingWin=complete;
let visible=false, svg=null, parts=[], run=null, frame=0, waveTimer=0, nodTimer=0;

function paint(state){
 for(const [key,node] of parts){
  for(const [attr,value] of Object.entries(state[key])){
   if(node.getAttribute(attr)!==String(value))node.setAttribute(attr,value);
  }
 }
}
function resetPose(){
 cancelAnimationFrame(frame);
 frame=0;
 run=null;
 clearTimeout(nodTimer);
 stage.classList.remove('is-greeting');
 if(!svg)return;
 if(svg.parentNode!==stage)stage.append(svg);
 svg.dataset.action='still';
 paint(pose('still',0));
}
function tick(now){
 const task=run;
 if(!task)return;
 if(task.start===null)task.start=now;
 task.ms=now-task.start;
 const release=task.release===null?0:sat((task.ms-task.release)/375);
 if(task.ms>=times[task.action]||release>=1){
  resetPose();
  if(task.next)play(task.next);
  return;
 }
 paint(pose(task.action,task.ms,release));
 frame=requestAnimationFrame(tick);
}
function play(action){
 if(!svg||motion.matches||document.hidden)return;
 if(run){
  // Keep celebrations intact. Lower a raised hand before changing gestures.
  if(run.action==='win'||run.next==='win'||action===run.action)return;
  run.next=action;
  if(run.action==='hello'&&run.release===null&&times.hello-run.ms>440)run.release=run.ms;
  return;
 }
 svg.dataset.action=action;
 run={action,start:null,ms:0,next:null,release:null};
 frame=requestAnimationFrame(tick);
}
function stopWaves(){
 clearInterval(waveTimer);
 waveTimer=0;
}
function greet(){
 if(motion.matches||document.hidden)return;
 if(!svg){
  resetPose();
  void stage.offsetWidth;
  stage.classList.add('is-greeting');
  nodTimer=setTimeout(resetPose,960);
 }else if(visible){
  play('hello');
 }
}
function refresh(){
 // The timer measures start-to-start, including the 2.38 s wave itself.
 if(motion.matches||document.hidden){
  stopWaves();
  resetPose();
  return;
 }
 if(!visible){
  stopWaves();
  if(svg?.parentNode!==toast)resetPose();
  return;
 }
 if(!svg)return;
 if(svg.parentNode!==stage)stage.append(svg);
 if(pendingWin){
  pendingWin=false;
  play('win');
 }else if(!waveTimer&&!run){
  greet();
 }
 if(!waveTimer)waveTimer=setInterval(()=>{
  if(!run)greet();
 },waveInterval);
}
function setVariant(value,replay=false){
 const kind=window.passportRankArt.variant({gender:value});
 stopWaves();
 resetPose();
 stage.dataset.variant=kind;
 svg=null;
 parts=[];
 button.toggleAttribute('data-an',kind!=='neutral');
 if(kind==='neutral'){
  stage.innerHTML=window.passportRankArt.art({gender:kind},0,{hero:true,above:false,below:false});
  if(replay)greet();
  return;
 }
 stage.innerHTML=make(kind);
 svg=stage.querySelector('svg');
 svg.classList.add('an-banker');
 parts=Array.from(svg.querySelectorAll('[data-oc]'),node=>[node.getAttribute('data-oc'),node]);
 resetPose();
 refresh();
}
function updateSpeech(){
 const specs=window.productHoldingSpecs;
 const next=specs?specs[myHolding]:badgeDefs.find(x=>x.need>myHolding);
 if(!next)speech.textContent='Bạn đã hoàn thành '+total+'/'+total+' sản phẩm!';
 else if(specs)speech.textContent='Còn '+(total-myHolding)+' sản phẩm còn thiếu. Tiếp theo: '+next.name+'!';
 else speech.textContent='Còn '+(next.need-myHolding)+' sản phẩm để mở mốc '+next.name+'.';
}
button.onclick=()=>{
 const open=button.classList.toggle('talking');
 button.setAttribute('aria-expanded',String(open));
 updateSpeech();
 if(open&&svg&&!complete&&visible)play('goal');
 else greet();
};

// sync() updates the count on either version of the site. Ignore redraws
// and intermediate products. Only a crossing of the full set earns a win.
new MutationObserver(()=>{
 const wasComplete=complete;
 complete=myHolding>=total;
 updateSpeech();
 if(complete===wasComplete)return;
 pendingWin=complete;
 if(!complete||!svg||motion.matches||document.hidden)return;
 if(!stage.getClientRects().length&&toast?.getClientRects().length){
  // Journey hides the card. Show the same SVG above its existing result,
  // then return it to the card without adding controls or changing layout.
  stopWaves();
  resetPose();
  toast.append(svg);
  pendingWin=false;
  play('win');
 }else refresh();
}).observe(document.getElementById('myHolding'),{childList:true,subtree:true,characterData:true});

motion.addEventListener('change',refresh);
document.addEventListener('visibilitychange',refresh);
setVariant(document.getElementById('gender').value);
window.passportMascot={setVariant,greet};
new IntersectionObserver(([entry])=>{
 const next=entry.isIntersecting&&entry.intersectionRatio>=.35;
 if(visible===next)return;
 visible=next;
 refresh();
},{threshold:[0,.35]}).observe(stage);
})();
