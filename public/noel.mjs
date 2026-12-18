import {stickers,capacity,slots,fits,modelOf,place,seasonalOf,seasonalAction} from './noel-model.mjs';
const $=s=>document.querySelector(s);
const letter=$('#noel-open'),room=$('#noel-room'),area=$('#noel-art'),tray=$('#noel-tray'),decor=$('#noel-decor'),canvas=$('#noel-canvas'),status=$('#noel-status'),remove=$('#noel-remove');
const key='product-holding:noel:2026:v1';
const idle='Cách trang trí được lưu trên trình duyệt này.';
const media=matchMedia('(prefers-reduced-motion: reduce)');
const seasonKey='product-holding:noel:2026:rewards-v1';
const storeStatus=$('#noel-store-status'), themeButton=$('#noel-redeem-theme'), packButton=$('#noel-redeem-pack'), snowButton=$('#noel-toggle-snow'), rewardsLink=$('#noel-to-rewards');
let entries=[],chosen=null,active=null,gesture=null,blockUntil=0,opening=false,local=true,goingStore=false;
let season=seasonalOf();
try { season=seasonalOf(JSON.parse(localStorage.getItem(seasonKey)||'null')); } catch {}
const reward=action=>{
  season=seasonalAction(season,action);let persisted=true;
  try{localStorage.setItem(seasonKey,JSON.stringify(season));}catch{persisted=false;}
  render();
  const note={ 'redeem-theme':'Đã đổi và bật giao diện Noel.', 'redeem-pack':'Đã mở khóa 5 mẫu. Vào Tổng quan để mở thiệp và trang trí.', 'toggle-theme':season.theme?'Đã bật giao diện Noel.':'Đã về giao diện mặc định.', 'toggle-snow':season.snow?'Đã bật hiệu ứng tuyết.':'Đã tắt hiệu ứng tuyết.' }[action];
  storeStatus.textContent=note+(persisted?'':' Trình duyệt không lưu được; thay đổi chỉ giữ đến khi tải lại.');
};
function shopFocus(){
  document.querySelector('nav [data-tab="rewards-shop"]').click();
  requestAnimationFrame(()=>$('#noel-reward-title').focus());
}
themeButton.onclick=()=>reward(season.themeOwned?'toggle-theme':'redeem-theme');
packButton.onclick=()=>season.pack?null:reward('redeem-pack');
snowButton.onclick=()=>reward('toggle-snow');
rewardsLink.onclick=()=>{goingStore=true;room.close();shopFocus();};
media.addEventListener('change',()=>renderSeason());
function renderSeason(){
  document.documentElement.classList.toggle('ph-noel-theme',season.theme);
  $('#noel-snow').hidden=!season.theme||!season.snow||media.matches;
  themeButton.textContent=season.themeOwned?(season.theme?'Tắt theme Noel':'Bật theme Noel'):'Đổi theme demo';
  if(season.themeOwned)themeButton.setAttribute('aria-pressed',String(season.theme));
  snowButton.hidden=!season.theme||media.matches;
  snowButton.textContent=season.snow?'Tắt tuyết':'Bật tuyết';
  snowButton.setAttribute('aria-pressed',String(season.snow));
  packButton.textContent=season.pack?'Đã đổi':'Đổi sticker demo';packButton.disabled=season.pack;
  $('#noel-pack-summary').textContent=season.pack?'Đã mở khóa · dùng cùng Thiệp gửi mùa đông.':'Chưa mở khóa · 5 mẫu để trang trí tán thông.';
  $('.noel-reward-stickers').classList.toggle('is-locked',!season.pack);
  room.classList.toggle('noel-locked',!season.pack);
  rewardsLink.hidden=season.pack;
  $('#noel-guide').textContent=season.pack?'Kéo sticker lên cành thông, hoặc chọn sticker rồi chạm vào cây.':'Đổi bộ sticker ở tab Đổi quà để trang trí cây thông.';
}
try { entries=modelOf(JSON.parse(localStorage.getItem(key)||'[]')); }catch {local=false;}
const say=(s)=>{status.textContent=s;};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 48 48"><use href="assets/noel-icons.svg#'+k+'"></use></svg>';
const buttons=Object.entries(stickers).map(([kind,name])=>{
  const b=document.createElement('button');
  b.type='button';b.className='noel-piece';b.dataset.kind=kind;b.setAttribute('aria-pressed','false');
  b.innerHTML=icon(kind)+'<span>'+name+'</span>';tray.append(b);return b;
});
function render(focusId,newId){
  renderSeason();
  buttons.forEach(b=>{b.disabled=!season.pack;b.setAttribute('aria-pressed',String(b.dataset.kind===chosen));});
  decor.replaceChildren();
  (season.pack?entries:[]).forEach((p,i)=>{
    const b=document.createElement('button');
    b.type='button';b.className='noel-placed'+(p.id===newId?' is-new':'');b.dataset.id=p.id;b.style.left=p.x/5+'%';b.style.top=p.y/3.9+'%';
    b.setAttribute('aria-label',stickers[p.kind]+' đã treo, món '+(i+1)+'. Dùng phím mũi tên để di chuyển, Delete để gỡ.');
    b.setAttribute('aria-pressed',String(p.id===active));b.innerHTML=icon(p.kind);decor.append(b);
    if(focusId===p.id)b.focus({preventScroll:true});
  });
  $('#noel-count').textContent=season.pack?entries.length+'/'+capacity+' đã treo':'Chưa mở khóa';remove.hidden=!active||!season.pack;
}
function save(){
  try {localStorage.setItem(key,JSON.stringify(entries));local=true;}
  catch {local=false;say('Trình duyệt không lưu được; thay đổi vẫn giữ đến khi tải lại.');}
}
function point(e){const r=area.getBoundingClientRect();return [(e.clientX-r.left)*500/r.width,(e.clientY-r.top)*390/r.height];}
function commit(kind,id,x,y,focus=false){
  if(!season.pack)return;
  if(!fits(x,y)){say('Đặt sticker gọn trong tán cây nhé.');return;}
  if(!id&&entries.length>=capacity){say('Đã treo 5 món. Gỡ một món để đổi sticker.');return;}
  const next=id||'n'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);
  entries=place(entries,{kind,id:next,x,y});
  active=next;chosen=null;render(focus?next:null,id?null:next);
  say(id?'Đã chuyển '+stickers[kind]+'.':'Đã treo '+stickers[kind]+'.');save();
}
function discard(id){
  const i=entries.findIndex(p=>p.id===id);if(i<0)return;
  const [old]=entries.splice(i,1);active=null;render();say('Đã gỡ '+stickers[old.kind]+'.');save();canvas.focus({preventScroll:true});
}
letter.addEventListener('click',()=>{
  if(opening||room.open)return;
  opening=true;letter.classList.add('is-opening');
  const show=()=>{
    opening=false;letter.classList.remove('is-opening');chosen=null;active=null;render();
    say(season.pack?(local?idle:'Trình duyệt không lưu được dữ liệu trang trí.'):'Bạn chưa đổi bộ sticker Noel.');room.showModal();
  };
  if(media.matches)show();else setTimeout(show,265);
});
$('#noel-close').onclick=()=>room.close();
room.addEventListener('close',()=>{
  if(gesture){gesture.ghost?.remove();gesture=null}
  if(!goingStore)letter.focus({preventScroll:true});goingStore=false;
});
remove.onclick=()=>discard(active);
tray.addEventListener('click',e=>{
  const b=e.target.closest('.noel-piece');if(!b||Date.now()<blockUntil)return;
  chosen=b.dataset.kind;active=null;render();say('Đã chọn '+stickers[chosen]+'. Chạm vào tán cây để treo.');
  if(e.detail===0)canvas.focus({preventScroll:true});
});
canvas.addEventListener('click',e=>{
  if(Date.now()<blockUntil)return;
  if(!season.pack){say('Đổi bộ sticker Noel để treo lên cây nhé.');return;}
  if(!chosen){say('Chọn một sticker ở bên dưới trước nhé.');return;}
  const xy=e.detail?point(e):slots.find(([x,y])=>entries.every(p=>Math.hypot(x-p.x,y-p.y)>42));
  if(!xy){say('Chọn vị trí bằng chạm hoặc di chuyển sticker đã treo bằng phím mũi tên.');return;}
  commit(chosen,null,...xy,e.detail===0);
});
decor.addEventListener('click',e=>{
  const b=e.target.closest('.noel-placed');if(!b||Date.now()<blockUntil)return;
  chosen=null;active=b.dataset.id;render(active);say('Đã chọn sticker. Có thể kéo để chuyển hoặc bấm Gỡ món đã chọn.');
});
decor.addEventListener('keydown',e=>{
  const b=e.target.closest('.noel-placed');
  const p=b&&entries.find(t=>t.id===b.dataset.id);if(!p)return;
  if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();discard(p.id);return;}
  const delta={ArrowUp:[0,-8],ArrowDown:[0,8],ArrowLeft:[-8,0],ArrowRight:[8,0]}[e.key];
  if(delta){e.preventDefault();commit(p.kind,p.id,p.x+delta[0],p.y+delta[1],true);}
});
room.addEventListener('pointerdown',e=>{
  const button=e.target.closest('.noel-piece,.noel-placed');
  if(!season.pack||!button||gesture||e.button!==0)return;
  const id=button.dataset.id;
  const kind=button.dataset.kind||entries.find(p=>p.id===id)?.kind;
  if(!kind)return;
  gesture={pointer:e.pointerId,kind,id,x:e.clientX,y:e.clientY,ghost:null};
  button.setPointerCapture(e.pointerId);
});
room.addEventListener('pointermove',e=>{
  if(!gesture||gesture.pointer!==e.pointerId)return;
  if(!gesture.ghost&&Math.hypot(gesture.x-e.clientX,gesture.y-e.clientY)>6){
    const ghost=document.createElement('span');ghost.className='noel-ghost';ghost.innerHTML=icon(gesture.kind);ghost.setAttribute('aria-hidden','true');room.append(ghost);gesture.ghost=ghost;
  }
  if(gesture.ghost){gesture.ghost.style.left=e.clientX+'px';gesture.ghost.style.top=e.clientY+'px';}
});
function end(e,cancel){
  if(!gesture||gesture.pointer!==e.pointerId)return;
  const state=gesture;gesture=null;
  if(!state.ghost)return;
  state.ghost.remove();blockUntil=Date.now()+350;
  if(!cancel)commit(state.kind,state.id,...point(e));
}
room.addEventListener('pointerup',e=>end(e,false));
room.addEventListener('pointercancel',e=>end(e,true));
render();
