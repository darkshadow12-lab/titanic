// Son Sinyal sunucusu: statik dosyalar + oda tabanli WebSocket aktarimi
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import {fileURLToPath} from 'node:url'; import {WebSocketServer} from 'ws';
const ROOT=path.join(path.dirname(fileURLToPath(import.meta.url)),'public'); const PORT=+process.env.PORT||1912;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.pack':'application/octet-stream','.css':'text/css','.map':'application/json','.svg':'image/svg+xml'};
const lan=()=>Object.values(os.networkInterfaces()).flat().filter(i=>i&&i.family==='IPv4'&&!i.internal).map(i=>i.address);
const srv=http.createServer((q,r)=>{
  let u; try{u=decodeURIComponent(new URL(q.url,'http://x').pathname);}catch{r.writeHead(400).end();return;}
  if(u==='/api/info'){r.writeHead(200,{'content-type':'application/json'}).end(JSON.stringify({lan:lan(),port:PORT}));return;}
  if(u==='/')u='/index.html'; const f=path.normalize(path.join(ROOT,u));
  if(!f.startsWith(ROOT+path.sep)){r.writeHead(403).end();return;}
  fs.stat(f,(e,s)=>{ if(e||!s.isFile()){r.writeHead(404).end('404');return;}
    const tag=`"${s.size}-${s.mtimeMs|0}"`; if(q.headers['if-none-match']===tag){r.writeHead(304).end();return;}
    r.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream','content-length':s.size,etag:tag,'cache-control':'no-cache'}); if(q.method==='HEAD')r.end(); else fs.createReadStream(f).pipe(r); });
});
const rooms=new Map(); const wss=new WebSocketServer({server:srv,path:'/ws',maxPayload:65536});
const code=()=>{const a='ABCDEFGHJKLMNPRSTUVYZ';let c;do{c=Array.from({length:4},()=>a[Math.random()*a.length|0]).join('');}while(rooms.has(c));return c;};
const tx=(w,o)=>w&&w.readyState===1&&w.send(typeof o==='string'?o:JSON.stringify(o));
wss.on('connection',w=>{ w.alive=true; w.on('pong',()=>w.alive=true);
  w.on('message',(d,bin)=>{ if(bin)return; let m;try{m=JSON.parse(d);}catch{return;}
    if(m.t==='host'){ if(w.room)return; const c=code(); rooms.set(c,[w,null]); w.room=c;w.slot=0; tx(w,{t:'room',code:c,slot:0}); }
    else if(m.t==='join'){ if(w.room)return; const c=String(m.code||'').toUpperCase().trim(),r=rooms.get(c); if(!r)return tx(w,{t:'err',m:'Oda bulunamadı.'}); const s=r[0]?(r[1]?-1:1):0; if(s<0)return tx(w,{t:'err',m:'Oda dolu.'}); r[s]=w;w.room=c;w.slot=s; tx(w,{t:'room',code:c,slot:s}); tx(r[1-s],{t:'peer',on:1}); if(r[1-s])tx(w,{t:'peer',on:1}); }
    else if(w.room){ const r=rooms.get(w.room); if(r)tx(r[1-w.slot],d.toString()); } });
  w.on('close',()=>{ const r=rooms.get(w.room); if(!r)return; r[w.slot]=null; if(r[1-w.slot])tx(r[1-w.slot],{t:'peer',on:0}); else rooms.delete(w.room); });
  w.on('error',()=>{});
});
setInterval(()=>{for(const w of wss.clients){if(!w.alive){w.terminate();continue;}w.alive=false;w.ping();}},15000);
srv.on('error',e=>{console.error(e.code==='EADDRINUSE'?`Port ${PORT} dolu. Oyun zaten açık olabilir: http://localhost:${PORT}`:e);process.exit(1);});
srv.listen(PORT,()=>{console.log(`\n  SON SİNYAL hazır\n  Bu bilgisayar : http://localhost:${PORT}`);for(const i of lan())console.log(`  Aynı ağdaki arkadaşın: http://${i}:${PORT}`);console.log('');});
