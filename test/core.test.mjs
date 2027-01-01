import {test} from 'node:test';import assert from 'node:assert/strict';import {estimateFare,createRide,transition,nextStatuses} from '../core.mjs';
const make=()=>createRide({pickup:'Point A',destination:'Point B',km:5},'demo-1');
test('default fare and minimum',()=>{assert.equal(estimateFare(5),135);assert.equal(estimateFare(0.1),80);assert.equal(estimateFare(5.1),137);});
test('reject invalid distances and tariffs',()=>{for(const v of [NaN,Infinity,0,-1,301,'5'])assert.throws(()=>estimateFare(v));assert.throws(()=>estimateFare(5,{base:-1,perKm:2,minimum:3}));});
test('custom tariff',()=>assert.equal(estimateFare(10,{base:10,perKm:4,minimum:20}),50));
test('order validation',()=>{assert.throws(()=>createRide({pickup:'A',destination:'Point B',km:5},'demo-1'));assert.throws(()=>createRide({pickup:'Point A',destination:'point a',km:5},'demo-1'));assert.throws(()=>createRide({pickup:'Point A',destination:'Point B',km:5},'../bad'));});
test('order gets fare and new state',()=>{const r=make();assert.equal(r.fare,135);assert.equal(r.status,'new');assert.ok(Object.isFrozen(r));});
test('valid lifecycle',()=>{const r=make();const a=transition(r,'accepted');const p=transition(a,'in_progress');const c=transition(p,'completed');assert.equal(c.status,'completed');assert.equal(r.status,'new');assert.deepEqual(nextStatuses(c.status),[]);});
test('invalid transitions rejected',()=>{const r=make();assert.throws(()=>transition(r,'completed'));assert.throws(()=>transition(transition(r,'cancelled'),'accepted'));assert.deepEqual(nextStatuses('__proto__'),[]);});
