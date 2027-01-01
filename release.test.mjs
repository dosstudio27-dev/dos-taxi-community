import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {spawn} from 'node:child_process';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
test('release metadata and app shell assets exist',()=>{
 const p=JSON.parse(read('package.json'));const m=JSON.parse(read('manifest.webmanifest'));
 assert.equal(p.version,'2.0.0'); assert.equal(p.license,'MIT'); assert.equal(m.start_url,'./'); assert.equal(m.scope,'./');
 for(const i of m.icons) assert.ok(existsSync(new URL(i.src,import.meta.url)));
 assert.match(read('index.html'),/href="\.\/manifest\.webmanifest"/);
});
test('five languages and scoped offline assets',()=>{
 const app=read('shift.mjs'),html=read('index.html'),sw=read('sw.js');
 for(const lang of ['ky','ru','en','uz','kk'])assert.match(html,new RegExp('value="'+lang+'"'));
 assert.match(app,/serviceWorker.register\('\.\/sw.js'\)/);
 assert.match(sw,/allowed.has\(event.request.url\)/);
 assert.doesNotMatch(sw,/localStorage|indexedDB/);
});
test('server serves app and rejects private paths and writes',async()=>{
 const child=spawn(process.execPath,['server.mjs'],{cwd:new URL('.',import.meta.url),stdio:['ignore','pipe','pipe']});
 try{
 await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('start timeout')),5000); child.stdout.once('data',()=>{clearTimeout(timer);resolve()});child.once('exit',()=>{clearTimeout(timer);reject(Error('server exited'))});});
 const base='http://127.0.0.1:4173';
 for(const file of ['/','/sw.js','/shift.css','/shift.mjs','/fleet.mjs','/classic.html','/manifest.webmanifest','/icon-192.png','/icon-512.png']){ const r=await fetch(base+file); assert.equal(r.status,200);assert.equal(r.headers.get('x-content-type-options'),'nosniff');}
 for(const file of ['/server.mjs','/.git/config','/package.json','/README.md']) assert.equal((await fetch(base+file)).status,404);
 assert.equal((await fetch(base+'/',{method:'POST'})).status,404);
 }finally{child.kill();}
});

