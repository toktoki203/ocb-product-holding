(()=>{
 const system=matchMedia('(prefers-reduced-motion: reduce)'), box=document.getElementById('reduce-effects');
 const listeners=new Set(), key='holding.reduce-effects';
 let local=false;
 try{local=localStorage.getItem(key)==='1';}catch{}
 window.holdingMotion={
  get matches(){return local||system.matches},
  addEventListener(type,fn){if(type==='change')listeners.add(fn)},
  removeEventListener(type,fn){if(type==='change')listeners.delete(fn)}
 };
 function apply(){const value=window.holdingMotion.matches;document.documentElement.toggleAttribute('data-reduce-effects',value);box.checked=value;box.disabled=system.matches;box.title=system.matches?'Đang theo cài đặt giảm chuyển động của thiết bị':'';listeners.forEach(fn=>fn({matches:value}));}
 box.addEventListener('change',()=>{local=box.checked;try{localStorage.setItem(key,local?'1':'0')}catch{}apply()});
 system.addEventListener('change',apply);apply();
})();
