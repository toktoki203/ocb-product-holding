const assert=require('node:assert/strict'), {test}=require('node:test'), fs=require('node:fs'), vm=require('node:vm');
const window={}; const fake={addEventListener(){}};
vm.runInNewContext(fs.readFileSync('dist/rank-cartoon.js','utf8'),{
 document:{querySelector:()=>fake},matchMedia:()=>fake,IntersectionObserver:class{},window
});
test('all hero variations have one fixed torso and no moving limbs',()=>{
 for(const gender of ['male','female','neutral']){
  const hero=window.passportRankArt.art({gender},0,{hero:true});
  assert.match(hero,/rank-companion/);
  assert.equal((hero.match(/hero-resting-pose/g)||[]).length,1);
  assert.doesNotMatch(hero,/hero-rig|rank-lift|hero-wrist|hero-upper-arm/);
 }
 const css=fs.readFileSync('dist/mascot-cartoon.css','utf8');
 const animated=[...css.matchAll(/\.is-greeting\s+\.([\w-]+)\s*\{animation:/g)].map(k=>k[1]);
 assert.deepEqual(animated,['rank-head','rank-eyes']);
 assert.match(css,/prefers-reduced-motion:reduce/);
});
test('rank 3 retains its own wave, separate from the hero',()=>{
 const rank=window.passportRankArt.art({gender:'male'},3);
 assert.match(rank,/rank-lift/);
 assert.doesNotMatch(rank,/hero-resting-pose/);
});
