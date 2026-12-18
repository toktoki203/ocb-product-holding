/* Demo-only rules. Never use browser-generated points as authoritative data. */
'use strict';
(function(root,factory){
 const model=factory();
 if(typeof module==='object'&&module.exports)module.exports=model;
 else root.OCBRewards=model;
})(typeof window==='object'?window:globalThis,()=>{
 const TZ=7*60*60*1000, DAY=24*60*60*1000;
 const opening=3200, weekly=2;
 const wheel=Object.freeze([
  {points:10,weight:25,fill:'#14634b',ink:'#ffffff'},
  {points:20,weight:25,fill:'#e8f1d9',ink:'#174936'},
  {points:30,weight:15,fill:'#33815e',ink:'#ffffff'},
  {points:50,weight:15,fill:'#f9e2a2',ink:'#573b13'},
  {points:100,weight:15,fill:'#216a54',ink:'#ffffff'},
  {points:200,weight:5,fill:'#f2c764',ink:'#49300d'}
 ].map(Object.freeze));
 const prizes=Object.freeze([
  {id:'v10',type:'voucher',title:'E-voucher 10.000₫',points:1000,icon:'ticket'},
  {id:'v30',type:'voucher',title:'E-voucher 30.000₫',points:3000,icon:'ticket'},
  {id:'v50',type:'voucher',title:'E-voucher 50.000₫',points:5000,icon:'ticket'},
  {id:'v100',type:'voucher',title:'E-voucher 100.000₫',points:10000,icon:'ticket'},
  {id:'bag',type:'physical',title:'Balo OCB',points:4200,icon:'bag'},
  {id:'bottle',type:'physical',title:'Bình giữ nhiệt',points:2800,icon:'bottle'},
  {id:'tote',type:'physical',title:'Túi vải OCB',points:2200,icon:'tote'}
 ].map(Object.freeze));
 function week(now){
  const d=new Date(now+TZ);
  const t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()-(d.getUTCDay()+6)%7);
  return {id:new Date(t).toISOString().slice(0,10),next:t+7*DAY-TZ};
 }
 function cutoff(now){
  const d=new Date(now+TZ);
  const y=d.getUTCFullYear(), m=d.getUTCMonth()+(d.getUTCDate()>25?1:0);
  const date=new Date(Date.UTC(y,m,25));
  return {id:date.toISOString().slice(0,10),label:String(date.getUTCDate()).padStart(2,'0')+'/'+String(date.getUTCMonth()+1).padStart(2,'0')+'/'+date.getUTCFullYear()};
 }
 function choose(roll){
  if(!Number.isInteger(roll)||roll<0||roll>99)throw Error('Tỷ lệ quay không hợp lệ.');
  let threshold=0;
  return wheel.findIndex(p=>roll<(threshold+=p.weight));
 }
 function create(now){
  return [{id:'OPEN',kind:'opening',title:'Điểm khởi tạo ví demo',delta:opening,at:now}];
 }
 function balance(events){return events.reduce((s,e)=>s+e.delta,0);}
 function remaining(events,now){
  const key=week(now).id;
  return Math.max(0,weekly-events.filter(e=>e.kind==='spin'&&e.week===key).length);
 }
 function spin(events,now,roll){
  if(!remaining(events,now))throw Error('Bạn đã dùng hết lượt quay tuần này.');
  const index=choose(roll), delta=wheel[index].points;
  return {id:'Q'+events.length,kind:'spin',title:'Vòng quay tuần',delta,index,week:week(now).id,at:now};
 }
 function redeem(events,now,id){
  const item=prizes.find(x=>x.id===id);
  if(!item)throw Error('Quà này không còn trong danh mục demo.');
  if(balance(events)<item.points)throw Error('Bạn chưa đủ điểm để đổi quà này.');
  const n=String(events.length).padStart(5,'0');
  return {id:'R'+n,kind:item.type,title:item.title,delta:-item.points,at:now,
   code:(item.type==='voucher'?'DEMO-VC-':'DEMO-TK-')+n,
   ...(item.type==='physical'?{batch:cutoff(now).id,batchLabel:cutoff(now).label}:{})};
 }
 function valid(events){
  if(!Array.isArray(events)||events.length===0||events[0]?.id!=='OPEN'||events[0]?.delta!==opening)return false;
  const seen=new Set();
  let b=0;
  return events.every(e=>{
   if(!e||typeof e.id!=='string'||seen.has(e.id)||typeof e.title!=='string'||!Number.isSafeInteger(e.delta)||!Number.isFinite(e.at))return false;
   if(!['opening','spin','voucher','physical'].includes(e.kind))return false;
   if(e.kind==='spin'&&(!wheel[e.index]||wheel[e.index].points!==e.delta||typeof e.week!=='string'))return false;
   if(['voucher','physical'].includes(e.kind)&&(e.delta>=0||!/^DEMO-(VC|TK)-\d+$/.test(e.code??'')))return false;
   b+=e.delta;seen.add(e.id);
   return b>=0;
  });
 }
 return {wheel,prizes,opening,weekly,week,cutoff,choose,create,balance,remaining,spin,redeem,valid};
});

