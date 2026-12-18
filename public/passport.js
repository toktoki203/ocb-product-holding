const passportGroups=[
 {title:'Tài khoản',names:['Khởi đầu vững vàng','Nền tảng bền vững','Tài khoản đa tiện ích'],thresholds:[1,4,9]},
 {title:'OMNI',names:['Giao dịch đầu tiên','Ngân hàng số chủ động','Thành thạo OMNI'],thresholds:[2,5,9]},
 {title:'Thẻ ghi nợ',names:['Chạm thẻ đầu tiên','Thanh toán không tiền mặt','Khám phá thẻ ghi nợ'],thresholds:[3,6,9]},
 {title:'Thẻ tín dụng',names:['Làm chủ chi tiêu','Chi tiêu có kế hoạch','Khám phá thẻ tín dụng'],thresholds:[7,8,9]},
 {title:'Tiết kiệm',names:['Bắt đầu tích lũy','Tương lai vững vàng','Khám phá tiết kiệm'],thresholds:[6,8,9]}
];const metals=['silver','gold','diamond'], tierNames=['Bạc','Vàng','Kim cương'];let previewTier=null;
const asset=(i,l)=>'assets/badge-'+i+'-'+metals[Math.max(0,l)]+'.svg';
function bestLevel(g,h){return g.thresholds.reduce((x,n,i)=>h>=n?i:x,-1)}
function collection(h,person=activeDemoCode){return passportGroups.map((g,i)=>({g,i,l:bestLevel(g,h)})).filter(x=>x.l>=0).map(({g,i,l})=>`<button class="best-badge" data-best="${i}" data-level="${l}" data-owner="${esc(person)}"><img src="${asset(i,l)}" alt=""><small>${g.title} · ${tierNames[l]}</small><b>${g.names[l]}</b></button>`).join('')||'<p>Chưa có huy hiệu mở khóa.</p>'}
function realTier(h){return h>=9?'diamond':h>=6?'gold':'silver'}
function osunArt(badge){return 'assets/osunfest/'+badge.art.split('/').pop().replace(/\.png$/,'.webp')}
function osunPreview(code){const b=OSUNDemo.profiles[code]?.badge;return b?`<div class="peer-osun"><img width="42" height="42" src="${osunArt(b)}" alt=""><div><small>OSUNFEST · DEMO</small><b>${esc(b.title)}</b></div><a href="${OSUNDemo.url('badge',code)}">Xem hồ sơ</a></div>`:''}
const awardRow=$('#nametag-awards'), awardCaption=$('#nametag-awards-caption');
const awardCaptionDefault='Huy hiệu OSUNFEST';
function awardMetadata(badge){
 const [year,month]=badge.period?.split('-')||[];
 return (badge.tier?'Cấp '+badge.tier:badge.family)+' · '+(year&&month?'Kỳ '+month+'/'+year:'Chưa ghi kỳ nhận');
}
function showEarnedAward(badge,code){
 const [year,month]=badge.period?.split('-')||[];
 modal(badge.title,
  'Huy hiệu OSUNFEST · '+badge.family+'\n'+
  (badge.tier?'Cấp độ: '+badge.tier+'\n':'')+
  'Kỳ nhận: '+(year&&month?month+'/'+year:'Chưa ghi nhận kỳ')+'\n'+
  'Đã nhận trong hồ sơ demo '+code+'.');
}
function renderNametagAwards(code){
 if(awardRow.dataset.profile===code)return;
 awardRow.dataset.profile=code;
 const list=window.nametagAwards?.[code]||[];
 awardRow.replaceChildren();
 awardRow.hidden=!list.length;
 awardCaption.textContent=list.length?awardCaptionDefault:'Chưa có huy hiệu OSUNFEST';
 list.forEach(badge=>{
  const button=document.createElement('button');
  button.type='button';
  button.className='nametag-award';
  button.dataset.awardId=badge.id;
  button.title=badge.title+' · '+awardMetadata(badge);
  button.setAttribute('aria-label',button.title);
  button.setAttribute('aria-haspopup','dialog');
  const image=document.createElement('img');
  image.src=badge.art;
  image.alt='';
  image.width=54;
  image.height=54;
  image.draggable=false;
  button.append(image);
  const preview=()=>awardCaption.textContent=button.title;
  const restore=()=>awardCaption.textContent=awardCaptionDefault;
  button.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')preview()});
  button.addEventListener('pointerleave',()=>{if(document.activeElement!==button)restore()});
  button.addEventListener('focus',preview);
  button.addEventListener('blur',restore);
  button.addEventListener('click',()=>showEarnedAward(badge,code));
  awardRow.append(button);
 });
}
function updateProfile(){
 const me=people.find(p=>p.employee_id===activeDemoCode);
 $('.identity h2').textContent=me.name;
 $('.identity .avatar').textContent='D';
 $('.identity .meta').textContent='Nhân vật minh họa · '+me.unit;
 $('#tag-demo-id').textContent='MÃ DEMO · '+activeDemoCode;
 renderNametagAwards(activeDemoCode);
}
const profilePicker=$('#demo-profile');
for(const code of Object.keys(OSUNDemo.profiles))profilePicker.add(new Option(code,code));
profilePicker.value=activeDemoCode;
profilePicker.onchange=()=>{const u=OSUNDemo.url('holding',profilePicker.value);if(u){const page=new URL(location.href);page.searchParams.set('demo',profilePicker.value);page.hash='';location.assign(page);}};
$('#badge-site-link').href=OSUNDemo.url('badge',activeDemoCode);
$('#gender').value=OSUNDemo.profiles[activeDemoCode].gender;
let shineTimer=0;
function materialShine(card){
 clearTimeout(shineTimer);
 card.classList.remove('material-shine');
 if(window.holdingMotion?.matches||!['silver','diamond'].includes(card.dataset.tier))return;
 void card.offsetWidth;
 card.classList.add('material-shine');
 shineTimer=setTimeout(()=>card.classList.remove('material-shine'),1800);
}
function applyTier(){
 const value=previewTier||realTier(myHolding), actual=tierNames[metals.indexOf(realTier(myHolding))];
 const material=$('.identity'),changed=material.dataset.tier!==value;
 material.dataset.tier=value;
 if(changed)materialShine(material);
 const note=$('#preview-caption');
 note.hidden=!previewTier;
 note.textContent=previewTier?'Đang xem thử chất liệu '+tierNames[metals.indexOf(value)]+'. Hạng thành viên vẫn là '+actual+'.':'';
 document.querySelectorAll('[data-tier-preview]').forEach(b=>{let on=b.dataset.tierPreview===previewTier;b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on))});
 $('#clear-tier').setAttribute('aria-pressed',String(!previewTier));
}
document.querySelectorAll('[data-tier-preview]').forEach(b=>b.onclick=()=>{previewTier=b.dataset.tierPreview;applyTier()});
$('#clear-tier').onclick=()=>{previewTier=null;applyTier()};
const additional=[['DEMO05','Nhân vật mẫu 05','Chi nhánh Hà Nội',8,7],['DEMO06','Nhân vật mẫu 06','Hội sở',7,6],['DEMO07','Nhân vật mẫu 07','Chi nhánh Đà Nẵng',7,8],['DEMO08','Nhân vật mẫu 08','Chi nhánh TP.HCM',6,12],['DEMO09','Nhân vật mẫu 09','Hội sở',5,10],['DEMO10','Nhân vật mẫu 10','Chi nhánh Hà Nội',5,9],['DEMO11','Nhân vật mẫu 11','Chi nhánh TP.HCM',4,13],['DEMO12','Nhân vật mẫu 12','Hội sở',3,12]];
const demoVariants=['male','female','male','female','neutral','female','male','female'];people.push(...additional.map(([employee_id,name,unit,holding,previous_rank],i)=>({employee_id,name,unit,holding,previous_rank,gender:demoVariants[i]})));
function sortedRanks(rows){return [...rows].sort((a,b)=>b.holding-a.holding||a.previous_rank-b.previous_rank||a.employee_id.localeCompare(b.employee_id)).map((p,i)=>({...p,rank:i+1}))}
function rankClass(r){return r===1?' first':r===2?' second':r===3?' third':r<=10?' top':''}
function delta(p){let n=p.previous_rank-p.rank;return n>0?'▲ '+n:n<0?'▼ '+Math.abs(n):'—'}
function units(){let sel=$('#unit');let selected=sel.value;sel.innerHTML='<option value="all">Tất cả đơn vị</option>'+[...new Set(people.map(p=>p.unit))].map(u=>`<option>${esc(u)}</option>`).join('');sel.value=[...sel.options].some(o=>o.value===selected)?selected:'all'}
units();
let rankView=matchMedia('(max-width:660px)').matches?'near':'all';
const rankChoices=[...document.querySelectorAll('[data-rank-view]')];
rankChoices.forEach(button=>button.onclick=()=>{rankView=button.dataset.rankView;render();});
render=function(){let all=sortedRanks(people),mine=all.find(p=>p.employee_id===activeDemoCode);let scope=group==='hq'?sortedRanks(people.filter(p=>p.unit===(mine?.unit||'Hội sở'))):all;let own=scope.find(p=>p.employee_id===activeDemoCode);let needle=$('#search').value.toLocaleLowerCase('vi'),unit=$('#unit').value;$('#myRank').textContent=mine?'Hạng #'+mine.rank:'Chưa có hạng';$('.identity .up').textContent=mine?delta(mine)+' / kỳ trước':'Chưa có dữ liệu';$('.identity .up').style.color=mine&&mine.previous_rank<mine.rank?'#b15b49':'';$('#rank-view-picker').hidden=group==='teams';
 rankChoices.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.rankView===rankView)));
 const movement=mine&&Number.isFinite(mine.previous_rank)?mine.previous_rank-mine.rank:null;
 $('#mobile-rank-summary').textContent=mine?'Hạng '+mine.rank+(movement===null?'':movement===0?' · Giữ hạng':movement>0?' · Tăng '+movement+' bậc':' · Giảm '+Math.abs(movement)+' bậc'):'Chưa có hạng';
 const deltaText=!mine?'Chưa có hạng':mine.previous_rank>mine.rank?'Tăng '+(mine.previous_rank-mine.rank)+' bậc so với kỳ trước':mine.previous_rank<mine.rank?'Giảm '+(mine.rank-mine.previous_rank)+' bậc so với kỳ trước':'Giữ hạng so với kỳ trước';
 const personal=window.passportPersonalRank(scope,activeDemoCode,sortedRanks);
 const localScope=group==='hq';
 const scopeLabel=localScope?'Trong '+(mine?.unit||'đơn vị'):'Toàn chương trình';
 const feedback=localScope?'Chưa có dữ liệu so sánh kỳ trước trong nhóm này':deltaText;
 let action='';
 if(personal){
  const {step}=personal;
  const heading=step?'Thử mục tiêu +'+step.added+' sản phẩm':personal.rank===1?'Bạn đang dẫn đầu':personal.holding>=9?'Đã ghi nhận đủ 9/9 sản phẩm':'Tiếp tục hoàn thiện sản phẩm';
  const note=step?'Trong mô phỏng, bạn có thể lên hạng '+step.rank+' nếu kết quả của người khác không đổi.':personal.rank===1?'Tiếp tục theo dõi kết quả ở kỳ cập nhật tiếp theo.':personal.holding>=9?'Không còn sản phẩm để bổ sung. Vị trí còn phụ thuộc quy tắc đồng điểm.':'Kết quả hiện tại chưa cho thấy bước tăng hạng chỉ bằng bổ sung sản phẩm.';
  action=`<div class="personal-next"><b>${esc(heading)}</b><p>${esc(note)}</p><button type="button" data-next-step>${personal.holding<9?'Xem sản phẩm còn thiếu':'Xem hành trình đã hoàn thành'}</button></div>`;
 }
 $('#pinnedRank').innerHTML=`<div class="personal-current"><span class="rank-pin-label">HẠNG CÁ NHÂN · ${esc(scopeLabel)}</span><strong>${personal?'Hạng '+personal.rank+' <small>/ '+personal.total+'</small>':'Chưa có hạng'}</strong><span class="personal-feedback">${esc(feedback)}</span><span>${myHolding}/9 sản phẩm đã ghi nhận</span></div>${action}`;
 if(group==='teams'){let map=new Map;people.forEach(p=>{if(!map.has(p.unit))map.set(p.unit,{unit:p.unit,n:0,total:0});let t=map.get(p.unit);t.n++;t.total+=p.holding});let rows=[...map.values()].map(t=>({...t,rate:100*t.total/(9*t.n)})).sort((a,b)=>b.rate-a.rate||a.unit.localeCompare(b.unit)).map((t,i)=>({...t,rank:i+1})).filter(t=>(unit==='all'||t.unit===unit)&&t.unit.toLocaleLowerCase('vi').includes(needle));$('#leaders').innerHTML='<div class="list-header"><span>Hạng / Đơn vị</span><span>Tỷ lệ đạt</span><span>CBNV</span></div>'+rows.map(t=>`<div class="rank-row${rankClass(t.rank)}"><div class="rank-person"><span class="rank-num">#${t.rank}</span><span class="team-flag" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M5 20V4m0 1h13l-3 4 3 4H5"/><path d="m8 9 1.5 1.5 3-3"/></svg></span><div><b>${esc(t.unit)}</b><small>${t.total}/${9*t.n} tiêu chí đạt</small></div></div><span class="row-holding">${t.rate.toFixed(1)}%</span><span>${t.n}</span></div>`).join('')+(rows.length?'':'<p>Không tìm thấy đơn vị phù hợp.</p>');window.passportRankArt.refresh();return}
 let rankingWindow=rankView==='near'&&own?scope.slice(Math.max(0,own.rank-3),own.rank+2):scope;let rows=rankingWindow.filter(p=>(unit==='all'||p.unit===unit)&&(p.name+' '+p.unit).toLocaleLowerCase('vi').includes(needle));if(rankView==='top')rows=rows.slice(0,5);$('#leaders').innerHTML='<div class="list-header"><span>Hạng / Cán bộ</span><span>Sản phẩm</span><span>Biến động</span></div>'+rows.map(p=>`<button class="rank-row${rankClass(p.rank)} ${p.employee_id===activeDemoCode?'mine':''}" data-peer-new="${esc(p.employee_id)}" data-rank="${p.rank}" data-animated="${p.rank<=3}"><div class="rank-person"><span class="rank-num">#${p.rank}</span>${window.passportRankArt.art(p,p.rank,{above:p.rank>1,below:p.rank<scope.length})}<div><b>${esc(p.name)}${p.employee_id===activeDemoCode?' · Bạn':''}</b><small>${esc(p.unit)} · ${tierNames[metals.indexOf(realTier(p.holding))]}</small></div></div><span class="row-holding">${p.holding}<small>/9</small></span><span class="row-delta ${p.previous_rank<p.rank?'down':''}">${group==='hq'?'—':delta(p)}</span></button>`).join('')+(rows.length?'':'<p>Không tìm thấy nhân viên phù hợp.</p>');window.passportRankArt.refresh()};
let originalSync=sync;sync=function(){originalSync();window.passportRankArt.progress(myHolding);applyTier();updateProfile();$('#highestBadges').innerHTML=collection(myHolding);const specs=window.productHoldingSpecs||products.map((name,idx)=>({stt:String(idx+1).padStart(2,'0'),name,short:'',condition:''}));$('#tasks').innerHTML=specs.map((spec,i)=>{
 const status=i<myHolding?'done':i===myHolding?'next':'locked';
 const lane=i%2===0?'left':'right';
 const marker=i%2===0?30:70, dest=100-marker;
 const friendlyState=i===myHolding-1?'Bạn đang ở đây · Đã ghi nhận':status==='done'?'Đã ghi nhận':status==='next'?'Sản phẩm tiếp theo':'Chưa ghi nhận';
 const contour=`M${marker} 0 C${marker} 39,${dest} 61,${dest} 100`;
 const bends=i===specs.length-1?'':`<svg class="road-connector" aria-hidden="true" focusable="false" viewBox="0 0 100 100" preserveAspectRatio="none"><path class="trail-edge" d="${contour}" vector-effect="non-scaling-stroke"/><path class="trail-soil" d="${contour}" vector-effect="non-scaling-stroke"/><path class="trail-grain" d="${contour}" vector-effect="non-scaling-stroke"/></svg>`;
 const flag=`<svg class="flag-shape" width="25" height="25" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="flag-pole" d="M5 3v18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path class="flag-cloth" d="M6 4h13l-3.2 4L19 12H6Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>${status==='done'?'<path d="m8.6 8.1 1.6 1.4 2.9-3" fill="none" stroke="white" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>':''}</svg>`;
 return `<li class="zig-stop ${status} lane-${lane}"${i===myHolding-1?' aria-current="step"':''}>
   <span class="road-rail" aria-hidden="true">${bends}<span class="road-flag">${flag}</span></span>
   <article class="zig-card">
    <div class="zig-card-top"><span class="station-label">SẢN PHẨM ${spec.stt}</span><span class="zig-state">${friendlyState}</span></div>
    <div class="zig-card-detail"><span class="trail-product-icon" aria-hidden="true">${window.passportTrailIcon(i)}</span><div><h3>${esc(spec.name)}</h3><p>${esc(spec.short)}</p></div></div>
    <button type="button" data-roadmap="${i}" aria-label="${status==='done'?'Xem ghi nhận':'Xem điều kiện'}: ${esc(spec.name)}">${status==='done'?'Xem ghi nhận':'Xem điều kiện'}</button>
   </article></li>`;
 }).join('')};
document.addEventListener('click',e=>{let b=e.target.closest('[data-best]');if(b){let i=+b.dataset.best,l=+b.dataset.level,g=passportGroups[i];modal(g.names[l]+' · '+tierNames[l],'Nhóm '+g.title+'\nMốc minh họa: '+g.thresholds[l]+'/9 sản phẩm.\nNgày ghi nhận: 10/12/2026 (demo).\nĐiều kiện chính thức chờ xác nhận.');return}let peer=e.target.closest('[data-peer-new]');if(peer){let p=people.find(x=>x.employee_id===peer.dataset.peerNew);modal(p.name,p.unit+' · Product Holding '+p.holding+'/9\nHuy hiệu nổi bật trong từng nhóm:');modalExtra.innerHTML=osunPreview(p.employee_id)+'<div class="best-badges" style="grid-template-columns:repeat(2,1fr)">'+collection(p.holding,p.employee_id)+'</div>';return}let st=e.target.closest('[data-roadmap]');if(st)(window.holdingProductStage||window.holdingStage||badgeInfo)(+st.dataset.roadmap)});
$('#gender').onchange=()=>{let g=$('#gender').value;let profile=people.find(p=>p.employee_id===activeDemoCode);if(profile)profile.gender=g;window.passportMascot?.setVariant(g,true);render()};
let card=$('.identity'),rx=6,ry=-13,rz=-5,drag=null;card.onpointermove=null;card.onpointerleave=null;
function rotate(){
 const back=Math.cos(ry*Math.PI/180)<0;
 card.querySelector('.tag-front').inert=back;
 card.querySelector('.tag-back').inert=!back;
 $('#flip').setAttribute('aria-pressed',String(back));
 card.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg) rotateZ('+rz+'deg)'
}
card.onpointerdown=e=>{if(e.button!==0||e.target.closest('button,a'))return;drag={x:e.clientX,y:e.clientY,rx,ry};card.classList.add('dragging');card.setPointerCapture(e.pointerId)};card.onpointermove=e=>{if(!drag||window.holdingMotion.matches)return;ry=drag.ry+(e.clientX-drag.x)*1.15;rx=Math.max(-70,Math.min(70,drag.rx-(e.clientY-drag.y)*.65));rotate()};card.onpointerup=card.onpointercancel=()=>{drag=null;card.classList.remove('dragging')};card.onkeydown=e=>{if(e.target!==card||window.holdingMotion.matches||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();if(e.key==='ArrowLeft')ry-=30;if(e.key==='ArrowRight')ry+=30;if(e.key==='ArrowUp')rx=Math.min(70,rx+10);if(e.key==='ArrowDown')rx=Math.max(-70,rx-10);rotate()};
$('#flip').onclick=()=>{ry=Math.cos(ry*Math.PI/180)<0?-9:180;rx=3;rz=0;rotate();materialShine(card)};$('#resetRotation').onclick=()=>{rx=6;ry=-13;rz=-5;rotate()};rotate();
let priorStation=completeStation;completeStation=function(){previewTier=null;priorStation()};$('#addStation').onclick=$('#completeStation').onclick=completeStation;
let description=[...document.querySelectorAll('#home p')].find(p=>p.textContent.includes('Thứ hạng minh họa'));if(description)description.textContent='Xếp theo số tiêu chí đạt; đồng điểm ưu tiên thứ hạng kỳ trước, sau đó mã demo. Nhóm hội sở tính lại hạng trong nhóm; chưa có dữ liệu biến động riêng. Đơn vị xếp theo tỷ lệ tiêu chí đạt.';
sync();
