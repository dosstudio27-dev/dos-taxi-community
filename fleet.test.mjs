import {test} from 'node:test';
import assert from 'node:assert/strict';
import {route,roads,order,free,update,totals,fleet} from './fleet.mjs';
test('shorter indirect route beats a long link',()=>assert.deepEqual(route(0,5),{km:4.4,path:[0,1,4,5]}));
test('all thirty paths are symmetric and use real edges in the model',()=>{
 for(let a=0;a<6;a++)for(let b=0;b<6;b++)if(a!==b){
   const {path,km}=route(a,b);
   assert.equal(path[0],a);assert.equal(path.at(-1),b);
   assert.equal(km,route(b,a).km);
   const sum=path.slice(1).reduce((s,v,i)=>s+roads.find(([x,y])=>(x===path[i]&&y===v)||(y===path[i]&&x===v))[2],0);
   assert.equal(sum/10,km);
 }
});
test('bad routes and expenses',()=>{
 for(const x of [0,-1,6,NaN,'1'])assert.throws(()=>route(0,x));
 for(const x of [-1,0.2,100001,NaN,'1'])assert.throws(()=>order(0,2,x,'x'));
});
const pair=[order(0,5,35,'first'),order(3,4,180,'second')];
test('busy drivers cannot be booked twice and cancellation frees them',()=>{
 const list=update(pair,'first','accepted','01');
 assert.throws(()=>update(list,'second','accepted','01'));
 assert.throws(()=>update(list,'second','accepted','99'));
 assert.deepEqual(free(update(list,'first','cancelled')),fleet);
 assert.deepEqual(totals(list),[0,0,0]);
});
test('net includes only completed rides, including losses',()=>{
 let list=pair;
 for(const id of ['first','second']){
   for(const status of ['accepted','in_progress','completed'])list=update(list,id,status,'01');
   if(id==='first')assert.deepEqual(totals(list),[126,35,91]);
 }
 assert.deepEqual(totals(list),[209,215,-6]);
 assert.throws(()=>update(list,'first','cancelled'));
});
