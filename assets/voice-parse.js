// فهم الطلب المنطوق بالعامية: نص -> أصناف من المنيو. من غير أي سيرفر.
// VoiceParse(S, X, D) بيرجع الدوال، وبيشتغل في المتصفح وفي node للاختبار.
function VoiceParse(S,X,D){
const norm=t=>String(t).toLowerCase().replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[\u064b-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\u0621-\u064a0-9a-z]+/g,' ').trim();
const ALIAS={ساندوتش:'سندوتش',سندويتش:'سندوتش',ساندويتش:'سندوتش',ساندويش:'سندوتش',سندوتشات:'سندوتش',ساندوتشات:'سندوتش',سندويتشات:'سندوتش',ساندويتشات:'سندوتش',رغيف:'سندوتش',ارغفه:'سندوتش',كريبات:'كريب',كريبايه:'كريب',كرب:'كريب',كريم:'كريب',وجبات:'وجبه',رز:'ارز',الرز:'ارز',الارز:'ارز',معكرونه:'مكرونه',مكرونا:'مكرونه',مقرونه:'مكرونه',هواوشي:'حواوشي',حواوشيه:'حواوشي',حواشي:'حواوشي',ورق:'ورقه',باكيت:'باكت',باكيته:'باكت',
 كبد:'كبده',كبدا:'كبده',سدق:'سجق',سوجق:'سجق',كفتا:'كفته',كفتايه:'كفته',زينجر:'زنجر',زنجار:'زنجر',ستربس:'استربس',ستريبس:'استربس',استريبس:'استربس',شاورمه:'شاورما',شورما:'شاورما',بانيا:'بانيه',بنيه:'بانيه',بانه:'بانيه',باني:'بانيه',فرخه:'فراخ',دجاج:'فراخ',تشكن:'تشيكن',شيكن:'تشيكن',كوردون:'كوردن',بلوو:'بلو',شوكولاته:'شيكولاته',شكولاته:'شيكولاته',شيكولاتا:'شيكولاته',موزاريلا:'موتزاريلا',موتزريلا:'موتزاريلا',موزريلا:'موتزاريلا',شيدار:'شيدر',جبن:'جبنه',جبنا:'جبنه',مكس:'ميكس',مشكله:'مشكل',مشاوي:'مشوي',مشويه:'مشوي',همبورجر:'برجر',هامبرجر:'برجر',بورجر:'برجر',برغر:'برجر',طحينيه:'طحينه',بتنجان:'باذنجان',بدنجان:'باذنجان',جنبري:'جمبري',جمبرى:'جمبري',فينوو:'فينو',فينه:'فينو',فرنسي:'فرنساوي',فرنساويه:'فرنساوي',دبل:'دوبل',دابل:'دوبل',ضبل:'دوبل',متوسط:'وسط',متوسطه:'وسط',كبيره:'كبير',صغيره:'صغير',لارج:'كبير',سمول:'صغير',عاديه:'عادي',مخصوصه:'مخصوص',ثمن:'تمن',نصف:'نص',كيلوو:'كيلو',سيفود:'سي',بطاطا:'بطاطس',اسكندرانى:'اسكندراني',باربكيو:'باربيكيو'};
const NUM={واحد:1,واحده:1,اتنين:2,اثنين:2,تنين:2,اتنان:2,تلاته:3,ثلاثه:3,تلات:3,ثلاث:3,تلت:3,اربعه:4,اربع:4,خمسه:5,خمس:5,سته:6,ست:6,سبعه:7,سبع:7,تمانيه:8,ثمانيه:8,تمن:8,تمان:8,تسعه:9,تسع:9,عشره:10,عشر:10,حداشر:11,اتناشر:12,خمستاشر:15,عشرين:20};
const DUAL={سندوتشين:'سندوتش',ساندوتشين:'سندوتش',رغيفين:'سندوتش',كريبين:'كريب',وجبتين:'وجبه',ورقتين:'ورقه',حواوشيين:'حواوشي',باكتين:'باكت',طبقين:null,عيشين:'عيش'};
// كلمة النوع -> الأقسام اللي تتدور فيها
const CAT={سندوتش:['sand','fried','amix','sweet'],كريب:['crepe','cmix','sweet'],مكرونه:['pasta'],ارز:['rice'],وجبه:['meals'],حواوشي:['hawa'],ورقه:['wara'],باكت:['fries'],ميزان:['scale'],سلطه:['salad'],سلطات:['salad']};
const PRI=['sand','hawa','fries','salad','wara','cmix','sweet','crepe','amix','fried','meals','pasta','rice','scale'];
const SKIP=new Set('عايز عاوز عايزه عاوزه هات هاتلي هتلي اديني ابعت ابعتلي ممكن لو سمحت من فضلك يا عم عمو باشا معلم انا نفسي في ومعاه معاهم معاه كمان برضه مع علي على كده بس و او ايوه اه حاجه حجم صنف طلب اوردر جنيه تاني خليه خليها خليهم يكون تكون يبقي تبقي بتاع اللي ده دي طيب تمام ماشي اهلا سلام عليكم السلام عندك عندكم فيه هو هي لي ليا نوع عيش'.split(' '));
const canon=w=>ALIAS[w]||w;
// حاجات الناس بتطلبها ومش عندنا: نقولها للزبون بدل ما تضيع في صمت
const OFF={بيبسي:'بيبسي',كولا:'كولا',كوكاكولا:'كولا',سفن:'سفن أب',ميرندا:'ميرندا',سبرايت:'سبرايت',عصير:'عصير',مياه:'مياه',ميه:'مياه',شاي:'شاي',قهوه:'قهوة',كباب:'كباب',طرب:'طرب',بيتزا:'بيتزا',بشاميل:'بشاميل',نجرسكو:'نجرسكو',محشي:'محشي',ملوخيه:'ملوخية',كشري:'كشري',فول:'فول',طعميه:'طعمية',فلافل:'طعمية',لحمه:'لحمة',لبن:'رز بلبن',بلبن:'رز بلبن',نوتيلا:'نوتيلا',لوتس:'لوتس',شوربه:'شوربة',حمام:'حمام',ريش:'ريش',فطير:'فطير',تونه:'تونة'};
const COND=new Set('شطه طحينه مايونيز كاتشب كتشب بصل سلطه مخلل خس طماطم بقدونس توم تومه توميه جرجير ليمون لمون صوص رانش باربيكيو فلفل ملح خيار كول سلو مستارده مسطرده جبنه موتزاريلا شيدر زيتون بهارات حار حراق دقه خضره زيت زبده'.split(' '));
const cond=w=>COND.has(canon(w.replace(/^(بال|ال)/,'')));
const nice=w=>w.replace(/^ال(?=..)/,'').replace(/ه$/,'ة');
const words=t=>norm(t).split(' ').filter(Boolean).map(canon);
// الكتالوج: كل صنف بكل حجم
const ITEMS=[];const VOC=new Set();
const CATW=new Set(Object.keys(CAT));
for(const k of Object.keys(S))S[k].rows.forEach((r,i)=>{
 const [name,p,,,single]=r;const nm=[...new Set(words(name))].filter(w=>w.length>1&&!CATW.has(w)&&w!=='ال');
 let os;if(p===D)os=[{l:'',price:null}];else if(single||!S[k].cols.length)os=[{l:'',price:+p[0]}];
 else os=p.map((v,j)=>v===X||v==null||v===''||!S[k].cols[j]?null:{l:S[k].cols[j],price:+v}).filter(Boolean);
 os.forEach(o=>{o.w=words(o.l);o.w.forEach(w=>VOC.add(w))});nm.forEach(w=>VOC.add(w));
 ITEMS.push({k,i,name,w:nm,opts:os});
});
const lev1=(a,b)=>{if(Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)};
const SOFT=new Set(['عمو','لطفي','باشا','بالزبده','البلدي']);
const isV=w=>VOC.has(w)||CATW.has(w);
function look(w){
 w=canon(w);if(isV(w))return w;
 const noAl=w.replace(/^(بال|لل|ال|ب|ل)(?=..)/,'');const a=canon(noAl);if(a!==w&&isV(a))return a;
 return null}
function fuzzy(w){if(w.length<4||SKIP.has(w))return null;for(const v of VOC)if(v.length>=4&&lev1(w,v))return v;for(const v of CATW)if(v.length>=4&&lev1(w,v))return v;return null}
function tokens(text){
 const out=[];const raw=norm(text).split(' ').filter(Boolean);
 raw.forEach((r,n)=>{
  let and=false,w=r;const cls=x=>{
   if(/^\d+$/.test(x))return +x>0&&+x<=50?{q:+x}:null;
   if(x in DUAL)return DUAL[x]?{q:2,c:DUAL[x]}:{q:2};
   const nx=(raw[n+1]||'').replace(/^ال/,'');
   if((x==='تمن'||x==='ثمن')&&(nx==='كيلو'||out.scale))return {z:'تمن'};
   if(x in NUM)return {q:NUM[x]};
   if(['نص','نصف','ربع'].includes(x))return {z:canon(x)};
   if(x==='كيلو')return {z:'كيلو'};
   const v=look(x);if(v)return CATW.has(v)?{c:v}:{w:v};
   const of=x.replace(/^ال/,'');if(of in OFF)return {off:OFF[of]};return null};
  let t=cls(w);
  if(!t&&w[0]==='و'&&w.length>2){t=cls(w.slice(1));if(t)and=true}
  if(w==='عيش'&&['فينو','بلدي','فرنساوي'].includes(canon(raw[n+1]||'')))return;
  if(!t&&w!=='عيش'&&SKIP.has(w))return;
  if(!t){let v=fuzzy(w);if(!v&&w[0]==='و'){v=fuzzy(w.slice(1));and=!!v}if(!v)v=fuzzy(w.replace(/^ال/,''));if(v)t=CATW.has(v)?{c:v}:{w:v}}
  if(t)out.push({...t,and});else if(w==='و')out.push({sep:1});
 });
 return out}
const inCat=(c,it)=>!c||(CAT[c]||[]).includes(it.k)&&!(c==='كريب'&&it.k==='sweet'&&!/كريب/.test(it.name))&&!(c==='سندوتش'&&it.k==='sweet'&&/كريب/.test(it.name));
// أحسن أصناف لمجموعة كلمات
function match(c,ws){
 if(!ws.length&&!c)return [];
 let best=-99,res=[];
 for(const it of ITEMS){if(!inCat(c,it))continue;
  const hit=ws.filter(w=>it.w.includes(w));const rest=ws.filter(w=>!it.w.includes(w));
  let o=null,oh=0;for(const x of it.opts){const h=rest.filter(w=>x.w.includes(w)).length;const s=h*2-x.w.length*.1;if(h&&s>oh){oh=s;o=x}}
  const un=rest.filter(w=>!(o&&o.w.includes(w))).length;
  if(!hit.length)continue;
  const sc=hit.length*10+(o?rest.filter(w=>o.w.includes(w)).length*6:0)-un*9-it.w.filter(w=>!hit.includes(w)&&!SOFT.has(w)).length*2;
  if(sc>best+.01){best=sc;res=[{it,o,un}]}else if(Math.abs(sc-best)<.01)res.push({it,o,un});
 }
 return res}
const fits=(c,ws,and)=>match(c,ws).some(r=>r.un===0&&!(and&&!c&&r.it.k==='cmix'));
const Z=new Set(['تمن','ربع','نص','كيلو']);
const optIn=(c,w)=>ITEMS.some(it=>inCat(c,it)&&it.opts.some(o=>o.w.includes(w)));
function segment(tk,off=[]){
 const segs=[];let s=null;
 const push=()=>{if(s&&(s.ws.length||s.c))segs.push(s);s=null};
 const start=()=>{s={q:null,c:null,ws:[]}};
 for(let n=0;n<tk.length;n++){const t=tk[n];
  if(t.sep){if(s)s.sep=1;continue}
  if(t.off){off.push(t.off);if(s&&(!s.c||s.c==='ميزان')&&!s.ws.some(w=>!Z.has(w)))s=null;else push();continue}
  if(t.q){if(s&&(s.ws.length||s.c)){
     // "كبدة اتنين" : العدد بعد الصنف لو مفيش صنف جاي بعده
     const nx=tk[n+1];if(s.q==null&&!t.and&&!t.c&&(!nx||nx.and||nx.q||nx.sep)){s.q=t.q;continue}
     push()}
   if(!s)start();s.q=t.q;if(t.c)s.c=t.c;continue}
  if(t.z){if(s&&s.ws.length&&(t.and||s.c==='ميزان'&&s.ws.some(w=>['تمن','ربع','نص','كيلو'].includes(w))&&t.z!=='كيلو'))push();
   if(!s)start();if(t.z==='كيلو'&&s.ws.some(w=>['تمن','ربع','نص'].includes(w)))continue;s.c='ميزان';s.ws.push(t.z);continue}
  if(t.c){if(s&&(s.c||s.ws.length))push();if(!s)start();s.c=t.c;continue}
  if(!s)start();
  if(s.bad&&!t.and&&!s.sep)continue; // بقية اسم صنف مش موجود في النوع ده
  if(s.c&&!s.ws.some(w=>!Z.has(w))&&!fits(s.c,[t.w])){
   if(t.and||s.sep){push();start();s.ws=[t.w];continue}
   if(optIn(s.c,t.w))s.ws=[...s.ws,t.w];else s.bad=1;
   continue}
  const joined=[...new Set([...s.ws,t.w])];
  const ok=fits(s.c,joined,t.and||s.sep);
  if(s.ws.length&&!ok){{
     const pc=s.c;const optOnly=!ITEMS.some(it=>it.w.includes(t.w));
     if(!optOnly||t.and){push();start();s.inh=pc;s.ws=[t.w];continue}
   }}
  s.sep=0;s.ws=joined;
 }
 push();return segs}
function resolve(seg){
 let c=seg.c,r=match(c,seg.ws);
 if(!c&&seg.inh){const h=match(seg.inh,seg.ws);if(h.length&&h.some(x=>x.un===0)){r=h;c=seg.inh}}
 const q=seg.q||1;
 if(c&&!r.length||c&&seg.bad)return {q,ask:'item',cat:c,ws:seg.ws};
 if(!r.length)return null;
 // كلمة لوحدها من غير نوع: لو في السندوتشات يبقى سندوتش، غير كده نسأل
 if(!c&&seg.ws.length){const sd=ITEMS.filter(it=>it.k==='sand'&&seg.ws.every(w=>it.w.includes(w)||it.opts.some(o=>o.w.includes(w)))&&seg.ws.some(w=>it.w.includes(w)));
  if(sd.length){c='سندوتش';r=match(c,seg.ws).filter(x=>x.it.k==='sand')}}
 if(!c){const full=r.filter(x=>x.un===0);const pool=full.length?full:r;
  const all=ITEMS.filter(it=>it.w.length&&seg.ws.every(w=>it.w.includes(w)||it.opts.some(o=>o.w.includes(w)))&&it.w.every(w=>seg.ws.includes(w)));
  const ks=[...new Set(all.map(x=>x.k))];
  if(ks.includes('sand')||pool.length===1&&ks.length<=1)r=[pool.sort((a,b)=>PRI.indexOf(a.it.k)-PRI.indexOf(b.it.k))[0]];
  else if(ks.length===1)r=pool.filter(x=>x.it.k===ks[0]);
  else if(ks.length>1)return {q,ask:'cat',ch:ks.sort((a,b)=>PRI.indexOf(a)-PRI.indexOf(b)).map(k=>{const it=all.find(a=>a.k===k);return {k,i:it.i,name:it.name}}),ws:seg.ws};
 }
 if(r.length>1){r=r.slice().sort((a,b)=>PRI.indexOf(a.it.k)-PRI.indexOf(b.it.k));
  const ks=new Set(r.map(x=>x.it.k+x.it.i));
  if(ks.size>1&&!(c==='سندوتش'&&r[0].it.k==='sand'&&r.filter(x=>x.it.k==='sand').length===1))return {q,ask:'cat',ch:r.slice(0,5).map(x=>({k:x.it.k,i:x.it.i,name:x.it.name})),ws:seg.ws}}
 return finish(r[0].it,r[0].o,q)}
function finish(it,o,q){if(!o&&it.opts.length===1)o=it.opts[0];return o?{q,k:it.k,i:it.i,name:it.name,o:{l:o.l,price:o.price}}:{q,k:it.k,i:it.i,name:it.name,ask:'size',opts:it.opts.map(x=>({l:x.l,price:x.price}))}}
const MORE=['زياده','زود','كتر'];
// «من غير شطة ولا بصل» -> ملاحظة على آخر صنف اتقال قبلها. «زود واحد كبدة» -> طلب عادي.
function parse(text){
 const w=norm(text).replace(/من غير/g,'منغير').split(' ').filter(Boolean),keep=[],notes=[];
 for(let n=0;n<w.length;n++){
  const neg=['منغير','بدون','بلاش'].includes(w[n]),more=MORE.includes(w[n]);
  if((neg||more)&&w[n+1]){
   const l=[];let m=n+1;
   if(neg&&w[n]!=='بلاش'?!/^\d+$/.test(w[m]):cond(w[m])){l.push(w[m++]);
    for(;m<w.length;m++){let x=w[m];if(x==='و'||x==='ولا'){if(w[m+1]&&cond(w[m+1])){l.push(w[++m]);continue}break}
     if(x[0]==='و'&&cond(x.slice(1))){l.push(x.slice(1));continue}break}
    const before=segment(tokens(keep.join(' '))).map(resolve).filter(Boolean).pop();
    notes.push({t:(neg?'من غير ':'زيادة ')+l.map(nice).join(' و'),k:before&&before.k,i:before&&before.i,name:before&&(before.name||before.cat)||''});
    n=m-1;continue}
   if(more)continue}
  else if(more){const p=w[n-1];if(p&&cond(p)&&keep.length>1){keep.pop();const b=segment(tokens(keep.join(' '))).map(resolve).filter(Boolean).pop();notes.push({t:'زيادة '+nice(p),k:b&&b.k,i:b&&b.i,name:b&&(b.name||b.cat)||''})}continue}
  keep.push(w[n]==='منغير'?'':w[n])}
 const off=[],items=segment(tokens(keep.join(' ')),off).map(resolve).filter(Boolean);
 return {items,notes,off:[...new Set(off)]}}
// أسئلة وأوامر على الطلب
const Q=[['cancel',/ (الغي|الغيلي|كنسل|امسح|احذف|شيل) (كل |ال)?(الطلب|الاوردر|اوردر|طلب|حاجه|السله|كله) /],['fee',/ (التوصيل|الدليفري|دليفري|توصيل) .*(بكام|كام) | (بكام|كام) .*(التوصيل|الدليفري) /],['total',/ (الحساب|حسابي|الاجمالي|المجموع|كله|عليا|الطلب|الاوردر) .*(كام|بكام) | (كام|بكام) .*(الحساب|حسابي|الاجمالي|كله|الطلب) | (الاجمالي|الحساب) /],['where',/ (فين|مكانكم|مكانكو|عنوانكم|عنوانكو|العنوان بتاعكم) /],['hours',/ (بتقفل\S*|بتفتح\S*|فاتحين|شغالين|مواعيد\S*|مواعيدكم) /],['menu',/ (المنيو|منيو|عندكم ايه|عندكو ايه|عندك ايه|ايه اللي عندك\S*|فيه ايه|ايه الموجود|ترشحلي|تنصحني|تنصحيني|احسن حاجه) /],['list',/ (طلبت ايه|طلبي ايه|راجع\S* الطلب|قولي الطلب|اقري الطلب) /]];
function ask(text){const t=' '+norm(text)+' ';for(const [k,re] of Q)if(re.test(t))return k;return / (بكام|سعر\S*|تمنه|تمنها) | كام $/.test(t)?'price':null}
// «خليهم تلاتة» / «خلي الكبدة اتنين» / «كمان واحد» / «لا مش كبدة، سجق»
function change(text){const t=norm(text);let m;
 if(m=t.match(/^(?:لا |لاء )?(خليهم|خليها|خليه|خلي|خليلي|خليني)\s+(.+)$/)){const n=tokens(m[2]).filter(x=>x.q).map(x=>x.q)[0];if(n){const it=tokens(m[2]).some(x=>x.w||x.c)?parse(m[2]).items[0]:null;return {op:'set',n,it}}}
 if(m=t.match(/^(?:و|عايز |عاوز |هات |زود )?(?:كمان|زيه|زيها|زيهم)\s*(\S+)?(?: زيه| زيها| كمان)?$/)){const n=m[1]?tokens(m[1]):[{q:1}];if(n.length===1&&n[0].q&&!n[0].c)return {op:'inc',n:n[0].q}}
 if(m=t.match(/(?:^| )مش (?:عايز |عاوز )?(\S+)(?: (.+))?$/)){const a=parse(m[1]).items[0],b=m[2]?parse(m[2].replace(/^(عايز|عاوز|لا|انا|خليها|خليه)\s+/,'')).items:[];if(a)return {op:'swap',a,b}}
 return null}
// رد على سؤال الحجم
function size(text,opts){const ws=tokens(text).map(t=>t.w||t.z||(t.c)).filter(Boolean);let b=null,bs=0;
 for(const o of opts){const ow=words(o.l);const h=ow.filter(w=>ws.includes(w)).length;const s=h*2-ow.length*.1;if(h&&s>bs){bs=s;b=o}}return b}
function choose(text,ch,ws0){const p=tokens(text);const cs=p.filter(t=>t.c).map(t=>t.c),ws=p.filter(t=>t.w).map(t=>t.w);let b=null,bs=0;
 for(const x of ch){const it=ITEMS.find(a=>a.k===x.k&&a.i===x.i);let s=0;if(cs.some(c=>c==='سندوتش'?['sand','fried','amix'].includes(x.k):inCat(c,it)))s+=10;s+=ws.filter(w=>it.w.includes(w)).length;if(ws.length&&it.w.every(w=>ws.includes(w)))s+=2;if(s>bs){bs=s;b=x}}
 return b&&pickItem(b.k,b.i,text+' '+(ws0||[]).join(' '))}
function pickItem(k,i,text,q){const it=ITEMS.find(a=>a.k===k&&a.i===i);return finish(it,size(text||'',it.opts),q||1)}
const has=(t,re)=>re.test(' '+norm(t)+' ');
const YES=/ (ايوه|ايوا|اه|اها|نعم|تمام|ماشي|صح|مظبوط|اكيد|ابعت|ابعته|ابعتها|موافق|اوكي|اوك|ok|يلا|توكل|كده تمام) /;
const NO=/ (لا|لاء|لأ|مش|غلط|استني|لسه|عدل|غير) /;
const DONE=/ (لا|لاء|لا شكرا|خلاص|بس كده|بس|كفايه|كده تمام|كده خلاص|شكرا|تمام|مفيش|ولا حاجه|سلامتك) /;
const REM=/ (شيل|شيلي|الغي|امسح|احذف|بلاش|نشيل) /;
const PICKUP=/ (استلام|استلم|هستلم|هاخده|هاخدها|هاجي|هعدي|جاي|من المحل|من المطعم|تيك اواي|تيك|بنفسي) /,DELIV=/ (توصيل|دليفري|دلفري|دليفرى|وصل|وصله|وصلهولي|توصلوه|البيت|ابعتوه|ابعتهولي|هوم) /;
const DG={زيرو:'0',صفر:'0',سفر:'0',واحد:'1',اتنين:'2',اثنين:'2',تلاته:'3',ثلاثه:'3',اربعه:'4',خمسه:'5',سته:'6',سبعه:'7',تمانيه:'8',ثمانيه:'8',تسعه:'9',عشره:'10',حداشر:'11',اتناشر:'12',خمستاشر:'15'};
const TENS={عشرين:'2',تلاتين:'3',ثلاثين:'3',اربعين:'4',خمسين:'5',ستين:'6',سبعين:'7',تمانين:'8',ثمانين:'8',تسعين:'9'};
function phone(text){let d='';norm(text).replace(/(\S+) و ?(\S+)/g,(m,a,b)=>a in DG&&DG[a].length===1&&b in TENS?TENS[b]+DG[a]:m).split(' ').map(w=>w in TENS?TENS[w]+'0':w).forEach(w=>{const x=w.replace(/^و(?=.{3})/,'');if(/^\d+$/.test(w))d+=w;else if(w in DG)d+=DG[w];else if(x in DG)d+=DG[x]});d=d.replace(/^(00)?20(?=1)/,'0');if(/^1[0125]\d{8}$/.test(d))d='0'+d;return{ok:/^01[0125]\d{8}$/.test(d),d}}
function person(text){return String(text).replace(/[.,،؟?!]/g,' ').replace(/^\s*(أنا|انا|اسمي|إسمي|الاسم|باسم|معاك|اكتب|على اسم)\s+/,'').replace(/^\s*(اسمي|إسمي)\s+/,'').replace(/\s+/g,' ').trim().slice(0,40)}
return {norm,parse,ask,change,blank:t=>norm(t).split(' ').every(w=>SKIP.has(w)||/^(اطلب|اكل|جعان|ازيك|صباح|مساء|الخير|هاي|الو)$/.test(w)),size,choose,pickItem,phone,person,yes:t=>has(t,YES),no:t=>has(t,NO),done:t=>has(t,DONE),list:c=>ITEMS.filter(it=>inCat(c,it)),remove:t=>has(t,REM),mode:t=>has(t,PICKUP)?'pickup':has(t,DELIV)?'delivery':null,ITEMS}}
if(typeof module!=='undefined')module.exports=VoiceParse;
