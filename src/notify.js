/* ===== الإشعارات ===== */
const NK=[['wo','التمارين','move'],['sport','الرياضات المجدولة','ball'],['meal','الوجبات','food'],['water','شرب الماء','drop'],['weigh','قياس الوزن','scale'],['sleep','النوم','sleep']];
const nt=()=>({on:true,snd:true,lead:0,wo:true,sport:true,meal:true,water:false,weigh:true,sleep:true,...(S.nt||{})});
/* كل مواعيد يوم واحد: الوقت بالدقائق من منتصف ليل ذلك اليوم، وقد يتجاوز 1440 */
function ntPlan(date){const p=P(),s=sleepPlan(p,date),h=held(),w0=hm(s.wake),ab=t=>{const m=hm(t);return m<w0?m+1440:m},o=[],add=(k,id,n,t,go)=>o.push({k,id,n,m:typeof t==='number'?t:ab(t),go});
 add('weigh','weigh','وقت قياس الوزن',w0+5,'today');
 if(!h){const mt=mealTimes(p,date);mealSlots(p).forEach((x,i)=>add('meal','meal'+i,'موعد '+x.n,mt[i],'food'));const ss=sess(date);if(ss.t!=='walk'||ss.min)add('wo','wo','موعد التمرين: '+WT[ss.t],p.trainT||'17:00','move');(buildWeek(p)[toD(date).getDay()].sp||[]).forEach(x=>add('sport','sp'+x.k,'موعد '+x.n,x.at||p.trainT||'17:00','move'))}
 const bed=ab(s.bed);for(let m=w0+120,i=0;m<=bed-120;m+=150,i++)add('water','water'+i,'اشرب كوب ماء',m,'today');
 add('sleep','sleep','وقت النوم',bed,'sleep');return o.sort((a,b)=>a.m-b.m)}
const ntDone=(e,date)=>{const d=D[date]||{};return e.k==='weigh'?!!d.w:e.k==='wo'?!!d.wo?.done:e.k==='meal'?(d.food||[]).some(f=>'meal'+f.s===e.id):e.k==='sport'?(d.act||[]).some(a=>'sp'+a.sp===e.id):e.k==='water'?(d.water||0)>=TT(date).water:false};
let ntF={},ntS=null,ntQ=null;try{ntF=JSON.parse(localStorage.getItem('fz-nt')||'{}')}catch{}
const ntMark=k=>{ntF[k]=1;const t=addD(today(),-2);for(const x in ntF)if(x.split('|')[1]<t)delete ntF[x];try{localStorage.setItem('fz-nt',JSON.stringify(ntF))}catch{}};
const ntReady=()=>scr==='app'&&S.p&&mode!=='demo'&&!needC(S)&&nt().on;
function ntTick(){if(!ntReady())return;const c=nt(),now=Date.now();if(ntS&&now>=ntS.at){const e=ntS.e;ntS=null;return ntShow(e)}
 let best=null;for(const date of[addD(today(),-1),today()]){const t0=new Date(toD(date)).setHours(0,0,0,0);for(const e of ntPlan(date)){if(!c[e.k])continue;const k=pid+'|'+date+'|'+e.id,due=t0+(e.m-c.lead)*6e4;if(now<due||ntF[k])continue;ntMark(k);if(now-due<=20*6e4&&!ntDone(e,date))best=e}}
 if(best)ntShow(best)}
function ntShow(e){const c=nt(),b=$('#ntf'),n=isF()?femT(e.n):e.n;ntQ=e;
 b.innerHTML=`<span class="nti">${ic(NK.find(x=>x[0]===e.k)[2])}</span><div class="grow"><b>${esc(n)}</b><div class="row" style="gap:8px"><button data-a="ntGo">فتح</button><button data-a="ntZ">بعد 10 دقائق</button></div></div><button class="ib" data-a="ntX" aria-label="إغلاق التنبيه">${ic('x')}</button>`;b.hidden=false;
 if(c.snd&&!PL){try{AC?.resume?.()}catch{}beep(880,.2);setTimeout(()=>beep(1180,.3),220)}try{navigator.vibrate?.([200,100,200])}catch{}
 if(WEB&&document.hidden&&'Notification'in window&&Notification.permission==='granted')navigator.serviceWorker?.ready.then(r=>r.showNotification('Fitness Zone Track',{body:n,icon:'icon-192.png',badge:'icon-192.png',tag:e.id,dir:'rtl',lang:'ar',data:'#'+e.go})).catch(()=>{})}
const ntHTML=()=>{const c=nt(),sys=WEB&&'Notification'in window?Notification.permission:null,sw=(k,l,s='')=>`<button class="chip" data-a="ntSet" data-k="${k}" aria-pressed="${!!c[k]}">${l}${s?`<small>${s}</small>`:''}</button>`;
 return`<section class="stack" id="nts"><div class="row sp"><h2>الإشعارات</h2><button class="sw" role="switch" aria-checked="${c.on}" aria-label="تشغيل الإشعارات" data-a="ntSet" data-k="on"><i></i></button></div>${c.on?`<p>اختر ما تريد التنبيه له.</p><div class="chips">${NK.map(x=>sw(x[0],x[1])).join('')}${sw('snd','صوت التنبيه')}</div><label class="fl" style="max-width:320px"><span>متى ننبهك؟</span><select id="ntl" data-c1="lead">${[0,5,10,15,30].map(x=>`<option value="${x}" ${c.lead===x?'selected':''}>${x?'قبل الموعد بـ '+N(x)+' دقيقة':'في الموعد نفسه'}</option>`).join('')}</select></label>${held()?'<p class="sm mut">تنبيهات الوجبات والتمارين متوقفة مع التخصيص.</p>':''}<div class="row"><button class="btn o" data-a="ntTest">جرّب التنبيه</button>${sys==='default'?'<button class="btn" data-a="ntAsk">اسمح بإشعارات الجهاز</button>':''}</div>
 <h3>والمنصة مغلقة</h3><p>التنبيه داخل المنصة يعمل وهي مفتوحة. ليصلك على شاشة القفل وهي مغلقة، أضف مواعيدك إلى تقويم هاتفك مرة واحدة.</p><button class="btn a" data-a="ics" style="justify-self:start">أضف المواعيد إلى تقويم الهاتف</button><p class="sm mut">ضعها في تقويم جديد باسم Fitness Zone Track. لإيقافها لاحقا احذف هذا التقويم من هاتفك. إن غيّرت مواعيدك فاحذفه وأضف الملف من جديد.</p>`:`<p>الإشعارات مغلقة. إن كنت أضفت المواعيد إلى تقويم هاتفك فاحذف تقويم Fitness Zone Track منه أيضا.</p>`}</section>`};
const NACT={ntX(){$('#ntf').hidden=true},ntGo(){$('#ntf').hidden=true;if(PL)return toast('أنهِ التمرين الحالي أولا');V.date=today();if(ntQ.go==='move')V.move='day';if(ntQ.go==='food')V.food='day';go(ntQ.go)},ntZ(){ntS={at:Date.now()+6e5,e:ntQ};$('#ntf').hidden=true;toast('سننبهك بعد 10 دقائق')},
 ntSet(v,b){if(mode==='demo')return toast('متاح في الحسابات الحقيقية');const c=nt();c[b.dataset.k]=!c[b.dataset.k];S.nt=c;if(!c.on){$('#ntf').hidden=true;ntS=null}save('main');render(true);if(b.dataset.k==='on')toast(c.on?'الإشعارات مفعّلة':'أُغلقت الإشعارات')},
 ntTest(){ntShow({k:'wo',id:'test',n:'هذا مثال على تنبيه التمرين',go:'move'})},
 ntAsk(){Notification.requestPermission().then(r=>{render(true);toast(r==='granted'?'سُمح بإشعارات الجهاز':'لم يُسمح. يمكنك تغيير ذلك من إعدادات الهاتف')})}};
document.addEventListener('pointerdown',()=>{try{AC??=new(window.AudioContext||window.webkitAudioContext)()}catch{}},{once:true});
setInterval(()=>{try{ntTick()}catch{}},15000);addEventListener('visibilitychange',()=>{if(!document.hidden)try{ntTick()}catch{}});
/* ملف التقويم: يتبع اختيارات الإشعارات نفسها */
function ics(){const c=nt(),t=today(),st=new Date().toISOString().replace(/[-:]|\.\d+/g,''),BY=['SU','MO','TU','WE','TH','FR','SA'],g={},cl=n=>n.replace(/[\\;,\n]/g,' ');
 for(let i=0;i<7;i++){const d=addD(t,i);for(const e of ntPlan(d)){if(!c[e.k])continue;const dd=addD(d,Math.floor(e.m/1440)),tm=mh(e.m);(g[e.k+e.n+tm]??={n:e.n,tm,first:dd,days:[]}).days.push(BY[toD(dd).getDay()])}}
 return'BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Fitness Zone Track//AR\r\nCALSCALE:GREGORIAN\r\nMETHOD:PUBLISH\r\nX-WR-CALNAME:Fitness Zone Track\r\n'+Object.values(g).map((e,i)=>`BEGIN:VEVENT\r\nUID:fz-${i}-${e.tm.replace(':','')}@fitness-zone\r\nDTSTAMP:${st}\r\nDTSTART:${e.first.replace(/-/g,'')}T${e.tm.replace(':','')}00\r\nDURATION:PT10M\r\nTRANSP:TRANSPARENT\r\nRRULE:FREQ=WEEKLY;BYDAY=${[...new Set(e.days)].join(',')}\r\nSUMMARY:${cl(isF()?femT(e.n):e.n)}\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:${cl(e.n)}\r\nTRIGGER:-PT${c.lead}M\r\nEND:VALARM\r\nEND:VEVENT`).join('\r\n')+'\r\nEND:VCALENDAR\r\n'}

/* ===== GPS مباشر: في النسخة المستقلة فقط ===== */
const gOK=()=>WEB&&'geolocation'in navigator;let gW=null;
const hvK=(m,n)=>{const R=Math.PI/180,s=Math.sin((n.a-m.a)*R/2)**2+Math.cos(m.a*R)*Math.cos(n.a*R)*Math.sin((n.o-m.o)*R/2)**2;return 12742*Math.asin(Math.sqrt(s))};
function rtOf(p){if(p.length<3)return null;const st=Math.ceil(p.length/70),z=p.filter((_,i)=>i%st===0||i===p.length-1),c=Math.cos(p[0].a*Math.PI/180),X=z.map(q=>q.o*c),Y=z.map(q=>-q.a),mx=Math.min(...X),my=Math.min(...Y),sc=96/Math.max(Math.max(...X)-mx,Math.max(...Y)-my,1e-9);return z.map((_,i)=>Math.round((X[i]-mx)*sc+2)+','+Math.round((Y[i]-my)*sc+2)).join(' ')}
function gStop(){if(gW!=null){navigator.geolocation.clearWatch(gW);gW=null}}
function gStart(){if(gW!=null)return;PL.gp={p:[],l:null,v:0,ok:false};gW=navigator.geolocation.watchPosition(x=>{if(!PL?.gp)return gStop();const G=PL.gp,q={a:x.coords.latitude,o:x.coords.longitude,t:x.timestamp};if(x.coords.accuracy>40)return;const was=G.ok;G.ok=true;if(!was)plR();if(PL.ph!=='work'){G.l=null;G.v=0;return}
  if(!G.l){G.l=q;G.p.push(q);return}const d=hvK(G.l,q),s=(q.t-G.l.t)/1000;if(!(s>0))return;if(d<Math.max(.004,x.coords.accuracy/4000)){if(s>15){G.v=0;G.l=q}return}const v=d/s*3600;if(v>30){G.l=q;return}PL.km+=d;G.v=G.v?G.v*.6+v*.4:v;G.l=q;G.p.push(q)},
  e=>{if(e.code!==1){if(PL?.gp)PL.gp.v=0;return}gStop();if(PL){PL.gp=null;plR()}toast(e.code===1?'لم يُسمح بالموقع. نكمل بالتقدير من السرعة':'')},{enableHighAccuracy:true,maximumAge:0,timeout:30000})}
Object.assign(NACT,{gps(){if(PL.gp){gStop();PL.gp=null}else gStart();plR()}});
setInterval(()=>{if(gW!=null&&(!PL||PL.ph==='sum'))gStop()},1000);
if(WEB){navigator.serviceWorker?.register('sw.js').catch(()=>{});navigator.storage?.persist?.().catch(()=>{})}
