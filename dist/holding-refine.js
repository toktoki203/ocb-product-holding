(()=>{
 const updated='10/12/2026 · 08:00 (giờ Việt Nam)', welcome=$('#home-progress'), journey=$('#journey-focus');
 const modalClose=$('#modal').querySelector('button');
 const osunLabels={MEDAL_11:'Huy chương tháng 11',MINI_OMNI:'Chủ động trên OMNI',MINI_CASA:'Tài khoản vững vàng',MINI_CARD:'Chi tiêu qua thẻ'};
 const checks=[
  'Kiểm tra giao dịch đã ghi nhận trong kỳ demo.',
  'Kiểm tra giao dịch OMNI đã được đối soát.',
  'Kiểm tra giao dịch phát sinh từ thẻ ghi nợ.',
  'Kiểm tra hóa đơn và giao dịch đã thanh toán.',
  'Kiểm tra lệnh chuyển tiền đã hoàn tất.',
  'Kiểm tra khoản tiết kiệm mở qua kênh trực tuyến.',
  'Kiểm tra giao dịch hợp lệ và kỳ sao kê của thẻ.',
  'Kiểm tra giao dịch quét mã QR đã thanh toán thành công.',
  'Kiểm tra đăng ký và khoản trích nợ tự động đã thực hiện.'
 ];
 function move(id){switchTab(id);const h=$('#'+id+' h1');h.tabIndex=-1;h.focus({preventScroll:true});}
 function progressMarkup(){
  const count=unlocked(myHolding), next=badgeDefs[count], current=badgeDefs[count-1];
  return {count,next,current,missing:next?next.need-myHolding:0};
 }
 function update(){
  const {count,next,current,missing}=progressMarkup(), badge=OSUNDemo.profiles[activeDemoCode].badge;
  const latest=myHolding>OSUNDemo.profiles[activeDemoCode].holding&&current?current.name+' (vừa mô phỏng)':badge?osunLabels[badge.id]||badge.title:current?.name||'Chưa có dấu ấn';
  const cue=next?'Còn '+missing+' sản phẩm để đạt mốc '+next.name:'Đã hoàn thành toàn bộ 6 mốc';
  welcome.innerHTML=`<div class="progress-head"><div><span>Sản phẩm đã ghi nhận</span><strong>${myHolding}<small> / 9</small></strong></div><span class="progress-count">${count}/6 mốc đã đạt</span></div><progress max="9" value="${myHolding}" aria-label="Sản phẩm đã ghi nhận"></progress><div class="focus-goal"><span>${next?'MỤC TIÊU TIẾP THEO':'HÀNH TRÌNH HOÀN TẤT'}</span><p><strong>${esc(cue)}</strong></p></div>`;
  welcome.parentElement.querySelector('[data-next-step]').textContent=next?'Xem sản phẩm còn thiếu':'Xem hành trình đã hoàn thành';
  journey.innerHTML=`<article class="focus-milestone passed"><span class="milestone-art" aria-hidden="true">${window.passportTrailIcon(Math.max(0,count-1))}</span><div><small>BẠN ĐANG Ở ĐÂY</small><h2>${current?.name||'Bắt đầu hành trình'}</h2><p>${count}/6 mốc đã đạt</p></div></article>`+(next?`<article class="focus-milestone upcoming"><span class="milestone-art" aria-hidden="true">${window.passportTrailIcon(count)}</span><div><small>MỐC TIẾP THEO</small><h2>${next.name}</h2><p>${myHolding}/${next.need} sản phẩm để đạt mốc · Còn ${missing}</p><button type="button" class="primary" data-roadmap-inline="${count}">Xem sản phẩm cần hoàn thiện</button></div></article>`:'');
  $('#journeyProgress').textContent=`Sản phẩm đã ghi nhận: ${myHolding}/9 · Mốc hành trình đã đạt: ${count}/6`;
  $('#card-back-content').innerHTML=`<dl><div><dt>Dấu ấn gần nhất</dt><dd>${esc(latest)}</dd></div><div><dt>Mục tiêu đang theo đuổi</dt><dd>${next?next.name+' · Còn '+missing+' sản phẩm':'Đã hoàn thành 6 mốc'}</dd></div><div><dt>Dữ liệu minh họa cập nhật</dt><dd>${updated}</dd></div></dl>`;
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
 function stage(index,showConditions=false){
  const b=badgeDefs[index];if(!b)return;
  const has=myHolding>=b.need, names=products.slice(myHolding);
  const details=`<div class="stage-sheet"><p class="stage-meta">${has?'✓ Đã ghi nhận':'Còn '+(b.need-myHolding)+' sản phẩm'} · Cấp mốc: ${b.rarity}</p>
  ${has?`<p>Ngày ghi nhận: ${esc(received[index]||'Chưa có ngày trong demo')}</p>`:`<h3>Sản phẩm còn thiếu trong hồ sơ demo</h3><p>Cần ghi nhận thêm <strong>${b.need-myHolding} trong ${names.length}</strong> sản phẩm bên dưới để đạt mốc ${esc(b.name)}.</p><ul>${names.map((n,i)=>`<li><b>${esc(n)}</b><small class="stage-status">Chưa ghi nhận · Demo</small><span>${esc(checks[myHolding+i])}</span></li>`).join('')}</ul>`}
  <p><b>Dữ liệu minh họa cập nhật:</b> ${updated}</p>
  <details ${showConditions?'open':''}><summary>Xem điều kiện từng sản phẩm</summary><p>Demo tính theo danh sách 9 sản phẩm và không kiểm tra giao dịch. Để biết tiêu chí đủ điều kiện, kênh thực hiện và kỳ đối soát, cần xem thể lệ nội bộ đã được phê duyệt.</p></details>
  <details><summary>Tôi đã hoàn thành nhưng chưa được ghi nhận</summary><p>Đối chiếu biến động sau mốc cập nhật. Nếu vẫn thiếu khi vận hành thật, báo đầu mối chương trình qua kênh nội bộ. Không nhập thông tin khách hàng hoặc ảnh giao dịch vào bản demo này.</p></details></div>`;
  if(!$('#modal').open) modal(b.name,`Tiến độ mốc: ${Math.min(myHolding,b.need)}/${b.need} sản phẩm · Toàn hành trình: ${myHolding}/9`);
  modalExtra.innerHTML=details;
 }
 window.holdingStage=stage;
 const originalSync=sync;sync=()=>{originalSync();update();};update();
 const originalComplete=completeStation;
 completeStation=()=>{
  const {count,next}=progressMarkup();if(!next)return;
  originalComplete();
  $('#toast').textContent='Đã đóng dấu '+next.name+' · '+(count+1)+'/6 mốc';
  const target=journey.querySelector('.passed');
  if(target&&!window.holdingMotion.matches){const mark=document.createElement('span');mark.className='stamp-mark';mark.textContent='✓ Đã đạt';mark.setAttribute('aria-hidden','true');target.append(mark);setTimeout(()=>mark.remove(),1000);}
  if($('#completeStation').disabled){journey.tabIndex=-1;journey.focus({preventScroll:true});}
 };
 $('#completeStation').onclick=completeStation;
 modalClose.textContent='Đóng';
 document.addEventListener('click',e=>{
  const item=e.target.closest('[data-next-step],[data-go-journey],[data-roadmap-inline],[data-gallery-award],[data-collection-jump],#rw-see-odds');
  if(!item)return;
  if(item.matches('[data-next-step]')){const {count,next}=progressMarkup();if(next)stage(count);else move('journey');}
  if(item.matches('[data-go-journey]'))move('journey');
  if(item.matches('[data-roadmap-inline]'))stage(+item.dataset.roadmapInline);
  if(item.matches('[data-gallery-award]')){
   const badge=(window.nametagAwards?.[activeDemoCode]||[]).find(b=>b.id===item.dataset.galleryAward);
   if(badge)showEarnedAward(badge,activeDemoCode);
  }
  if(item.matches('[data-collection-jump]')){e.preventDefault();$('#badge-collection').focus({preventScroll:true});$('#badge-collection').scrollIntoView({behavior:window.holdingMotion.matches?'instant':'smooth'});}
  if(item.matches('#rw-see-odds')){const d=$('.rw-rules');d.open=true;d.querySelector('summary').focus();}
 });
})();
