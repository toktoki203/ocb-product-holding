/* A fixed illustrated pose. Only the head and eyes respond to a greeting. */
(()=>{
 const button=document.querySelector('#mascotTalk'),stage=document.querySelector('#character'),speech=document.querySelector('#speech');
 const picker=document.querySelector('#gender'),reduce=(window.holdingMotion||matchMedia('(prefers-reduced-motion: reduce)'));
 let cleanup=0, greeted=false;
 function stop(){clearTimeout(cleanup);stage.classList.remove('is-greeting');}
 function greet(){
  stop();if(reduce.matches)return;
  greeted=true;
  void stage.offsetWidth;
  stage.classList.add('is-greeting');
  cleanup=setTimeout(stop,960);
 }
 function setVariant(value,replay=false){
  const kind=window.passportRankArt.variant({gender:value});
  stop();stage.dataset.variant=kind;
  stage.innerHTML=window.passportRankArt.art({gender:kind},0,{hero:true,above:false,below:false});
  if(replay)greet();
 }
 button.onclick=()=>{
  const open=button.classList.toggle('talking');
  button.setAttribute('aria-expanded',String(open));
  const specs=window.productHoldingSpecs||[];
  const next=specs[myHolding];
  speech.textContent=next?'Còn '+(specs.length-myHolding)+' sản phẩm còn thiếu. Tiếp theo: '+next.name+'!':'Bạn đã hoàn thành 9/9 sản phẩm!';
  greet();
 };
 reduce.addEventListener('change',()=>{if(reduce.matches)stop();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 setVariant(picker.value);
 window.passportMascot={setVariant,greet};
 const intro=new IntersectionObserver(entries=>{
  if(entries.some(e=>e.isIntersecting)&&!reduce.matches&&!greeted)greet();
  if(greeted)intro.disconnect();
 },{threshold:.42});
 intro.observe(stage);
 reduce.addEventListener('change',()=>{if(!reduce.matches&&!greeted){intro.unobserve(stage);intro.observe(stage);}});
})();
