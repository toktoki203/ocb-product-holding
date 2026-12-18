(()=>{
 const updated='10/12/2026 · 08:00 (giờ Việt Nam)', welcome=$('#home-progress'), journey=$('#journey-focus');
 const modalClose=$('#modal').querySelector('button');
 const osunLabels={MEDAL_11:'Huy chương tháng 11',MINI_OMNI:'Chủ động trên OMNI',MINI_CASA:'Tài khoản vững vàng',MINI_CARD:'Chi tiêu qua thẻ'};
 const productSpecs=window.productHoldingSpecs||[];

 function productRowMarkup(spec,isHeld,showFullCondition){
  const statusLabel=isHeld?'✓ Đã ghi nhận':'Chưa ghi nhận';
  const statusClass=isHeld?'stage-status is-done':'stage-status';
  return `<li class="product-row ${isHeld?'is-held':''}"><span class="product-icon-badge" aria-hidden="true">${spec.icon}</span><div class="product-row-body"><div class="product-row-head"><b><span class="product-stt">${spec.stt}</span> ${esc(spec.name)}</b><small class="${statusClass}">${statusLabel}</small></div><span class="product-short">${esc(spec.short)}</span>${showFullCondition?`<span class="product-cond">${esc(spec.condition)}</span>`:''}</div></li>`;
 }

 function move(id){switchTab(id);const h=$('#'+id+' h1');h.tabIndex=-1;h.focus({preventScroll:true});}

 function progressMarkup(){
  const total=productSpecs.length||products.length;
  const current=myHolding>0?productSpecs[Math.min(myHolding-1,total-1)]:null;
  const next=myHolding<total?productSpecs[myHolding]:null;
  return {total,current,next,missing:Math.max(0,total-myHolding)};
 }

 function update(){
  const {total,current,next,missing}=progressMarkup(), badge=OSUNDemo.profiles[activeDemoCode].badge;
  const latest=myHolding>OSUNDemo.profiles[activeDemoCode].holding&&current?current.name+' (vừa mô phỏng)':badge?osunLabels[badge.id]||badge.title:current?.name||'Chưa có sản phẩm';
  const cue=next?'Còn '+missing+' sản phẩm còn thiếu · Tiếp theo: '+next.name:'Đã hoàn thành toàn bộ 9/9 sản phẩm';
  welcome.innerHTML=`<div class="progress-head"><div><span>Sản phẩm đã ghi nhận</span><strong>${myHolding}<small> / ${total}</small></strong></div><span class="progress-count">${missing?`Còn thiếu ${missing}/${total}`:`Đủ ${total}/${total}`}</span></div><progress max="${total}" value="${myHolding}" aria-label="Sản phẩm đã ghi nhận"></progress><div class="focus-goal"><span>${next?'MỤC TIÊU TIẾP THEO':'HÀNH TRÌNH HOÀN TẤT'}</span><p><strong>${esc(cue)}</strong></p></div>`;
  welcome.parentElement.querySelector('[data-next-step]').textContent=next?'Xem sản phẩm còn thiếu':'Xem hành trình đã hoàn thành';

  const currentIdx=Math.max(0,myHolding-1);
  journey.innerHTML=
   `<article class="focus-milestone passed"><span class="milestone-art" aria-hidden="true">${window.passportTrailIcon(currentIdx)}</span><div><small>BẠN ĐANG Ở ĐÂY</small><h2>${current?esc(current.stt+' · '+current.name):'Bắt đầu hành trình'}</h2><p>${myHolding}/${total} sản phẩm đã ghi nhận</p>${current?`<button type="button" data-roadmap-product="${currentIdx}">Xem ghi nhận</button>`:''}</div></article>`+
   (next?`<article class="focus-milestone upcoming"><span class="milestone-art" aria-hidden="true">${window.passportTrailIcon(myHolding)}</span><div><small>SẢN PHẨM TIẾP THEO</small><h2>${esc(next.stt+' · '+next.name)}</h2><p>${esc(next.short)} · Tiến độ ${myHolding}/${total}</p><button type="button" class="primary" data-roadmap-product="${myHolding}">Xem điều kiện ghi nhận</button></div></article>`:'');

  $('#journeyProgress').textContent=`Sản phẩm đã ghi nhận: ${myHolding}/${total} · Còn thiếu: ${missing}/${total} sản phẩm`;
  $('#stationProgress').textContent=`${myHolding}/${total} sản phẩm · Dữ liệu mô phỏng trong phiên`;
  $('#completeStation').disabled=$('#addStation').disabled=myHolding>=total;
  $('#card-back-content').innerHTML=`<dl><div><dt>Dấu ấn gần nhất</dt><dd>${esc(latest)}</dd></div><div><dt>Mục tiêu đang theo đuổi</dt><dd>${next?next.name+' · Còn thiếu '+missing+'/'+total+' sản phẩm':'Đã hoàn thành '+total+'/'+total+' sản phẩm'}</dd></div><div><dt>Dữ liệu minh họa cập nhật</dt><dd>${updated}</dd></div></dl>`;
  renderAwardShowcase(activeDemoCode);
 }

 function renderAwardShowcase(code){
  const gallery=$('#highestBadges');
  if(gallery.dataset.profile===code)return;
  gallery.dataset.profile=code;
  const awards=(window.nametagAwards?.[code]||[]).slice(0,5);
  const highlighted=awards.find(b=>/^MEDAL_\d{2}$/.test(b.id));
  const row=awards.filter(b=>b.id!==highlighted?.id);
  const art=(b,size)=>`<img src="${esc(b.art)}" width="${size}" height="${size}" loading="lazy" alt="">`;
  const button=(b,className,content)=>`<button class="${className}" type="button" data-gallery-award="${esc(b.id)}" aria-haspopup="dialog" aria-label="${esc(b.title+' · '+awardMetadata(b))}" title="${esc(b.title)}">${content}</button>`;
  const feature=highlighted?button(highlighted,'featured-award',art(highlighted,112)+`<span><small>HUY CHƯƠNG THÁNG</small><b>${esc(highlighted.title)}</b><span>${esc(awardMetadata(highlighted).split(' · ').at(-1))} · Đã nhận</span></span>`):'';
  gallery.innerHTML=feature+(row.length?`<div class="earned-showcase"><h3>${highlighted?'Huy hiệu khác':'Huy hiệu đã nhận'}</h3><div class="earned-awards-row">${row.map(b=>button(b,'earned-award',art(b,68)+`<b>${esc(b.title)}</b>`)).join('')}</div></div>`:'')+(!awards.length?'<p>Chưa có huy hiệu OSUNFEST được ghi nhận.</p>':'');
  gallery.classList.toggle('has-monthly-medal',!!highlighted);
 }

 function allConditionsMarkup(){
  return `<ul class="condition-list">${productSpecs.map((spec,idx)=>productRowMarkup(spec,idx<myHolding,true)).join('')}</ul>`;
 }

 function productStage(index){
  const spec=productSpecs[index];if(!spec)return;
  const total=productSpecs.length;
  const isHeld=index<myHolding;
  const details=`<div class="stage-sheet">
   <p class="stage-meta">${isHeld?'✓ Đã ghi nhận trong hồ sơ demo':'Chưa ghi nhận trong hồ sơ demo'} · Sản phẩm ${spec.stt}/${String(total).padStart(2,'0')}</p>
   <ul>${productRowMarkup(spec,isHeld,false)}</ul>
   <div class="condition-callout">
    <small>ĐIỀU KIỆN GHI NHẬN PRODUCT HOLDING</small>
    <p>${esc(spec.condition)}</p>
   </div>
   <p><b>Dữ liệu minh họa cập nhật:</b> ${updated}</p>
   <details><summary>Xem điều kiện đủ của 9 sản phẩm</summary>${allConditionsMarkup()}</details>
   <details><summary>Tôi đã hoàn thành nhưng chưa được ghi nhận</summary><p>Đối chiếu biến động sau mốc cập nhật. Nếu vẫn thiếu khi vận hành thật, báo đầu mối chương trình qua kênh nội bộ. Không nhập thông tin khách hàng hoặc ảnh giao dịch vào bản demo này.</p></details>
  </div>`;
  modal(`${spec.stt} · ${spec.name}`,`Tiến độ: ${myHolding}/${total} sản phẩm · ${isHeld?'Đã ghi nhận minh họa':'Chưa ghi nhận'}`);
  modalExtra.innerHTML=details;
 }

 function missingProductsStage(showConditions=false){
  const total=productSpecs.length;
  const missingSpecs=productSpecs.slice(myHolding);
  const details=`<div class="stage-sheet">
   <p class="stage-meta">${missingSpecs.length?`Còn thiếu ${missingSpecs.length}/${total} sản phẩm`:`✓ Đã ghi nhận đủ ${total}/${total} sản phẩm`}</p>
   ${missingSpecs.length?`<h3>Sản phẩm còn thiếu (${missingSpecs.length}/${total})</h3><p>Hoàn thành điều kiện của các sản phẩm bên dưới để nâng tiến độ Product Holding lên <strong>${total}/${total}</strong>.</p><ul>${missingSpecs.map(spec=>productRowMarkup(spec,false,true)).join('')}</ul>`:`<p>Bạn đã hoàn thành đủ toàn bộ 9 sản phẩm Product Holding trong dữ liệu demo.</p>`}
   <p><b>Dữ liệu minh họa cập nhật:</b> ${updated}</p>
   <details ${showConditions?'open':''}><summary>Xem điều kiện đủ của 9 sản phẩm</summary>${allConditionsMarkup()}</details>
   <details><summary>Tôi đã hoàn thành nhưng chưa được ghi nhận</summary><p>Đối chiếu biến động sau mốc cập nhật. Nếu vẫn thiếu khi vận hành thật, báo đầu mối chương trình qua kênh nội bộ. Không nhập thông tin khách hàng hoặc ảnh giao dịch vào bản demo này.</p></details>
  </div>`;
  modal('Sản phẩm còn thiếu',`Tiến độ: ${myHolding}/${total} sản phẩm · Còn thiếu ${missingSpecs.length}/${total} sản phẩm`);
  modalExtra.innerHTML=details;
 }

 window.holdingProductStage=productStage;
 window.holdingStage=productStage;

 const originalSync=sync;sync=()=>{originalSync();update();};update();

 completeStation=()=>{
  const total=productSpecs.length||products.length;
  if(myHolding>=total)return;
  const unlockedSpec=productSpecs[myHolding];
  myHolding=Math.min(total,myHolding+1);
  const me=people.find(p=>p.employee_id===activeDemoCode);
  if(me)me.holding=myHolding;
  sync();
  $('#toast').textContent=`Đã ghi nhận ${unlockedSpec?unlockedSpec.name:'sản phẩm mới'} · ${myHolding}/${total} sản phẩm`;
  $('#toast').style.display='block';
  setTimeout(()=>$('#toast').style.display='none',3000);
  const target=journey.querySelector('.passed');
  if(target&&!window.holdingMotion.matches){
   const mark=document.createElement('span');
   mark.className='stamp-mark';
   mark.textContent='✓ Đã ghi nhận';
   mark.setAttribute('aria-hidden','true');
   target.append(mark);
   setTimeout(()=>mark.remove(),1000);
  }
  if($('#completeStation').disabled){journey.tabIndex=-1;journey.focus({preventScroll:true});}
 };
 $('#completeStation').onclick=$('#addStation').onclick=completeStation;
 modalClose.textContent='Đóng';

 document.addEventListener('click',e=>{
  const item=e.target.closest('[data-next-step],[data-go-journey],[data-roadmap-product],[data-roadmap-inline],[data-gallery-award],[data-collection-jump],#rw-see-odds');
  if(!item)return;
  if(item.matches('[data-next-step]')){if(myHolding<(productSpecs.length||9))missingProductsStage();else move('journey');}
  if(item.matches('[data-go-journey]'))move('journey');
  if(item.matches('[data-roadmap-product]'))productStage(+item.dataset.roadmapProduct);
  if(item.matches('[data-roadmap-inline]'))productStage(+item.dataset.roadmapInline);
  if(item.matches('[data-gallery-award]')){
   const badge=(window.nametagAwards?.[activeDemoCode]||[]).find(b=>b.id===item.dataset.galleryAward);
   if(badge)showEarnedAward(badge,activeDemoCode);
  }
  if(item.matches('[data-collection-jump]')){e.preventDefault();$('#badge-collection').focus({preventScroll:true});$('#badge-collection').scrollIntoView({behavior:window.holdingMotion.matches?'instant':'smooth'});}
  if(item.matches('#rw-see-odds')){const d=$('.rw-rules');d.open=true;d.querySelector('summary').focus();}
 });
})();
