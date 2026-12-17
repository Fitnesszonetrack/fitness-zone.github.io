/* ===== الحالة والحفظ ===== */
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>iso(new Date()),nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
let S={},D={},mode='load',V={view:'today',date:today(),food:'day',move:'day',libG:'',kind:'week',anchor:today(),rep:'perf'},W=null,step=0,store=null;
const num=v=>{const s=String(v??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫,]/g,'.').trim();const n=parseFloat(s);return isFinite(n)?n:null};
const N=(x,d=0)=>{if(x==null||!isFinite(x))return'—';const s=Number(x).toLocaleString(S.ui?.ar?'ar-BH-u-nu-arab':'en-US',{minimumFractionDigits:0,maximumFractionDigits:d});return s.replace(/^[\u200e\u061c]*-/,'\u200e-')};
const dig=s=>S.ui?.ar?String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]):String(s);
const fd=(d,o={weekday:'long',day:'numeric',month:'long'})=>new Intl.DateTimeFormat('ar-BH-u-ca-gregory-nu-'+(S.ui?.ar?'arab':'latn'),o).format(toD(d));
const short=d=>fd(d,{day:'numeric',month:'short'}),DOW=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const T12=t=>{let[h,m]=t.split(':').map(Number);return dig((h%12||12)+':'+pad(m))+(h<12?' ص':' م')};
const dur=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return (h?N(h)+' س':'')+(h&&r?' ':'')+(r||!h?N(r)+' د':'')};
const I={home:'<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6"/>',food:'<path d="M3 11h18a9 9 0 01-18 0zM8 21h8M8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4"/>',move:'<path d="M3 9v6M6 6v12M18 6v12M21 9v6M6 12h12"/>',sleep:'<path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/>',prog:'<path d="M4 4v16h16M7 15l4-5 3 3 5-7"/>',plan:'<path d="M5 21V4h12l-2 4 2 4H5"/>',rep:'<path d="M7 9V3h10v6M7 18H4v-8h16v8h-3M7 14h10v7H7z"/>',set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',swap:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',check:'<path d="M5 13l4 4L19 7"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',nx:'<path d="M15 5l-7 7 7 7"/>',pv:'<path d="M9 5l7 7-7 7"/>',user:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',play:'<path d="M7 4l13 8-13 8z"/>',drop:'<path d="M12 3s7 7 7 12a7 7 0 01-14 0c0-5 7-12 7-12z"/>',scale:'<rect x="3" y="4" width="18" height="17" rx="4"/><path d="M8 10a5 5 0 018 0l-4 2z"/>',edit:'<path d="M4 20l1-4L16 5l3 3L8 19z"/>'};
const ic=n=>DUO[n]?`<svg class="i d" viewBox="0 0 24 24" aria-hidden="true">${DUO[n]}</svg>`:`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const VIEWS=[['today','اليوم','home'],['food','الغذاء','food'],['move','التمارين','move'],['sleep','النوم','sleep'],['progress','التطور','prog'],['plan','الخطة','plan'],['reports','التقارير','rep'],['prefs','الإعدادات','set']];
let tt;function toast(m){const t=$('#toast');t.textContent=isF()?femT(m):m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
const dlg=$('#dlg');function open_(t,h){$('#dt').textContent=isF()?femT(t):t;$('#db').innerHTML=fem(h);if(!dlg.open)dlg.showModal();$('#db').scrollTop=0;drawAll()}
const shut=()=>dlg.open&&dlg.close();

/* الحسابات: كل شخص {S,D}. الحساب الأول يحتفظ بأسماء المستندات القديمة */
let ALL={},pid=null,scr='splash',base='load';
const dirty=new Set(),fly=new Set(),exists=new Set();let flushing=false,ft,fails=0;
const pre=i=>i==='0'?'':'p-'+i+'-',people=()=>Object.entries(ALL).filter(([,x])=>x.S?.p);
const clean=o=>JSON.parse(JSON.stringify(o));
const monthDoc=(d,m)=>({days:Object.fromEntries(Object.entries(d).filter(([k])=>k.slice(0,7)===m).map(([k,v])=>[k.slice(8),v]))});
function sav(t){const e=$('#sav');if(e)e.textContent=t}
function lsSave(){try{localStorage.setItem('fz-v1',JSON.stringify({ALL}));sav('محفوظ في هذا المتصفح')}catch{sav('تعذر الحفظ');toast('هذا المتصفح لا يسمح بالحفظ. '+(WEB?'أوقف التصفح الخاص وحاول مجددا':'سجّل الدخول إلى Claude لتُحفظ بياناتك'))}}
function lsRead(){try{const j=JSON.parse(localStorage.getItem('fz-v1')||'null');if(j?.ALL&&Object.keys(j.ALL).length)return j.ALL;const o=JSON.parse(localStorage.getItem('mizan-v1')||'null');if(o?.S?.p)return{0:{S:o.S,D:o.D||{}}}}catch{}return null}
function save(k){ // k: 'main' أو تاريخ
  if(mode==='demo'||mode==='load'||!pid)return;
  ALL[pid]={S,D};if(mode==='local'){lsSave();return}
  dirty.add(pid+'|'+k);sav('يحفظ');clearTimeout(ft);ft=setTimeout(flush,500)}
async function flush(){
  if(flushing||!store||!dirty.size)return;flushing=true;
  while(dirty.size){const key=[...dirty][0],[i,k]=key.split('|'),x=ALL[i];dirty.delete(key);if(!x)continue;fly.add(key);
    try{if(k==='main'){await store.doc(pre(i)+'main').set(clean(x.S));exists.add(pre(i)+'main')}
      else{const m=k.slice(0,7),id=pre(i)+'m'+m;
        if(exists.has(id))await store.doc(id).update({days:{[k.slice(8)]:clean(x.D[k]||{})}});
        else{await store.doc(id).set(clean(monthDoc(x.D,m)));exists.add(id)}}
      fly.delete(key);fails=0}
    catch(e){fly.delete(key);dirty.add(key);flushing=false;sav('لم يُحفظ بعد');
      if(++fails===1)toast('لم يُحفظ آخر تغيير بعد، وسنعيد المحاولة');
      if(e?.code==='invalid_argument'&&fails>1&&!exists.size){base=mode='local';lsSave();localNote();return}
      ft=setTimeout(flush,Math.min(60000,5000*fails));return}}
  flushing=false;sav('محفوظ')}
addEventListener('visibilitychange',()=>{if(document.hidden)flush()});addEventListener('pagehide',()=>flush());
const busy=k=>dirty.has(k)||fly.has(k);
function takeSnap(q){let ch=false;const seen=new Set();
  q.docs.forEach(s=>{if(s.id==='admin'&&s.data()){ADM=clean(s.data());return}const v=s.data(),r=/^(?:p-([a-z0-9]+)-)?(main|m\d{4}-\d\d)$/.exec(s.id);if(!v||!r)return;exists.add(s.id);const i=r[1]||'0',x=ALL[i]??={S:{},D:{}};
    if(r[2]==='main'){seen.add(i);if(!busy(i+'|main')&&JSON.stringify(v)!==JSON.stringify(x.S)){x.S=clean(v);ch=true}}
    else for(const[dd,y]of Object.entries(v.days||{})){const d=r[2].slice(1)+'-'+dd;if(busy(i+'|'+d))continue;if(JSON.stringify(x.D[d])!==JSON.stringify(y)){x.D[d]=clean(y);ch=true}}});
  if(!q.metadata.fromCache)for(const i in ALL)if(!seen.has(i)&&![...dirty,...fly].some(k=>k.startsWith(i+'|'))){delete ALL[i];ch=true}
  if(mode!=='demo'&&pid&&scr==='app'){if(ALL[pid]){S=ALL[pid].S;D=ALL[pid].D}else if(S.p){scr='pick';pid=null;S={};D={}}}
  return ch}
function localNote(){if(WEB)return;const l=$('#local');l.textContent='هذا العرض لا يصل إلى سجلك في Claude، فالبيانات تُحفظ في هذا المتصفح فقط. سجّل الدخول إلى claude.ai وافتح الرابط منه لتُحفظ في حسابك.'}
/* العبارة تتقدم مع كل دخول، والتحدي يبقى ليوم كامل */
const qNow=()=>{const x=qDay();return S.mq==null?x:{...x,q:QT[S.mq*47%QT.length]}};
let moT=0,moN=null;function motto(next){S.mq=(S.mq??Math.floor(Date.now()/864e5))+1;save('main');render(true);const x=qNow(),e=$('#mot');moN=next||null;e.className='';e.innerHTML=fem(`<div class="lg">${LOGO}</div><p>أهلا <bdi data-u>${esc(first1(P().name))}</bdi></p><p class="q">${x.q}</p><p class="c">تحدي اليوم: ${dig(x.c)}</p><button class="btn a" data-a="motX">ابدأ يومك</button>`);e.hidden=false;e.querySelector('button').focus({preventScroll:true});clearTimeout(moT);moT=setTimeout(motX,8000)}
function motX(){const e=$('#mot');if(e.hidden)return;clearTimeout(moT);e.className='out';setTimeout(()=>{e.hidden=true},calm()?0:250);const n=moN;moN=null;n?.()}
const prog=v=>{$('#spb').style.width=v+'%';if(v===100){$('#spt').textContent='';$('#spx').innerHTML=''}};
const t00=Date.now();
function arrive(hot){prog(100,'جاهز');const pass=()=>{$('#splash').classList.add('out');setTimeout(()=>$('#splash').hidden=true,400);
    if(scr==='splash'){if(hot?.pid&&ALL[hot.pid]?.S?.p){pid=hot.pid;S=ALL[pid].S;D=ALL[pid].D;mode=base;scr='app'}else if(hot?.W&&hot.step){pid=hot.pid||newId();mode=base;scr='app'}else scr='pick'}
    render()};setTimeout(pass,hot?.V?0:Math.max(0,(matchMedia('(prefers-reduced-motion:reduce)').matches?500:1900)-(Date.now()-t00)))}
const newId=()=>'u'+[...crypto.getRandomValues(new Uint8Array(10))].map(b=>(b%36).toString(36)).join('');
async function boot(hot){
  if(hot?.V){V={...V,...hot.V};W=hot.W;step=hot.step||0}
  prog(30,'نتصل بسجلك');let first=true;
  const lateT=setTimeout(()=>{if(first){$('#spt').textContent='الاتصال بطيء، وما زلنا نحاول. تأكد من الإنترنت.';$('#spx').innerHTML='<button class="btn a" data-a="demo">شاهد العرض التجريبي</button>'}},10000);
  const local=()=>{clearTimeout(lateT);first=false;try{ADM=JSON.parse(localStorage.getItem('fz-adm')||'null')}catch{}base='local';if(mode!=='demo')mode='local';ALL=lsRead()||{};localNote();arrive(hot)};
  let db=null,user=null;
  try{if(globalThis.claude?.use)[db,user]=await Promise.all([claude.use('db'),claude.use('user')])}catch{}
  const id=db&&user?await user.id():null;try{ownerV=id&&user.isOwner?(await user.isOwner())!==false:true}catch{}if(!id)return local();
  try{if(await user.can('data.write')===false)return local()}catch{}
  prog(65,'نفتح الحسابات');store=db.collection('data/users/'+id);
  store.onSnapshot(q=>{
    const ch=takeSnap(q);
    if(first){if(q.metadata.fromCache&&!people().length)return;first=false;clearTimeout(lateT);base='db';if(mode!=='demo'){mode='db';arrive(hot)}return}
    if(ch&&mode==='db'&&!dlg.open&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName||'')&&!(scr==='app'&&!S.p))render(true);
  },()=>{if(first)local();else{sav('غير متصل');toast('انقطع الاتصال بالسجل. أعد فتح الصفحة قبل متابعة التسجيل')}});
}
/* ===== الشعار ===== */
/* الشعار: حروف F وZ وT على مسار واحد مائل إلى الأمام، والنقطة عدّاء يتقدم */
const FZT=['M57 17H14L9.5 47','M11.8 31.5H21','M40 17L24 47H35.5','M48.5 17L44 47'],fztP=(w,c,x='')=>FZT.map((p,i)=>`<path ${x?`class="${x}" style="--i:${i}" pathLength="100"`:''} d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`).join(''),fztL=(x='')=>`<g ${x?`class="${x}"`:''}>${FZT.map(p=>`<path d="${p}" fill="none" stroke="var(--acc)" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="4 3.4"/>`).join('')}</g>`;
const LOGO=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="var(--acc)"/>${fztP(7,'#1d1420')}${fztL()}<circle cx="56" cy="46" r="4.6" fill="var(--sea)"/></svg>`;
document.querySelectorAll('[data-logo]').forEach(e=>e.innerHTML=LOGO);
const COLS=['#008a94','#5b4bc4','#b86e00','#1c7c3c','#a3326b','#1d1420'],colOf=i=>COLS[[...Object.keys(ALL)].sort().indexOf(i)%COLS.length]||COLS[0];
const first1=n=>String(n||'').trim().split(/\s+/)[0]||'',avat=(n,i)=>`<span class="av" style="--c1:${colOf(i)}">${esc(first1(n).slice(0,1)||'؟')}</span>`;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* الشعار وهو يُرسم، لشاشة التحميل */
$('#splash .logo').innerHTML=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="17" fill="var(--acc)"/>${fztP(7,'#1d1420','zd')}${fztL('zl')}<circle class="zc" cx="56" cy="46" r="4.6" fill="var(--sea)"/></svg>`;
/* شارة البداية: الشعار وسط مضمار تدور حوله عناصر الصحة الأربعة */
const EMB=`<svg class="emb" viewBox="0 0 320 320" role="img" aria-label="شعار Fitness Zone Track تحيط به أيقونات الغذاء والتمرين والنوم والماء"><circle cx="160" cy="160" r="118" fill="none" stroke="#00000030" stroke-width="44"/><circle cx="160" cy="160" r="118" fill="none" stroke="#ffffff66" stroke-width="2" stroke-dasharray="9 8"/><circle cx="160" cy="160" r="141" fill="none" stroke="#ffffff55" stroke-width="2"/><circle cx="160" cy="160" r="95" fill="none" stroke="#ffffff55" stroke-width="2"/>${[['food',0],['move',90],['sleep',180],['drop',270]].map(([n,a])=>{const r=(a-90)*Math.PI/180,x=160+118*Math.cos(r),y=160+118*Math.sin(r);return`<g transform="translate(${x} ${y})"><circle r="29" fill="#fff"/><g transform="scale(1.45) translate(-12 -12)" fill="currentColor" style="color:var(--sea)">${DUO[n]}</g></g>`}).join('')}<g transform="translate(102 102) scale(1.8125)">${LOGO.replace(/^<svg[^>]*>|<\/svg>$/g,'')}</g></svg>`;
let anim=null;setInterval(()=>{if(!anim)return;const e=$('#mv');if(!e){anim=null;return}if(anim.on)e.classList.toggle('b')},1300);
/* ===== اختصارات ===== */
const P=()=>S.p,allFoods=()=>[...FOODS,...(S.custom||[])],foodBy=id=>allFoods().find(f=>f.id===id);
let memo={};const bust=()=>memo={};
function diag(){return memo.dg??=(()=>{const t=today(),p=P(),traj=trajectory(p),g0=diagnose(p,D,t,{k:2000,p:100,floor:1500},traj);const T=targetsFor(t,g0.now);return{...diagnose(p,D,t,T,traj),traj}})()}
function wNow(){return memo.w??=(()=>{const ws=[];Object.keys(D).sort().forEach(d=>{if(D[d]?.w&&d<=today())ws.push({d,w:D[d].w})});const r=ws.slice(-30);return r.length?trend(r).at(-1).w:P().w0})()}
const obs=()=>memo.ob??=observed(D,today());
function targetsFor(date,w){const p=P(),x=w??wNow(),calc=p.w0+Math.round(x-p.w0),o=obs();
  const dir=GOALS[p.goal].dir,at=dir&&p.target&&(dir<0?x<=p.target:x>=p.target);
  return targets(p,calc,{date,obs:o.ok?o.v:null,atGoal:at})}
const TT=date=>{const d=D[date];return d?.T&&date<today()?{...targetsFor(date),...d.T}:(memo['t'+date]??=targetsFor(date))};
const seOf=s=>({t:s.t,min:s.min,walk:s.walk||0,sm:s.sm||0,sn:s.sn||''});
const ttl=s=>s.t==='walk'&&s.sm?s.sn:WT[s.t];
function sess(date){const d=D[date],p=P();if(d?.se&&date<today())return d.se;
  const s=buildWeek(p)[toD(date).getDay()];
  if(d?.ov)return{...s,t:d.ov,min:d.ov==='lite'?15:p.mins,walk:0,ov:1};
  if(p.liteUntil&&date<=p.liteUntil&&isStr(s.t))return{...s,t:'lite',min:15};return s}
function setDay(date,fn){const d=D[date]=clean(D[date]||{});fn(d);
  if(!d.T||date===today()){bust();const t=targetsFor(date);d.T={k:t.k,p:t.p,c:t.c,f:t.f,water:t.water};const s=sess(date);d.se=seOf(s)}
  bust();save(date)}
const score=date=>{const d=D[date]||{};return dayScore(d,TT(date),sess(date),P())};
function mealPlan(date){const p=P(),k='mp'+date;return memo[k]??=buildDay(p,TT(date),allFoods(),date+'|'+(S.seed?.[date]||0),S.picks?.[date]||{})}
const portion=(f,g)=>f.u?`${g/f.ug===.5?'نصف':g===f.ug?'':N(g/f.ug,1)} ${f.u} (${N(g)} غ)`:`${N(g)} غ`;
const aMin=d=>sum((d?.act||[]).map(a=>a.min))+(d?.wo?.done?(d.wo.min||0):0);
const aerMin=d=>sum((d?.act||[]).map(a=>/^res/.test(a.id)?0:a.v?a.min*2:a.min))+(d?.wo?.done&&!isStr(d.se?.t||'')?(d.se?.t==='int'?d.wo.min*2:d.wo.min):0);
const slp=d=>d?.sl?.bed&&d.sl.wake?span(d.sl.bed,d.sl.wake):0;
const kOut=(d,w)=>sum((d?.act||[]).map(a=>a.k||0))+(d?.wo?.done?(d.wo.k||0):0);
