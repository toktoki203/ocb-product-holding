const test=require('node:test');
const assert=require('node:assert/strict');
const scenario=require('../dist/personal-rank.js');
const sort=rows=>[...rows].sort((a,b)=>b.holding-a.holding||a.previous_rank-b.previous_rank||a.employee_id.localeCompare(b.employee_id)).map((p,i)=>({...p,rank:i+1}));
const data=[{employee_id:'X',holding:8,previous_rank:1},{employee_id:'Y',holding:7,previous_rank:2},{employee_id:'Me',holding:6,previous_rank:3}];
test('models ties with the same sort and finds the first improvement without mutating scores',()=>{
 assert.deepEqual(scenario(data,'Me',sort),{rank:3,total:3,holding:6,step:{added:2,rank:2}});
 assert.equal(data[2].holding,6);
 assert.deepEqual(scenario(data.slice(1),'Me',sort),{rank:2,total:2,holding:6,step:{added:2,rank:1}});
});
test('full holding, first place and missing profile do not promise gains',()=>{
 assert.equal(scenario(data,'X',sort).step,null);
 assert.equal(scenario([{employee_id:'X',holding:9,previous_rank:1},{employee_id:'Me',holding:9,previous_rank:2}],'Me',sort).step,null);
 assert.equal(scenario(data,'not-listed',sort),null);
});
