import {test} from 'node:test';
import assert from 'node:assert/strict';
import {compareTariffs} from './tariff-lab.mjs';
import {spawnSync} from 'node:child_process';
const a={name:'A',base:60,perKm:15,minimum:80},b={name:'B',base:40,perKm:20,minimum:70};
test('compares tariffs, totals, averages and extrema',()=>{
 const result=compareTariffs([1,5,12],[a,b]);
 assert.equal(result.currency,'KGS');
 assert.deepEqual(result.plans[0].faresSom,[80,135,240]);
 assert.equal(result.plans[0].totalSom,455);
 assert.equal(result.plans[0].averageSom,151.67);
 assert.equal(result.plans[0].minimumSom,80);
 assert.equal(result.plans[0].maximumSom,240);
 assert.deepEqual(result.cheapestPlans,['A']);
});
test('returns all ties in input order',()=>assert.deepEqual(compareTariffs([1],[a,{...a,name:'C'}]).cheapestPlans,['A','C']));
test('rejects excessive or empty inputs',()=>{
 for (const distances of [[],[0],['1'],[Infinity],Array(1001).fill(1)]) assert.throws(()=>compareTariffs(distances,[a]));
 assert.throws(()=>compareTariffs([1],[]));assert.throws(()=>compareTariffs([1],Array(21).fill(a)));
});
test('rejects ambiguous names and invalid tariffs',()=>{
 assert.throws(()=>compareTariffs([1],[a,{...b,name:' a '}]));
 assert.throws(()=>compareTariffs([1],[{...a,name:'\n'}]));
 assert.throws(()=>compareTariffs([1],[{...a,base:-1}]));
});
test('results do not mutate input and are immutable',()=>{
 const distances=[1,2], plans=[{...a}];const r=compareTariffs(distances,plans);
 assert.ok(Object.isFrozen(r.plans[0].faresSom));
 assert.deepEqual(distances,[1,2]);assert.deepEqual(plans,[a]);
});
test('CLI reads sample and emits valid JSON',()=>{
 const run=spawnSync(process.execPath,['tariff-lab-cli.mjs','tariff-scenarios.example.json'],{encoding:'utf8'});
 assert.equal(run.status,0,run.stderr);
 assert.equal(JSON.parse(run.stdout).tripCount,5);
});
test('CLI handles nonexistent input without echoing sensitive path',()=>{
 const run=spawnSync(process.execPath,['tariff-lab-cli.mjs','/missing-private-test-file.json'],{encoding:'utf8'});
 assert.equal(run.status,1);assert.doesNotMatch(run.stderr,/missing-private-test-file/);
});
