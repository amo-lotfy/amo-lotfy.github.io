// «اطلب بصوتك»: الزبون يتكلم، البنت اللي بتاخد الطلب ترد، والطلب ينزل في السلة ويتبعت على واتساب.
// التعرف على الصوت من المتصفح نفسه (Web Speech API)، والردود تسجيلات جاهزة في assets/voice.
// بيستخدم من index.html: cart, info, mode, addItem, save, sync, totals, renderCart, sendOrder, openOv, closeOv, DELIV
(()=>{
const P=VoiceParse(S,X,D),SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const T={hello:'أهلا بيك عند عمو لطفي! اتفضل، اطلب اللي نفسك فيه.',okgen:'تمام يا باشا، كتبت طلبك. حاجة تانية؟',more:'حاجة تانية؟',ok:'تمام يا باشا، كتبت',ok2:'من عينيا، كتبت',miss:'معلش، ما سمعتكش كويس. قول تاني؟',nomatch:'دي جديدة عليا! بس عندي حاجة هتعجبك أكتر.',nomatch2:'قولهالي بطريقة تانية، أو اختار من اللي قدامك.',sug:'أنصحك بالجديد من عمو لطفي. تحب تجرب أنهي واحد؟',chat:'سؤال حلو! بس أنا تخصصي الأكل، وفي الأكل هدلعك.',chat2:'دي عايزة قعدة وكوباية شاي! خلينا دلوقتي في الأكل.',call:'دي الأحسن تكلم فيها المطعم على طول، الرقم قدامك على الشاشة.',bashar:'ممكن يكون في المكتب، أو في البيت.',go:'اتفضل يا باشا، قولي عايز إيه.',which:'عندنا منه كذا نوع، تحب أنهي واحد؟',askitem:'تحب أنهي نوع؟ بص على الشاشة واختار.',sz_bread:'تحب العيش إيه؟ فينو، ولا بلدي، ولا فرنساوي؟',sz_smc:'تحبه صغير، ولا وسط، ولا كبير؟',sz_norm:'تحبه عادي، ولا مخصوص؟',sz_any:'تحبه إزاي؟ الاختيارات قدامك على الشاشة.',sz_scale:'تحب الوزن قد إيه؟ ربع، ولا نص، ولا كيلو؟',mode:'تحبه توصيل، ولا هتيجي تستلمه؟',addr:'تمام، قولي العنوان بالتفصيل.',name:'قولي، اسمك إيه؟',phone:'ورقم موبايلك كام؟',phonebad:'الرقم مش كامل. قوله تاني رقم رقم، أو اكتبه.',total:'حسابك',day:'وفيه صنف بسعر اليوم، المطعم هيأكدلك سعره.',confirm:'راجع طلبك على الشاشة. أبعته؟',send:'تمام! هفتحلك الواتساب، دوس إرسال وطلبك يوصل المطعم.',edit:'ماشي، تحب تغير إيه؟',removed:'شلته من الطلب.',changed:'تمام، عدلته.',notin:'الصنف ده مش في طلبك.',canceled:'لغيت الطلب. لو حبيت تطلب تاني، أنا معاك.',empty:'لسه ما طلبتش حاجة. نفسك في إيه؟',off:'بدالها، عندي لك حاجة أحلى.',prices:'الأسعار قدامك على الشاشة.',offer:'تحب أضيفه لطلبك؟',menu:'عندنا كل ده، تحب تبدأ بإيه؟',hours:'فاتحين أربعة وعشرين ساعة.',where:'إحنا في خمستاشر مايو، مجاورة تلاتة، قدام مستشفى خمستاشر مايو.',fee:'التوصيل جوه خمستاشر مايو بس، وسعره',ai:'أنا ذكاء اصطناعي من صنع بلال فتحي، وشغلتي آخد طلبك من عمو لطفي.',owner:'ده صاحب المحل.',boss:'صاحب المحل اسمه بشار.',rec:'المكالمة دي بتتسجل كتابة، عشان طلبك يوصل مظبوط.',found:'لقيتلك دول، تحب أنهي واحد؟'};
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
#vOv .sheet{max-height:none;height:100svh;border-radius:0;border:0;padding-top:calc(14px + env(safe-area-inset-top));background:radial-gradient(120% 55% at 50% 0,rgba(215,25,32,.34),transparent 70%),var(--char)}
body:has(#vLive:not([hidden])):has(#vOv.on) .toast{display:none}
.v-g{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;flex:1;min-height:0}#vOv .sheet>[hidden],.v-g [hidden]{display:none}
.v-live{display:flex;flex-direction:column;gap:12px;flex:1;min-height:0}.v-live>*{flex:none}.v-live .v-ls{flex:0 1 auto;min-height:92px}.v-live{overflow:auto}.v-live .v-f{margin-top:auto}
.v-av{width:128px;height:128px;border-radius:50%;box-shadow:0 0 0 3px var(--gold)}.v-av.ring{animation:vr 1.4s infinite}
@keyframes vr{0%{box-shadow:0 0 0 3px var(--gold),0 0 0 3px rgba(242,181,60,.5)}100%{box-shadow:0 0 0 3px var(--gold),0 0 0 44px rgba(242,181,60,0)}}
.v-g h3{font:400 2rem/1.1 Lalezar,Tajawal;color:var(--gold)}.v-g p{color:var(--mute);font-weight:700;max-width:330px;line-height:1.6}
.v-g form{display:grid;gap:12px;width:100%;max-width:330px}.v-g input{height:58px;border-radius:14px;border:1px solid var(--line);background:var(--black);color:#fff;font:800 1.4rem Cairo;text-align:center;direction:ltr;letter-spacing:.06em}.v-g input.code{letter-spacing:.5em;padding-inline-start:.5em}.v-g input.bad{border-color:var(--red)}
.v-call{height:58px;border-radius:29px;background:var(--green);color:#fff;font-weight:900;font-size:1.15rem;display:flex;align-items:center;justify-content:center;gap:10px}.v-call svg{width:24px;height:24px}


.v-rec{display:inline-flex;align-items:center;gap:6px}.v-rec::before{content:'';width:9px;height:9px;border-radius:50%;background:var(--red);animation:vb 1.2s infinite}@keyframes vb{50%{opacity:.25}}
.v-end{background:var(--red)!important;color:#fff;width:auto!important;padding:0 16px;border-radius:22px!important;font-weight:900;font-size:.95rem}
@media(prefers-reduced-motion:reduce){.v-av.ring,.v-rec::before{animation:none}}
.v-fab{position:fixed;z-index:65;inset-inline-end:14px;bottom:calc(88px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:8px;height:54px;padding:0 18px;border-radius:27px;background:var(--gold);color:#1a1205;font-weight:900;box-shadow:0 12px 30px -8px rgba(0,0,0,.7)}.v-fab svg{width:24px;height:24px}.v-fab.off{opacity:0;visibility:hidden}.v-fab{transition:opacity .25s,visibility .25s}
.v-hero{width:100%;border:2px solid var(--gold);background:rgba(20,20,20,.72);color:var(--gold)}`;
css.textContent+=VoiceChars.css;document.head.append(css);
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg>';
document.body.insertAdjacentHTML('beforeend',`<button class="v-fab" id="vFab"><svg class="ico"><use href="#i-phone"/></svg>كلّم عمو لطفي</button>
<div class="ov" id="vOv"><div class="bg" data-close></div><div class="sheet" role="dialog" aria-label="اطلب بصوتك">
<div class="v-top"><img src="assets/img/logo-hero.webp" alt=""><div><b>مطعم عمو لطفي</b><small id="vTm">اطلب بمكالمة من الموقع</small></div><button class="xbtn v-end" data-close id="vEnd">إلغاء</button></div>
<div class="v-g" id="vG"></div><div class="v-live" id="vLive" hidden><div class="v-say" id="vSay" aria-live="polite"></div><div class="v-you" id="vYou"></div>
<button class="v-mic" id="vMic" aria-label="اتكلم"><span class="v-bdg">${MIC}</span></button><div class="v-hint" id="vHint"></div>
<div class="v-ch" id="vCh"></div><ul class="v-ls" id="vLs" hidden></ul>
<form class="v-f" id="vF"><input id="vT" autocomplete="off" aria-label="اكتب بدل ما تتكلم" placeholder="أو اكتب هنا"><button>ابعت</button></form></div></div></div>`);
$('vOv').querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{stop();closeOv('vOv')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
let st='items',pend=[],notes=[],cur=null,run=0,rec=null,canMic=!!SR,misses=0,digits='',hist={},alt=0,lastQ=null,pre=null,offer=null,lastId='',fast=0,found=[],fq='';
const NK='al_vn';try{notes=JSON.parse(localStorage.getItem(NK))||[]}catch(e){}
const live=()=>{notes=notes.filter(n=>n.k==null?cart.length:cart.some(c=>c.id.startsWith(`${n.k}|${n.i}|`))||pend.some(x=>x.k===n.k&&x.i===n.i));try{localStorage.setItem(NK,JSON.stringify(notes))}catch(e){}return [...new Set(notes.map(n=>(n.name?n.name+': ':'')+n.t))]};
// ===== الصوت =====
const au=new Audio(),blobs={};let man={};
const SIL='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';let unl=0;
const unlock=()=>{if(unl)return;unl=1;au.onended=au.onerror=au.onpause=null;au.src=SIL;const p=au.play();p&&p.catch(()=>{unl=0})};
const manReady=fetch('assets/voice/index.json?v=7').then(r=>r.json()).then(j=>{man=j}).catch(()=>{});
const clip=id=>blobs[id]||(blobs[id]=fetch('assets/voice/'+id+'.mp3?v=7').then(r=>r.ok?r.blob():Promise.reject()).then(b=>URL.createObjectURL(b)).catch(()=>{delete blobs[id];return null}));
const has=id=>man.c&&man.c.includes(id);
function playOne(id){return new Promise(async ok=>{const u=has(id)&&await clip(id);if(!u)return ok();let d=0;const fin=()=>{if(!d){d=1;clearTimeout(t);ok()}};const t=setTimeout(fin,9000);au.onended=au.onerror=fin;au.onpause=()=>{if(!au.ended)fin()};au.src=u;au.play().catch(fin)})}
async function say(ids,text,next=true){
 if(pre){ids=[pre.id,...ids];text=pre.text+' '+text;pre=null}
 const my=++run;stopRec();$('vSay').textContent=text;note_('المطعم',text);ui('talk');draw();
 await manReady;ids.forEach(id=>has(id)&&clip(id));for(const id of ids){if(my!==run)return;await playOne(id)}
 if(my!==run)return;ui('');if(next)listen()}
// سؤال بنفتكره عشان نرجعله لو الزبون سأل عن حاجة في النص
function q_(ids,text){lastQ={ids,text};return say(ids,text)}
// «مية وخمسة وعشرين جنيه» من تسجيلات قليلة
function money(n){n=Math.round(n);const o=[];if(n<1||n>2999)return [];const k=n/1000|0,h=(n%1000)/100|0,r=n%100;if(k)o.push((h||r?'k':'K')+k);if(h)o.push((r?'h':'H')+h);if(r)o.push('m'+r);return o}
// الشخصية اللي مكان المايك بتتغير حسب الصنف اللي بيتكلم عليه الزبون
let chr='';
function setChar(x){const it=x&&!x.id&&P.ITEMS.find(a=>a.k===x.k&&a.i===x.i),id=it?VoiceChars.of(it.k,it.name,x.l||x.o&&x.o.l||''):x&&x.id||'chef';if(id===chr)return;chr=id;const o=$('vMic').querySelector('svg.c');if(o)o.remove();$('vMic').insertAdjacentHTML('afterbegin',VoiceChars.svg(id));VoiceChars.burst($('vMic'),id)}
const first=x=>{if(!x)return null;if(x.ask!=='cat'&&x.ask!=='item')return x;if(x.ch&&x.ch.every(c=>c.k===x.ch[0].k))return x.ch[0];const id=VoiceChars.word([x.cat||'',...(x.ws||[])].join(' '));return id?{id}:x.ch?x.ch[0]:P.list(x.cat)[0]};
function who(){if(cur&&['size','cat','item'].includes(st))return first(cur);if(st==='offer')return first(offer);if(st==='find')return {id:fq&&VoiceChars.word(fq)||VoiceChars.of(found[0].k,found[0].name)};const l=lastId.split('|');return l[1]?{k:l[0],i:+l[1],l:l[2]}:null}
function ui(m){$('vMic').className='v-mic '+m;$('vHint').textContent=m==='on'?'سامعك… اتكلم':m==='talk'?'دوس على المايك لو عايز تقاطعني':canMic?'دوس على المايك واتكلم':'المايك مش شغال هنا. اكتب طلبك تحت، أو افتح الموقع من Safari أو Chrome'}
// ===== المايك =====
function stopRec(){if(rec){const r=rec;rec=null;r.onresult=r.onend=r.onerror=null;try{r.abort()}catch(e){}}}
function stop(){run++;hang();stopRec();au.pause();ui('')}
function listen(){
 if(!canMic||!$('vOv').classList.contains('on')){ui('');return}
 stopRec();const r=rec=new SR();let alts=[],fin=false,err='';
 r.lang='ar-EG';r.interimResults=true;r.maxAlternatives=4;r.continuous=false;
 r.onresult=e=>{let t='';alts=[];for(const x of e.results){t+=x[0].transcript+' ';fin=x.isFinal}
  if(e.results.length===1)for(const a of e.results[0])alts.push(a.transcript);else alts=[t.trim()];$('vYou').textContent='«'+t.trim()+'»';if(['items','offer','menu','find'].includes(st)){const x=first(P.parse(t).items.at(-1));if(x)setChar(x)}};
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
const KG=l=>l==='كيلو'?l:l+' كيلو';
// «ميكس برجر» حجمه اسمه «ميكس»: مايتقالش مرتين
const sz=x=>x.o&&x.o.l&&!(' '+full_(x.k,x.name)+' ').includes(' '+x.o.l+' ')?x.o.l:'';
const label=x=>x.k==='scale'&&x.o.l?(x.q>1?x.q+' × ':'')+KG(x.o.l)+' '+x.name:(x.q>1?x.q+' ':'')+full_(x.k,x.name)+(sz(x)?' '+sz(x):'');
const sizeId=o=>{const l=o.map(x=>x.l).join();return l.includes('بلدي')&&l.includes('فينو')?'sz_bread':l==='صغير,وسط,كبير'?'sz_smc':l==='عادي,مخصوص'?'sz_norm':l.includes('كيلو')?'sz_scale':'sz_any'};
let added=[];
function put(x){addItem(x.k,x.i,x.o,x.q);lastId=`${x.k}|${x.i}|${x.o.l}`;added.push(x)}
function flow(){ // يخلّص الأصناف اللي ناقصها سؤال، وبعدين يسأل «حاجة تانية؟»
 offer=null;
 pend.sort((a,b)=>!!a.ask-!!b.ask);
 while(pend.length){cur=pend[0];
  if(!cur.ask){put(cur);pend.shift();continue}
  if(cur.ask==='size'){st='size';const id=sizeId(cur.opts);return q_([key(cur),id].filter(Boolean),`${full_(cur.k,cur.name)}: ${T[id]}`)}
  if(cur.ask==='cat'){st='cat';return q_(['which'],T.which)}
  if(cur.ask==='item'){st='item';return q_(['askitem'],T.askitem)}}
 cur=null;st='items';live();
 const a=added;added=[];
 if(!a.length)return fast&&cart.length?(fast=0,checkout()):q_(['more'],T.more);
 const ok=alt++%2?'ok2':'ok',ids=[];let full=a.length<=3;
 a.forEach(x=>{const n=key(x),z=sz(x)&&(man.z||{})[sz(x)];if(!n||sz(x)&&!z||x.q>10||(x.q>1&&!has('q'+x.q)))full=false;else{if(x.q>1)ids.push('q'+x.q);if(x.k==='scale'&&z)ids.push(z,n);else{ids.push(n);if(z)ids.push(z)}}});
 const day=a.some(x=>x.o.price==null)?' (بسعر اليوم، والمطعم هيأكدلك السعر)':'',tx=`${T[ok]} ${a.map(label).join('، ')}${day}.`;
 if(fast){fast=0;if(full)pre={id:ok,text:tx},checkout(ids);else pre={id:'ok',text:tx},checkout();return}
 q_(full?[ok,...ids,'more']:['okgen'],tx+' '+T.more)}
function key(x){return man.i&&man.i[x.k+'|'+x.name]||''}
function checkout(lead=[]){
 if(!Array.isArray(lead))lead=[];const Q=(ids,t)=>q_([...lead,...ids],t);
 if(!cart.length){st='items';return Q(['empty'],T.empty)}
 if(!hist.mode){st='mode';return Q(['mode'],`${T.mode} (التوصيل ${DELIV} ج، جوه 15 مايو بس)`)}
 if(mode==='delivery'&&!info.addr){st='addr';return Q(['addr'],T.addr+' المجاورة، والعمارة، والدور.')}
 if(!info.name){st='name';return Q(['name'],T.name)}
 if(!P.phone(info.phone||'').ok){st='phone';return Q(['phone'],T.phone)}
 st='confirm';const b=bill();Q([...b.ids,'confirm'],b.text+' '+T.confirm)}
// إجمالي الطلب كلام وتسجيلات
function bill(){const {t,day}=totals(),n=t+(hist.mode&&mode==='delivery'?DELIV:0),m=money(n);
 return {ids:n&&m.length&&m.every(has)?['total',...m,...(day?['day']:[])]:day?['day']:[],text:n?`${T.total} ${n} جنيه.${day?' '+T.day:''}`:T.day}}
function keep(){info.mode=mode;try{localStorage.setItem('al_info',JSON.stringify(info))}catch(e){}}
function setMode(m){mode=m;hist.mode=1;keep();checkout()}
function send(){
 if(st==='sent')return;st='sent';
 say(['send'],T.send,false).then(()=>{if(st!=='sent')return;
  keep();renderCart();$('fNote').value=['اتطلب بمكالمة من الموقع',...live()].join(' - ');
  st='items';hist={};notes=[];live();hang();closeOv('vOv');sendOrder()})}
const at=x=>cart.findIndex(c=>x.k?c.id.startsWith(`${x.k}|${x.i}|`):(x.ch||[]).some(h=>c.id.startsWith(`${h.k}|${h.i}|`)));
const saved=()=>{save();sync();live()};
function order(t){
 const ch=P.change(t);
 if(ch){
  const j=ch.it?at(ch.it):ch.op==='swap'?at(ch.a):Math.max(cart.findIndex(c=>c.id===lastId),cart.length?0:-1);
  if(ch.op!=='swap'&&j>=0){const c=cart[j];c.qty=ch.op==='set'?ch.n:c.qty+ch.n;lastId=c.id;saved();st='items';q_(['changed','more'],`${T.changed} ${c.qty} × ${c.name}. ${T.more}`);return true}
  if(ch.op==='swap'&&(j>=0||ch.b.length)){if(j>=0){if(!ch.b.some(x=>x.q>1)&&ch.b[0])ch.b[0].q=cart[j].qty;cart.splice(j,1);saved()}
   if(ch.b.length){pend.push(...ch.b);flow()}else{st='items';q_(['removed','more'],T.removed+' '+T.more)}return true}}
 const r=P.parse(t);
 if(P.remove(t)&&r.items.length){let n=0;
  r.items.forEach(x=>{const j=at(x);if(j<0)return;n++;if((x.q>1||/ (واحد|واحده|1) /.test(' '+P.norm(t)+' '))&&cart[j].qty>x.q)cart[j].qty-=x.q;else cart.splice(j,1)});
  saved();st='items';q_([n?'removed':'notin','more'],`${n?T.removed:T.notin} ${T.more}`);return true}
 notes.push(...r.notes.map(n=>n.name||!lastId||!cart.length?n:{...n,k:lastId.split('|')[0],i:+lastId.split('|')[1],name:(cart.find(c=>c.id===lastId)||{}).name||''}));
 if(r.off.length)pre={id:'off',text:`بدل ${r.off.join(' و')}، عندي لك حاجة أحلى.`};
 if(r.items.length){fast=/ (بس كده|وبس|خلاص كده|وخلاص|بس خلاص) /.test(' '+P.norm(t)+' ');pend.push(...r.items);flow();return true}
 if(r.notes.length){live();st='items';q_(['okgen'],`تمام يا باشا، كتبت: ${r.notes.map(n=>n.t).join('، ')}. ${T.more}`);return true}
 if(r.off.length){sug();return true}
 return false}
// أسئلة الزبون: نجاوب وبعدين نرجع للسؤال اللي كنا فيه
// كلام برّه الأكل: صاحب المحل، أو «إنتي مين»، أو أي سؤال عام
const OWN=/ (ال)?(بشار|يسار|بسار) /,BOSS=/ (صاحب|صاحبه|مدير|المدير|بتاع المحل|بتاع المطعم|بتاع مين) /,WHO=/ (مين|اسمه|اسم|تعرف\S*) /,ME=/ (انت|انتي|انتو) (مين|ايه|انسان\S*|بنت|روبوت|حقيقيه?|بني ادم\S*) | (مين|اللي) (\S+ )?(عملك|صنعك|صممك|برمجك|عاملك) | (ذكاء|روبوت|شات|بلال|اسمك) /,
 GEN=/ (مين|ليه|ازاي|ايه|امتي|هل|يعني|تعرف\S*|اشرح\S*|احكي\S*|رايك|ماتش|الجو|الطقس|الساعه|النهارده|نكته|غني\S*) /,FOOD=/ (عند\S*|فيه|منيو|المنيو|اكل|الاكل|اكله|صنف|اصناف|طلب\S*|سعر\S*|بكام|حاجه|سندوتش\S*|عيش|صوص\S*|احسن|تنصح\S*|ترشح\S*|الفرق|حجم|وزن|توصيل|التوصيل) /;
// «بشار فين؟» و«رشحلي حاجة»: الترشيح من قسم «الجديد عندنا» في الموقع
const AT=/ (فين|وين|مكان\S*|راح|موجود\S*|هنا|الاقي\S*|القي\S*) /,RECO=/ (رشح\S*|ترشح\S*|ترشيح\S*|انصح\S*|تنصح\S*|نصيحه|اقترح\S*|اقتراح\S*|تقترح\S*|علي ذوقك|اختار\S* لي|اختاري?لي|محتار\S*|ايه الجديد|عند\S* جديد|حاجه جديده|سندوتش جديد|الجديد|اكل ايه|اطلب ايه|احسن حاجه|احلي حاجه|احسن سندوتش|احلي سندوتش) /;
let ct=0,nx=0;
// أسئلة ماينفعش نخمّن فيها
const CALL=/ (حساسيه|حساسيتي|مرض السكر|السكري|شكوي|اشتكي|اتاخر\S*|متاخر\S*|طلبي فين|فين طلبي|فين الطلب|فين الاوردر|الاوردر فين|اوردري) /;
// اختيار من المعروض: «التاني»، أو كلمة من الاسم مش موجودة غير فيه
const ORD=[/ (الاول|الاولي|اول واحد\S*) /,/ (التاني|التانيه|تاني واحد\S*) /,/ (التالت|التالته|تالت واحد\S*) /,/ (الرابع|الرابعه|رابع واحد\S*) /];
function pickFound(t){const n=' '+P.norm(t)+' ',i=ORD.findIndex(r=>r.test(n));if(i>=0&&found[i])return found[i];
 const W=n.trim().split(' ').filter(w=>w.length>2),sc=found.map(x=>{const a=(' '+P.norm(full_(x.k,x.name))+' ');return W.filter(w=>a.includes(' '+w+' ')).length}),m=Math.max(...sc);
 return !fq&&m>1&&sc.filter(v=>v===m).length===1||!fq&&m===1&&sc.filter(v=>v===1).length===1&&W.length===1?found[sc.indexOf(m)]:null}

function sug(ids=[],text=''){pend=[];cur=null;found=NEW.map(([k,n])=>P.ITEMS.find(x=>x.k===k&&x.i===idx(k,n))).filter(Boolean);fq='';st='find';q_([...ids,'sug'],(text+' '+T.sug).trim())}
function talk(t){const n=' '+P.norm(t)+' ';if((OWN.test(n)||BOSS.test(n))&&AT.test(n)&&!/ (انا|اسمي|معاك) /.test(n))return 'bashar';if(BOSS.test(n)&&WHO.test(n)&&!OWN.test(n))return 'boss';if(ME.test(n))return 'ai';if(P.parse(t).items.length||st==='size'&&P.size(t,cur.opts))return '';
 return OWN.test(n)&&!/ (انا|اسمي|معاك) /.test(n)?'owner':GEN.test(n)&&!FOOD.test(n)&&!P.ask(t)?(ct++%2?'chat2':'chat'):''}
// «دوّري على كبدة»: بحث في المنيو بالصوت
const SEEK=/ (دور\S*|سيرش|سرش|ابحث\S*|بحث|فتش\S*|وريني|وريلي|اعرض\S*)( لي| لنا)?( على| علي| عن| في)? /;
function seek(t){const n=' '+P.norm(t)+' ';if(!SEEK.test(n))return false;
 const w=n.replace(SEEK,' ').split(' ').filter(x=>x&&!/^(ممكن|عايز|عايزه|لو|سمحت|المنيو|منيو|الاصناف|اصناف|كل|انواع|في|علي|عن|لي|حاجه|فيها|اللي|كده)$/.test(x)).map(x=>x.replace(/^(وال|بال|ال)(?=.{3})/,'').replace(/(ات|ه)$/,''));
 if(!w.length){st='menu';q_(['menu'],T.menu);return true}
 const nm=P.ITEMS.map(x=>({x,n:' '+P.norm(S[x.k].t+' '+full_(x.k,x.name))+' '}));
 found=nm.filter(o=>w.every(q=>o.n.includes(q))).map(o=>o.x);if(!found.length)return false;
 fq=w.join(' ');st='find';q_(['found'],T.found);return true}
function answer(t){
 const back=(ids,text)=>{const b=lastQ&&st!=='items'&&st!=='find'?lastQ:cart.length?{ids:['more'],text:T.more}:{ids:['go'],text:T.go};say([...ids,...b.ids],text+' '+b.text);return true};
 if(CALL.test(' '+P.norm(t)+' '))return back(['call'],T.call.replace('الرقم قدامك على الشاشة','الرقم: 01123384636'));
 if(['items','offer','menu','find','cat','item'].includes(st)&&RECO.test(' '+P.norm(t)+' ')&&!OWN.test(' '+P.norm(t)+' ')&&!P.remove(t)&&!(/ (عايز\S*|هات\S*|ضيف\S*) /.test(' '+P.norm(t)+' ')&&P.parse(t).items.some(x=>!x.ask))){sug();return true}
 const w=talk(t);if(w)return back([w],T[w]);
 if(['items','offer','menu','find','cat','item'].includes(st)){const c=st;if(seek(t)){if(c==='cat'||c==='item'){pend=[];cur=null}return true}}
 const k=P.ask(t);if(!k)return false;
 if(k==='cancel'){if(!cart.length&&!pend.length)return false;cart.length=0;pend=[];added=[];saved();st='items';hist={};q_(['canceled'],T.canceled);return true}
 if(k==='fee')return back(['fee',...money(DELIV)],`${T.fee} ${DELIV} جنيه.`);
 if(k==='where')return back(['where'],T.where);
 if(k==='hours')return back(['hours'],T.hours);
 if(k==='total'||k==='list'){if(!cart.length)return back([],T.empty.split('.')[0]+'.');const b=bill();return back(b.ids,b.text)}
 if(k==='menu'){st='menu';q_(['menu'],T.menu);return true}
 const x=P.parse(t.replace(/بكام|سعر\S*|كام/g,' ')).items[0];
 if(st==='size'&&(!x||x.k===cur.k&&x.i===cur.i))return back(['prices'],cur.opts.map(o=>`${o.l} ${o.price} ج`).join('، ')+'.');
 if(!x)return false;
 offer=x;st='offer';
 const l=x.ask==='size'?x.opts.map(o=>`${o.l} ${o.price} ج`):x.ask==='cat'?x.ch.map(c=>c.name+' '+from(c.k,c.i)):x.ask==='item'?P.list(x.cat).map(c=>c.name+' '+from(c.k,c.i)):0;
 if(l)q_(['prices','offer'],`${x.name?full_(x.k,x.name)+': ':''}${l.join('، ')}. ${T.offer}`);
 else{const m=x.o.price==null?['day']:money(x.o.price);q_([key(x),(man.z||{})[sz(x)],...m,'offer'].filter(Boolean),`${full_(x.k,x.name)}${sz(x)?' '+sz(x):''} ${x.o.price==null?'بسعر اليوم':'بـ '+x.o.price+' جنيه'}. ${T.offer}`)}
 return true}
const from=(k,i)=>{const o=P.ITEMS.find(a=>a.k===k&&a.i===i).opts;return o[0].price==null?'بسعر اليوم':(o.length>1?'من ':'')+Math.min(...o.map(x=>x.price))+' ج'};
function hear(t){
 t=String(t).trim();if(!t)return;$('vYou').textContent='«'+t+'»';note_('الزبون',t);
 if(!['addr','name','phone'].includes(st)&&answer(t))return;
 if(st==='find'){const x=pickFound(t);if(x){pend=[P.pickItem(x.k,x.i,'',1)];return flow()}}
 if(st==='offer'){const o=offer;offer=null;st='items';const z=o.ask==='size'&&P.size(t,o.opts);
  if(z){pend.push({...o,ask:0,o:z});return flow()}
  if(!P.parse(t).items.length){if(P.yes(t)&&!P.no(t)||/ (ضيف\S*|عايز\S*|هات\S*) /.test(' '+P.norm(t)+' ')){pend.push(o);return flow()}if(P.no(t))return q_(['more'],T.more)}}
 if(st==='size'){const o=P.size(t,cur.opts);if(o){pend[0]={...cur,ask:0,o};return flow()}
  const r=P.parse(t);if(P.remove(t)||P.no(t)&&!r.items.length){pend.shift();return flow()}
  if(P.change(t)?.op==='swap'&&P.change(t).b.length){pend.splice(0,1,...P.change(t).b);return flow()}
  const h=P.change(t);if(h&&!h.it&&h.op!=='swap'){cur.q=h.op==='set'?h.n:cur.q+h.n;const id=sizeId(cur.opts);return q_([has('q'+cur.q)&&'q'+cur.q,key(cur),id].filter(Boolean),`${cur.q} ${full_(cur.k,cur.name)}: ${T[id]}`)}
  if(r.items.length){pend.push(...r.items);notes.push(...r.notes);return flow()}
  const id=sizeId(cur.opts);return q_([id],T[id])}
 if(st==='cat'){const x=P.choose(t,cur.ch,cur.ws);if(x){x.q=cur.q;pend[0]=x;return flow()}
  if(P.remove(t)||P.no(t)){pend.shift();return flow()}const r=P.parse(t).items.filter(x=>x.ask!=='cat');if(r.length){pend.push(...r);return flow()}return say(['which'],T.which)}
 if(st==='item'){const r=P.parse(cur.cat+' '+(cur.ws||[]).join(' ')+' '+t).items.filter(x=>x.ask!=='item');if(r.length){if(r[0].q===1)r[0].q=cur.q;pend.splice(0,1,...r);return flow()}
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
 if(P.yes(t)||P.blank(t))return q_(['go'],T.go);
 if(nx++%2)return q_(['nomatch2'],T.nomatch2);
 sug(['nomatch'],T.nomatch)}
// ===== الشاشة =====
function draw(){
 setChar(who());
 const c=[],b=(t,f,go)=>c.push({t,f,go});
 if(st==='size')cur.opts.forEach(o=>b(`${esc(o.l)}<b>${o.price} ج</b>`,()=>{pend[0]={...cur,ask:0,o};flow()}));
 else if(st==='cat')cur.ch.forEach(x=>b(`${esc(x.name)} <small>(${esc(S[x.k].t)})</small>`,()=>{pend[0]=P.pickItem(x.k,x.i,(cur.ws||[]).join(' '),cur.q);flow()}));
 else if(st==='item')P.list(cur.cat).forEach(x=>b(esc(x.name),()=>{pend[0]=P.pickItem(x.k,x.i,(cur.ws||[]).join(' '),cur.q);flow()}));
 else if(st==='menu')[['سندوتشات','سندوتش'],['كريب','كريب'],['حواوشي','حواوشي'],['وجبات','وجبه'],['مكرونة','مكرونه'],['أرز','ارز'],['بطاطس','باكت'],['ورق','ورقه'],['بالكيلو','ميزان'],['سلطات','سلطه']].forEach(([n,c])=>b(n,()=>{pend=[{q:1,ask:'item',cat:c}];flow()}));
 else if(st==='offer'){(offer.ask==='size'?offer.opts:[]).forEach(o=>b(`${esc(o.l)}<b>${o.price} ج</b>`,()=>{pend.push({...offer,ask:0,o});flow()}));if(offer.ask!=='size')b('أيوه، ضيفه',()=>{pend.push(offer);flow()},1);b('لا',()=>{offer=null;st='items';q_(['more'],T.more)})}
 else if(st==='find'){found.slice(0,24).forEach(x=>b(`${esc(full_(x.k,x.name))}<b>${from(x.k,x.i)}</b>`,()=>{pend=[P.pickItem(x.k,x.i,'',1)];flow()}));b('اعرضهم في المنيو',()=>{stop();closeOv('vOv');if(!fq)return $('new').scrollIntoView({block:'start'});const l=fq.split(' ').sort((a,b)=>b.length-a.length)[0].replace(/[هي]$/,'');$('q').value=l;filter(l);$('q').scrollIntoView({block:'start'})},1)}
 else if(st==='mode'){b(`توصيل<b>${DELIV} ج</b>`,()=>setMode('delivery'));b('هستلم من المطعم',()=>setMode('pickup'))}
 else if(st==='confirm'){b('أيوه، ابعت على واتساب',send,1);b('أعدّل',()=>{st='edit';say(['edit'],T.edit)})}
 else if(st==='edit'){b('أزوّد صنف',()=>{st='items';q_(['go'],T.go)});[['العنوان','addr'],['الاسم','name'],['الرقم','phone']].forEach(([t,f])=>{if(f!=='addr'||mode==='delivery')b(t,()=>{info[f]='';checkout()})});b('خلاص، كمّل',checkout,1)}
 else if(st==='items'&&cart.length)b('خلاص، كمّل الطلب',checkout,1);
 $('vCh').innerHTML=c.map((x,i)=>`<button type="button" data-n="${i}" class="${x.go?'go':''}">${x.t}</button>`).join('');
 $('vCh').onclick=e=>{const x=e.target.closest('[data-n]');if(x)c[+x.dataset.n].f()};
 const {t,day}=totals(),dl=hist.mode&&mode==='delivery'?DELIV:0;$('vLs').hidden=!cart.length;
 $('vLs').innerHTML=(st==='confirm'?`<li><span>${esc(info.name)} • <span dir="ltr">${esc(info.phone)}</span>${mode==='delivery'?'<br>'+esc(info.addr):'<br>استلام من المطعم'}${live().length?'<br>'+esc(live().join('، ')):''}</span></li>`:'')+cart.map((x,j)=>`<li><button type="button" data-j="${j}" aria-label="شيل ${esc(x.name)}">✕</button><span>${x.qty} × ${esc(full_(x.id.split('|')[0],x.name))}${x.opt?` (${esc(x.opt)})`:''}</span><b>${x.price!=null?x.price*x.qty+' ج':'بسعر اليوم'}</b></li>`).join('')+(dl?`<li><span>التوصيل</span><b>${dl} ج</b></li>`:'')+`<li><span>الإجمالي</span><b>${t+dl} ج${day?' + بسعر اليوم':''}</b></li>`;
 $('vLs').onclick=e=>{const x=e.target.closest('[data-j]');if(!x)return;cart.splice(+x.dataset.j,1);saved();if(!cart.length&&['mode','addr','name','phone','confirm'].includes(st))checkout();else if(st==='confirm')checkout();else draw()};
 $('vT').placeholder=st==='phone'?'اكتب رقمك 01…':st==='name'?'اكتب اسمك':st==='addr'?'اكتب العنوان':'أو اكتب هنا';$('vT').inputMode=st==='phone'?'tel':'text'}
$('vMic').onclick=()=>{unlock();if(rec){run++;stopRec();ui('');return}run++;au.pause();misses=0;listen()};
$('vF').onsubmit=e=>{e.preventDefault();const t=$('vT').value;$('vT').value='';stopRec();misses=0;hear(t)};
// ===== المكالمة: رقم ← رنّة ← كلام =====
// الموقع من غير سيرفر: السجل كتابة وبيتبعت مع الأوردر
let log=[],t0=0,tick=0,gate=0,ac=null;
const note_=(w,t)=>{if(t0)log.push({w,t})};
const mmss=()=>{const x=Math.floor((Date.now()-t0)/1000);return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
function hang(){gate++;clearInterval(tick);t0=0;if(ac){ac.close().catch(()=>{});ac=null}}
window.callLog=()=>log.filter(x=>x.w==='الزبون').map(x=>'- '+x.t).join('\n').slice(0,700);
function tone(){try{ac=new (window.AudioContext||window.webkitAudioContext)();[0,1.7].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+d;o.frequency.value=425;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.12,n+.03);g.gain.setValueAtTime(.12,n+.95);g.gain.linearRampToValueAtTime(0,n+1);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+1)})}catch(e){}}
const AV='<img class="v-av" src="assets/img/logo-hero.webp" alt="">',PH='<svg class="ico" aria-hidden="true"><use href="#i-phone"/></svg>';
function open_(){hang();run++;stopRec();log=[];$('vLive').hidden=true;$('vG').hidden=false;$('vEnd').textContent='إلغاء';$('vTm').className='';$('vTm').textContent='اطلب بمكالمة من الموقع';openOv('vOv');VoiceChars.load();askNum()}
function askNum(){
 $('vG').innerHTML=`${AV}<h3>كلّم عمو لطفي</h3><p>اكتب رقم موبايلك عشان ندخّلك المكالمة. الرقم بيتبعت مع طلبك بس.</p><form><input id="vNum" type="tel" autocomplete="tel" placeholder="01xxxxxxxxx" aria-label="رقم موبايلك"><button class="v-call">${PH}اتصل</button></form><p><small>المكالمة بتتسجل كتابة، والسجل بيوصل للمطعم مع طلبك. اللي بترد عليك مساعدة ذكاء اصطناعي.</small></p>`;
 $('vNum').value=info.phone||'';$('vNum').oninput=()=>$('vNum').classList.remove('bad');
 $('vG').querySelector('form').onsubmit=e=>{e.preventDefault();const p=P.phone($('vNum').value);if(!p.ok){$('vNum').classList.add('bad');$('vNum').focus();toast('اكتب رقم موبايل صح، 11 رقم');return}
  unlock();info.phone=p.d;keep();dial()}}
function dial(){
 const g=++gate;document.activeElement&&document.activeElement.blur();
 $('vG').innerHTML=`<img class="v-av ring" src="assets/img/logo-hero.webp" alt=""><h3>عمو لطفي</h3><p role="status">بيرن…</p>`;$('vEnd').textContent='اقفل';tone();
 manReady.then(()=>['rec','hello'].forEach(id=>has(id)&&clip(id)));
 setTimeout(()=>{if(g===gate)call()},3000)}
function call(){
 st='items';lastId='';pre=offer=lastQ=null;fast=0;pend=[];added=[];cur=null;hist={};misses=0;digits='';$('vYou').textContent='';
 $('vG').hidden=true;$('vG').innerHTML='';$('vLive').hidden=false;log=[];t0=Date.now();
 const f=()=>{$('vTm').textContent=mmss()+' • بتتسجل كتابة'};$('vTm').className='v-rec';f();clearInterval(tick);tick=setInterval(f,1000);
 Object.keys(T).forEach(id=>manReady.then(()=>has(id)&&clip(id)));say(['rec','hello'],T.rec+' '+T.hello)}
$('vFab').onclick=open_;
// في أول الصفحة الزرار جوه صف الأزرار، والعايم يظهر بعد ما الزبون ينزل عشان مايغطيش حاجة
const cta=document.querySelectorAll('.hero .ctas');if(cta.length){const l=cta[cta.length-1];l.insertAdjacentHTML('afterend','<div class="ctas" id="vHeroW" style="margin-top:12px"><button class="btn v-hero" id="vHero"><svg class="ico"><use href="#i-phone"/></svg>كلّم عمو لطفي واطلب بصوتك</button></div>');$('vHero').onclick=open_;$('vFab').classList.add('off');new IntersectionObserver(es=>{$('vFab').classList.toggle('off',es.at(-1).isIntersecting)}).observe(document.querySelector('.hero'))}
window.voiceOrder=open_;
// الملاحظات تفضل ظاهرة حتى لو الزبون كمّل من السلة العادية
const rc=renderCart;renderCart=function(){rc();const f=$('fNote'),l=live();if(f&&!f.value&&l.length)f.value=l.join(' - ')};
// كل الجمل اللي ممكن تتقال، عشان التسجيل مايبقاش ناقص حاجة
const U=['','واحد','اتنين','تلاتة','أربعة','خمسة','ستة','سبعة','تمانية','تسعة','عشرة','حداشر','اتناشر','تلتاشر','أربعتاشر','خمستاشر','ستاشر','سبعتاشر','تمنتاشر','تسعتاشر'],TN=['','','عشرين','تلاتين','أربعين','خمسين','ستين','سبعين','تمانين','تسعين'],HN=['','مية','ميتين','تلتمية','ربعمية','خمسمية','ستمية','سبعمية','تمنمية','تسعمية'],KN=['','ألف','ألفين'],n99=n=>n<20?U[n]:(n%10?U[n%10]+' و':'')+TN[n/10|0];
function lines(){const c={...T},i={},z={};
 for(let q=2;q<=10;q++)c['q'+q]=U[q];
 for(let n=1;n<100;n++)c['m'+n]=(n===1?'جنيه واحد':n===2?'اتنين جنيه':n99(n)+' جنيه');
 for(let h=1;h<10;h++){c['h'+h]=HN[h]+' و';c['H'+h]=(h===2?'ميتين':HN[h])+' جنيه'}
 for(let k=1;k<3;k++){c['k'+k]=KN[k]+' و';c['K'+k]=KN[k]+' جنيه'}
 let n=0;P.ITEMS.forEach(x=>{const id=`i_${x.k}_${x.i}`;c[id]=full_(x.k,x.name).replace(/ \+ /g,' و');i[x.k+'|'+x.name]=id;x.opts.forEach(o=>{if(o.l&&!z[o.l]){z[o.l]='z'+n;c['z'+n++]=x.k==='scale'?KG(o.l):o.l}})});
 return {c,i,z}}
window._voice={call:()=>{open_();call()},log:()=>log,hear:t=>hear(t),state:()=>st,lines,notes:()=>live()};
})();
