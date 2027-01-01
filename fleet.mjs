import {createRide,transition} from './core.mjs';
// Distances in tenths of a kilometre. Fictional, undirected roads.
export const stops = ['A','B','C','D','E','F'];
export const roads = [[0,1,14],[1,2,21],[0,3,23],[1,4,12],[3,4,15],[4,5,18],[2,5,11],[1,5,36]];
export function route(a,b){
  if(![a,b].every(i=>Number.isInteger(i)&&stops[i])||a===b) throw new RangeError('stops');
  const queue=[{node:a,d:0,path:[a]}], seen=new Set();
  while(queue.length){
    queue.sort((l,r)=>l.d-r.d);
    const {node,d,path}=queue.shift();
    if(seen.has(node)) continue;
    if(node===b) return {km:d/10,path};
    seen.add(node);
    for(const [u,v,w] of roads){
      if(u!==node&&v!==node) continue;
      const next=u===node?v:u;
      if(!seen.has(next)) queue.push({node:next,d:d+w,path:[...path,next]});
    }
  }
  throw new RangeError('unreachable');
}
export const fleet=['01','02','03'];
export const free=(rides)=>fleet.filter(car=>!rides.some(r=>r.car===car&&['accepted','in_progress'].includes(r.status)));
export function order(a,b,cost,id){
  if(!Number.isSafeInteger(cost)||cost<0||cost>100000) throw new RangeError('cost');
  return {...createRide({pickup:'Stop '+stops[a],destination:'Stop '+stops[b],km:route(a,b).km},id),a,b,cost};
}
export function update(rides,id,status,car){
  const ride=rides.find(r=>r.id===id);
  if(!ride||status==='accepted'&&!free(rides).includes(car)) throw new RangeError('assignment');
  const changed=transition(ride,status);
  return rides.map(r=>r===ride?{...changed,car:status==='accepted'?car:r.car}:r);
}
export function totals(rides){
  let income=0,expense=0;
  for(const ride of rides) if(ride.status==='completed'){
    income+=ride.fare;
    expense+=ride.cost;
  }
  return [income,expense,income-expense];
}
