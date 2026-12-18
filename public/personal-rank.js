/* Same-standings scenario only. Never commits or predicts an official result. */
((root)=>{
 function scenario(rows, id, sort, cap=9){
  const ranked=sort(rows), own=ranked.find(p=>p.employee_id===id);
  if(!own)return null;
  const result={rank:own.rank,total:ranked.length,holding:own.holding,step:null};
  if(own.rank===1||own.holding>=cap)return result;
  const others=rows.filter(p=>p.employee_id!==id);
  for(let added=1;added<=cap-own.holding;added++){
   const projected=sort([...others,{...own,holding:own.holding+added}]).find(p=>p.employee_id===id);
   if(projected.rank<own.rank){result.step={added,rank:projected.rank};break;}
  }
  return result;
 }
 if(typeof module==='object'&&module.exports)module.exports=scenario;
 else root.passportPersonalRank=scenario;
})(globalThis);
