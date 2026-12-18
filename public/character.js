/* Original geometry: a stylized articulated employee avatar, no external models. */
window.startPassportCharacter=()=>{
 const c=document.querySelector('#character');
 const gl=c.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
 const ctx=gl?null:c.getContext('2d');
 if(!gl&&!ctx)return;
 let uni,idx;
 const vs=`
 attribute vec3 point;
 uniform vec3 center, scale, color;
 uniform vec2 canvasRatio;
 uniform float yaw, angle;
 varying vec3 nrm;
 varying vec3 shade;
 vec3 turn(vec3 v){
  return vec3(cos(yaw)*v.x+sin(yaw)*v.z,v.y,-sin(yaw)*v.x+cos(yaw)*v.z);
 }
 vec3 tilt(vec3 v){return vec3(cos(angle)*v.x-sin(angle)*v.y,sin(angle)*v.x+cos(angle)*v.y,v.z);}
 void main(){
  vec3 p=turn(center+tilt(point*scale));
  nrm=normalize(turn(tilt(point/scale)));
  shade=color;
  gl_Position=vec4(p.xy*canvasRatio+vec2(0.0,-.065),-p.z*.36,1.0);
 }`;
 const fs=`precision mediump float;
 varying vec3 nrm,shade;
 void main(){
  vec3 n=normalize(nrm),l=normalize(vec3(-.5,.78,.85));
  float d=max(0.,dot(n,l));
  float r=pow(max(0.,1.-n.z),3.);
  float s=pow(max(0.,dot(n,normalize(l+vec3(0.,0.,1.)))),24.);
  gl_FragColor=vec4(shade*(.52+.51*d)+vec3(.10,.16,.13)*r+vec3(.14)*s,1.);
 }`;
 function shader(kind,src){const s=gl.createShader(kind);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Avatar shader unavailable');return s;}
 if(gl){
 const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return;
 gl.useProgram(prog);
 uni=Object.fromEntries(['center','scale','color','canvasRatio','yaw','angle'].map(k=>[k,gl.getUniformLocation(prog,k)]));
 const vertices=[];idx=[];
 const lat=16,lon=22;
 for(let j=0;j<=lat;j++)for(let i=0;i<=lon;i++){const a=j/lat*Math.PI,b=i/lon*Math.PI*2;vertices.push(Math.sin(a)*Math.cos(b),Math.cos(a),Math.sin(a)*Math.sin(b));}
 for(let j=0;j<lat;j++)for(let i=0;i<lon;i++){const k=j*(lon+1)+i;idx.push(k,k+lon+1,k+1,k+1,k+lon+1,k+lon+2);}
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
 const point=gl.getAttribLocation(prog,'point');gl.vertexAttribPointer(point,3,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(point);
 const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
 gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
 }
 const suit=[.04,.50,.30],lapel=[.02,.35,.21],trouser=[.035,.23,.16],skin=[.92,.68,.51],hair=[.11,.078,.068],white=[.93,.97,.94],eye=[.12,.10,.08],shoe=[.048,.084,.07];
 const mq=matchMedia('(prefers-reduced-motion: reduce)');let mode='male',raf=0,shown=true,look=0;
 function draw(ms){
  if(!shown)return;
  const w=c.clientWidth,h=c.clientHeight;
  if(!w||!h)return;
  const d=Math.min(2,window.devicePixelRatio||1), W=Math.round(w*d),H=Math.round(h*d);
  if(c.width!==W||c.height!==H){c.width=W;c.height=H;}
  const t=mq.matches?0:ms/1000, bounce=.016*Math.sin(t*2.3), girl=mode==='female';
  const yaw=.13+Math.sin(t*1.55)*.075+look, cs=Math.cos(yaw),sn=Math.sin(yaw);
  const k=Math.min(H*.395,W*.78);
  if(gl){gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(uni.canvasRatio,k*2/W,k*2/H);gl.uniform1f(uni.yaw,yaw);}
  else ctx.clearRect(0,0,W,H);
  function oval(x,y,z,a,b,d,col,angle=0){
   if(gl){gl.uniform3f(uni.center,x,y+bounce,z);gl.uniform3f(uni.scale,a,b,d);gl.uniform3fv(uni.color,col);gl.uniform1f(uni.angle,angle);gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0);return;}
   const centerX=W/2+(x*cs+z*sn)*k,centerY=H*.5325-(y+bounce)*k;
   const width=Math.hypot(a*cs,d*sn)*k,height=b*k;
   const rgb=(gain,lift)=>'rgb('+col.map(n=>Math.round(Math.min(1,n*gain+lift)*255)).join(',')+')';
   ctx.save();ctx.translate(centerX,centerY);ctx.rotate(-angle*cs);ctx.scale(width,height);
   const gr=ctx.createRadialGradient(-.31,-.43,0,.04,.07,1.16);
   gr.addColorStop(0,rgb(1.08,.13));gr.addColorStop(.57,rgb(1,0));gr.addColorStop(1,rgb(.53,.01));
   ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,1,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  function limb(x1,y1,x2,y2,z,width,dep,col){oval((x1+x2)/2,(y1+y2)/2,z,width,Math.hypot(x2-x1,y2-y1)/2+width*.6,dep,col,Math.atan2(x1-x2,y2-y1));}
  oval(-.12,-.96,.1,.12,.06,.17,shoe);oval(.12,-.96,.1,.12,.06,.17,shoe);
  limb(-.11,-.34,-.12,-.9,0,.105,.115,trouser);limb(.11,-.34,.12,-.9,0,.105,.115,trouser);
  if(girl){oval(-.12,.55,-.115,.18,.33,.18,hair,-.13);oval(.16,.57,-.12,.14,.31,.17,hair,.19);}
  oval(0,-.045,.0,girl?.245:.285,.397,.17,suit);
  limb(-.205,.16,-.32,-.35,-.015,.085,.085,suit);oval(-.33,-.45,.01,.06,.086,.065,skin);
  const waving=mq.matches?.37:.37+.055*Math.sin(t*4.4);
  limb(.205,.16,.35,-.04,-.005,.092,.087,suit);limb(.35,-.04,.47,waving-.13,.045,.065,.07,suit);
  oval(.48,waving-.11,.067,.067,.082,.052,skin,-.21);
  for(let i=0;i<4;i++)oval(.433+i*.029,waving-.028,.072,.016,.048+(i===1?.018:0),.02,skin,-.06-i*.11);
  oval(.409,waving-.101,.075,.025,.044,.022,skin,.52);
  oval(0,.286,.022,.087,.13,.086,skin);
  oval(0,.12,.137,.103,.216,.056,white);
  limb(-.135,.247,-.033,-.057,.15,.045,.037,lapel);limb(.135,.247,.033,-.057,.15,.045,.037,lapel);
  if(!girl){oval(0,.087,.194,.027,.128,.019,[.02,.27,.17]);oval(0,.205,.191,.04,.045,.018,[.01,.34,.21]);}
  oval(.12,.077,.163,.052,.021,.016,[.94,.72,.25],-.06);
  for(const y of [-.16,-.26])oval(0,y,.168,.023,.022,.014,[.15,.21,.15]);
  oval(0,.58,0,girl?.223:.233,.292,.222,skin);
  oval(-.22,.56,-.002,.049,.078,.058,skin);oval(.22,.56,-.002,.049,.078,.058,skin);
  oval(0,.768,-.013,.232,.143,.215,hair,-.13);
  if(girl){oval(-.173,.717,.092,.072,.145,.093,hair,-.39);oval(.12,.762,.111,.12,.075,.097,hair,.49);}
  else{oval(-.114,.755,.118,.128,.095,.082,hair,.23);oval(.09,.775,.104,.13,.068,.109,hair,.36);}
  const blink=!mq.matches&&t%5.2>4.99?.29:1;
  for(const x of [-.084,.084]){
   oval(x,.597,.208,.033,.028*blink,.022,white);
   oval(x+.003,.593,.228,.018,.018*blink,.011,eye);
   oval(x+.006,.602,.237,.005,.005*blink,.004,white);
   oval(x,.645,.212,.039,.012,.015,hair,x<0?.05:-.05);
  }
  oval(0,.542,.222,.041,.051,.057,skin);
  oval(0,.466,.192,.058,.020,.028,[.46,.17,.14]);
  oval(.006,.473,.208,.044,.008,.013,[.99,.88,.79]);
  c.dataset.renderer=gl?'webgl':'canvas';
  c.classList.add('is-ready');c.parentElement.classList.add('has-3d');
  if(!mq.matches)raf=requestAnimationFrame(draw);
 }
 function refresh(){cancelAnimationFrame(raf);if(shown&&!document.hidden)raf=requestAnimationFrame(draw);}
 document.querySelectorAll('[data-avatar]').forEach(btn=>btn.addEventListener('click',()=>{mode=btn.dataset.avatar;document.querySelectorAll('[data-avatar]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));refresh();}));
 c.parentElement.addEventListener('pointermove',e=>{if(mq.matches||e.pointerType==='touch')return;const r=c.getBoundingClientRect();look=Math.max(-.2,Math.min(.2,(e.clientX-r.left-r.width/2)/r.width*.35));});
 c.parentElement.addEventListener('pointerleave',()=>{look=0;});
 const observer=new IntersectionObserver(entries=>{shown=entries[0].isIntersecting;refresh();});observer.observe(c);
 document.addEventListener('visibilitychange',refresh);mq.addEventListener('change',refresh);window.addEventListener('resize',refresh);
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(raf);c.classList.remove('is-ready');c.parentElement.classList.remove('has-3d');});
 c.addEventListener('webglcontextrestored',()=>{observer.disconnect();cancelAnimationFrame(raf);c.classList.remove('is-ready');});
 refresh();
};
try{window.startPassportCharacter();}catch(e){console.warn('Avatar 3D unavailable:',e.message);}
