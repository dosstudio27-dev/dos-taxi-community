// Run with CHROME_BIN=google-chrome node mobile-check.mjs on Linux.
import http from 'node:http';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import assert from 'node:assert/strict';
const files=new Map(['index.html','shift.mjs','fleet.mjs','core.mjs','shift.css'].map(f=>['/'+f,f]));
const page=`<!doctype html><iframe src="/index.html" height="844"></iframe><script>
const frame=document.querySelector('iframe');
window.onload=()=>{
 const d=frame.contentDocument, get=id=>d.getElementById(id);
 function change(id,value){get(id).value=value;get(id).dispatchEvent(new Event('change'))}
 function check(ok,cause){if(!ok)throw Error(cause)}
 for(const [width,lang] of [[320,'kk'],[360,'uz'],[390,'ru'],[412,'ky'],[430,'en']]){
   frame.width=width;
   change('lang',lang);
   check(d.documentElement.lang===lang,'locale');
   change('a','0');change('b','5');
   get('add').click();
   for(let i=0;i<3;i++){
     check(d.documentElement.scrollWidth<=d.documentElement.clientWidth,'overflow '+lang);
     get('rides').querySelector('article button').click();
   }
   check(!d.body.innerText.includes('undefined'),'copy');
 }
 check(get('totals').querySelectorAll('b')[2].textContent==='455','net');
 document.title='MOBILE_PASS';
};
</script>`;
const server=http.createServer(async(req,res)=>{
 if(req.url==='/'){res.setHeader('Content-Type','text/html');return res.end(page)}
 const name=files.get(req.url);
 if(!name){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',(name.endsWith('.html')?'text/html':name.endsWith('.css')?'text/css':'text/javascript')+'; charset=utf-8');
 res.end(await readFile(new URL(name,import.meta.url)));
});
const dir=await mkdtemp(join(tmpdir(),'taxi-test-'));
try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const {stdout,stderr}=await promisify(execFile)(process.env.CHROME_BIN||'google-chrome',['--headless','--disable-gpu','--disable-dev-shm-usage','--user-data-dir='+dir,'--virtual-time-budget=5000','--dump-dom','http://127.0.0.1:'+server.address().port],{timeout:30000});
 assert.match(stdout,/<title>MOBILE_PASS<\/title>/,stderr.slice(-1000));
 console.log('Passed 5 mobile widths, languages and completed rides');
}finally{server.close();await rm(dir,{recursive:true,force:true,maxRetries:3})}
