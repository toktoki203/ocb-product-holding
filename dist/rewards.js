/* Interactive, in-browser reward pilot. No real codes, supplier requests or payments. */
(()=>{
 'use strict';
 const M=window.OCBRewards, get=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
 const byId=id=>document.getElementById(id);
 const key='ocb.passport.rewards.demo.v1'+(activeDemoCode==='OCB004'?'':'.'+activeDemoCode), format=new Intl.NumberFormat('vi-VN');
 const localDate=new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'});
 const reduced=(window.holdingMotion||matchMedia('(prefers-reduced-motion: reduce)'));
 const spinBtn=byId('rw-spin'), soundBtn=byId('rw-sound'), wheel=byId('rw-wheel'), result=byId('rw-result'), content=byId('rw-store-content');
 const categories=all('[data-rw-category]');
 let tab='voucher', events=[], storageError='', spinning=false, writing=false, angle=0, sound=false, audio=null;
 const shapes={
  ticket:'<path d="M5 10a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v5a5 5 0 0 0 0 10v5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-5a5 5 0 0 0 0-10Z" fill="#f7d26e"/><path d="M24 11v3m0 5v2m0 5v3"/><path d="m13 17 2 2 3-4" fill="none"/>',
  bag:'<rect x="9" y="11" width="22" height="25" rx="7" fill="#5d9c75"/><path d="M16 11V8a4 4 0 0 1 8 0v3m-9 17h10m-10 1v4h10v-4" fill="#f6db92"/>',
  bottle:'<rect x="15" y="4" width="10" height="8" rx="2" fill="#ffdc86"/><rect x="12" y="11" width="16" height="25" rx="5" fill="#7bb18c"/><path d="M12 23h16m-16 6h16" fill="none"/>',
  tote:'<path d="M8 14h24l2 22H6Z" fill="#ffe2a1"/><path d="M14 17V9a6 6 0 0 1 12 0v8m-9 10q3 4 6 0" fill="none"/>'
 };
 const icon=i=>'<svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#315c45" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+shapes[i]+'</svg>';
 const esc=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
 function load(){
  const raw=localStorage.getItem(key);
  if(raw===null)return M.create(Date.now());
  const arr=JSON.parse(raw);
  if(!M.valid(arr))throw Error('Không thể đọc giao dịch demo đã lưu.');
  return arr;
 }
 function read(){
  try{events=load();storageError='';}
  catch{storageError='Không đọc được ví demo. Thử mở lại site bằng trình duyệt cho phép lưu dữ liệu.';}
 }
 async function transact(action){
  function write(){
   const current=load();
   const entry=action(current,Date.now()), updated=[...current,entry];
   if(!M.valid(updated))throw Error('Giao dịch demo chưa được ghi nhận.');
   try{localStorage.setItem(key,JSON.stringify(updated));}
   catch{throw Error('Trình duyệt không lưu được giao dịch. Ví chưa thay đổi.');}
   events=updated;return entry;
  }
  return navigator.locks?.request?await navigator.locks.request(key,write):write();
 }
 function applyNav(id){all('nav [data-tab]').forEach(b=>{
  if(b.dataset.tab===id)b.setAttribute('aria-current','page');
  else b.removeAttribute('aria-current');
 });}
 const before=switchTab;
 switchTab=function(id){before(id);applyNav(id);if(id.startsWith('rewards-')){read();refresh();}};
 applyNav('home');
 all('[data-reward-go]').forEach(b=>b.addEventListener('click',()=>{
  switchTab(b.dataset.rewardGo);
  const target=byId(b.dataset.rewardGo).querySelector('h1');target.tabIndex=-1;target.focus({preventScroll:true});
 }));
 function polar(deg,radius){const a=deg*Math.PI/180;return [170+Math.sin(a)*radius,170-Math.cos(a)*radius];}
 function slice(i,paint){
  const a=i*60, start=polar(a-30,145),end=polar(a+30,145),xy=polar(a,102),star=polar(a,130);
  return '<path d="M170 170L'+start.join(' ')+'A145 145 0 0 1 '+end.join(' ')+'Z" fill="'+paint.fill+'" stroke="#fff7d9" stroke-width="2"/>'+
  '<circle cx="'+star[0]+'" cy="'+star[1]+'" r="2.7" fill="'+paint.ink+'" opacity=".7"/>'+
  '<text data-pivot="'+xy.join(' ')+'" x="'+xy[0]+'" y="'+(xy[1]+6)+'" text-anchor="middle" fill="'+paint.ink+'" font-size="23" font-family="Arial,sans-serif" font-weight="800">'+paint.points+'</text>';
 }
 wheel.innerHTML='<svg viewBox="0 0 340 340" focusable="false"><circle cx="170" cy="170" r="166" fill="#244c39"/><circle cx="170" cy="170" r="158" fill="#e3b649"/><circle cx="170" cy="170" r="152" fill="#fff2c6"/>'+M.wheel.map((x,i)=>slice(i,x)).join('')+'</svg>';
 function setAngle(x){
  wheel.style.transform='rotate('+x+'deg)';
  wheel.querySelectorAll('[data-pivot]').forEach(label=>label.setAttribute('transform','rotate('+(-x)+' '+label.dataset.pivot+')'));
 }
 function dashboard(){
  const now=Date.now(), turns=M.remaining(events,now);
  all('[data-rw-balance]').forEach(node=>node.textContent=storageError?'—':format.format(M.balance(events)));
  byId('rw-turns').innerHTML=storageError?'—':turns+' <small>lượt còn lại</small>';
  const minutes=Math.max(1,Math.ceil((M.week(now).next-now)/60000)),days=Math.floor(minutes/1440),hours=Math.floor(minutes/60)%24;
  byId('rw-countdown').textContent=days?'Làm mới sau '+days+' ngày '+hours+' giờ':hours?'Làm mới sau '+hours+' giờ '+(minutes%60)+' phút':'Làm mới sau '+minutes+' phút';
  spinBtn.disabled=!!storageError||spinning||!turns;
  spinBtn.textContent=spinning?'Đang quay…':turns?'Quay 1 lượt':'Hết lượt tuần này';
  byId('rw-turns-by-action').textContent=storageError?'Ví chưa sẵn sàng':turns+' lượt còn lại';
 }
 function feedback(title,text){
  result.replaceChildren();
  const s=document.createElement('strong'),p=document.createElement('p');
  s.textContent=title;p.textContent=text;result.append(s,p);
 }
 function historyMarkup(){
  return '<div class="rw-history-top"><h2>Sổ điểm demo</h2><p>Điểm cộng từ Vòng quay và điểm trừ khi đổi quà.</p></div>'+
   '<ol class="rw-history">'+[...events].reverse().map(e=>{
    const type=e.kind==='spin'?'Quay tuần':e.kind==='voucher'?'Mã demo':e.kind==='physical'?'Đặt trước':'Khởi tạo';
    return '<li><div><strong>'+esc(e.title)+'</strong><small>'+type+' · '+esc(localDate.format(e.at))+'</small></div>'+
     '<span class="'+(e.delta>0?'credit':'debit')+'">'+(e.delta>0?'+':'−')+format.format(Math.abs(e.delta))+' <small>điểm</small></span>'+
     (e.code?'<button type="button" data-rw-receipt="'+esc(e.id)+'">Xem '+(e.kind==='voucher'?'mã':'phiếu')+'</button>':'')+'</li>';
   }).join('')+'</ol>';
 }
 function store(){
  if(storageError){content.innerHTML='<p class="rw-store-error" role="alert">'+esc(storageError)+'</p>';return;}
  if(tab==='history'){content.innerHTML=historyMarkup();return;}
  const b=M.balance(events),physical=tab==='physical';
  const intro=physical?'Đợt đặt trước chốt ngày '+M.cutoff(Date.now()).label+'. Xem phiếu trong Lịch sử. Bản demo không có lịch giao hàng.':'Chọn một trong bốn mệnh giá. Mã demo không dùng tại nhà cung cấp.';
  content.innerHTML='<p class="rw-store-intro">'+intro+'</p><div class="rw-product-grid">'+M.prizes.filter(x=>x.type===tab).map(p=>{
   const short=b<p.points;
   const art=physical?'<img src="assets/reward-'+p.icon+'.svg" alt="" width="240" height="150">':'<span class="voucher-ticket"><small>E-VOUCHER DEMO</small><strong>'+esc(p.title.split(' ').at(-1))+'</strong></span>';
   return '<article class="rw-product '+(physical?'physical':'voucher')+'"><div class="rw-product-art">'+art+'</div><span class="rw-tag">'+(physical?'ĐẶT TRƯỚC · MẪU MINH HỌA':'MÃ DEMO')+'</span><h2>'+p.title+'</h2><strong class="rw-price">'+format.format(p.points)+' <small>điểm</small></strong>'+(short?'<p class="rw-short">Còn '+format.format(p.points-b)+' điểm để nhận quà này</p>':'')+'<button type="button" class="rw-primary" data-rw-redeem="'+p.id+'"'+(short?' disabled':'')+'>'+(physical?'Đặt trước':'Đổi & nhận mã demo')+'</button>'+(short?'<button class="rw-earn" type="button" data-rw-earn>Cách tích thêm điểm</button>':'')+'</article>';
  }).join('')+'</div>';
 }
 function refresh(){
  dashboard();store();
  if(storageError&&!spinning)feedback('Ví demo chưa sẵn sàng',storageError);
 }
 function setCategory(name,toFocus=false){
  tab=name;categories.forEach(b=>{
   const active=b.dataset.rwCategory===name;
   b.tabIndex=active?0:-1;
   b.setAttribute('aria-selected',String(active));
   if(active){content.setAttribute('aria-labelledby',b.id);if(toFocus)b.focus();}
  });store();
 }
 categories.forEach((b,i)=>{
  b.addEventListener('click',()=>setCategory(b.dataset.rwCategory));
  b.addEventListener('keydown',e=>{
   const n=categories.length,j=e.key==='ArrowRight'?(i+1)%n:e.key==='ArrowLeft'?(i+n-1)%n:e.key==='Home'?0:e.key==='End'?n-1:-1;
   if(j<0)return;e.preventDefault();setCategory(categories[j].dataset.rwCategory,true);
  });
 });
 function random100(){
  const val=new Uint8Array(1);do{crypto.getRandomValues(val);}while(val[0]>=200);
  return val[0]%100;
 }
 function initAudio(){
  try{const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return false;
  audio??=new Context();audio.resume().catch(()=>{});return true;}catch{return false;}
 }
 function note(hz,when=.01,span=.045,vol=.05){
  if(!sound||audio?.state!=='running')return;
  const oscillator=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+when;
  oscillator.type='triangle';oscillator.frequency.value=hz;
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(vol,t+.008);
  gain.gain.exponentialRampToValueAtTime(.0001,t+span);
  oscillator.connect(gain).connect(audio.destination);oscillator.start(t);oscillator.stop(t+span+.01);
 }
 soundBtn.addEventListener('click',()=>{
  sound=!sound&&initAudio();
  soundBtn.setAttribute('aria-pressed',String(sound));soundBtn.textContent='Âm thanh: '+(sound?'Bật':'Tắt');
 });
 function celebrate(){
  if(reduced.matches)return;
  const cloud=byId('rw-confetti');cloud.replaceChildren();
  for(let i=0;i<18;i++){
   const e=document.createElement('span'),a=i*Math.PI*2/18,range=70+(i%5)*17;
   e.style.setProperty('--cx',Math.round(Math.sin(a)*range)+'px');e.style.setProperty('--cy',Math.round(Math.cos(a)*range-20)+'px');
   e.style.setProperty('--color',['#e5b343','#25815d','#f2a585','#95b95b'][i%4]);e.style.setProperty('--turn',(i*41)+'deg');cloud.append(e);
  }
  setTimeout(()=>cloud.replaceChildren(),850);
 }
 async function animate(index){
  const target=(360-index*60)%360,start=angle;
  const end=start+360*5+(target-(start%360)+360)%360;
  if(!reduced.matches&&typeof wheel.animate==='function'){
   const duration=3150, motion=wheel.animate([{transform:'rotate('+start+'deg)'},{transform:'rotate('+end+'deg)'}],{duration,easing:'cubic-bezier(.11,.68,.16,1)',fill:'forwards'});
   const timing=[80,160,245,345,461,596,753,937,1155,1410,1710,2060,2480,2970];
   const ticks=timing.map((ms,i)=>setTimeout(()=>{if(!reduced.matches&&byId('rewards-spin').classList.contains('visible'))note(i%2?410:530);},ms));
   const stop=e=>{if(e.matches)motion.finish();};reduced.addEventListener('change',stop);
   try{await motion.finished;}catch{}finally{ticks.forEach(clearTimeout);reduced.removeEventListener('change',stop);setAngle(target);motion.cancel();}
  }else setAngle(target);
  angle=target;
 }
 spinBtn.addEventListener('click',async ()=>{
  if(spinning||storageError)return;
  spinning=true;dashboard();
  feedback('Vòng quay đang mở kết quả…','Lượt sẽ được ghi vào lịch sử của ví demo.');
  try{
   const entry=await transact((data,now)=>M.spin(data,now,random100()));
   await animate(entry.index);
   feedback('+'+format.format(entry.delta)+' điểm!','Ví hiện có '+format.format(M.balance(events))+' điểm · Còn '+M.remaining(events,Date.now())+' lượt tuần này. Bạn đồng hành chúc mừng bạn!');
   if(byId('rewards-spin').classList.contains('visible')){celebrate();[523,659,784].forEach((hz,i)=>note(hz,.04+i*.11,.115,.04));}
  }catch(err){feedback('Chưa quay được',err.message);read();}
  finally{spinning=false;refresh();}
 });
 const receipt=document.createElement('dialog');receipt.className='rw-dialog';receipt.setAttribute('aria-labelledby','rw-dialog-title');document.body.append(receipt);
 function openDialog(title,html){
  receipt.innerHTML='<h2 id="rw-dialog-title">'+esc(title)+'</h2>'+html;
  if(!receipt.open) receipt.showModal();
  receipt.querySelector('[data-rw-focus]')?.focus();
 }
 const close='<button type="button" class="rw-soft-button" data-rw-close>Đóng</button>';
 function showReceipt(e){
  const p=e.kind==='physical';
  openDialog(p?'Phiếu đặt trước demo':'Mã e-voucher demo',
   '<p>'+esc(e.title)+' · Đã trừ '+format.format(-e.delta)+' điểm demo.</p>'+
   (p?'<p>Đợt chốt: <strong>'+esc(e.batchLabel)+'</strong>. Phiếu không tạo đơn giao hàng.</p>':'<p>Mã dưới đây chỉ dùng để thử thao tác, không có giá trị thanh toán.</p>')+
   '<code class="rw-code">'+esc(e.code)+'</code><p class="rw-dialog-status" role="status"></p><div class="rw-dialog-actions">'+close+'<button class="rw-primary" type="button" data-rw-focus data-rw-copy="'+esc(e.code)+'">Sao chép '+(p?'mã phiếu':'mã')+'</button></div>');
 }
 function confirmPrize(item){
  const left=M.balance(events)-item.points;
  openDialog('Xác nhận đổi quà demo','<p><strong>'+esc(item.title)+'</strong><br>Trừ '+format.format(item.points)+' điểm. Ví còn '+format.format(Math.max(0,left))+' điểm.</p>'+
   '<p>'+(item.type==='physical'?'Phiếu đặt trước dùng thử. Chưa sản xuất hay giao hàng.':'Bạn chỉ nhận mã minh họa, không phát hành voucher thật.')+
   '</p><p class="rw-dialog-status" role="status"></p><div class="rw-dialog-actions">'+close+'<button type="button" class="rw-primary" data-rw-confirm="'+item.id+'">Xác nhận đổi</button></div>');
  receipt.querySelector('[data-rw-close]').focus();
 }
 content.addEventListener('click',e=>{
  if(e.target.closest('[data-rw-earn]')){switchTab('rewards-spin');const h=byId('rw-spin-title');h.tabIndex=-1;h.focus({preventScroll:true});return;}
  const buy=e.target.closest('[data-rw-redeem]'), history=e.target.closest('[data-rw-receipt]');
  if(buy){const item=M.prizes.find(x=>x.id===buy.dataset.rwRedeem);if(item)confirmPrize(item);}
  if(history){const found=events.find(x=>x.id===history.dataset.rwReceipt&&x.code);if(found)showReceipt(found);}
 });
 receipt.addEventListener('cancel',e=>{if(writing)e.preventDefault();});
 receipt.addEventListener('click',async e=>{
  const control=e.target.closest('button');if(!control||writing)return;
  if(control.hasAttribute('data-rw-close')){receipt.close();return;}
  if(control.dataset.rwConfirm){
   writing=true;control.disabled=true;
   try{
    const row=await transact((a,n)=>M.redeem(a,n,control.dataset.rwConfirm));
    dashboard();showReceipt(row);receipt.addEventListener('close',()=>{store();byId('rw-tab-'+tab)?.focus({preventScroll:true});},{once:true});
   }catch(err){receipt.querySelector('.rw-dialog-status').textContent=err.message;control.disabled=false;}
   finally{writing=false;}
  }else if(control.dataset.rwCopy){
   const status=receipt.querySelector('.rw-dialog-status');
   try{await navigator.clipboard.writeText(control.dataset.rwCopy);status.textContent='Đã sao chép.';}
   catch{status.textContent='Không sao chép tự động được. Bạn có thể chọn và sao chép mã ở trên.';}
  }
 });
 setInterval(dashboard,15000);
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null){read();refresh();}});
 read();refresh();
 const latest=[...events].reverse().find(e=>e.kind==='spin'&&e.week===M.week(Date.now()).id);
 if(latest&&!storageError){
  angle=(360-latest.index*60)%360;setAngle(angle);feedback('Lượt gần nhất: +'+format.format(latest.delta)+' điểm','Ví hiện có '+format.format(M.balance(events))+' điểm · Còn '+M.remaining(events,Date.now())+' lượt tuần này.');
 }
})();

