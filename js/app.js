const $=s=>document.querySelector(s);
const KEY='lifeverse.v1';
let st=load(),L=st.lang||'en',cs=0,cscore=0,csel=[];
function load(){try{const j=JSON.parse(localStorage.getItem(KEY));if(j&&j.v===1&&j.seen)return j}catch(e){}return{v:1,xp:0,seen:{},quiz:{},sim:null,days:[],lang:'en'}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}
const T=k=>U[L][k],V=a=>a[L==='en'?0:1];
function award(key,xp){if(st.seen[key])return 0;st.seen[key]=1;st.xp+=xp;stamp();save();return xp}
function stamp(){const d=new Date().toISOString().slice(0,10);if(!st.days.includes(d))st.days.push(d)}
function streak(){let n=0,d=new Date();for(;;){const k=d.toISOString().slice(0,10);if(st.days.includes(k)){n++;d.setDate(d.getDate()-1)}else if(n===0){d.setDate(d.getDate()-1);if(!st.days.includes(d.toISOString().slice(0,10)))return 0}else return n}}
const lvl=()=>Math.min(6,Math.floor(st.xp/100));
const pct=s=>(st.seen['l_'+s.id]?50:0)+(st.quiz[s.id]&&st.quiz[s.id].ok?50:0);
function status(s){const p=pct(s);return p===100?['ok',T('done')]:p?['',T('inprog')]:['',T('todo')]}
function applyLang(){document.documentElement.lang=L;document.documentElement.dir=L==='ar'?'rtl':'ltr';$('#lg').textContent=L==='en'?'العربية':'English';document.querySelectorAll('[data-k]').forEach(e=>e.textContent=T(e.dataset.k));$('#q').placeholder=T('search');$('#q').setAttribute('aria-label',T('search'));if(ti>=0)$('#tt').textContent=T('ts')[ti];grid();sim();prog();bridge()}
function grid(){const q=$('#q').value.trim().toLowerCase();const r=S.filter(s=>(V(s.n)+V(s.d)).toLowerCase().includes(q));$('#grid').innerHTML=r.length?r.map(s=>{const t=status(s);return`<button class="card" data-id="${s.id}">${ic(s.i)}<h3>${V(s.n)}</h3><p>${V(s.d)}</p><span class="pill ${t[0]}">${t[1]}</span></button>`}).join(''):`<p class="sub">${T('none')}</p>`}
function openSkill(id){const s=S.find(x=>x.id===id),q=s.q,done=st.seen['l_'+id];
const ord=q.o.map((o,i)=>i).sort(()=>Math.random()-.5);
$('#dc').innerHTML=`<h2>${ic(s.i)} ${V(s.n)}</h2><h3>${T('learn')}</h3><ul>${s.l.map(x=>`<li>${V(x)}</li>`).join('')}</ul><button class="btn" id="ml" ${done?'disabled':''}>${done?T('learned'):T('mark')}</button><h3>${T('check')}</h3><p>${V(q.p)}</p><div id="qo">${ord.map(i=>`<button class="opt" data-i="${i}">${V(q.o[i])}</button>`).join('')}</div><div id="qf" aria-live="polite"></div><p><button class="btn g" id="cl">${T('close')}</button></p>`;
$('#dlg').showModal();
$('#ml').onclick=()=>{award('l_'+id,10);openSkill(id);grid();prog()};
$('#cl').onclick=()=>$('#dlg').close();
$('#qo').onclick=e=>{const b=e.target.closest('.opt');if(!b)return;const ok=+b.dataset.i===0;
document.querySelectorAll('#qo .opt').forEach(o=>{o.disabled=true;o.classList.add(+o.dataset.i===0?'good':'bad')});
const qs=st.quiz[id]||{tries:0,ok:false};qs.tries++;let g=0;if(ok){qs.ok=true;g=award('q_'+id,30)}st.quiz[id]=qs;if(id===dsk().id)award('d_'+today(),15);stamp();save();
$('#qf').innerHTML=`<div class="fb"><b>${ok?T('right'):T('wrong')}</b> ${V(q.e)}<br>${ok?(g?T('xpn')+': +'+g:T('again')):''}</div>`;grid();prog()}}
function crisis(el){
if(cs<CR.length){const s=CR[cs];el.innerHTML=`<p class="note">${T('step')} ${cs+1} ${T('of')} ${CR.length}</p><p><b>${V(s.p)}</b></p>${s.o.map((o,i)=>`<button class="opt" data-i="${i}">${V(o)}</button>`).join('')}<p class="note">${T('foot').split('.')[0]}.</p>${csel.length?'':''}`;
el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const o=s.o[+b.dataset.i];cscore+=o[2];csel.push(o);
el.innerHTML=`<div class="fb">${V(s.o[+b.dataset.i].slice(0,2))}<br><b>${L==='en'?o[3]:o[4]}</b></div><button class="btn" id="nx">${cs+1<CR.length?T('step')+' '+(cs+2):T('res')}</button>`;$('#nx').onclick=()=>{cs++;if(cs===CR.length)finish();sim()}})}
else{const p=cscore>=5?'pass':cscore>=3?'mid':'low';const g=st.sim&&st.sim.rewarded?0:0;
el.innerHTML=`<h3>${T('res')}</h3><div class="stats"><div class="stat"><b>${cscore}/6</b><span>${T('score')}</span></div></div><div class="fb">${T(p)}</div><button class="btn" id="rp">${T('replay')}</button>`;
$('#rp').onclick=()=>{cs=0;cscore=0;csel=[];sim()}}}
function finish(){const g=award('sim',20+cscore*10);const best=Math.max(cscore,st.sim?st.sim.best:0);st.sim={best,last:cscore};if(cscore>=5)st.seen['b_crisis']=1;stamp();save();prog()}
function prog(){const done=S.filter(s=>pct(s)===100).length,bad=S.filter(s=>pct(s)===100).map(s=>V(s.n)+' · '+T('bs')),cb=st.seen['b_crisis']?[T('cn')]:[];const b=[...bad,...cb];
const any=st.xp>0||st.days.length>0;const l=lvl(),nxt=Math.min(100,st.xp%100);
$('#prog').innerHTML=`${any?'':`<p class="sub">${T('empty')}</p>`}<p><b>${T('daily')}:</b> ${T('dsub')} ${V(dsk().n)} ${st.seen['d_'+today()]?'<span class="pill ok">'+T('dd')+'</span>':'(+15 XP)'} <button class="btn g" id="dbtn">${T('learn')}</button></p><div class="stats"><div class="stat"><b>${st.xp}</b><span>${T('xp')}</span></div><div class="stat"><b>${l+1} · ${T('lv')[l]}</b><span>${T('lvl')}</span></div><div class="stat"><b>${streak()}</b><span>${T('streak')}</span></div><div class="stat"><b>${done}/8</b><span>${T('sk')}</span></div></div><div class="bar" role="progressbar" aria-valuenow="${nxt}" aria-valuemin="0" aria-valuemax="100"><i style="width:${l===6?100:nxt}%"></i></div>${S.map(s=>`<div>${V(s.n)} <small>${pct(s)}%</small><div class="bar"><i style="width:${pct(s)}%"></i></div></div>`).join('')}${radar()}<h3>${T('badges')}</h3><p>${b.length?b.map(x=>`<span class="pill ok">${x}</span> `).join(''):T('nob')}</p><button class="btn g" id="ex">${T('exp')}</button> <button class="btn g" id="imb">${T('imp')}</button><input type="file" id="im" accept="application/json" hidden> <button class="btn g" id="rs">${T('reset')}</button>`;
$('#dbtn').onclick=()=>openSkill(dsk().id);$('#ex').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(st)],{type:'application/json'}));a.download='lifeverse-progress.json';a.click()};$('#imb').onclick=()=>$('#im').click();$('#im').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const j=JSON.parse(t);if(j.v!==1||typeof j.xp!=='number'||!j.seen||!j.quiz||!Array.isArray(j.days))throw 0;st=j;L=st.lang||L;save();applyLang()}catch(x){alert(T('badf'))}})};
$('#rs').onclick=()=>{$('#dc').innerHTML=`<p>${T('rq')}</p><button class="btn" id="y" style="background:var(--dn)">${T('yes')}</button> <button class="btn g" id="n">${T('no')}</button>`;$('#dlg').showModal();$('#n').onclick=()=>$('#dlg').close();$('#y').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}st={v:1,xp:0,seen:{},quiz:{},sim:null,days:[],lang:L};cs=0;cscore=0;save();$('#dlg').close();applyLang()}}}
$('#grid').onclick=e=>{const c=e.target.closest('.card');if(c)openSkill(c.dataset.id)};
$('#q').oninput=grid;
$('#lg').onclick=()=>{L=L==='en'?'ar':'en';st.lang=L;save();applyLang()};
/* Orbit hero: real perspective projection of 8 skill nodes */
(function(){const c=$('#c'),x=c.getContext('2d'),stars=Array.from({length:70},()=>[Math.random(),Math.random(),Math.random()*.6+.1]);let w,h,t=0;const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function size(){const r=c.getBoundingClientRect(),d=devicePixelRatio||1;w=c.width=r.width*d;h=c.height=r.height*d}
function draw(){x.clearRect(0,0,w,h);stars.forEach(a=>{x.fillStyle='rgba(155,169,199,'+a[2]+')';x.fillRect(a[0]*w,((a[1]+t*.02)%1)*h,1.5,1.5)});const R=w*.34,cx=w/2,cy=h/2;
const g=x.createRadialGradient(cx,cy,0,cx,cy,R*.9);g.addColorStop(0,'#5965F266');g.addColorStop(1,'#5965F200');x.fillStyle=g;x.fillRect(0,0,w,h);
x.beginPath();x.arc(cx,cy,w*.055,0,7);x.fillStyle='#23D5C5';x.fill();
const pts=S.map((s,i)=>{const a=t+i*Math.PI/4,tilt=.45,px=Math.cos(a)*R,pz=Math.sin(a)*R,py=pz*Math.sin(tilt);const sc=1/(1-pz*Math.cos(tilt)/(w*1.2));return{x:cx+px*sc,y:cy+py*sc,z:pz,s:sc,i:s.i}}).sort((a,b)=>a.z-b.z);
x.strokeStyle='#ffffff22';x.lineWidth=1;x.beginPath();x.ellipse(cx,cy,R,R*.45,0,0,7);x.stroke();
pts.forEach(p=>{x.globalAlpha=.55+.45*(p.z+R)/(2*R);x.beginPath();x.arc(p.x,p.y,w*.045*p.s,0,7);x.fillStyle='#172440';x.fill();x.strokeStyle='#5965F2';x.stroke();x.save();x.translate(p.x-w*.03*p.s,p.y-w*.03*p.s);x.scale(w*.06*p.s/24,w*.06*p.s/24);x.strokeStyle='#23D5C5';x.lineWidth=1.6;x.lineCap='round';x.stroke(new Path2D(IC[p.i]));x.restore()});x.globalAlpha=1}
function loop(){t+=.006;draw();if(!rm&&!document.hidden)requestAnimationFrame(loop)}
size();addEventListener('resize',()=>{size();draw()});rm?draw():loop()})();
const today=()=>new Date().toISOString().slice(0,10),dsk=()=>S[Math.floor(Date.parse(today())/864e5)%8];
let tab='cr',ti=-1,bc=0,bt=null,tsel=new Set(),W=[3,3,3,3];
const TK=[4,3,3,8,2,1,1,3],DM=[[5,4,3,1],[3,2,5,3],[2,5,4,5]],BP=[['inh',4,1.6],['hold',4,1.6],['out',6,1]],TS=['home','skills','lab','progress'];
function sim(){stopBr();const p=$('#sim');$('#tabs').innerHTML=['cr','tm','dc','br'].map((k,i)=>`<button class="tab" role="tab" aria-selected="${k===tab}" data-t="${k}">${T('t'+(i+1))}</button>`).join('');({cr:crisis,tm:timeCh,dc:decide,br:breathe})[tab](p)}
function timeCh(p,f){const u=[...tsel].reduce((a,i)=>a+TK[i],0);
p.innerHTML=`<p>${T('td')}</p><div class="bar"><i style="width:${Math.min(100,u/24*100)}%;${u>24?'background:var(--dn)':''}"></i></div><p class="note">${T('used')}: ${u}/24 ${T('hrs')}</p><div class="tg">${TK.map((h,i)=>`<button class="opt tk" aria-pressed="${tsel.has(i)}" data-i="${i}">${T('tl')[i]} <b>${h}${T('hrs')}</b></button>`).join('')}</div><button class="btn" id="ev">${T('tev')}</button><div id="evo" aria-live="polite"></div>`;
p.querySelectorAll('.tk').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;tsel.has(i)?tsel.delete(i):tsel.add(i);timeCh(p,i)});
if(f!==undefined)p.querySelector('.tk[data-i="'+f+'"]').focus();
$('#ev').onclick=()=>{const c=[tsel.has(3),tsel.has(0),tsel.has(1),tsel.has(2),tsel.has(4),u<=24],n=c.filter(Boolean).length,g=n===6?award('time',30):0;stamp();save();$('#evo').innerHTML=`<div class="fb"><b>${T('tr')}: ${n}/6</b>${c.map((k,i)=>`<br>${T('tc')[i]}: <span class="pill ${k?'ok':''}">${T(k?'met':'miss')}</span>`).join('')}${g?'<br>'+T('xpn')+': +'+g:''}</div>`;prog()}}
function decide(p){p.innerHTML=`<p>${T('dec')}</p>${T('dcrit').map((c,i)=>`<label>${c}: <output id="o${i}">${W[i]}</output><input type="range" min="0" max="5" value="${W[i]}" data-i="${i}" style="width:100%;accent-color:var(--ac2)"></label>`).join('')}<div id="dr"></div><p class="note">${T('dnote')}</p><button class="btn" id="ds">${T('dsave')}</button><div id="dm"></div>`;
const upd=()=>{const tot=W.reduce((a,b)=>a+b,0)||1,r=DM.map((s,j)=>({n:T('dopt')[j],v:Math.round(s.reduce((a,x,i)=>a+x*W[i],0)/(tot*5)*100)})),m=Math.max(...r.map(x=>x.v));$('#dr').innerHTML=`<p><b>${T('dwin')}: ${r.find(x=>x.v===m).n}</b></p>`+r.map(x=>`<div>${x.n} <small>${x.v}%</small><div class="bar"><i style="width:${x.v}%"></i></div></div>`).join('')};
p.oninput=e=>{const i=e.target.dataset.i;if(i===undefined)return;W[i]=+e.target.value;$('#o'+i).textContent=W[i];upd()};upd();
$('#ds').onclick=()=>{const g=award('dec',20);stamp();save();$('#dm').innerHTML=`<div class="fb">${g?T('xpn')+': +'+g:T('again')}</div>`;prog()}}
function stopBr(){clearTimeout(bt);bt=null}
function breathe(p){p.oninput=null;p.innerHTML=`<p>${T('br')}</p><div class="orb" id="orb" aria-hidden="true"></div><p id="bl" aria-live="polite" style="text-align:center;font-size:20px">${T('cyc')}: 0/3</p><p style="text-align:center"><button class="btn" id="bb">${T('bstart')}</button></p><p class="note">${T('bnote')}</p>`;
$('#bb').onclick=()=>{if(bt){stopBr();$('#bb').textContent=T('bstart');$('#orb').style.transform='scale(1)';return}bc=0;$('#bb').textContent=T('bstop');ph(0)}}
function ph(i){const o=$('#orb');if(!o)return;const[k,s,sc]=BP[i];$('#bl').textContent=T(k)+' · '+T('cyc')+': '+bc+'/3';o.style.transitionDuration=s+'s';o.style.transform='scale('+sc+')';bt=setTimeout(()=>{if(i===2){bc++;if(bc===3){const g=award('br',10);stamp();save();stopBr();o.style.transform='scale(1)';$('#bb').textContent=T('bstart');$('#bl').textContent=T('cyc')+': 3/3'+(g?' · +'+g+' XP':'');prog();return}}ph((i+1)%3)},s*1000)}
function tour(i){ti=i;const b=$('#tb');if(i<0||i>=TS.length){ti=-1;b.hidden=true;return}b.hidden=false;$('#tt').textContent=T('ts')[i];$('#'+TS[i]).scrollIntoView({behavior:'smooth'})}
$('#tabs').onclick=e=>{const b=e.target.closest('.tab');if(b){tab=b.dataset.t;sim()}};
$('#tr').onclick=()=>tour(0);$('#tn').onclick=()=>tour(ti+1);$('#tp').onclick=()=>tour(ti-1);$('#te').onclick=()=>tour(-1);
$('#grid').onmousemove=e=>{const c=e.target.closest('.card');if(c){const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}};
stamp();save();applyLang();
