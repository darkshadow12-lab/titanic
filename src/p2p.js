// Sunucusuz oda: iki tarayici WebRTC ile dogrudan konusur. server.mjs ile ayni mesajlari veren, WebSocket gibi davranan nesne.
import {Peer} from 'peerjs';
const PRE='son-sinyal-1912-',ABC='ABCDEFGHJKLMNPRSTUVYZ',HB='{"t":"hb"}';
export function p2pSocket(){
  const w={readyState:0,onopen:null,onmessage:null,onclose:null,onerror:null}; let peer=null,conn=null,seen=0,slot=0,tm=0,tries=0;
  const emit=o=>w.onmessage?.({data:typeof o==='string'?o:JSON.stringify(o)});
  const drop=()=>{ if(!conn)return; const c=conn;conn=null;clearInterval(tm);try{c.close();}catch{} emit({t:'peer',on:0}); };
  const use=c=>{ conn=c;seen=performance.now(); c.on('data',d=>{ if(conn!==c)return; seen=performance.now(); if(d!==HB)emit(d); }); c.on('close',()=>{if(conn===c)drop();}); c.on('error',()=>{if(conn===c)drop();}); clearInterval(tm); tm=setInterval(()=>{ if(!conn)return; if(performance.now()-seen>12000)return drop(); if(conn.open)conn.send(HB); },1500); emit({t:'peer',on:1}); };
  const fail=m=>{emit({t:'err',m});w.onerror?.();emit({t:'err',m});};
  const host=()=>{ slot=0; const code=Array.from({length:4},()=>ABC[Math.random()*ABC.length|0]).join(''); const p=peer=new Peer(PRE+code); let ok=false;
    p.on('open',()=>{if(ok)return;ok=true;emit({t:'room',code,slot:0});}); p.on('disconnected',()=>{if(peer===p&&!p.destroyed)setTimeout(()=>{if(!p.destroyed&&p.disconnected)p.reconnect();},1500);});
    p.on('connection',c=>c.on('open',()=>{ if(conn){c.send(JSON.stringify({t:'err',m:'Oda dolu.'}));setTimeout(()=>c.close(),800);return;} c.send(JSON.stringify({t:'room',code,slot:1})); use(c); }));
    p.on('error',e=>{ if(e.type==='unavailable-id'&&tries++<5){p.destroy();host();} else if(!ok)fail('Oda kurulamadı. İnternet bağlantını kontrol et.'); }); };
  const join=raw=>{ slot=1; const code=String(raw||'').toUpperCase().trim(); const p=peer=new Peer(); let ok=false;
    const late=setTimeout(()=>{if(!ok&&peer===p)fail('Arkadaşına bağlanılamadı. İkinizden birinin ağı doğrudan bağlantıyı engelliyor olabilir.');},25000);
    p.on('open',()=>{ if(conn||ok)return; const c=p.connect(PRE+code,{reliable:true,serialization:'raw'}); c.on('data',d=>{ if(ok)return; let m;try{m=JSON.parse(d);}catch{return;} if(m.t==='err'){clearTimeout(late);emit(m);return;} if(m.t==='room'){ok=true;clearTimeout(late);emit(m);use(c);} }); });
    p.on('error',e=>{ if(ok)return; clearTimeout(late); fail(e.type==='peer-unavailable'?'Oda bulunamadı.':'Bağlanılamadı. İnternet bağlantını kontrol et.'); }); };
  w.send=s=>{ let m=null; if(!peer||peer.destroyed||!conn){try{m=JSON.parse(s);}catch{return;} if(m.t==='host')return host(); if(m.t==='join'){peer?.destroy();return join(m.code);} } if(conn?.open)conn.send(s); };
  w.close=()=>{ w.readyState=3;clearInterval(tm);const c=conn;conn=null;try{c?.close();}catch{} setTimeout(()=>peer?.destroy(),200); };
  addEventListener('pagehide',()=>{try{conn?.close();peer?.destroy();}catch{}});
  setTimeout(()=>{w.readyState=1;w.onopen?.();}); return w; }
