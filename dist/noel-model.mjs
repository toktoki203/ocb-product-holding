export const stickers = Object.freeze({bell:'Chuông',gift:'Hộp quà',star:'Ngôi sao',card:'Thẻ mini',bow:'Nơ đỏ'});
export const capacity = 5;
export const slots = [[250,118],[225,192],[286,187],[184,265],[305,274],[244,269]];
const points = [[250,54],[319,153],[296,158],[356,226],[327,232],[385,305],[350,322],[150,322],[115,305],[173,232],[144,226],[204,158],[181,153]];
const has = (name) => typeof name === 'string' && Object.hasOwn(stickers,name);
export const validKind = has;
export function inside(x,y){
  let ok=false;
  for(let i=0,j=points.length-1;i<points.length;j=i++){
    const [a,b]=points[i],[c,d]=points[j];
    if((b>y)!==(d>y) && x<(c-a)*(y-b)/(d-b)+a) ok=!ok;
  }
  return ok;
}
export function fits(x,y,r=25){
  return Number.isFinite(x)&&Number.isFinite(y)&&inside(x,y)
    && Array.from({length:16},(_,i)=>i*Math.PI/8).every(t=>inside(x+r*Math.cos(t),y+r*Math.sin(t)));
}
export function modelOf(input){
  if(!Array.isArray(input)) return [];
  const out=[], ids=new Set();
  for(const p of input){
    if(out.length===capacity) break;
    if(p && has(p.kind)&&typeof p.id==='string'&&/^n[0-9a-z-]{1,64}$/.test(p.id)&&!ids.has(p.id)&&fits(p.x,p.y)){
      out.push({id:p.id,kind:p.kind,x:p.x,y:p.y});ids.add(p.id);
    }
  } return out;
}
export function place(list, piece){
  if(!piece||!fits(piece.x,piece.y)||!has(piece.kind)) return list;
  if(list.some(p=>p.id===piece.id)) return modelOf(list.map(p=>p.id===piece.id?{...p,x:piece.x,y:piece.y}:p));
  if(list.length>=capacity) return list;
  return modelOf([...list,piece]);
}

export function seasonalOf(value){
  if(!value||typeof value!=='object')value={};
  return {themeOwned:value.themeOwned===true,theme:value.themeOwned===true&&value.theme===true,snow:value.snow!==false,pack:value.pack===true};
}
export function seasonalAction(value,action){
  const s=seasonalOf(value);
  if(action==='redeem-theme'&&!s.themeOwned) return {...s,themeOwned:true,theme:true};
  if(action==='redeem-pack'&&!s.pack) return {...s,pack:true};
  if(action==='toggle-theme'&&s.themeOwned) return {...s,theme:!s.theme};
  if(action==='toggle-snow'&&s.themeOwned) return {...s,snow:!s.snow};
  return s;
}
