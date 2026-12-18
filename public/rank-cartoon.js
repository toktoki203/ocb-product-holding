/* Original, compact sticker puppets. The artwork never infers identity from a name. */
(()=>{
 const ink='#204136', jacket='#378660', lapel='#67a987';
 const kinds={
   male:{hair:'M31 45Q26 24 42 18q11-5 24-2l7-5 1 8q17 6 12 27l-5 6-3-13q-18 0-28-9-6 8-17 12l1 10Z',skin:'#efba8e'},
   female:{back:'M36 31Q18 42 24 73L19 88q17 6 31-6l21 1q16 10 30 2l-8-12q1-37-16-47Z',hair:'M30 47Q26 21 52 17q31-6 35 25l-4 11-5-14Q60 39 51 27q-4 11-16 17l-1 9Z',skin:'#f4c6a2'},
   neutral:{hair:'M30 48q-5-15 4-24-2-8 8-7 7-7 17-4 10-4 17 4 14 1 12 15 3 9-4 19l-5-13q-17 5-25-8-7 9-19 10l-1 10Z',skin:'#eab58f'}
 };
 function variant(p){
   const g=String(p?.gender??'').trim().normalize('NFC').toLowerCase();
   return ['female','nữ','nu','f'].includes(g)?'female':['male','nam','m'].includes(g)?'male':'neutral';
 }
 const spark=(x,y,s)=>'<path d="M'+x+' '+(y-s)+'q1 '+(s-1)+' '+s+' '+s+'-5 1-'+s+' '+s+'-1-5-'+s+'-'+s+' 5-1 '+s+'-'+s+'Z"/>';
 function art(p,rank,{above=true,below=true,hero=false}={}){
   const kind=variant(p), a=kinds[kind], top=rank===1, second=rank===2, third=rank===3;
   const mode=hero?'companion':top?'win':second?'salute':third?'cheer':'steady';
   const arms=top
    ?'<path d="M44 82Q29 83 19 101q-7 11 4 15l19 4 3-10-14-6 12-10m30-12q15 1 25 19 7 11-4 15l-19 4-3-10 14-6-12-10" fill="'+jacket+'"/><path d="m33 108 8 2-2 9-8-1m52-10-8 2 2 9 8-1" fill="#fff9e8"/>'
    :'<path d="M45 83Q30 83 25 101l-3 17 13 3 9-19'+(hero?'':'m28-19q15 0 21 17l4 18-13 3-10-19')+'" fill="'+jacket+'"/>';
   const hands=top?'<path d="M40 110q8 0 9 5-1 6-8 5l-4-2m39-8q-8 0-9 5 1 6 8 5l4-2" fill="'+a.skin+'"/>':'';
   const wave=third?'<g class="rank-lift"><path d="M76 88q8 3 13 7l9-11 8 5-12 20q-5 6-11 3l-11-8" fill="'+jacket+'"/><path d="m96 85 3-6 9 5-3 6" fill="#fff9e8"/><path d="M99 80q-5-4-1-8l3 2 2-6q3-3 5 0l-1 5q6-1 6 3 0 5-6 9Z" fill="'+a.skin+'"/></g>':'';
   // Hero only: a complete, still torso with sleeves and cuffs painted in one pose.
   const resting=hero?'<path d="M39 119h39l4 21q-11 3-24 3-14 0-23-3Z" fill="#255844"/>'+
    '<path d="M40 80q-17 2-20 20l-2 25q8 5 17 2l1-9 1 13q10 4 21 2 10 2 21-2l1-13 2 9q8 3 17-2l-2-25q-3-17-20-20l-8-3H48Z" fill="'+jacket+'"/>'+
    '<path d="M36 97q-1 11 0 21m45-21q1 11-1 21M58 121v10" fill="none" stroke-width="1.6"/>'+
    '<path d="M19 125q7 3 16 1l-1 5q-8 2-15-1Zm63 1q9 2 16-1v5q-7 3-15 1Z" fill="#fff9e8" stroke-width="1.35"/>'+
    '<path d="M20 130q6 3 13 1l-1 5q-1 6-6 6-6 0-6-7Zm64 1q7 2 13-1v5q0 7-6 7-5 0-6-6Z" fill="'+a.skin+'" stroke="#794b3c" stroke-width="1.35"/>'+
    '<path d="M29 133v3m59-3 1 3" fill="none" stroke="#a36952" stroke-width="1.1"/>':'';
   const shirt='<path d="m47 80 11 7 11-7-9 31Z" fill="#fff9e8"/>';
   const neck='<path d="M50 71v11q8 6 16-1V71" fill="'+a.skin+'"/>';
   const smile=top
    ?'<path d="M45 62q13 5 27-1-3 13-14 13-9 0-13-12Z" fill="#732e2d"/><path d="M47 63q13 3 23-1l-2 4q-10 5-19 0Z" fill="#fff9ed" stroke="none"/>'
    :'<path d="M49 63q9 6 18-1" fill="none" stroke="#844237"/>';
   const alt=second?'<g class="rank-big-smile"><path d="M47 62q11 5 24-1-4 12-13 12-8-1-11-11Z" fill="#732e2d"/><path d="M49 63q10 3 20-1l-2 4q-8 4-16 0Z" fill="#fff9ed" stroke="none"/></g>':'';
   return '<span class="rank-toon rank-'+mode+(above?' can-look-up':'')+(below?' can-look-down':'')+'" data-character="'+kind+'" aria-hidden="true"><svg viewBox="'+(hero?'0 -4 118 155':'0 0 118 128')+'" focusable="false" xmlns="http://www.w3.org/2000/svg">'+
   (top?'<g class="rank-halo" fill="#f9d36b"><circle cx="59" cy="60" r="46" fill="#ffe599"/><circle cx="59" cy="60" r="39" fill="#fff5cb"/><path d="M59 2v8m47 8-7 7m16 29h-9m-95 0H3m18-29-7-7" stroke="#e7b039" stroke-width="3" stroke-linecap="round"/>'+spark(99,44,7)+spark(17,70,6)+spark(86,12,5)+'</g>': '<circle cx="59" cy="65" r="42" fill="'+(second?'#daeaf2':third?'#f7e1ce':'#deeee0')+'"/>')+
   '<ellipse cx="58" cy="'+(hero?'144':'122')+'" rx="34" ry="4" fill="#26513b" opacity=".15"/><g stroke="'+ink+'" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g class="rank-body">'+
   (hero?'<g class="hero-resting-pose">'+resting+'</g>':arms+'<path d="M47 78h23q12 6 14 18l2 26H32l3-28q2-11 12-16Z" fill="'+jacket+'"/>')+shirt+
   '<path d="m57 87 4-1 2 4-2 3 2 9-3 7-3-6 2-10-3-4Z" fill="#235341" stroke="none"/><path d="m48 80-8 9 6 6-3 4 16 15-7-24m15-10 10 9-6 6 3 4-14 15 5-24" fill="'+lapel+'"/><path d="M69 109h8" fill="none"/>'+hands+wave+'</g>'+
   (hero?neck:'')+'<g class="rank-head">'+(a.back?'<path fill="#293a33" d="'+a.back+'"/>':'')+(hero?'':neck)+
   '<path d="M34 46q-10-4-9 6 1 7 10 6m47-12q10-4 9 6-1 7-10 6" fill="'+a.skin+'"/><path d="M33 41q0-18 25-18t26 19v14q-1 22-26 22T33 56Z" fill="'+a.skin+'"/><path d="'+a.hair+'" fill="#263631"/><path d="M40 45q4-2 9-1m18 0q5-2 9 1" fill="none"/>'+
   '<g class="rank-eyes" stroke="none"><ellipse cx="45" cy="52" rx="6" ry="6.3" fill="#fff9ed"/><ellipse cx="72" cy="52" rx="6" ry="6.3" fill="#fff9ed"/><g class="rank-gaze" fill="#253632"><circle cx="45" cy="52" r="3.5"/><circle cx="72" cy="52" r="3.5"/><path d="M45 51h.1m27 0h.1" fill="none" stroke="#fff" stroke-width="1.8"/></g></g>'+
   '<path d="M56 57q2-3 5-1" stroke="#a16853" stroke-width="1.3" fill="none"/><g fill="#dc847c" stroke="none"><ellipse cx="38" cy="61" rx="5" ry="2.6"/><ellipse cx="79" cy="61" rx="5" ry="2.6"/></g><g class="rank-small-smile">'+smile+'</g>'+alt+
   (kind==='female'?'<g fill="#f8d982" stroke="#a77937" stroke-width="1"><circle cx="32" cy="61" r="2.2"/><circle cx="85" cy="61" r="2.2"/></g>':'')+
   '</g></g></svg></span>';
 }
 const board=document.querySelector('#leaders');
 const replay=document.querySelector('#replayRanks');
 const disclosure=document.querySelector('#home-ranking');
 const reduce=(window.holdingMotion||matchMedia('(prefers-reduced-motion: reduce)'));
 const played=new Set();
 const rows=()=>[...board.querySelectorAll('button[data-peer-new]')];
 const keyFor=row=>[row.dataset.peerNew,row.dataset.rank,group].join('|');
 const eligible=()=>rows().filter(r=>r.dataset.animated==='true');
 const canSwitchToTop=()=>group!=='teams'&&!document.querySelector('#search').value.trim()&&document.querySelector('#unit').value==='all';
 function act(row,force=false){
   const toon=row.querySelector('.rank-toon');
   if(!toon||reduce.matches||row.dataset.animated!=='true')return;
   const key=keyFor(row);
   if(played.has(key)&&!force)return;
   played.add(key);
   toon.classList.remove('is-playing');
   void toon.offsetWidth;
   toon.classList.add('is-playing');
 }
 const observer=new IntersectionObserver(entries=>entries.forEach(x=>{
   if(x.isIntersecting&&disclosure.open&&board.contains(x.target)){observer.unobserve(x.target);act(x.target);}
 }),{threshold:.42});
 function refresh(){
   observer.disconnect();
   const targets=eligible();
   const canReplay=targets.length>0;
   replay.hidden=reduce.matches||(!canReplay&&!canSwitchToTop());
   const label=replay.querySelector('span');
   if(label)label.textContent=canReplay?'Xem lại hoạt ảnh Top 3':'Mở hoạt ảnh Top 3';
   if(!reduce.matches&&disclosure.open)targets.filter(r=>!played.has(keyFor(r))).forEach(r=>observer.observe(r));
 }
 replay.addEventListener('click',()=>{
   if(reduce.matches||!disclosure.open)return;
   if(!eligible().length&&canSwitchToTop()){
     document.querySelector('[data-rank-view="top"]').click();
   }else{
     // Play again when the row is in view, not while it is below the mobile fold.
     eligible().forEach(row=>played.delete(keyFor(row)));
     refresh();
   }
   eligible()[0]?.scrollIntoView({block:'center',behavior:'instant'});
 });
 disclosure.addEventListener('toggle',()=>{
   if(!disclosure.open)played.clear();
   refresh();
 });
 reduce.addEventListener('change',refresh);
 let lastHolding=null,timer=0;
 function progress(n){
   if(lastHolding!==null && n>lastHolding && !reduce.matches){
     const scene=document.querySelector('.cartoon-mascot');scene.classList.remove('holding-cheer');void scene.offsetWidth;scene.classList.add('holding-cheer');
     clearTimeout(timer);timer=setTimeout(()=>scene.classList.remove('holding-cheer'),1200);
   }
   lastHolding=n;
 }
 window.passportRankArt={art,variant,refresh,progress};
})();

