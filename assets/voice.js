// «اطلب بصوتك»: الزبون يتكلم، عمو لطفي يرد، والطلب ينزل في السلة ويتبعت على واتساب.
// التعرف على الصوت من المتصفح نفسه (Web Speech API)، والردود تسجيلات جاهزة في assets/voice.
// بيستخدم من index.html: cart, info, mode, addItem, save, sync, totals, renderCart, sendOrder, openOv, closeOv, DELIV
(()=>{
const P=VoiceParse(S,X,D),SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const T={hello:'أهلا بيك عند عمو لطفي! قولي نفسك في إيه؟',okgen:'تمام يا باشا، كتبت طلبك. حاجة تانية؟',more:'حاجة تانية؟',ok:'تمام، كتبت',ok2:'من عينيا، كتبت',miss:'معلش، ما سمعتكش كويس. قول تاني؟',nomatch:'معلش، مش لاقي الصنف ده في المنيو. قولي اسمه تاني؟',which:'عندنا منه كذا نوع، تحب أنهي واحد؟',askitem:'تحب أنهي نوع؟ بص على الشاشة واختار.',sz_bread:'تحبه في عيش فينو، ولا بلدي، ولا فرنساوي؟',sz_smc:'تحبه صغير، ولا وسط، ولا كبير؟',sz_norm:'تحبه عادي، ولا مخصوص؟',sz_any:'تحبه إزاي؟ الاختيارات قدامك على الشاشة.',sz_scale:'تحب الوزن قد إيه؟ ربع، ولا نص، ولا كيلو؟',mode:'تحبه توصيل، ولا هتيجي تستلمه؟',addr:'تمام، قولي العنوان بالتفصيل.',name:'قولي، اسمك إيه؟',phone:'ورقم موبايلك كام؟',phonebad:'الرقم مش كامل. قوله تاني رقم رقم، أو اكتبه.',confirm:'راجع طلبك على الشاشة. أبعته؟',send:'تمام! هفتحلك الواتساب، دوس إرسال وطلبك يوصل المطعم.',edit:'ماشي، تحب تغير إيه؟',removed:'شلته من الطلب. حاجة تانية؟',empty:'لسه ما طلبتش حاجة. نفسك في إيه؟'};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=document.createElement('style');css.textContent=`
#vOv .sheet{display:flex;flex-direction:column;gap:12px;max-height:94svh;text-align:center}
.v-top{display:flex;align-items:center;gap:12px;text-align:start}.v-top img{width:58px;height:58px;border-radius:50%;box-shadow:0 0 0 2px var(--gold)}
.v-top b{display:block;font:400 1.5rem/1.1 Lalezar,Tajawal;color:var(--gold)}.v-top small{color:var(--mute);font-weight:700}.v-top .xbtn{margin-inline-start:auto}
.v-say{font-weight:800;font-size:1.25rem;line-height:1.5;min-height:3em;display:grid;place-items:center}
.v-you{color:var(--gold2);font-weight:700;min-height:1.6em;overflow-wrap:anywhere}
.v-mic{width:92px;height:92px;border-radius:50%;background:var(--red);color:#fff;margin:2px auto;display:grid;place-items:center;transition:transform .2s,background .2s}
.v-mic svg{width:42px;height:42px}.v-mic.on{background:var(--green);animation:vp 1.3s infinite}.v-mic.talk{background:var(--char3)}
@keyframes vp{0%{box-shadow:0 0 0 0 rgba(31,174,85,.55)}100%{box-shadow:0 0 0 26px rgba(31,174,85,0)}}
@media(prefers-reduced-motion:reduce){.v-mic.on{animation:none;box-shadow:0 0 0 8px rgba(31,174,85,.35)}}
.v-hint{color:var(--mute);font-weight:700;font-size:.92rem}
.v-ch{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-height:28svh;overflow:auto}
.v-ch button{min-height:44px;padding:6px 14px;border-radius:12px;background:var(--char3);font-weight:800}.v-ch button.go{background:var(--green)}.v-ch button b{color:var(--gold);margin-inline-start:6px;font-family:Cairo}
.v-ls{list-style:none;text-align:start;background:var(--char2);border-radius:14px;padding:4px 14px;max-height:30svh;overflow:auto}
.v-ls li{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);font-weight:700}.v-ls li:last-child{border:0}.v-ls li>b{margin-inline-start:auto;color:var(--gold);font-family:Cairo;white-space:nowrap}.v-ls button{width:36px;height:36px;border-radius:10px;background:var(--char3);flex:none}
.v-f{display:flex;gap:8px}.v-f input{flex:1;min-width:0;height:48px;border-radius:12px;border:1px solid var(--line);background:var(--black);color:#fff;font:700 1rem Tajawal;padding:0 14px}.v-f button{min-width:64px;border-radius:12px;background:var(--gold);color:#1a1205;font-weight:800}
.v-fab{position:fixed;z-index:65;inset-inline-end:14px;bottom:calc(88px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:8px;height:54px;padding:0 18px;border-radius:27px;background:var(--gold);color:#1a1205;font-weight:900;box-shadow:0 12px 30px -8px rgba(0,0,0,.7)}.v-fab svg{width:24px;height:24px}`;
document.head.append(css);
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>';
document.body.insertAdjacentHTML('beforeend',`<button class="v-fab" id="vFab">${MIC}اطلب بصوتك</button>
<div class="ov" id="vOv"><div class="bg" data-close></div><div class="sheet" role="dialog" aria-label="اطلب بصوتك">
<div class="v-top"><img src="assets/img/logo-hero.webp" alt=""><div><b>عمو لطفي معاك</b><small>قول طلبك وأنا أكتبه</small></div><button class="xbtn" data-close aria-label="إغلاق"><svg class="ico"><use href="#i-x"/></svg></button></div>
<div class="v-say" id="vSay" aria-live="polite"></div><div class="v-you" id="vYou"></div>
<button class="v-mic" id="vMic" aria-label="اتكلم">${MIC}</button><div class="v-hint" id="vHint"></div>
<div class="v-ch" id="vCh"></div><ul class="v-ls" id="vLs" hidden></ul>
<form class="v-f" id="vF"><input id="vT" autocomplete="off" aria-label="اكتب بدل ما تتكلم" placeholder="أو اكتب هنا"><button>ابعت</button></form></div></div>`);
$('vOv').querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{stop();closeOv('vOv')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
let st='items',pend=[],notes=[],cur=null,run=0,rec=null,canMic=!!SR,misses=0,digits='',hist={},alt=0;
// ===== الصوت =====
const au=new Audio(),blobs={};let man={};
const manReady=fetch('assets/voice/index.json?v=3').then(r=>r.json()).then(j=>{man=j}).catch(()=>{});
const clip=id=>blobs[id]||(blobs[id]=fetch('assets/voice/'+id+'.mp3?v=3').then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b)).catch(()=>{delete blobs[id];return null}));
const has=id=>man.c&&man.c.includes(id);
function playOne(id){return new Promise(async ok=>{const u=has(id)&&await clip(id);if(!u)return ok();let d=0;const fin=()=>{if(!d){d=1;clearTimeout(t);ok()}};const t=setTimeout(fin,9000);au.onended=au.onerror=fin;au.onpause=()=>{if(!au.ended)fin()};au.src=u;au.play().catch(fin)})}
async function say(ids,text,next=true){
 const my=++run;stopRec();$('vSay').textContent=text;ui('talk');draw();
 await manReady;for(const id of ids){if(my!==run)return;await playOne(id)}
 if(my!==run)return;ui('');if(next)listen()}
function ui(m){$('vMic').className='v-mic '+m;$('vHint').textContent=m==='on'?'سامعك… اتكلم':m==='talk'?'دوس على المايك لو عايز تقاطعني':canMic?'دوس على المايك واتكلم':'المايك مش شغال هنا. اكتب طلبك تحت، أو افتح الموقع من Safari أو Chrome'}
// ===== المايك =====
function stopRec(){if(rec){const r=rec;rec=null;r.onresult=r.onend=r.onerror=null;try{r.abort()}catch(e){}}}
function stop(){run++;stopRec();au.pause();ui('')}
function listen(){
 if(!canMic||!$('vOv').classList.contains('on')){ui('');return}
 stopRec();const r=rec=new SR();let alts=[],fin=false,err='';
 r.lang='ar-EG';r.interimResults=true;r.maxAlternatives=4;r.continuous=false;
 r.onresult=e=>{let t='';alts=[];for(const x of e.results){t+=x[0].transcript+' ';fin=x.isFinal}
  if(e.results.length===1)for(const a of e.results[0])alts.push(a.transcript);else alts=[t.trim()];$('vYou').textContent='«'+t.trim()+'»'};
 r.onerror=e=>{err=e.error};
 r.onend=()=>{if(rec!==r)return;rec=null;ui('');
  if(err==='not-allowed'||err==='service-not-allowed'||err==='audio-capture'||err==='language-not-supported'){canMic=false;ui('');$('vHint').textContent=err==='not-allowed'?'المايك مقفول. اسمح بيه من إعدادات المتصفح، أو اكتب طلبك تحت':$('vHint').textContent;return}
  if(alts.length){misses=0;hear(best(alts))}
  else if(err==='network'){$('vHint').textContent='النت ضعيف. دوس على المايك وجرّب تاني، أو اكتب طلبك'}
  else if(++misses===1)say(['miss'],T.miss)};
 try{r.start();ui('on')}catch(e){rec=null;ui('')}}
function best(a){if(st!=='items'&&st!=='edit')return st==='phone'?a.find(x=>P.phone(x).ok)||a[0]:a[0];
 let b=a[0],bs=-1;a.forEach((x,i)=>{const s=P.parse(x).items.reduce((n,o)=>n+(o.ask==='item'?1:o.ask?2:3),0)-i*.5;if(s>bs){bs=s;b=x}});return b}
// ===== المحادثة =====
const PRE={sand:'سندوتش',fried:'سندوتش',amix:'ميكس',crepe:'كريب',cmix:'كريب'},full_=(k,n)=>PRE[k]&&!n.includes('كريب')?PRE[k]+' '+n:n;
const label=x=>(x.q>1?x.q+' ':'')+full_(x.k,x.name)+(x.o&&x.o.l?' '+x.o.l:'');
const sizeId=o=>{const l=o.map(x=>x.l).join();return l.includes('بلدي')&&l.includes('فينو')?'sz_bread':l==='صغير,وسط,كبير'?'sz_smc':l==='عادي,مخصوص'?'sz_norm':l.includes('كيلو')?'sz_scale':'sz_any'};
let added=[];
function put(x){addItem(x.k,x.i,x.o,x.q);added.push(x)}
function flow(){ // يخلّص الأصناف اللي ناقصها سؤال، وبعدين يسأل «حاجة تانية؟»
 while(pend.length){cur=pend[0];
  if(!cur.ask){put(cur);pend.shift();continue}
  if(cur.ask==='size'){st='size';const id=sizeId(cur.opts);return say([key(cur),id].filter(Boolean),`${full_(cur.k,cur.name)}: ${T[id]}`)}
  if(cur.ask==='cat'){st='cat';return say(['which'],T.which)}
  if(cur.ask==='item'){st='item';return say(['askitem'],T.askitem)}}
 cur=null;st='items';
 const a=added;added=[];
 if(!a.length)return say(['more'],T.more);
 const ok=alt++%2?'ok2':'ok',ids=[];let full=a.length<=3;
 a.forEach(x=>{const n=key(x);if(!n||x.q>10||(x.q>1&&!has('q'+x.q)))full=false;else{if(x.q>1)ids.push('q'+x.q);ids.push(n)}});
 const day=a.some(x=>x.o.price==null)?' (بسعر اليوم، والمطعم هيأكدلك السعر)':'';
 say(full?[ok,...ids,'more']:['okgen'],`${T[ok]} ${a.map(label).join('، ')}${day}. ${T.more}`)}
function key(x){return man.i&&man.i[x.k+'|'+x.name]||''}
function checkout(){
 if(!cart.length){st='items';return say(['empty'],T.empty)}
 if(!hist.mode){st='mode';return say(['mode'],`${T.mode} (التوصيل ${DELIV} ج، جوه 15 مايو بس)`)}
 if(mode==='delivery'&&!info.addr){st='addr';return say(['addr'],T.addr+' المجاورة، والعمارة، والدور.')}
 if(!info.name){st='name';return say(['name'],T.name)}
 if(!P.phone(info.phone||'').ok){st='phone';return say(['phone'],T.phone)}
 st='confirm';say(['confirm'],T.confirm)}
function keep(){info.mode=mode;try{localStorage.setItem('al_info',JSON.stringify(info))}catch(e){}}
function setMode(m){mode=m;hist.mode=1;keep();checkout()}
function send(){
 if(st==='sent')return;st='sent';
 say(['send'],T.send,false).then(()=>{if(st!=='sent')return;
  keep();renderCart();$('fNote').value=['اتطلب بالمايك',...new Set(notes)].join(' - ');
  st='items';hist={};notes=[];closeOv('vOv');sendOrder()})}
function order(t){const r=P.parse(t);notes.push(...r.notes);
 if(P.remove(t)&&r.items.length){const n=cart.length;
  r.items.forEach(x=>{const j=cart.findIndex(c=>x.k?c.id.startsWith(`${x.k}|${x.i}|`):(x.ch||[]).some(h=>c.id.startsWith(`${h.k}|${h.i}|`)));if(j>=0)cart.splice(j,1)});
  if(cart.length<n){save();sync();st='items';say(['removed'],T.removed);return true}}
 if(r.items.length){pend.push(...r.items);flow();return true}
 return r.notes.length?(st='items',say(['okgen'],T.okgen),true):false}
function hear(t){
 t=String(t).trim();if(!t)return;$('vYou').textContent='«'+t+'»';
 if(st==='size'){const o=P.size(t,cur.opts);if(o){pend[0]={...cur,ask:0,o};return flow()}
  const r=P.parse(t);if(P.remove(t)||P.no(t)&&!r.items.length){pend.shift();return flow()}
  const id=sizeId(cur.opts);return say([id],T[id])}
 if(st==='cat'){const x=P.choose(t,cur.ch,cur.ws);if(x){x.q=cur.q;pend[0]=x;return flow()}
  if(P.remove(t)||P.no(t)){pend.shift();return flow()}return say(['which'],T.which)}
 if(st==='item'){const r=P.parse(cur.cat+' '+t).items.filter(x=>x.ask!=='item');if(r.length){if(r[0].q===1)r[0].q=cur.q;pend.splice(0,1,...r);return flow()}
  if(P.remove(t)||P.no(t)){pend.shift();return flow()}return say(['askitem'],T.askitem)}
 if(st==='mode'){const m=P.mode(t);return m?setMode(m):say(['mode'],T.mode)}
 if(st==='addr'){if(t.length<4)return say(['addr'],T.addr);info.addr=t;keep();return checkout()}
 if(st==='name'){const n=P.person(t);if(n.length<2)return say(['name'],T.name);info.name=n;keep();return checkout()}
 if(st==='phone'){let p=P.phone(t);if(!p.ok&&digits)p=P.phone(digits+p.d);if(p.ok){info.phone=p.d;digits='';keep();return checkout()}digits=p.d;return say(['phonebad'],(p.d?`وصلني ${p.d}. `:'')+T.phonebad)}
 if(st==='confirm'||st==='edit'){const n=P.norm(t);
  if(/عنوان/.test(n)){info.addr='';mode='delivery';return checkout()}
  if(/اسم/.test(n)){info.name='';return checkout()}
  if(/رقم|موبايل|تليفون/.test(n)){info.phone='';return checkout()}
  if(P.mode(t))return setMode(P.mode(t));
  if(st==='confirm'&&P.yes(t)&&!P.no(t))return send();
  if(order(t))return;
  if(st==='edit'&&P.done(t))return checkout();
  st='edit';return say(['edit'],T.edit)}
 if(order(t))return;
 if(P.done(t))return checkout();
 if(P.yes(t))return say(['askitem'],'اتفضل، قولي عايز إيه.');
 say(['nomatch'],T.nomatch)}
// ===== الشاشة =====
function draw(){
 const c=[],b=(t,f,go)=>c.push({t,f,go});
 if(st==='size')cur.opts.forEach(o=>b(`${esc(o.l)}<b>${o.price} ج</b>`,()=>{pend[0]={...cur,ask:0,o};flow()}));
 else if(st==='cat')cur.ch.forEach(x=>b(`${esc(x.name)} <small>(${esc(S[x.k].t)})</small>`,()=>{pend[0]=P.pickItem(x.k,x.i,(cur.ws||[]).join(' '),cur.q);flow()}));
 else if(st==='item')P.list(cur.cat).forEach(x=>b(esc(x.name),()=>{pend[0]=P.pickItem(x.k,x.i,'',cur.q);flow()}));
 else if(st==='mode'){b(`توصيل<b>${DELIV} ج</b>`,()=>setMode('delivery'));b('هستلم من المطعم',()=>setMode('pickup'))}
 else if(st==='confirm'){b('أيوه، ابعت على واتساب',send,1);b('أعدّل',()=>{st='edit';say(['edit'],T.edit)})}
 else if(st==='edit'){b('أزوّد صنف',()=>{st='items';say(['askitem'],'اتفضل، قولي عايز تزود إيه.')});[['العنوان','addr'],['الاسم','name'],['الرقم','phone']].forEach(([t,f])=>{if(f!=='addr'||mode==='delivery')b(t,()=>{info[f]='';checkout()})});b('خلاص، كمّل',checkout,1)}
 else if(st==='items'&&cart.length)b('خلاص، كمّل الطلب',checkout,1);
 $('vCh').innerHTML=c.map((x,i)=>`<button type="button" data-n="${i}" class="${x.go?'go':''}">${x.t}</button>`).join('');
 $('vCh').onclick=e=>{const x=e.target.closest('[data-n]');if(x)c[+x.dataset.n].f()};
 const {t,day}=totals(),dl=hist.mode&&mode==='delivery'?DELIV:0;$('vLs').hidden=!cart.length;
 $('vLs').innerHTML=(st==='confirm'?`<li><span>${esc(info.name)} • <span dir="ltr">${esc(info.phone)}</span>${mode==='delivery'?'<br>'+esc(info.addr):'<br>استلام من المطعم'}${notes.length?'<br>'+esc([...new Set(notes)].join('، ')):''}</span></li>`:'')+cart.map((x,j)=>`<li><button type="button" data-j="${j}" aria-label="شيل ${esc(x.name)}">✕</button><span>${x.qty} × ${esc(full_(x.id.split('|')[0],x.name))}${x.opt?` (${esc(x.opt)})`:''}</span><b>${x.price!=null?x.price*x.qty+' ج':'بسعر اليوم'}</b></li>`).join('')+(dl?`<li><span>التوصيل</span><b>${dl} ج</b></li>`:'')+`<li><span>الإجمالي</span><b>${t+dl} ج${day?' + بسعر اليوم':''}</b></li>`;
 $('vLs').onclick=e=>{const x=e.target.closest('[data-j]');if(!x)return;cart.splice(+x.dataset.j,1);save();sync();if(!cart.length&&['mode','addr','name','phone','confirm'].includes(st))checkout();else draw()};
 $('vT').placeholder=st==='phone'?'اكتب رقمك 01…':st==='name'?'اكتب اسمك':st==='addr'?'اكتب العنوان':'أو اكتب هنا';$('vT').inputMode=st==='phone'?'tel':'text'}
$('vMic').onclick=()=>{if(rec){stop();return}run++;au.pause();misses=0;listen()};
$('vF').onsubmit=e=>{e.preventDefault();const t=$('vT').value;$('vT').value='';stopRec();misses=0;hear(t)};
function open_(){st='items';pend=[];added=[];cur=null;hist={};misses=0;digits='';$('vYou').textContent='';openOv('vOv');
 Object.keys(T).forEach(id=>manReady.then(()=>has(id)&&clip(id)));say(['hello'],T.hello)}
$('vFab').onclick=open_;window.voiceOrder=open_;
window._voice={hear:t=>hear(t),state:()=>st};
})();
