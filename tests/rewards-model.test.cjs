const assert=require('node:assert/strict');
const {test}=require('node:test');
const m=require('../dist/rewards-model.js');
const at=s=>Date.parse(s);
const thu=at('2026-12-10T10:00:00Z'), sunday=at('2026-12-13T16:59:59.999Z'), monday=at('2026-12-13T17:00:00Z');
test('weight distribution from full domain and expected value',()=>{
 const frequencies=Array(6).fill(0);
 for(let i=0;i<100;i++)frequencies[m.choose(i)]++;
 assert.deepEqual(frequencies,[25,25,15,15,15,5]);
 assert.equal(m.wheel.reduce((sum,p)=>sum+p.points*p.weight,0)/100,44.5);
 assert.throws(()=>m.choose(100));assert.throws(()=>m.choose(-1));
 assert.equal(Math.max(...m.wheel.map(p=>p.points)),200);
});
test('Vietnam Monday boundary, exactly two turns without rollover',()=>{
 let l=m.create(thu);
 assert.equal(m.week(sunday).next,monday);
 assert.equal(m.week(monday).id,'2026-12-14');
 l.push(m.spin(l,thu,99));l.push(m.spin(l,sunday,0));
 assert.throws(()=>m.spin(l,sunday,0),/hết lượt/);
 assert.equal(m.remaining(l,monday),2);
 assert.equal(m.balance(l),3410);
});
test('paid from same wallet and rejects insufficient funds without mutation',()=>{
 let l=m.create(thu);
 assert.throws(()=>m.redeem(l,thu,'v100'),/chưa đủ/);
 assert.equal(l.length,1);
 l.push(m.redeem(l,thu,'v30'));
 assert.equal(m.balance(l),200);
 assert.equal(l[1].delta,-3000);
 assert.match(l[1].code,/^DEMO-VC-/);
 assert.throws(()=>m.redeem(l,thu,'v10'),/chưa đủ/);
 assert.equal(m.valid(l),true);
 assert.equal(m.valid([...l,l[1]]),false);
 assert.equal(m.valid([]),false);
});
test('physical ticket month cutoff uses Vietnam time',()=>{
 const ending=at('2026-12-25T16:59:59.999Z'),after=at('2026-12-25T17:00:00Z');
 const l=m.create(thu), ticket=m.redeem(l,ending,'tote');
 assert.equal(ticket.batch,'2026-12-25');
 assert.equal(ticket.batchLabel,'25/12/2026');
 assert.match(ticket.code,/^DEMO-TK-/);
 assert.equal(m.redeem(l,after,'tote').batch,'2027-01-25');
 assert.equal(m.valid([...l,ticket]),true);
});

