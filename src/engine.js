/* ===== المحرك الحسابي: دوال خالصة ===== */
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), sum=a=>a.reduce((x,y)=>x+y,0), avg=a=>a.length?sum(a)/a.length:null;
const r5=x=>Math.round(x/5)*5, r10=x=>Math.round(x/10)*10;
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const toD=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c,12)};
const addD=(s,n)=>{const d=toD(s);d.setDate(d.getDate()+n);return iso(d)};
const diffD=(a,b)=>Math.round((toD(b)-toD(a))/864e5);
const hm=t=>{const[a,b]=t.split(':').map(Number);return a*60+b};
const mh=m=>{m=((Math.round(m)%1440)+1440)%1440;return pad(Math.floor(m/60))+':'+pad(m%60)};
const span=(a,b)=>{let x=hm(b)-hm(a);return x<=0?x+1440:x};
const metKcal=(met,kg,min,net=true)=>(met-(net?1:0))*3.5*kg/200*min;

function bodyFat(p){ // Hodgdon–Beckett
  const m=p.meas||{},h=p.h;
  if(p.bf>0)return p.bf;
  if(!m.waist||!m.neck)return null;
  let v;
  if(p.sex==='m'){if(m.waist-m.neck<=5)return null;v=495/(1.0324-.19077*Math.log10(m.waist-m.neck)+.15456*Math.log10(h))-450}
  else{if(!m.hip)return null;v=495/(1.29579-.35004*Math.log10(m.waist+m.hip-m.neck)+.221*Math.log10(h))-450}
  return v>3&&v<65?v:null;
}
const bmi=(w,h)=>w/((h/100)**2);
function bmr(p,w){
  if(p.bmrEq==='katch'){const f=bodyFat(p);if(f)return 370+21.6*w*(1-f/100)}
  return 10*w+6.25*p.h-5*p.age+(p.sex==='m'?5:-161);
}
/* لا نسمح بعجز لهذه الحالات */
/* أُلغي الوضع المكثف */
const canTurbo=()=>false; // لا حميات قاسية
const noDeficit=p=>['preg','ed'].some(x=>(p.flags||[]).includes(x));

function cardioMin(min,v){return v?min*2:min}

/* جدول التمارين الأسبوعي: مصفوفة 7 أيام مفهرسة بـ getDay() */
function buildWeek(p){
  const g=GOALS[p.goal],days=[...(p.days||[])].sort((a,b)=>((a+1)%7)-((b+1)%7)),n=days.length,wk=Array.from({length:7},()=>null);
  let seq;
  const cv=p.level>=2&&!(p.flags||[]).some(f=>['heart','bp','preg'].includes(f))?'int':'car';
  if(g.mix==='m')seq={1:['F'],2:['F','F'],3:['F','F','F'],4:['U','L','U','L'],5:['U','L','car','U','L'],6:['P','Q','L','car','U','L']}[n];
  else if(g.mix==='f')seq={1:['F'],2:['F','F'],3:['F','car','F'],4:['F','car','F',cv],5:['F','car','F',cv,'car'],6:['F','car',cv,'F','car','car']}[n];
  else if(g.mix==='r')seq={1:['F'],2:['F','F'],3:['F','F','F'],4:['U','L','car','F'],5:['U','L','car','U','L'],6:['U','L','car','U','L','car']}[n];
  else seq={1:['F'],2:['F','F'],3:['F','car','F'],4:['F','car','F','car'],5:['F','car','F','car','F'],6:['F','car','F',cv,'F','car']}[n];
  if(focOf(p)==='low'&&n>3&&(g.mix==='m'||g.mix==='r'))seq={m:{4:['L','U','L','F'],5:['L','U','car','L','F'],6:['L','U','car','L','U','L']},r:{4:['L','U','car','F'],5:['L','U','car','L','F'],6:['L','U','car','L','U','car']}}[g.mix][n];
  (seq||[]).forEach((t,i)=>wk[days[i]]=t);
  // اليوم بلا تمرين: مشي خفيف لاستكمال 150 دقيقة
  let aer=0;wk.forEach(t=>{if(t==='car')aer+=p.mins;if(t==='int')aer+=40});
  const sp=Array.from({length:7},(_,d)=>(p.sports||[]).filter(s=>s.day===d));sp.flat().forEach(s=>aer+=s.v?s.min*2:s.min);
  const rest=7-n,walk=rest?clamp(r5(Math.max(0,150-aer)/rest),10,40):0;
  const extra=p.walk||0;
  return wk.map((t,d)=>{const q={sp:sp[d],sm:sum(sp[d].map(s=>s.min)),sn:sp[d].map(s=>s.n).join(' و')};return t?{t,min:t==='int'?30:p.mins,walk:extra,...q}:{t:'walk',min:(q.sm?0:walk)+extra,walk:0,...q}});
}
const WT={F:'مقاومة لكامل الجسم',U:'الجزء العلوي',L:'الجزء السفلي والجذع',P:'دفع: صدر وكتف',Q:'سحب: ظهر وبايسبس',car:'تمرين هوائي معتدل',int:'تمرين هوائي متقطع',walk:'يوم راحة نشط: مشي',lite:'تمرين مختصر 15 دقيقة'};
const PATS={F:['sq','ph','lh','hi','pv','co'],U:['ph','lh','pv','lv','ar','ar'],L:['sq','hi','lu','ca','co'],P:['ph','pv','ph','pv','ar'],Q:['lh','lv','lh','ar','co'],lite:['sq','ph','lh','co']};
/* تركيز التمرين: يبدأ بما يناسب الجنس، ويغيّره الشخص كما يشاء */
const focOf=p=>p.foc||(p.sex==='f'?'low':'up'),FOCN={low:'الأرداف والساقان',up:'الصدر والظهر والذراعان',bal:'الجسم كله بالتساوي'};
const patsOf=(p,t)=>{const f=focOf(p),lg=p.mins>=45;if(f==='low'){if(t==='F')return['hi','sq','lh','ph','lu','co',...(lg?['pv']:[])];if(t==='U')return['lh','ph','lv','pv','ar','co'];if(t==='L')return['hi','sq','lu','hi','ca','co'];if(t==='lite')return['hi','sq','lh','co']}if(f==='up'&&t==='F'&&lg)return[...PATS.F,'ar'];return PATS[t]};
const sessMet=t=>({car:4.8,int:7,walk:3.8}[t]||3.5);
const isStr=t=>!!PATS[t];

function exPool(p,pt){
  const eq={home:['b'],db:['b','d'],gym:['b','d','g']}[p.place];
  let a=EX.filter(e=>e.pt===pt&&eq.includes(e.eq)&&e.lv<=p.level&&![...e.av].some(x=>(p.inj||[]).includes(x)));
  const rank={home:'b',db:'d',gym:'g'}[p.place];
  return a.sort((x,y)=>(y.eq===rank)-(x.eq===rank)||y.lv-x.lv);
}
function session(p,type,date,swaps={}){
  if(!isStr(type))return[];
  const wkNo=Math.floor(Math.max(0,diffD(p.start,date))/7),deload=wkNo%4===3&&type!=='lite';
  let sets=p.level===1?2:p.level===2?3:4;
  if(type==='F'&&sets===4)sets=3;
  if(p.mins<=30)sets=Math.min(sets,2);
  if(deload)sets=Math.max(1,sets-1);
  if(type==='lite')sets=2;
  const reps={m:[8,12],r:[8,12],l:[10,15],f:[10,15]}[GOALS[p.goal].mix],used={},done=new Set();
  return patsOf(p,type).map((pt,i)=>{
    const pool=exPool(p,pt).filter(e=>!done.has(e.id));if(!pool.length)return null;
    const k=used[pt]||0;used[pt]=k+1;
    const sw=swaps[type+i]||0,seed=type==='F'?toD(date).getDay()%2:0,e=pool[(sw+(isStr(type)&&pool.length>2?seed:0))%pool.length];
    done.add(e.id);const hold=/بالثواني/.test(e.how);
    return{key:type+i,ex:e,sets,reps:hold?'20 إلى 40 ث':`${reps[0]} إلى ${reps[1]}`,hold,rest:['sq','hi','ph','lh'].includes(pt)&&reps[0]===8?120:75,deload};
  }).filter(Boolean);
}
const hrMax=a=>208-.7*a; // Tanaka 2001
function zones(p){const m=hrMax(p.age);return p.rhr?{mod:[p.rhr+.4*(m-p.rhr),p.rhr+.59*(m-p.rhr)],vig:[p.rhr+.6*(m-p.rhr),p.rhr+.85*(m-p.rhr)]}:{mod:[.64*m,.76*m],vig:[.77*m,.93*m]}}

/* معادلات الاحتياج الرسمية 2023 (الأكاديميات الوطنية الأمريكية)، مبنية على قياسات الماء المزدوج الوسم */
const EERC={m:[[753.07,10.83,6.5,14.1],[581.47,10.83,8.3,14.94],[1004.82,10.83,6.52,15.91],[-517.88,10.83,15.61,19.11]],f:[[584.9,7.01,5.72,11.71],[575.77,7.01,6.6,12.14],[710.25,7.01,6.54,12.34],[511.83,7.01,9.07,12.56]]};
const palCat=x=>x<1.53?0:x<1.68?1:x<1.85?2:3,PALN=['قليل الحركة','حركة منخفضة','نشيط','نشيط جدا'];
const eer=(p,w,pal)=>{const[a,b,c,d]=EERC[p.sex][palCat(pal)];return a-b*p.age+c*p.h+d*w};
/* احتياج الفيتامينات والمعادن: NIH ODS حسب العمر والجنس */
function micros(p){const m=p.sex==='m',a=p.age,k=(p.flags||[]).includes('kidney');return[
 ['الكالسيوم',a>70||(!m&&a>50)?1200:1000,'ملغ','الزبادي والحليب والسردين بعظمه'],['الحديد',!m&&a<=50?18:8,'ملغ','اللحم الأحمر والعدس والسبانخ مع فيتامين C'],['فيتامين د',a>70?20:15,'ميكروغرام','السلمون والبيض والحليب المدعم، وقد تحتاج فحصا'],
 k?['البوتاسيوم',null,'','كميتك يحددها طبيبك']:['البوتاسيوم',m?3400:2600,'ملغ','البطاطس والموز والبقول والزبادي'],k?['المغنيسيوم',null,'','كميتك يحددها طبيبك']:['المغنيسيوم',m?(a<=30?400:420):(a<=30?310:320),'ملغ','المكسرات والبقول والحبوب الكاملة']]}

/* الأهداف اليومية */
function targets(p,wNow,opt={}){
  const g=GOALS[p.goal],w=wNow||p.w0,wk=buildWeek(p),B=bmr(p,w);
  const exK=sum(wk.map(s=>metKcal(sessMet(s.t),w,s.min)+(s.walk?metKcal(3.8,w,s.walk):0)+sum(s.sp.map(x=>metKcal(x.met,w,x.min)))))/7;
  const mif=B*p.life+exK,pal=mif/B,ee=eer(p,w,pal);
  let tdee=p.need==='mif'?mif:p.need==='eer'?ee:(mif+ee)/2;const pred=tdee;
  if(p.adaptive&&opt.obs)tdee=clamp((tdee+opt.obs)/2,pred*.85,pred*1.15);
  let dir=g.dir,notes=[];
  if(dir<0&&noDeficit(p)){dir=0;notes.push('أوقفنا خفض السعرات بسبب الحالة الصحية التي اخترتها. راجع طبيبك أو أخصائي التغذية.')}
  if(dir<0&&p.goal==='loss'&&bmi(w,p.h)<18.5){dir=0;notes.push('وزنك دون المعدل الصحي، لذلك لا نحسب عجزا في السعرات.')}
  if(opt.atGoal)dir=0;
  if(p.breakUntil&&opt.date&&opt.date<=p.breakUntil){dir=0;notes.push('أنت في فترة استراحة على سعرات الثبات حتى '+p.breakUntil+'.')}
  const tb=dir<0&&p.pace===3&&canTurbo(p,w)&&(!p.turboUntil||!opt.date||opt.date<=p.turboUntil);
  let rate=dir?g.rates[p.pace===3&&!tb?1:p.pace??1]??g.rates[1]:0;
  if(tb)notes.push('أنت في الوضع المكثف'+(p.turboUntil?' حتى '+p.turboUntil:'')+'، ثم تعود الخطة تلقائيا إلى السرعة المتوازنة. أوقفه وراجع الطبيب عند دوخة متكررة أو إغماء أو خفقان أو ألم شديد في أعلى البطن.');
  if(p.age>=65&&dir<0)rate=Math.min(rate,.5);
  let want=dir*rate/100*w*7700/7+(dir?(p.adj||0):0),k=tdee+want;
  if(tb)k=Math.max(k,tdee-1000);
  const floor=tb?(p.sex==='m'?1500:1200):Math.max(p.sex==='m'?1500:1200,B*.95,tdee*.75),cap=tdee*1.2;
  if(dir<0&&k<floor){k=floor;notes.push('رفعنا السعرات إلى الحد الأدنى في المنصة، لذلك ستكون السرعة الفعلية أبطأ من المختارة.')}
  if(dir>0&&k>cap)k=cap;
  k=r10(k);
  const real=dir?(k-tdee)*7/7700:0; // كغ/أسبوع متوقعة
  // بروتين: وزن مرجعي معدّل عند السمنة
  const w25=25*(p.h/100)**2,ref=bmi(w,p.h)>30?w25+.25*(w-w25):w;
  let gp=tb?2:g.pro;if(p.age>=65)gp=Math.max(gp,1.2);
  const kid=(p.flags||[]).includes('kidney');
  if(kid){gp=.8;notes.push('مع مرض الكلى نثبت البروتين على 0.8 غ/كغ فقط إلى أن يحدد طبيبك الكمية المناسبة.')}
  let P=Math.min(gp*ref,kid?1e9:k*.35/4),F=Math.max(g.fat*k/9,.6*ref);
  F=Math.min(F,k*.35/9);
  let C=(k-P*4-F*9)/4;
  if(C<130){F=Math.max(k*.2/9,Math.min(F,(k-P*4-520)/9));C=(k-P*4-F*9)/4;if(C<130&&!kid){P=Math.max(.8*ref,(k-F*9-520)/4);C=(k-P*4-F*9)/4}}
  P=Math.round(P);F=Math.round(F);C=Math.max(0,Math.round(C));
  const day=opt.date?wk[toD(opt.date).getDay()]:null;
  let water=(p.sex==='m'?2000:1600)+(day&&day.t!=='walk'?r10(day.min/60*500):0)+(p.hot?400:0);
  return{k,p:P,c:C,f:F,fib:Math.max(25,Math.round(k/1000*14)),sug:Math.round(k*.1/4),sat:Math.round(k*.1/9),water:Math.round(water/50)*50,bmr:Math.round(B),mif:Math.round(mif),eer:Math.round(ee),pal,tdee:Math.round(tdee),pred:Math.round(pred),exK:Math.round(exK),wkKg:real,ref,gp,notes,dir,tb,floor:Math.round(floor)};
}
/* مسار الوزن المخطط: يعاد حساب الاحتياج كلما تغيّر الوزن */
function trajectory(p){
  const out=[{d:p.start,w:p.w0}],tg=p.target,g=GOALS[p.goal];
  if(!g.dir||!tg||noDeficit(p))return out;
  let w=p.w0,d=p.start;
  const q={...p,adaptive:false};
  for(let i=0;i<156;i++){
    const t=targets(q,w,{date:d});
    if(Math.sign(tg-w)!==g.dir||(t.dir&&Math.abs(t.wkKg)<.02))break;
    let nw=w+t.wkKg;if(g.dir<0?nw<=tg:nw>=tg){const fr=t.wkKg?(tg-w)/t.wkKg:1;out.push({d:addD(d,Math.max(1,Math.round(fr*7))),w:tg});return out}
    w=nw;d=addD(d,7);out.push({d,w});
  }
  return out;
}
function plannedAt(traj,date){
  if(traj.length<2)return traj[0].w;
  if(date<=traj[0].d)return traj[0].w;
  for(let i=1;i<traj.length;i++)if(date<=traj[i].d){const a=traj[i-1],b=traj[i];return a.w+(b.w-a.w)*diffD(a.d,date)/Math.max(1,diffD(a.d,b.d))}
  return traj[traj.length-1].w;
}
/* اتجاه الوزن: انحدار خطي محلي على آخر 14 يوما، كي لا يتأخر عن الوزن الحقيقي */
function trend(ws){return ws.map((o,i)=>{
  const win=ws.slice(0,i+1).filter(x=>diffD(x.d,o.d)<14);
  if(win.length<4)return{d:o.d,w:avg(win.map(x=>x.w)),raw:o.w};
  const b=slope(win),mx=avg(win.map(x=>diffD(win[0].d,x.d)));
  return{d:o.d,w:avg(win.map(x=>x.w))+b*(diffD(win[0].d,o.d)-mx),raw:o.w}})}
function slope(ws){const n=ws.length;if(n<2)return 0;const x=ws.map(o=>diffD(ws[0].d,o.d)),y=ws.map(o=>o.w),mx=avg(x),my=avg(y),q=sum(x.map(v=>(v-mx)**2));return q?sum(x.map((v,i)=>(v-mx)*(y[i]-my)))/q:0}

/* المخطط الغذائي */
const foodOk=(f,p)=>!(p.excl||[]).some(x=>f.fl.includes(x));
function rng(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,h|1);h^=h+Math.imul(h^h>>>7,h|61);return((h^h>>>14)>>>0)/4294967296}}
function mealSlots(p){return (p.ramadan?MEALSETS.r3:MEALSETS[p.mealsN||4]).map((m,i)=>({i,n:m[0],k:m[1],sh:m[2]}))}
function buildDay(p,T,foods,seed,picks={}){
  const R=rng(seed),by=foods.filter(f=>p.pantry.includes(f.id)&&foodOk(f,p)&&f.m),used=new Set(),slots=mealSlots(p),miss=new Set();
  const get=(gs,k,key,role)=>{
    let a=by.filter(f=>gs.includes(f.g)&&(f.m.includes(k)));
    if(!a.length){miss.add(role);return null}
    if(picks[key]){const f=a.find(x=>x.id===picks[key]);if(f){used.add(f.id);return f}}
    const fr=a.filter(f=>!used.has(f.id));a=fr.length?fr:a;
    const f=a[Math.floor(R()*a.length)];used.add(f.id);return f;
  };
  const meals=slots.map(s=>{
    const it=[],add=(gs,role)=>{const key=s.i+role,f=get(gs,s.k,key,role);if(f)it.push({key,role,f,g:f.por})};
    if(s.k==='b'){
      const prot=by.filter(f=>f.m.includes('b')&&(f.g==='pr'||['cot','grk','hal','fet','lab'].includes(f.id)||f.id==='ful'));
      const key=s.i+'بروتين';let f=prot.find(x=>x.id===picks[key])||prot[Math.floor(R()*prot.length)];
      if(f){used.add(f.id);it.push({key,role:'بروتين',f,g:f.por})}else miss.add('بروتين');
      add(['st'],'نشويات');add(['vg','fr'],'خضار أو فاكهة');
      if(s.sh>=.3)add(['da'],'ألبان');
      add(['ft'],'دهون');
    }else if(s.k==='m'){
      const strong=by.some(f=>f.g==='pr'&&f.m.includes('m'));
      add(strong?['pr']:['lg'],'بروتين');
      add(strong&&R()<.25&&!picks[s.i+'نشويات']?['st','lg']:['st','lg'].slice(0,picks[s.i+'نشويات']?2:1),'نشويات');
      add(['vg'],'خضار');add(['vg'],'خضار ثانية');add(['ft'],'دهون');
      if(p.ramadan&&s.i===0){const d=by.find(f=>f.id==='dat');if(d&&!it.some(x=>x.f===d))it.push({key:s.i+'تمر',role:'تمر',f:d,g:24,fix:1})}
    }else{add(['fr'],'فاكهة');
      if(by.some(f=>f.g==='da'&&f.m.includes('s')))add(['da'],'ألبان');
      add(['ft'],'مكسرات');}
    const seen=new Set();
    return{...s,items:it.filter(x=>!seen.has(x.f.id)&&seen.add(x.f.id))};
  });
  optimize(meals,T);
  return{meals,miss:[...miss]};
}
const mac=(f,g)=>({k:f.k*g/100,p:f.p*g/100,c:f.c*g/100,t:f.t*g/100,b:f.b*g/100});
const addM=a=>a.reduce((s,m)=>({k:s.k+m.k,p:s.p+m.p,c:s.c+m.c,t:s.t+m.t,b:s.b+m.b}),{k:0,p:0,c:0,t:0,b:0});
function optimize(meals,T){
  const all=meals.flatMap((m,mi)=>m.items.map(x=>({x,mi})));
  // الجرعة الابتدائية: اضبط الأدنى والأقصى
  const lo=f=>f.g==='pr'&&f.st===10?Math.min(f.mn,40):f.mn,hi=f=>f.mx*(f.g==='st'?1.5:f.g==='fr'||f.g==='ft'?1.35:1);
  const cost=()=>{
    const ms=meals.map(m=>addM(m.items.map(x=>mac(x.f,x.g)))),d=addM(ms);
    let c=40*((d.k-T.k)/T.k)**2*60+30*((d.p-T.p)/T.p)**2*12+12*((d.c-T.c)/Math.max(60,T.c))**2*6+14*((d.t-T.f)/T.f)**2*6;
    ms.forEach((m,i)=>c+=3*((m.k-T.k*meals[i].sh)/(T.k*meals[i].sh))**2*3);
    const vf=sum(all.filter(a=>'vg fr'.includes(a.x.f.g)).map(a=>a.x.g));if(vf<400)c+=8*((400-vf)/400)**2*4;
    if(d.b<T.fib)c+=3*((T.fib-d.b)/T.fib)**2;
    for(const a of all)c+=.10*Math.log(a.x.g/a.x.f.por)**2;
    return c};
  let best=cost();
  for(let it=0;it<400;it++){
    let bi=null,bg=0,bc=best-1e-6;
    for(const a of all){if(a.x.fix)continue;const f=a.x.f,o=a.x.g;
      for(const k of[-4,-1,1,4]){const g=o+k*f.st;if(g<lo(f)||g>hi(f))continue;a.x.g=g;const c=cost();if(c<bc){bc=c;bi=a;bg=g}}a.x.g=o}
    if(!bi)break;bi.x.g=bg;best=bc;
  }
}
/* الحصص بنظام التبادل الغذائي */
function servings(items){
  const s={st:0,pr:0,vg:0,fr:0,da:0,ft:0};
  for(const{f,g}of items){const m=mac(f,g);
    if(f.g==='st')s.st+=m.c/15;else if(f.g==='lg'){s.st+=m.c/15;s.pr+=m.p/7}
    else if(f.g==='pr')s.pr+=m.p/7;else if(f.g==='vg')s.vg+=g/100;else if(f.g==='fr')s.fr+=m.c/15;
    else if(f.g==='da')s.da+=m.p/8;else if(f.g==='ft')s.ft+=m.t/5}
  return s}
const SERV=[['st','النشويات','15 غ كربوهيدرات: نصف رغيف صغير أو ثلث كوب أرز'],['pr','البروتين','7 غ بروتين: بيضة أو 25 إلى 30 غ لحم أو دجاج'],['vg','الخضراوات','100 غ: كوب نيئ أو نصف كوب مطبوخ'],['fr','الفواكه','15 غ كربوهيدرات: حبة متوسطة أو 3 تمرات'],['da','الألبان','8 غ بروتين: كوب حليب أو زبادي'],['ft','الدهون','5 غ دهون: ملعقة صغيرة زيت أو 10 غ مكسرات']];

/* النوم */
function sleepPlan(p,date){
  const we=(p.weekend||[5,6]).includes(toD(date).getDay()),wake=we&&p.wakeWe?p.wakeWe:p.wake;
  const next=addD(date,1),weN=(p.weekend||[5,6]).includes(toD(next).getDay()),wakeN=weN&&p.wakeWe?p.wakeWe:p.wake;
  const need=p.sleepH*60,bed=mh(hm(wakeN)-need-15);
  return{wake,wakeN,bed,need,caf:mh(hm(bed)-(p.cafH||6)*60),screen:mh(hm(bed)-60),meal:mh(hm(bed)-180)};
}
/* جدول اليوم */
function mealTimes(p,date){
  const s=sleepPlan(p,date),sl=mealSlots(p);
  if(p.times&&p.times.length===sl.length)return p.times;
  if(p.ramadan)return['17:45','21:00','04:00'];
  const a=hm(s.wake)+45;let b=hm(s.bed);if(b<a)b+=1440;b-=180;
  const fr={3:[0,.55,1],4:[0,.55,.78,1],5:[0,.28,.55,.78,1]}[sl.length];
  return sl.map((m,i)=>mh(r5(a+(b-a)*fr[i])));
}
/* درجة الالتزام لليوم */
function dayScore(day,T,sess,p){
  const e=eaten(day),parts=[];
  const ok=(n,w,v,txt)=>parts.push({n,w,v:clamp(v,0,1),txt});
  const dev=e.k?Math.abs(e.k-T.k)/T.k:1;
  ok('السعرات',30,e.k?(dev<=.1?1:1-(dev-.1)/.25):0,'ضمن ±10% من هدفك');
  ok('البروتين',15,e.p/(T.p*.9),'90% من الهدف فأكثر');
  const am=sum((day.act||[]).map(a=>a.min));
  if(sess.t==='walk')ok('الحركة',15,Math.max(day.wo?.done?1:0,am/Math.max(10,sess.min+(sess.sm||0))),sess.sm?'رياضتك المجدولة':'المشي المجدول ليوم الراحة');
  else ok('التمرين',25,day.wo?.done?1:Math.min(.6,am/sess.min*.6),'إتمام تمرين اليوم');
  const s=day.sl&&day.sl.bed&&day.sl.wake?span(day.sl.bed,day.sl.wake):0;
  ok('النوم',20,s?(s>=p.sleepH*60-30?1:1-(p.sleepH*60-30-s)/150):0,'مدة هدفك أو أقل بنصف ساعة');
  ok('الماء',10,(day.water||0)/T.water,'كامل كمية المشروبات');
  return{v:Math.round(sum(parts.map(x=>x.w*x.v))/sum(parts.map(x=>x.w))*100),parts};
}
const eaten=day=>addM((day.food||[]).map(x=>({k:+x.k,p:+x.p,c:+x.c,t:+x.t,b:+x.b||0})));
const hasData=d=>!!d&&((d.food||[]).length>0||d.w>0||!!d.wo?.done||(d.act||[]).length>0||!!(d.sl&&d.sl.bed)||d.water>0||d.st>0);

/* الاحتياج الفعلي المستنتج من سجلك */
function observed(days,today){
  const f=[],w=[];for(let i=21;i>=1;i--){const d=addD(today,-i),x=days[d];if(!x)continue;const e=eaten(x);if(e.k>700)f.push(e.k);if(x.w)w.push({d,w:x.w})}
  if(f.length<14||w.length<6||diffD(w[0].d,w[w.length-1].d)<13)return{ok:false,food:f.length,w:w.length};
  return{ok:true,v:Math.round(avg(f)-slope(w)*7700),food:f.length,w:w.length};
}
/* تشخيص الخطة والبدائل */
function diagnose(p,days,today,T,traj){
  const ws=[];Object.keys(days).sort().forEach(d=>{if(days[d].w&&d>=p.start&&d<=today)ws.push({d,w:days[d].w})});
  const tr=trend(ws),now=tr.length?tr[tr.length-1].w:p.w0,age=diffD(p.start,today);
  const A={kc:[],pr:[],sl:[],wo:0,wp:0,logged:0,n:0},wk=buildWeek(p);
  for(let i=1;i<=14;i++){const d=addD(today,-i);if(d<p.start)break;A.n++;const x=days[d]||{},e=eaten(x);if(e.k>300){A.kc.push(e.k);A.pr.push(e.p);A.logged++}
    if(x.sl?.bed&&x.sl?.wake)A.sl.push(span(x.sl.bed,x.sl.wake)/60);
    if(wk[toD(d).getDay()].t!=='walk'){A.wp++;if(x.wo?.done)A.wo++}}
  const ad={kcal:avg(A.kc),pro:avg(A.pr),sleep:avg(A.sl),wo:A.wp?A.wo/A.wp:null,woN:A.wo,wpN:A.wp,logged:A.logged,n:A.n};
  const plan=plannedAt(traj,today),gap=now-plan,tol=Math.max(.5,p.w0*.007),dir=GOALS[p.goal].dir;
  let st='new';
  if(age>=10&&ws.length>=4){
    if(!dir)st=p.target&&p.goal==='keep'||!dir?(Math.abs(now-p.w0)<=Math.max(1,p.w0*.02)?'ok':'drift'):'ok';
    else{const behind=gap*-dir;st=behind>tol?'late':behind<-tol*1.5?'fast':'ok'}
  }
  if(dir&&p.target&&ws.length&&(dir<0?now<=p.target+.1:now>=p.target-.1))st='done';
  const why=[];
  if(ad.n>=5){
    if(ad.logged<ad.n*.6)why.push(['log',`سجّلت طعامك ${ad.logged} من ${ad.n} يوما، فالصورة ناقصة.`]);
    if(ad.kcal&&dir<=0&&ad.kcal>T.k*1.07)why.push(['over',`متوسط سعراتك ${Math.round(ad.kcal)} وهو أعلى من هدفك بنحو ${Math.round(ad.kcal-T.k)}.`]);
    if(ad.kcal&&dir>0&&ad.kcal<T.k*.93)why.push(['under',`متوسط سعراتك ${Math.round(ad.kcal)} وهو أقل من هدفك بنحو ${Math.round(T.k-ad.kcal)}.`]);
    if(ad.kcal&&dir<0&&ad.kcal<T.floor*.9)why.push(['low',`متوسط سعراتك ${Math.round(ad.kcal)} دون الحد الآمن المحسوب لك (${T.floor}).`]);
    if(ad.pro&&ad.pro<T.p*.85)why.push(['pro',`متوسط البروتين ${Math.round(ad.pro)} غ من ${T.p} غ.`]);
    if(ad.wo!=null&&ad.wo<.7)why.push(['wo',`أتممت ${A.wo} من ${A.wp} تمارين مجدولة.`]);
    if(ad.sleep&&ad.sleep<p.sleepH-.75)why.push(['sl',`متوسط نومك ${ad.sleep.toFixed(1)} ساعة من ${p.sleepH}.`]);
  }
  // البدائل
  const alt=[],wkL=age/7;
  const walkK=m=>Math.round(metKcal(3.8,now,m));
  if(st==='late'){
    const ext={...p,start:today,w0:+now.toFixed(1)},te=trajectory(ext);
    alt.push({id:'extend',t:'مدّد المدة وأبقِ السعرات كما هي',d:`نعيد بدء المسار من وزنك الحالي ${now.toFixed(1)} كغ، والوصول المتوقع ${te.length>1?te[te.length-1].d:'—'}.`,patch:{start:today,w0:+now.toFixed(1)},best:ad.wo!=null&&ad.wo<.7||ad.logged<ad.n*.6});
    if(dir<0&&T.k-150>=T.floor&&!why.some(x=>x[0]==='over'||x[0]==='log'||x[0]==='low'))alt.push({id:'cut',t:'خفّض 150 سعرة يوميا',d:`يصبح هدفك نحو ${T.k-150} سعرة، ويبقى فوق حدك الآمن (${T.floor}).`,patch:{adj:(p.adj||0)-150,start:today,w0:+now.toFixed(1)}});
    if(dir>0)alt.push({id:'add',t:'أضف 200 سعرة يوميا',d:'مثلا 30 غ مكسرات أو كوب حليب مع موزة.',patch:{adj:(p.adj||0)+200,start:today,w0:+now.toFixed(1)},best:!why.length});
    if(dir<0&&(p.walk||0)<40)alt.push({id:'walk',t:'أضف 20 دقيقة مشي يوميا',d:`نحو ${walkK(20)} سعرة يوميا دون إنقاص الطعام.`,patch:{walk:(p.walk||0)+20,adj:(p.adj||0)-walkK(20),start:today,w0:+now.toFixed(1)},best:why.some(x=>x[0]==='over')||!why.length});
    if((p.pace??1)>0&&dir<0)alt.push({id:'slow',t:'انتقل إلى سرعة أهدأ',d:'سعرات أعلى قليلا، وأسهل في الالتزام.',patch:{pace:p.pace-1,start:today,w0:+now.toFixed(1)}});
    if(dir<0&&wkL>=8)alt.push({id:'break',t:'استراحة أسبوع على سعرات الثبات',d:`${T.tdee} سعرة لسبعة أيام، ثم تعود الخطة تلقائيا.`,patch:{breakUntil:addD(today,7)}});
  }
  if(st==='fast'){
    if(dir<0)alt.push({id:'up',t:'ارفع 150 سعرة يوميا',d:'النزول أسرع من المخطط، وهذا قد يزيد فقد العضل.',patch:{adj:(p.adj||0)+150,start:today,w0:+now.toFixed(1)},best:true});
    else alt.push({id:'dn',t:'خفّض 150 سعرة يوميا',d:'الزيادة أسرع من المخطط، وقد يكون جزء أكبر منها دهونا.',patch:{adj:(p.adj||0)-150,start:today,w0:+now.toFixed(1)},best:true});
    alt.push({id:'extend',t:'استمر وأعد ضبط المسار من اليوم',d:'يناسبك إن كنت مرتاحا وأداؤك في التمارين جيد.',patch:{start:today,w0:+now.toFixed(1)}});
  }
  if(ad.wo!=null&&ad.wo<.7&&ad.n>=7){
    if(!(p.liteUntil>=today))alt.push({id:'lite',t:'أسبوع تمارين مختصرة (15 دقيقة)',d:'أربع حركات أساسية في كل يوم تمرين حتى تستعيد الانتظام.',patch:{liteUntil:addD(today,7)},best:st!=='late'});
    if((p.days||[]).length>2)alt.push({id:'days',t:'قلّل أيام التمرين يوما واحدا',d:`${p.days.length-1} أيام تلتزم بها أفضل من ${p.days.length} تفوتك.`,patch:{days:p.days.slice(0,-1)}});
  }
  if(st==='done')alt.push({id:'keep',t:'انتقل إلى خطة المحافظة',d:'سعرات الثبات مع الاستمرار في تمارين المقاومة.',patch:{goal:'keep',start:today,w0:+now.toFixed(1),adj:0,target:null},best:true});
  let bs=false;alt.forEach(a=>{if(a.best){if(bs)a.best=false;bs=true}});
  return{st,now,plan,gap,tol,ws,tr,ad,why,alt,age};
}
if(typeof module!=='undefined')module.exports={};
