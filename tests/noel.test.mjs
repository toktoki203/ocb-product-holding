import {test} from 'node:test';
import {strict as a} from 'node:assert';
import {fits,slots,place,modelOf} from '../dist/noel-model.mjs';
const item=(over={})=>({kind:'bell',id:'n1',x:250,y:170,...over});
test('tree accepts all keyboard anchor points and rejects window/floor and trimmed edges',()=>{
 a.ok(slots.every(p=>fits(...p))); for(const p of [[0,0],[450,290],[250,350],[250,62],[154,294],[NaN,255]])a.equal(fits(...p),false);
});
test('free positions persist; moving keeps one sticker and invalid drop keeps previous position',()=>{
 const l=place([],item());a.deepEqual(l,[item()]);const n=place(l,item({x:252,y:197}));
 a.deepEqual(n,[item({x:252,y:197})]);a.equal(place(n,item({x:476})),n);
});
test('cap five, sanitize duplicate/unknown/prototype/malformed data',()=>{
 let l=[];for(let i=1;i<8;i++)l=place(l,item({id:'n'+i}));a.equal(l.length,5);
 a.deepEqual(modelOf([null,item(),item(),item({id:'n2',kind:'constructor'}),item({id:'<svg>'}),item({id:'n3',x:'250'})]),[item()]);
});

import {seasonalOf,seasonalAction} from '../dist/noel-model.mjs';
test('no theme or sticker before redemption, independent unlocks and duplicate redemption is idempotent',()=>{
 const s=seasonalOf({theme:true,pack:'true'});a.deepEqual(s,{themeOwned:false,theme:false,snow:true,pack:false});
 a.deepEqual(seasonalAction(s,'toggle-theme'),s);
 const p=seasonalAction(s,'redeem-pack');a.equal(p.pack,true);a.equal(p.theme,false);
 const t=seasonalAction(p,'redeem-theme');a.equal(t.theme,true);a.deepEqual(seasonalAction(t,'redeem-theme'),t);
 const off=seasonalAction(t,'toggle-theme');a.equal(off.theme,false);a.equal(off.pack,true);a.equal(off.themeOwned,true);
 a.equal(seasonalAction(t,'toggle-snow').snow,false);
});
