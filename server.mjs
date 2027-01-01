import http from 'node:http';
import {readFile} from 'node:fs/promises';
const files = new Map([['/',['index.html','text/html; charset=utf-8']],['/style.css',['style.css','text/css; charset=utf-8']],['/app.mjs',['app.mjs','text/javascript; charset=utf-8']],['/core.mjs',['core.mjs','text/javascript; charset=utf-8']]]);
for(const [name,type] of [['classic.html','text/html; charset=utf-8'],['fleet.mjs','text/javascript'],['shift.mjs','text/javascript'],['shift.css','text/css'],['index.html','text/html; charset=utf-8'],['manifest.webmanifest','application/manifest+json'],['sw.js','text/javascript; charset=utf-8'],['icon-192.png','image/png'],['icon-512.png','image/png']]) files.set('/'+name,[name,type]);
const server = http.createServer(async(req,res)=>{
  const route=files.get(req.url);
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'");
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='GET' || !route){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found');}
  try{const data=await readFile(new URL(route[0],import.meta.url));res.writeHead(200,{'Content-Type':route[1]});res.end(data);}
  catch{res.writeHead(500);res.end('Unable to load page');}
});
server.listen(4173,'127.0.0.1',()=>console.log('DOS TAXI Community: http://127.0.0.1:4173'));

