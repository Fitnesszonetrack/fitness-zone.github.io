/* ===== مشغل التمرين ===== */
let PL=null,AC=null,WL=null;
const mmss=s=>{s=Math.max(0,Math.round(s));return dig(Math.floor(s/60)+':'+pad(s%60))};
function beep(f=880,d=.16){if(PL?.mute||!AC)return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.frequency.value=f;o.connect(g);g.connect(AC.destination);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.start(t);o.stop(t+d)}catch{}}
const wo=dt=>D[dt]?.wo||{},exN=(dt,id)=>wo(dt).ex?.[id]||0,exF=(dt,x)=>(wo(dt).fx||[]).includes(x.ex.id)||exN(dt,x.ex.id)>=x.sets;
const lastSet=(id,i,dt)=>{for(const d of Object.keys(D).sort().reverse()){if(d>dt)continue;const s=D[d]?.wo?.sets?.[id];if(!s)continue;if(d===dt&&!s[i]?.[1]&&!s[i-1])continue;const v=s[i]?.[1]?s[i]:d===dt?s[i-1]:s.filter(z=>z?.[1]).at(-1);if(v?.[1])return v}return null};
const CAR=ss=>ss.t==='int'?[{n:'إحماء',s:300,e:'خفيف'},...Array.from({length:8},()=>[{n:'جهد مرتفع',s:60,e:'كلمات متقطعة',h:1},{n:'حركة خفيفة',s:90,e:'استعد أنفاسك'}]).flat(),{n:'تهدئة',s:300,e:'خفيف'}]:[{n:esc(ttl(ss)),s:Math.max(1,ss.min+(ss.walk||0))*60,e:'تستطيع الكلام ولا تستطيع الغناء'}];
function openPl(i){const dt=V.date,ss=sess(dt);if(dt>today())return;try{AC??=new(window.AudioContext||window.webkitAudioContext)();AC.resume?.()}catch{}
  try{navigator.wakeLock?.request('screen').then(w=>{if(PL)WL=w;else w.release()}).catch(()=>{})}catch{}
  const L=isStr(ss.t)?session(P(),ss.t,dt,S.swaps||{}):null;
  if(L){let k=i??L.findIndex(x=>!exF(dt,x));if(k<0)k=0;PL={dt,ss,L,i:k,ph:'ready',sa:0,s0:0,wa:0,base:wo(dt).sec||0};pickSet()}else PL={dt,ss,tm:1,car:CAR(ss),ph:'ready',acc:0,base:0,cs:0};
  PL.mute=S.ui?.mute;document.body.style.overflow='hidden';$('#ply').hidden=false;plR()}
function pickSet(){const x=PL.L[PL.i];PL.set=exF(PL.dt,x)?0:Math.min(exN(PL.dt,x.ex.id),x.sets-1);preset()}
function preset(){const x=PL.L[PL.i],v=lastSet(x.ex.id,PL.set,PL.dt),lo=parseInt(x.reps);PL.prev=v;PL.kg=v?.[0]??(x.ex.eq==='b'?null:0);PL.rp=v?.[1]??lo}
const secs=()=>PL.base+(PL.tm?PL.acc+(PL.ph==='work'?(Date.now()-PL.w0)/1000:0):PL.sa+(PL.s0?(Date.now()-PL.s0)/1000:0));
/* ساعة الجلسة: تعمل أثناء التمرين والراحة فقط، وتبدأ بضغط «ابدأ التمرين» */
const clk=on=>{if(PL.tm)return;if(on){PL.s0||=Date.now()}else if(PL.s0){PL.sa+=(Date.now()-PL.s0)/1000;PL.s0=0}},wsec=()=>PL.wa+(PL.pz?0:(Date.now()-PL.w0)/1000);
function closePl(){if(!PL)return;if(PL.L&&PL.ph!=='sum'&&Object.keys(wo(PL.dt).ex||{}).length&&!wo(PL.dt).done){const s=Math.round(secs());setDay(PL.dt,d=>{d.wo={...(d.wo||{}),sec:s}})}
  PL=null;try{WL?.release()}catch{}WL=null;document.body.style.overflow='';$('#ply').hidden=true;$('#ply').innerHTML='';render(true)}
function markSet(full){const x=PL.L[PL.i],id=x.ex.id,n=PL.set,kg=PL.kg||null,r=PL.rp;setDay(PL.dt,d=>{const w=d.wo=d.wo||{done:false};w.ex=w.ex||{};
    if(!full||full==='with'){w.sets=w.sets||{};const a=w.sets[id]=w.sets[id]||[];while(a.length<=n)a.push([null,null]);a[n]=[kg,r];w.ex[id]=Math.max(w.ex[id]||0,n+1)}
    if(full){w.fx=[...new Set([...(w.fx||[]),id])];w.ex[id]=w.ex[id]||0}})}
function goRest(m,s){PL.pz=0;clk(true);PL.ph='rest';PL.rm=m;PL.rt=s;PL.end=Date.now()+s*1000;PL.bp=9;plR()}
function nextEx(){const n=PL.L.length;for(let k=1;k<=n;k++){const j=(PL.i+k)%n;if(!exF(PL.dt,PL.L[j]))return j}return-1}
function endRest(){if(PL.rm==='set'){PL.set++;preset();PL.ph='work';PL.w0=Date.now();PL.wa=0;PL.pz=0}else{PL.i=PL.nx;pickSet();PL.ph='ready';clk(false)}plR()}
function finish(){clk(false);const A0=awards().filter(x=>x.ok).map(x=>x.id);const s=secs(),m=Math.max(1,Math.round(s/60)),ss=PL.ss,w=wNow();PL.sum={m,k:Math.round(metKcal(sessMet(ss.t),w,m))};
  if(PL.car&&ss.sm&&ss.t==='walk'&&!ss.min){const x=buildWeek(P())[toD(PL.dt).getDay()].sp[0];if(x){PL.sum.k=Math.round(metKcal(x.met,w,m));setDay(PL.dt,d=>{d.act=[...(d.act||[]).filter(a=>a.sp!==x.k),{id:x.id,n:x.n,min:m,v:x.v,sp:x.k,k:PL.sum.k}]});PL.ph='sum';plR();return}}
  setDay(PL.dt,d=>{d.wo={...(d.wo||{}),done:true,min:m,sec:Math.round(s),k:PL.sum.k}});PL.nw=awards().filter(x=>x.ok&&!A0.includes(x.id));PL.ph='sum';beep(660);setTimeout(()=>beep(880),170);setTimeout(()=>beep(1180,.3),340);plR()}
const segs=()=>{if(PL.sp)return`<div class="sg"><i><b id="spb1" style="width:${pct()}%"></b></i></div>`;if(PL.car){const c=PL.car;return`<div class="sg">${c.map((x,i)=>`<i style="flex:${x.s}"><b data-cs="${i}" style="width:0"></b></i>`).join('')}</div>`}
  return`<div class="sg">${PL.L.map((x,i)=>{const v=exF(PL.dt,x)?100:exN(PL.dt,x.ex.id)/x.sets*100;return`<button data-a="plJump" data-v="${i}" class="${i===PL.i?'on':''}" aria-label="${x.ex.n}"><b style="width:${v}%"></b></button>`}).join('')}</div>`};
function pct(){return PL.sp?PL.gt==='open'?0:clamp(gv()/PL.tgt*100,0,100):PL.car?clamp(secs()/sum(PL.car.map(x=>x.s))*100,0,100):avg(PL.L.map(x=>exF(PL.dt,x)?1:exN(PL.dt,x.ex.id)/x.sets))*100}
function plR(){const e=$('#ply');if(!PL)return;e.dataset.ph=PL.ph;e.toggleAttribute('data-sp',!!PL.sp);const x=PL.L?.[PL.i],ph=PL.ph,foot=(l)=>`<footer><div class="row sp"><b>${l}</b><b class="num" id="ppc">${N(pct())}%</b></div>${segs()}</footer>`,head=t=>`<header><button class="ib" data-a="plX" aria-label="خروج">${ic('x')}</button><b>${t}</b><span class="num" id="pel">${mmss(secs())}</span><button class="ib" data-a="plMute" aria-label="${PL.mute?'تشغيل الصوت':'كتم الصوت'}"><svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>${PL.mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 8.500a5 5 0 010 7M19.5 6a8.5 8.5 0 010 12"/>'}</svg></button></header>`;
  const step=(k,v,n,s)=>`<div class="stp"><span>${n}</span><div><button data-a="plS" data-k="${k}" data-v="${-s}" aria-label="إنقاص ${n}">${ic('minus')}</button><b class="num" id="st-${k}">${N(v,1)}</b><button data-a="plS" data-k="${k}" data-v="${s}" aria-label="زيادة ${n}">${ic('plus')}</button></div></div>`;
  let h='',cls='';
  if(ph==='exit'){h=head('الخروج من التمرين')+`<main class="mid"><h1>هل انتهيت لليوم؟</h1><p>${PL.sp?mmss(secs())+' من '+esc(PL.sp.n):`أنجزت ${N(pct())}% من الجلسة`}.</p><button class="btn a xl" data-a="plBack">${ic('play')} أكمل التمرين</button><button class="btn o xl" data-a="plLater">${PL.tm?'خروج دون حفظ':'احفظ وأكمل لاحقا'}</button><button class="btn o xl" data-a="plEnd">${PL.sp?'إنهاء وحفظ':'أنهِ الجلسة واحسبها مكتملة'}</button></main>`}
  else if(PL.sp){if(ph==='sum')cls='win';h=spHTML(head,foot)}
  else if(ph==='sum'){cls='win';const n=PL.L?sum(PL.L.map(y=>exN(PL.dt,y.ex.id))):0;h=`<main class="mid"><div class="cup">${ic('medal')}</div><h1>أحسنت${P().name?' يا '+esc(first1(P().name)):''}</h1><p>أنهيت ${esc(ttl(PL.ss))}.</p><div class="stt"><div><b>${N(PL.sum.m)}</b>دقيقة</div>${PL.L?`<div><b>${N(PL.L.filter(y=>exF(PL.dt,y)).length)}</b>تمارين</div><div><b>${N(n)}</b>مجموعات</div>`:''}<div><b>${N(PL.sum.k)}</b>سعرة تقريبا</div></div>${nwH()}<p>خذ دقيقتين للتهدئة والتنفس، واشرب ماء.</p><button class="btn a xl" data-a="plClose">${ic('check')} تم</button></main>`}
  else if(ph==='rest'){cls='rst';const n=PL.rm==='set'?x:PL.L[PL.nx],C=2*Math.PI*92;h=head('راحة')+`<main class="mid"><svg viewBox="0 0 220 220" class="rng"><circle cx="110" cy="110" r="92" class="r0"/><circle cx="110" cy="110" r="92" class="r1" id="prg" stroke-dasharray="${C}" transform="rotate(-90 110 110)"/><text x="110" y="126" text-anchor="middle" id="prt">${mmss(PL.rt)}</text></svg><div class="row"><button class="btn o" data-a="plRest" data-v="-15">− 15 ث</button><button class="btn a" data-a="plSkip">${PL.rm==='set'?'ابدأ المجموعة الآن':'تخطَّ الراحة'}</button><button class="btn o" data-a="plRest" data-v="15">+ 15 ث</button></div><button class="btn o hld ${PL.pz?'on':''}" data-a="plHold">${ic(PL.pz?'play':'pause')} ${PL.pz?'متابعة الوقت':'إيقاف الوقت'}</button><div class="nxt">${pic(src(n.ex.id,1),n.ex.n,1)}<div><span>${PL.rm==='set'?'التالي: المجموعة '+N(PL.set+2)+' من '+N(n.sets):'التمرين التالي'}</span><b>${n.ex.n}</b><span>${N(n.sets)} مجموعات × ${dig(n.reps)}</span></div></div></main>`+foot(`تمرين ${N(PL.i+1)} من ${N(PL.L.length)}`)}
  else if(PL.car){const tot=sum(PL.car.map(y=>y.s));h=head(esc(ttl(PL.ss)))+`<main class="mid"><div class="pim">${pic('img/a-'+(PL.ss.t==='walk'&&!PL.ss.sm?'walking':'running')+'.webp','',1)}</div><h1 id="pcn">${PL.car[PL.cs].n}</h1><p id="pce">${PL.car[PL.cs].e}</p><div class="clk num" id="pck"></div><p class="sm mut">المدة كاملة ${N(tot/60)} دقيقة</p></main><div class="act">${ph==='work'?`<button class="btn o xl" data-a="plPause">إيقاف مؤقت</button>`:`<button class="btn a xl" data-a="plGo">${ic('play')} ${PL.acc?'متابعة':'ابدأ التمرين'}</button>`}${PL.acc||ph==='work'?`<button class="btn xl" data-a="plEnd">${ic('check')} إنهاء التمرين</button>`:''}</div>`+foot('تقدم التمرين')}
  else{const w=ph==='work',last=PL.set+1>=x.sets;h=head(`تمرين ${N(PL.i+1)} من ${N(PL.L.length)}`)+`<main><div class="pim mv" id="pmv">${pic(src(x.ex.id,0),x.ex.n,1)}${one(x.ex.id)?'':pic(src(x.ex.id,1),'',1)}</div><h1>${x.ex.n}</h1><p class="tgt">${N(x.sets)} مجموعات × ${dig(x.reps)}، راحة ${N(x.rest)} ثانية</p>
   <div class="dots">${Array.from({length:x.sets},(_,i)=>`<span class="${i<exN(PL.dt,x.ex.id)?'ok':i===PL.set?'now':''}">${i<exN(PL.dt,x.ex.id)?ic('check'):N(i+1)}</span>`).join('')}</div>
   ${w?`<div class="ckr"><div class="clk num ${PL.pz?'pzd':''}" id="pck">0:00</div><button class="btn o hld ${PL.pz?'on':''}" data-a="plHold">${ic(PL.pz?'play':'pause')} ${PL.pz?'متابعة الوقت':'إيقاف الوقت'}</button></div><div class="stps">${step('rp',PL.rp,x.hold?'الثواني':'التكرارات',x.hold?5:1)}${x.ex.eq==='b'?'':step('kg',PL.kg,'الوزن (كغ)',1)}</div>`:`<p>${x.ex.how}</p>${PL.prev?`<p class="sm mut">آخر مرة: ${PL.prev[0]?N(PL.prev[0],1)+' كغ × ':''}${N(PL.prev[1])} ${x.hold?'ثانية':'تكرارا'}</p>`:''}`}</main>
   <div class="act">${w?`${last?'':`<button class="btn o xl" data-a="plSet">${ic('check')} أنهيت المجموعة ${N(PL.set+1)}</button>`}<button class="btn xl" data-a="plDone">${ic('check')} إنهاء التمرين</button>`:`<button class="btn a xl" data-a="plGo">${ic('play')} ابدأ التمرين</button>`}</div>`+foot('تقدم الجلسة')}
  e.className=cls;e.innerHTML=fem(h);plT()}
function plT(){if(!PL)return;const q=i=>document.getElementById(i),el=q('pel');if(el)el.textContent=mmss(secs());
  if(PL.ph==='rest'){const l=(PL.pz?PL.left:PL.end-Date.now())/1000,n=Math.ceil(l);q('prt').textContent=mmss(Math.max(0,n));q('prg').style.strokeDashoffset=2*Math.PI*92*(1-clamp(l/PL.rt,0,1));if(PL.pz)return;if(n<=3&&n>0&&n<PL.bp){PL.bp=n;beep(700,.1)}if(l<=0){beep(1100,.35);try{navigator.vibrate?.(300)}catch{}endRest()}}
  else if(PL.sp){if(PL.ph==='work'){spTick();q('pck').textContent=mmss(secs());q('lk').textContent=N(PL.kc);if(q('lkm'))q('lkm').textContent=N(PL.km,2);q('ppc').textContent=N(pct())+'%';q('spb1').style.width=pct()+'%';if(pct()>=100&&!PL.hit){PL.hit=1;beep(1100,.4);toast('بلغت هدفك. واصل إن شئت')}if(Date.now()-(PL.ls||0)>8000){PL.ls=Date.now();live()}}}
  else if(PL.car&&PL.ph!=='sum'&&PL.ph!=='exit'){const s=secs();let a=0,i=0;while(i<PL.car.length-1&&s>=a+PL.car[i].s){a+=PL.car[i].s;i++}if(i!==PL.cs){PL.cs=i;beep(PL.car[i].h?1100:700,.35);try{navigator.vibrate?.(250)}catch{}}
    q('pcn').innerHTML=PL.car[i].n;q('pce').textContent=isF()?femT(PL.car[i].e):PL.car[i].e;q('pck').textContent=mmss(Math.ceil(a+PL.car[i].s-s));q('ppc').textContent=N(pct())+'%';let c=0;PL.car.forEach((x,j)=>{const b=document.querySelector(`[data-cs="${j}"]`);if(b)b.style.width=clamp((s-c)/x.s*100,0,100)+'%';c+=x.s});if(PL.ph==='work'&&s>=c)finish()}
  else if(PL.ph==='work'){const c=q('pck');if(c)c.textContent=mmss(wsec())}}
let fl=0;setInterval(()=>{if(!PL)return;plT();if(++fl%5===0&&!calm())$('#pmv')?.classList.toggle('b')},250);
const PACT={
 play(v){openPl(v===''||v==null?undefined:+v)},
 plGo(){if(PL.gp)PL.gp.l=null;PL.ph='work';PL.w0=PL.lt=Date.now();PL.wa=0;PL.pz=0;PL.ls=0;clk(true);beep(900);plR()},
 plPause(){if(PL.sp)spTick();PL.acc+=(Date.now()-PL.w0)/1000;PL.ph='ready';if(PL.sp)live();plR()},
 plS(v,b){const k=b.dataset.k;PL[k]=clamp((PL[k]||0)+ +v,0,k==='kg'?400:600);$('#st-'+k).textContent=N(PL[k],1)},
 plSet(){markSet();goRest('set',PL.L[PL.i].rest)},
 plDone(){markSet('with');const j=nextEx();if(j<0)return finish();PL.nx=j;goRest('ex',Math.max(60,PL.L[PL.i].rest))},
 plRest(v){if(PL.pz)PL.left=Math.max(1000,PL.left+ +v*1000);PL.end+= +v*1000;PL.rt=Math.max(5,PL.rt+ +v);PL.bp=9;plT()},
 plSkip(){PL.pz=0;clk(true);endRest()},
 plHold(){if(PL.pz){PL.pz=0;clk(true);if(PL.ph==='rest')PL.end=Date.now()+PL.left;else PL.w0=Date.now()}else{if(PL.ph==='rest')PL.left=Math.max(1000,PL.end-Date.now());else PL.wa=wsec();PL.pz=1;clk(false)}plR()},
 plJump(v){if(PL.ph==='work'&&!PL.car)return toast('أنهِ التمرين الحالي أولا');PL.i=+v;pickSet();PL.ph='ready';plR()},
 plMute(){PL.mute=!PL.mute;S.ui={...(S.ui||{}),mute:PL.mute};save('main');plR()},
 plX(){if(PL.ph==='exit')return PACT.plBack();const any=PL.tm?PL.acc>0||PL.ph==='work':Object.keys(wo(PL.dt).ex||{}).length>0||PL.ph==='work';if(!any||PL.ph==='sum'||wo(PL.dt).done&&!PL.tm)return closePl();if(PL.sp&&PL.ph==='work')spTick();if(PL.tm&&PL.ph==='work')PL.acc+=(Date.now()-PL.w0)/1000;PL.was=PL.tm?'ready':PL.ph;if(!PL.pz){PL.left=PL.ph==='rest'?PL.end-Date.now():0;if(PL.ph==='work'&&!PL.tm)PL.wa=wsec()}clk(false);PL.ph='exit';plR()},
 plBack(){PL.ph=PL.was;if(!PL.tm){if(PL.ph==='rest')PL.end=Date.now()+Math.max(1000,PL.left);PL.w0=Date.now();if(PL.ph!=='ready'&&!PL.pz)clk(true)}plR()},
 plLater(){if(PL.sp){PL.ph='sum';live()}closePl();toast(PL===null&&wo(V.date).ex?'حُفظ تقدمك. تكمل من حيث توقفت':'أُغلق التمرين')},
 plEnd(){if(PL.sp)return spFinish();if(PL.car&&PL.ph==='work'){PL.acc+=(Date.now()-PL.w0)/1000;PL.ph='ready'}finish()},plClose(){closePl()}
};
addEventListener('keydown',e=>{if(e.key==='Escape'&&PL&&!dlg.open)PACT.plX()});
