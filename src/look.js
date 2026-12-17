/* ===== أيقونات خاصة بالمنصة بلونين ===== */
const co=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0z`,p_=(d,x='')=>`<path fill-rule="evenodd" d="${d}" ${x}/>`,s_=(d,x='')=>`<path opacity=".42" fill-rule="evenodd" d="${d}" ${x}/>`,ln='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const DUO={
home:p_(co(12,12,5.2))+s_('M10.8 1.2h2.4v3.6h-2.4zM10.8 19.2h2.4v3.6h-2.4zM1.2 10.8h3.6v2.4H1.2zM19.2 10.8h3.6v2.4h-3.6zM4.2 5.900l1.7-1.7 2.5 2.5-1.7 1.700zM15.6 17.300l1.7-1.7 2.5 2.5-1.7 1.700zM18.1 4.200l1.7 1.7-2.5 2.5-1.7-1.700zM6.7 15.600l1.7 1.7-2.5 2.5-1.7-1.700z'),
food:p_('M2.2 11h19.6a9.8 9.8 0 01-5.6 8.6V21H7.8v-1.4A9.8 9.8 0 012.2 11z')+s_('M8.6 9.6C6.6 6.4 8 3.4 11.6 1.8c1.8 3 1.2 6-.8 7.8z'+co(16.6,6.9,2.6)),
move:p_('M5.6 5.5h2a1.4 1.4 0 011.4 1.4v10.2a1.4 1.4 0 01-1.4 1.4h-2a1.4 1.4 0 01-1.4-1.4V6.9a1.4 1.4 0 011.4-1.4zM16.4 5.5h2a1.4 1.4 0 011.4 1.4v10.2a1.4 1.4 0 01-1.4 1.4h-2a1.4 1.4 0 01-1.4-1.4V6.9a1.4 1.4 0 011.4-1.4z')+s_('M9.6 10.4h4.8v3.2H9.6zM1.2 9h2.2v6H1.2zM20.6 9h2.2v6h-2.2z'),
sleep:p_('M20.8 14.8A9.2 9.2 0 119.2 3.2a7.5 7.5 0 0011.6 11.6z')+s_('M17.2 1.8l1.1 2.9 2.9 1.1-2.9 1.1-1.1 2.9-1.1-2.9-2.9-1.1 2.9-1.1z'),
prog:s_('M3 13.5h4.2V21H3zM9.9 10h4.2v11H9.9z')+p_('M16.8 6.4H21V21h-4.2z')+p_('M3 9l5.5-4.2 3.4 2L17 2.6',ln),
plan:s_(co(12,12,10))+p_(co(12,12,6)+co(12,12,2.2)),
rep:s_('M6 3.6h12a2 2 0 012 2V20a2 2 0 01-2 2H6a2 2 0 01-2-2V5.600a2 2 0 012-2z')+p_('M9 1.6h6a1 1 0 011 1v2.2a1 1 0 01-1 1H9a1 1 0 01-1-1V2.600a1 1 0 011-1zM7.4 10h9.200v2H7.400zM7.4 14.400h6v2h-6z'),
set:s_('M3 6h18v2.200H3zM3 15.800h18V18H3z')+p_(co(15.5,7.1,3.4)+co(8.5,16.9,3.4)),
drop:s_('M9 1.600h6v3.200H9z')+p_('M8.6 6h6.800c1.5 1.3 2.2 2.8 2.2 4.600V20a2.2 2.2 0 01-2.2 2.200H8.600A2.2 2.2 0 016.4 20v-9.400C6.4 8.8 7.1 7.3 8.6 6zm.4 6v1.800h6V12zm0 3.400v1.800h6v-1.800z'),
scale:s_('M6.5 3.5h11a4 4 0 014 4v9.5a4 4 0 01-4 4h-11a4 4 0 01-4-4V7.5a4 4 0 014-4z')+p_('M6.6 11.600a6.3 6.3 0 0110.8 0l-2.8 2H13l1-3.6-2.8 3.600H9.400z'),
user:p_(co(9,7.4,4.2))+p_('M1.3 21c0-4.5 3.2-7.4 7.7-7.400s7.7 2.9 7.7 7.400z')+s_('M18 6.5h2.200v2.600h2.600v2.200h-2.600v2.600H18v-2.600h-2.600V9.100H18z'),
play:p_('M7 3.800l13 8.2-13 8.200z'),
pause:p_('M6.5 4h3.5v16H6.5zM14 4h3.5v16H14z'),
ball:s_(co(12,12,10))+p_('M12 7.600l4 2.9-1.5 4.700h-5L8 10.5zM12 2l2.8 1.900L12 6 9.2 3.900zM21.9 10.200l-.6 3.9-2.9-1-.4-3zM2.1 10.200l.6 3.9 2.9-1 .4-3zM6.4 20.300l.5-3.2 3 .3.9 3.200zM17.6 20.300l-.5-3.2-3 .3-.9 3.200z'),
racket:p_(co(9.4,8.8,7.2)+co(6.8,7,1.1)+co(10.2,6,1.1)+co(12.6,8.7,1.1)+co(9.2,9.6,1.1)+co(6.8,11.5,1.1))+s_('M13 14.800l2.2-2.2 6.3 6.300a1.5 1.5 0 01-2.2 2.200z'+co(20,5,2.2)),
shoe:p_('M1.8 8.600c2.2 1.6 4.8 1 6.3-1.800l2.4.3 3.4 4.5 5.8 1.700c1.8.5 2.5 1.7 2.5 3.400H1.800z')+s_('M1.8 18.200h20.400v1a1.6 1.6 0 01-1.6 1.600H3.400a1.6 1.6 0 01-1.6-1.600z'),
timer:s_(co(12,13.5,8.7))+p_('M9.4 1.400h5.200V4H9.400zM10.9 8.200h2.200v5.5l3 2-1.2 1.8-4-2.700z'),
heart:s_('M12 21.400C5 16.3 1.8 12.8 1.8 8.700c0-3 2.3-5.2 5.1-5.2 2.1 0 3.9 1.1 5.1 3 1.2-1.9 3-3 5.1-3 2.8 0 5.1 2.2 5.1 5.2 0 4.1-3.2 7.6-10.2 12.700z')+p_('M1.8 12.200h5l2-3.8 3 7 2.2-4.200h8.2',ln),
medal:s_('M6.6 1.600h4.200L13 7.8 9.6 9.400zM17.4 1.600h-4.200L11 7.800l3.4 1.600z')+p_(co(12,15.3,6.6)+'M12 11.800l1.1 2.3 2.5.3-1.9 1.7.5 2.5-2.2-1.3-2.2 1.3.5-2.5-1.9-1.7 2.5-.3z'),
swim:p_(co(17.6,7.2,2.7)+'M2.6 14.400l7-7 4 1.2-3 3 5.4 3.800c-2 .6-3.6-.2-5-1-2-1.1-4.5-1.3-8.4 0z')+s_('M2 19.200c2-1.6 4-1.6 6 0s4 1.6 6 0 4-1.6 7.6 0',ln.replace('"2"','"2.6"')),
bike:s_(co(5.6,16,4),ln)+s_(co(18.4,16,4),ln)+p_('M5.6 16l4-7.5h6l2.8 7.5M9.6 8.5L12.5 16H5.600M14.6 5.5h2.600M8 8.5h3',ln),
glove:p_('M6.6 8.800C6.6 4.8 9.5 2 13.5 2S20.4 4.8 20.4 8.800c0 3-1 5-2.6 6.800H9C6.5 14.4 2.8 13.8 2.8 10.900c0-1.7 2-2.6 3.8-2.100z')+s_('M8.8 17.200h9.200v3a1.6 1.6 0 01-1.6 1.600h-6a1.6 1.6 0 01-1.6-1.600z'),
palette:p_('M12 2a10 10 0 100 20c1.9 0 2.5-1.3 1.9-2.7-.7-1.7.4-3 2.1-3h2.300c2.2 0 3.7-1.7 3.7-4C22 6.5 17.5 2 12 2z'+co(6.8,11.2,1.5)+co(9.7,6.8,1.5)+co(15,6.9,1.5))
};
Object.assign(DUO,{
flower:s_(co(12,6.2,3.9)+co(17.5,10.2,3.9)+co(15.4,16.7,3.9)+co(8.6,16.7,3.9)+co(6.5,10.2,3.9))+p_(co(12,12,3)),
lotus:s_('M1.8 12.500c3.6-.6 6.6 1 8.2 4-1 2-2.6 2.8-4.2 2.8-2.4-.8-3.8-3.6-4-6.800zM22.2 12.500c-3.6-.6-6.6 1-8.2 4 1 2 2.6 2.8 4.2 2.8 2.4-.8 3.8-3.6 4-6.800z')+p_('M12 4.200c3 3 4.2 6.2 4 9.2-.2 3-1.8 5.2-4 6.4-2.2-1.2-3.8-3.4-4-6.4-.2-3 1-6.2 4-9.200z'),
leaf:p_('M20.8 3.200C9.5 3 3.5 8.5 4.6 18.2 14.5 19.3 20.8 13.5 20.8 3.200z')+s_('M3 21.500c2-5 5.5-9 11-12l.8 1.400C9.8 14 6.8 17.5 5 22z'),
spark:p_('M11 2.500l2.3 6.2 6.2 2.3-6.2 2.300L11 19.500l-2.3-6.200L2.5 11l6.2-2.300z')+s_('M19 14.500l1.2 2.9 2.8 1.1-2.8 1.100L19 22.500l-1.2-2.9-2.8-1.1 2.8-1.100z')});
DUO.fire=p_('M12.5 2c.6 3.8 6 6 6 12.2 0 4.3-2.9 7.3-6.5 7.300s-6.5-3-6.5-7c0-3 1.6-4.7 2.8-6.5.5 1.5 1.2 2.3 2.2 2.700C10.2 7.5 10.8 4.5 12.5 2z')+s_('M12 13c1.6 1.6 2.6 2.8 2.6 4.6 0 1.6-1.1 2.7-2.6 2.700s-2.6-1.1-2.6-2.700c0-1.8 1-3 2.6-4.600z');DUO.bell=p_('M12 2.5c4 0 6.5 2.8 6.5 6.8 0 4.7 2 6 2 7.700H3.500c0-1.7 2-3 2-7.7 0-4 2.5-6.8 6.5-6.800z')+s_('M9 18.500h6a3 3 0 01-6 0z');
DUO.fzt='<g transform="scale(.375)" fill="none" stroke="#000" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"><path d="M57 17H14L9.5 47M11.8 31.5H21M40 17L24 47H35.5M48.5 17L44 47M56 46V46.1"/></g>';
const AIC=id=>/^(foot|bask|vol|beach|hand|crick|golf|bowl)/.test(id)?'ball':/^(padel|ten|squash|bad|tt)/.test(id)?'racket':/^(swim|water|kayak|row|snork)/.test(id)?'swim':/^bike/.test(id)?'bike':/^(box|mart|kick)/.test(id)?'glove':/^(walk|brisk|vbrisk|jog|run|hike|stair|nord|rope|climb|skate|dance|aero)/.test(id)?'shoe':/^(res|circ|cali|hiit)/.test(id)?'move':'heart';
/* ===== الألوان والخلفية ===== */
const THEMES=[['bloom','التوت الناعم','#9c2f6b','#ffc9b5'],['lav','اللافندر','#6d4a9e','#ffd0e4'],['track','المضمار','#c62f1b','#ffd23f'],['sea','البحر','#00636b','#ffb347'],['pitch','الملعب','#1c6b38','#d8f34e'],['royal','الأزرق الملكي','#1f45c4','#ffd23f'],['violet','البنفسجي','#5a2ca8','#ff9ecb'],['sunset','الغروب','#b8400a','#8be8e0'],['rose','الوردي','#b3226b','#ffd7a1'],['night','الليل','#26304a','#5ee0c5']];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join(''),mixc=(a,b,u)=>{const x=rgb(a),y=rgb(b);return hex(x.map((v,i)=>v+(y[i]-v)*u))},lum=h=>{const[r,g,b]=rgb(h).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b},ctr=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const fit=(c,on,to,min)=>{let o=c;for(let u=.05;ctr(o,on)<min&&u<=1;u+=.05)o=mixc(c,to,u);return o};
const okHex=h=>/^#[0-9a-f]{6}$/i.test(h||'');
let TH={m:'#c62f1b',a:'#ffd23f'};
const tile=(L,z)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${z}" height="${z}" color="#000">${L.map(([n,x,y,s,r])=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-12 -12)">${DUO[n]}</g>`).join('')}</svg>`)}")`;
const LAY=[[['ball',70,64,2.5,-12],['move',262,250,2.8,-28],['fzt',92,300,3.4,0]],[['racket',232,70,2.7,18],['food',48,196,2.5,-8],['medal',300,150,2.1,10]],[['shoe',160,158,2.8,-14],['drop',330,326,2.4,16],['heart',196,334,2.3,-8],['bike',330,40,2.3,0]]];
const LAF=[[['flower',70,64,2.7,-12],['lotus',262,250,2.9,0],['fzt',92,300,3.4,0]],[['leaf',232,70,2.5,18],['food',48,196,2.4,-8],['spark',300,150,2,0]],[['heart',160,158,2.4,-10],['drop',330,326,2.3,16],['flower',196,334,2.1,20],['shoe',330,40,2.3,0]]];
const defTh=u=>u.sx==='f'?'bloom':'track',setPat=f=>{const r=document.documentElement,L=f?LAF:LAY;if(r.dataset.ly===(f?'soft':'sport'))return;r.dataset.ly=f?'soft':'sport';L.forEach((l,i)=>r.style.setProperty('--p'+i,tile(l,380)));r.style.setProperty('--pa',tile(L.flat(),380))};
function applyTheme(u={}){const t=THEMES.find(x=>x[0]===(u.th||defTh(u)))||THEMES.find(x=>x[0]==='track');setPat((u.ly||(u.sx==='f'?'soft':'sport'))==='soft');const m0=u.th==='own'&&okHex(u.m)?u.m:t[2],a0=u.th==='own'&&okHex(u.a)?u.a:t[3],m=fit(m0,'#ffffff','#000000',4.8),a=fit(a0,'#1d1420','#ffffff',6),r=document.documentElement,set=(k,v)=>r.style.setProperty(k,v);
  TH={m,a};set('--sea',`light-dark(${m},${mixc(m,'#000000',.32)})`);set('--sea2',`light-dark(${mixc(m,'#000000',.15)},${mixc(m,'#000000',.45)})`);set('--lane',`light-dark(${mixc(m,'#ffffff',.2)},${mixc(m,'#ffffff',.05)})`);set('--acc',a);set('--btn',`light-dark(#1d1420,${a})`);
  set('--bgt',`light-dark(${mixc(m,'#ffffff',.82)},${mixc(m,'#120b10',.86)})`);set('--b1',`light-dark(${mixc(m,'#ffffff',.3)},${mixc(m,'#120b10',.35)})`);set('--b2',`light-dark(${mixc(a,'#e08a00',.12)},${mixc(a,'#120b10',.62)})`);set('--b3',`light-dark(${mixc(m,'#ffffff',.5)},${mixc(m,'#120b10',.6)})`);
  r.dataset.bg=u.bg||'both';r.dataset.st=u.st||'bold';r.style.colorScheme=u.sch||'';}
{let u={};try{u=JSON.parse(localStorage.getItem('fz-th')||'{}')}catch{}applyTheme(u)}
const uiNow=()=>({...(S.ui||{}),sx:(S.p?.sex||W?.sex)==='f'?'f':'m'}),keepTheme=()=>{applyTheme(uiNow());try{localStorage.setItem('fz-th',JSON.stringify(uiNow()))}catch{}};
function themeHTML(){const u=S.ui||{},th=u.th||defTh(uiNow()),lyn=u.ly||(isF()?'soft':'sport'),b=(k,v,n,d)=>`<button class="chip" data-a="ui" data-k="${k}" data-v="${v}" aria-pressed="${(u[k]||d)===v}">${n}</button>`;
  return`<section class="stack" id="colors"><h2>${ic('palette')} الألوان والخلفية</h2><div class="ths">${THEMES.map(t=>`<button data-a="ui" data-k="th" data-v="${t[0]}" aria-pressed="${th===t[0]}"><span style="background:${t[2]}"><i style="background:${t[3]}"></i></span>${t[1]}</button>`).join('')}</div>
  <h3>ألوانك الخاصة</h3><div class="grid" style="--c:150px"><label class="fl"><span>اللون الأساسي</span><input type="color" id="cm" data-col="m" value="${okHex(u.m)&&th==='own'?u.m:(THEMES.find(t=>t[0]===th)||THEMES[0])[2]}"></label><label class="fl"><span>لون الأزرار والإبراز</span><input type="color" id="ca" data-col="a" value="${okHex(u.a)&&th==='own'?u.a:(THEMES.find(t=>t[0]===th)||THEMES[0])[3]}"></label></div><p class="sm mut">إن كان لونك فاتحا أو غامقا جدا نعدل درجته قليلا لتبقى الكتابة واضحة.</p>
  <h3>شكل الواجهة</h3><div class="chips"><button class="chip" data-a="ui" data-k="ly" data-v="sport" aria-pressed="${lyn==='sport'}">رياضي<small>مضمار وأدوات</small></button><button class="chip" data-a="ui" data-k="ly" data-v="soft" aria-pressed="${lyn==='soft'}">ناعم<small>أزهار وخطوط منحنية</small></button></div><h3>نقش الخلفية</h3><div class="chips">${b('bg','both','أيقونات وخطوط','both')}${b('bg','icons','أيقونات فقط','both')}${b('bg','lines','خطوط فقط','both')}${b('bg','none','بلا نقش','both')}</div><h3>قوة الألوان</h3><div class="chips">${b('st','bold','حيوية','bold')}${b('st','soft','هادئة','bold')}</div><h3>الوضع</h3><div class="chips">${b('sch','','حسب الجهاز','')}${b('sch','light','فاتح','')}${b('sch','dark','داكن','')}</div></section>`}
