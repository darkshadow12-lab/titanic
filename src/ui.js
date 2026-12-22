// Arayuz: menu, altyazi, hedefler, mini oyun panelleri
export const $=(s,p=document)=>p.querySelector(s); export const el=(t,c,h,p)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(p)p.append(e);return e;};
export const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
export const NAMES=['Elias','Nora']; export const WHO={0:'ELIAS',1:'NORA',o:'SUBAY',s:'ATEŞÇİ TOMAS',c:'KÜÇÜK MIRA',l:'BAYAN HOLLIS',g:'BAY WREN',r:'CARPATHIA',n:''};
class Hud{ constructor(i){this.e=el('div','hud h'+i,'<div class="obj"></div><div class="mk"><i></i><b></b></div><div class="prompt"></div><div class="bars"><div class="bar cold"><i></i></div></div><div class="mini"></div><div class="flash"></div><div class="tag"></div>',$('#huds'));for(const k of['obj','prompt','mini','flash','tag','mk'])this[k]=$('.'+k,this.e);this.cold=$('.cold',this.e);}
  setObj(t){if(this._o===t)return;this._o=t;this.obj.innerHTML=t?`<span>${t}</span>`:'';this.obj.classList.remove('in');void this.obj.offsetWidth;this.obj.classList.add('in');}
  setPrompt(t,p=0){const k=t+(p*100|0);if(this._p===k)return;this._p=k;this.prompt.innerHTML=t?`${t}${p>0?`<em style="--p:${p*100}%"></em>`:''}`:'';this.prompt.classList.toggle('on',!!t);} }
export const ui={ huds:[], init(){ $('#huds').innerHTML='';ui.huds=[new Hud(0),new Hud(1)]; },
  layout(m){ // m: 'one0','one1','split','cine'
    if(ui._l===m)return;ui._l=m;document.body.dataset.lay=m; },
  say(who,t){ const e=$('#sub'); if(!t){e.classList.remove('on');return;} e.innerHTML=`${WHO[who]?`<b class="w${who}">${WHO[who]}</b>`:''}<span>${t}</span>`; e.classList.toggle('narr',who==='n'); e.classList.add('on'); },
  title(a,b){ const e=$('#title');e.innerHTML=`<small>${b||''}</small><h2>${a}</h2><hr>`;e.classList.remove('go');void e.offsetWidth;e.classList.add('go'); },
  fade(v,d=1,c='#000'){const e=$('#fade');e.style.background=c;e.style.transition=`opacity ${d}s`;e.style.opacity=v;}, bars(on){document.body.classList.toggle('cine',!!on);},
  toast(t){const e=el('div','',esc(t),$('#toast'));setTimeout(()=>e.remove(),4200);}, clock(t){$('#clock').textContent=t||'';}, screen(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));document.body.classList.toggle('menu',!!id);} };
