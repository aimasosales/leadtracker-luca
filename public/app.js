const $=s=>document.querySelector(s),STAGES=['Messaged','Replied','In conversation','Call booked','Proposal sent','Won','Nurture','Lost'];
// the passcode is asked for on every visit and never saved
let leads=[],pw='';try{sessionStorage.removeItem('pw')}catch{}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function csv(t){const R=[[]];let v='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){v+='"';i++}else q=false}else v+=c}else if(c=='"')q=true;else if(c==','){R.at(-1).push(v);v=''}else if(c=='\n'){R.at(-1).push(v);v='';R.push([])}else if(c!='\r')v+=c}R.at(-1).push(v);const h=R.shift().map(x=>x.trim().toLowerCase());return R.filter(r=>r.some(Boolean)).map(r=>Object.fromEntries(h.map((k,i)=>[k,(r[i]||'').trim()])))}
const today=()=>new Date().toLocaleDateString('en-CA');
function merge(rows){const m=new Map;rows.sort((a,b)=>(a['submitted at']||'').localeCompare(b['submitted at']||''));for(const r of rows){const k=(r['ig handle']||'').toLowerCase().replace(/^.*instagram\.com\/|^@|[\/?].*$/g,'');if(!k)continue;const l=m.get(k)||{k,seen:new Set,start:(r['submitted at']||today()).slice(0,10)};for(const[n,v]of Object.entries(r))if(v)l[n]=v;if(r['first contact date'])l.start=r['first contact date'];l.seen.add(r.stage||l.stage||'Messaged');m.set(k,l)}return[...m.values()].map(l=>({...l,stage:l.stage||'Messaged',days:Math.max(0,Math.round((new Date(today())-new Date(l.start))/864e5))||0}))}
const closed=l=>l.stage=='Won'||l.stage=='Lost',due=l=>!closed(l)&&l['next follow up']&&l['next follow up']<=today();
const reached=(l,from)=>STAGES.slice(from,6).some(s=>l.seen.has(s));
function bars(items){const max=Math.max(1,...items.map(x=>x[1]));return items.map(([n,c])=>`<div class="bar"><span>${n}</span><span><i style="width:${c/max*100}%"></i></span><span>${c}</span></div>`).join('')}
function dash(){const n=leads.length,pct=x=>n?Math.round(x/n*100)+'%':'0%',d=leads.filter(due).sort((a,b)=>a['next follow up'].localeCompare(b['next follow up'])),none=leads.filter(l=>!closed(l)&&!l['next follow up']).length,obj=leads.filter(l=>l['objections or concerns']&&!closed(l)).slice(-6).reverse();
const card=(a,b,c='')=>`<div class="box"><span class="num ${c}">${b}</span><span class="mu">${a}</span></div>`;
$('#dash').innerHTML=`<div class="grid">${card('Leads tracked',n)}${card('Reply rate',pct(leads.filter(l=>reached(l,1)).length))}${card('Reached a call',leads.filter(l=>reached(l,3)).length)}${card('Follow ups due',d.length,d.length?'late':'')}${card('Open with no next date',none)}</div>
<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))"><div class="box"><h2>Where they are now</h2>${bars(STAGES.map(s=>[s,leads.filter(l=>l.stage==s).length]))}</div>
<div class="box"><h2>Follow up today</h2>${d.map(l=>`<div class="row"><span>@${esc(l.k)} <small>${esc(l['next follow up'])}</small></span><button data-up="${esc(l.k)}">Update</button></div>`).join('')||'<p class="mu">Nothing due.</p>'}</div>
<div class="box"><h2>By account</h2>${bars(['GHK','Luca'].map(a=>[a,leads.filter(l=>l['outreached from']==a).length]))}</div>
<div class="box"><h2>Latest objections</h2>${obj.map(l=>`<p><small>@${esc(l.k)}</small><br>${esc(l['objections or concerns'])}</p>`).join('')||'<p class="mu">None logged yet.</p>'}</div></div>`}
function list(){const q=$('#q').value.toLowerCase(),s=$('#st').value,a=$('#ac').value;
$('#list').innerHTML=leads.filter(l=>(!s||l.stage==s)&&(!a||l['outreached from']==a)&&[l.k,l['what they do'],l['objections or concerns']].join(' ').toLowerCase().includes(q)).sort((x,y)=>due(y)-due(x)).map(l=>`<details><summary><span><b>@${esc(l.k)}</b><br><small>${esc(l['what they do'])}</small></span><span class="pill ${esc(l.stage.split(' ')[0])}">${esc(l.stage)}</span><span>Brand ${esc(l['personal brand score']||'?')}/10</span><span>${l.days} days</span><span class="${due(l)?'late':'mu'}">${esc(l['next follow up']||'No next date')}</span></summary><div class="body"><p><small>Needs</small><br>${esc(l['help they need']||'Not logged')}</p><p><small>Objections</small><br>${esc(l['objections or concerns']||'None logged')}</p><p class="mu">ICP fit: ${esc(l['icp fit']||'not set')}. Account: ${esc(l['outreached from']||'not set')}.</p><button data-up="${esc(l.k)}">Update</button><button data-copy="${esc(l.k)}">Copy for group</button><button data-ig="${esc(l.k)}">Open IG</button></div></details>`).join('')||'<p class="mu">No leads match. Add one in Log a lead.</p>'}
function tab(t,ig){document.querySelectorAll('[data-t]').forEach(b=>b.dataset.t==t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));for(const i of['dash','leads','log','calls','nums','sops','links'])$('#'+i).hidden=i!=t;glass(t=='log'?'leads':t);if(t=='calls'&&D)calls();if(t=='log'&&(ig||!$('#f').dataset.tallySrc)){const f=$('#f');f.removeAttribute('src');f.dataset.tallySrc=`https://tally.so/embed/9Ndp44?alignLeft=1&hideTitle=1&dynamicHeight=1`+(ig?'&ig='+encodeURIComponent(ig):'');if(window.Tally)Tally.loadEmbeds()}}
function note(t,sample){$('#note').innerHTML=t+(sample?' <button id="demo">Show sample data</button>':'')}
function demo(){const d=n=>new Date(Date.now()+n*864e5).toLocaleDateString('en-CA'),r=(h,o,s,w,b,first,next,obj)=>({'submitted at':d(first),'ig handle':h,'outreached from':o,stage:s,'what they do':w,'personal brand score':b,'help they need':'Personal brand, China access','icp fit':'Strong','first contact date':d(first),'next follow up':d(next),'objections or concerns':obj});
leads=merge([r('sample_founder','GHK','Replied','Sample: e-com founder','4',-9,-1,'Sample: not sure about posting on camera'),r('sample_sourcing','Luca','Call booked','Sample: sourcing agency','6',-21,2,'Sample: wants to see results first'),r('sample_trader','GHK','Messaged','Sample: investor','7',-2,3,'')]);dash();list();note('Sample data only. These are not real leads. Press Refresh to load your sheet.')}
async function getData(){const r=await fetch('/api/data',{headers:{'x-passcode':encodeURIComponent(pw)},cache:'no-store'});if(r.status==401)throw new Error('pass');if(!r.ok)throw new Error('server');return r.json()}
function show(d){try{leads=d.csv?merge(csv(d.csv)):[];note(!d.csv?'Could not reach the leads sheet. The rest still works. Press Refresh to try again.':leads.length?'':'Your sheet has no leads yet. Add one in Log a lead.',!!d.csv&&!leads.length)}catch{leads=[];note('The leads sheet came back in a shape I could not read.')}dash();list();extras(d)}
async function load(){note('Loading your sheet');try{show(await getData())}catch{note('Could not refresh. Check your connection and try again.')}}
async function open_(){$('#err').textContent='';$('#go').disabled=true;let d;try{d=await getData()}catch(e){$('#err').textContent=e.message=='pass'?'Wrong passcode.':'Could not load. Try again.';$('#pw').value='';$('#pw').focus();return}finally{$('#go').disabled=false}
$('#pw').value='';$('#gate').hidden=true;$('#app').hidden=$('#acts').hidden=$('#barwrap').hidden=false;show(d);route()}
$('#st').innerHTML='<option value="">All stages</option>'+STAGES.map(s=>`<option>${s}</option>`).join('');
$('#go').onclick=()=>{pw=$('#pw').value.trim();open_()};$('#pw').onkeydown=e=>{if(e.key=='Enter')$('#go').click()};
$('#q').oninput=$('#st').onchange=$('#ac').onchange=list;$('#ref').onclick=load;
document.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(b.id=='demo')demo();if(d.t){if(location.hash=='#/'+d.t)route();location.hash='#/'+d.t;scrollTo(0,0)}if(d.up){history.replaceState(null,'','#/log');tab('log',d.up)};if(d.ig)window.open('https://instagram.com/'+encodeURIComponent(d.ig),'_blank','noopener');if(d.copy){const l=leads.find(x=>x.k==d.copy);navigator.clipboard.writeText(`@${l.k} | ${l['what they do']||'?'}\nStage: ${l.stage} (${l.days} days)\nBrand: ${l['personal brand score']||'?'}/10 | Fit: ${l['icp fit']||'?'}\nNeeds: ${l['help they need']||'?'}\nConcerns: ${l['objections or concerns']||'none yet'}`);b.textContent='Copied'}};

// ---- Numbers, SOPs and Links. The words come from /api/data after the passcode, see content/.
let D=null,src='form',say={q:'',g:''},me='';try{me=localStorage.getItem('me')||''}catch{}
const fill=s=>s.replace(/\[you\]/g,me||'[you]').replace('[booking link]',D.sops.links.booking||'[booking link]');
const lines=a=>`<div class="say">${a.map(s=>`<button data-line="${esc(fill(s))}" title="Tap to copy">${esc(fill(s))}</button>`).join('')}</div>`;
const keys=a=>a&&a.length?`<ul class="keys">${a.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:'';
const wire=d=>`<svg class="wire" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
const p100=(a,b)=>Math.round(a/b*100)+'%';
const GO={keep:'Keep going',later:'Save a date',luca:'Ask Luca',stop:'Stop here'};

function numbers(){const N=D.numbers;
const bar=(l,n,max,p,why)=>`<div><div class="l"><b>${esc(l)}</b><span>${n==null?esc(why||'No data'):n+(p?` <span class="pct">${p}</span>`:'')}</span></div><i class="${n==null?'none':''}" style="width:${n==null?100:n/max*100}%"></i></div>`;
$('#nums').innerHTML=`<p class="mu" style="margin-bottom:14px">Updated ${esc(N.updated)}. The Home tab is live from the leads sheet, these are updated by hand.</p>
<div class="grid">${N.top.map(t=>`<div class="box"><span class="num">${t.n==null?'–':t.n}</span><b>${esc(t.label)}</b><br><span class="mu">${t.of?`<span class="pct">${p100(t.n,t.of)}</span> `:''}${esc(t.note)}</span></div>`).join('')}</div>
<div class="two">${N.funnels.map(f=>{const m=f.steps[0][1];return`<div class="card"><h2>${esc(f.title)}</h2><p class="mu">${esc(f.source)}</p><div class="fn">${f.steps.map((s,i)=>bar(s[0],s[1],m,i&&s[1]!=null?p100(s[1],f.base?m:f.steps[i-1][1]):'',s[2])).join('')}</div><p class="now">${esc(f.say)}</p></div>`}).join('')}
${N.splits.map(f=>`<div class="card"><h2>${esc(f.title)}</h2><p class="mu">${esc(f.source)}</p><div class="fn">${f.parts.map(s=>bar(s[0],s[1],f.total,p100(s[1],f.total))).join('')}</div></div>`).join('')}
<div class="card"><h2>No number yet</h2>${N.missing.map(m=>`<p style="margin-top:12px"><b>${esc(m[0])}</b><br><span class="mu">${esc(m[1])}</span></p>`).join('')}</div></div>`}

function links(){$('#links').innerHTML=`<div class="two">${D.links.map(g=>`<div class="card"><h2>${esc(g.group)}</h2>${g.items.map(i=>`<a class="lk" href="${esc(i.url)}" target="_blank" rel="noopener noreferrer"><b>${esc(i.name)}</b><span>${esc(i.note)}</span></a>`).join('')}</div>`).join('')}</div>`}

const PAGES={flow:'Master flow',setting:'Setter flow',booked:'After they book',say:'When they say...',daily:'Every day'};
function branch(b,cls){const t=b.link?'a':'div';return`<${t} class="br ${cls}" ${b.link?`href="${esc(b.link)}"`:''}><b>${esc(b.label)}</b><span>${esc(b.do||'')}</span>${b.link?'<em>Open the script</em>':''}</${t}>`}
const P={
flow(){const S=D.sops,s=S.sources.find(x=>x.id==src);return`<div class="flow"><p class="lead">Start at the top. Left means fix that first. Right means keep moving. Tap any message to copy it.</p>
<div class="node"><header><b class="t">Where did they come from?</b></header><div class="src" style="margin-top:12px">${S.sources.map(x=>`<button data-src="${x.id}" aria-pressed="${x.id==src}">${esc(x.name)}</button>`).join('')}</div>
<p style="margin-top:14px"><b>${esc(s.heat)}.</b> <span class="mu">Reply: ${esc(s.speed.toLowerCase())}</span></p>${lines(s.say)}${keys(s.notes)}</div>${wire('M50 0V30')}
${S.flow.map((f,i)=>`<div class="node ${f.big?'big':''}"><header><b class="t">${f.n}. ${esc(f.title)}</b><small>${esc(f.who)}</small></header>${lines(f.say)}${keys(f.notes)}</div>${wire('M50 0V15M25 30V15H75V30')}
<div class="fork">${branch(f.left,f.split?'eq':'fix')}${branch(f.right,f.split?'eq':'go')}</div>${f.extra?`<div class="more">${f.extra.map(e=>`<a href="${esc(e.link)}">${esc(e.label)}</a>`).join('')}</div>`:''}
${i<S.flow.length-1?wire(f.split?'M25 0V15H75V0M50 15V30':'M75 0V15H50V30'):''}`).join('')}</div>`},
setting(id){const S=D.sops,k=S.offers[id]?id:'network',o=S.offers[k];return`<div class="pick">${Object.entries({network:'Network',brand:'Personal brand',both:'Both, or not sure'}).map(([x,n])=>`<a href="#/setting/${x}" ${x==k?'aria-current="true"':''}>${n}</a>`).join('')}</div>
<h2>${esc(o.frame)}</h2><p class="lead">${esc(o.why)}</p><p class="mu" style="margin-bottom:24px">You'll hear: ${o.hear.map(esc).join(', ')}</p>
<ol class="steps">${o.steps.map((s,i)=>`<li data-n="${i+1}"><h3>${esc(s.t)}</h3>${lines(s.say)}<p class="mu">${esc(s.note)}</p></li>`).join('')}</ol>
<div class="two"><div class="card"><h3>Never</h3>${keys(o.never)}</div><div class="card"><h3>Next</h3><p>${k=='both'?'Pick a side above, then follow that one.':'Check the money, then who decides, then send the calendar.'}</p><p style="margin-top:8px"><a style="color:var(--gold)" href="#/flow">Back to the master flow</a></p></div></div>`},
booked(){const S=D.sops;return`<p class="lead">From the moment they book until Luca is done. In order.</p>${S.booked.map(b=>`<div class="card" id="b-${b.id}"><small>${esc(b.when)}</small><h2>${esc(b.title)}</h2>${b.intro?`<p class="mu">${esc(b.intro)}</p>`:''}
${b.lines?`<dl class="kv">${b.lines.map(l=>`<dt>${esc(l[0])}</dt><dd>${lines([l[1]])}</dd>`).join('')}</dl>`:''}
${b.steps?`<dl class="kv">${b.steps.map(l=>{const m=l[1].match(/^"([^"]+)"$/);return`<dt>${esc(l[0])}</dt><dd>${m?lines([m[1]]):`<p>${esc(l[1])}</p>`}</dd>`}).join('')}</dl>`:''}
${b.text?`<pre>${esc(b.text)}</pre><button data-line="${esc(b.text)}">Copy this</button>`:''}${b.say?lines(b.say):''}
${b.kind=='resources'?`<dl class="kv">${S.resources.map(r=>{const u=S.links[r.key];return`<dt>${esc(r.want)}</dt><dd><p>${u?`<a style="color:var(--gold)" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(r.name)}</a>`:`${esc(r.name)} <span class="mu">(link not added yet)</span>`}</p>${lines([r.frame])}</dd>`}).join('')}</dl>`:''}
${b.note?`<p class="mu" style="margin-top:12px">${esc(b.note)}</p>`:''}</div>`).join('')}`},
say(){const S=D.sops,gs=[...new Set(S.says.map(x=>x.g))];return`<input id="sq" placeholder="Search what they said" aria-label="Search what they said" value="${esc(say.q)}" style="width:100%;max-width:420px"><div class="chips">${['',...gs].map(g=>`<button data-g="${esc(g)}" aria-pressed="${g==say.g}">${esc(g||'All')}</button>`).join('')}</div><div id="sl" class="two"></div>`},
daily(){const S=D.sops,t=ticks();return`<div class="two"><div class="card"><h2>Before you log off</h2><p class="mu" style="margin-bottom:12px">Ticks stay on this phone and clear every day.</p>${S.daily.map((x,i)=>`<label class="tick"><input type="checkbox" data-tick="${i}" ${t.includes(i)?'checked':''}><span>${esc(x)}</span></label>`).join('')}</div><div class="card"><h2>Rules</h2>${keys(S.rules)}</div></div>`}};
function ticks(){try{const t=JSON.parse(localStorage.getItem('ticks')||'{}');return t.d==today()?t.v:[]}catch{return[]}}
function sayList(){const q=say.q.toLowerCase();$('#sl').innerHTML=D.sops.says.filter(x=>(!say.g||x.g==say.g)&&(x.q+' '+x.a.join(' ')+x.note).toLowerCase().includes(q)).map(x=>`<div class="card" id="s-${x.id}" style="margin:0"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><h3 style="font-size:16px">${x.event?esc(x.q):'"'+esc(x.q)+'"'}</h3><span class="tag ${x.go}">${GO[x.go]}</span></div>${lines(x.a)}<p class="mu">${esc(x.note)}</p></div>`).join('')||'<p class="mu">Nothing for that yet. Ask in the group, then add it here.</p>'}
function sops(p,id){if(p=='say'&&id)say={q:'',g:''};$('#sops').innerHTML=`<div class="sub">${Object.entries(PAGES).map(([k,n])=>`<a href="#/${k}" ${k==p?'aria-current="page"':''}>${n}</a>`).join('')}</div>${p=='daily'?'':`<label class="me">Your name in the messages <input id="me" value="${esc(me)}" autocomplete="given-name" maxlength="30"></label>`}${P[p](id)}`;
if(p=='say')sayList();const el=id&&document.getElementById((p=='say'?'s-':'b-')+id);if(el){el.classList.add('hit');el.scrollIntoView()}else if(p=='setting')scrollTo(0,0)}
function extras(d){D=d;numbers();links();if(!$('#sops').hidden)route()}
function route(){if(!D)return;const[,t,id]=location.hash.split('/');if(PAGES[t]||t=='sops'){tab('sops');sops(PAGES[t]?t:'flow',id)}else tab(['dash','leads','log','calls','nums','links'].includes(t)?t:'dash')}
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.src){src=d.src;const y=scrollY;sops('flow');scrollTo(0,y)}
if(d.g!==undefined){say.g=d.g;document.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x==b));sayList()}
if(d.line)navigator.clipboard.writeText(d.line).then(()=>{const o=b.textContent;if(b.classList.contains('ok'))return;b.classList.add('ok');b.textContent='Copied';setTimeout(()=>{b.textContent=o;b.classList.remove('ok')},900)})});
document.addEventListener('input',e=>{if(e.target.id=='sq'){say.q=e.target.value;sayList()}});
document.addEventListener('change',e=>{const t=e.target;if(t.id=='me'){me=t.value.trim();try{localStorage.setItem('me',me)}catch{}route()}
if(t.dataset.tick)try{localStorage.setItem('ticks',JSON.stringify({d:today(),v:[...document.querySelectorAll('[data-tick]:checked')].map(x=>+x.dataset.tick)}))}catch{}});

// ---- Liquid glass tab bar: the lens springs from wherever it is to the tab you tap
const bar={x:null,raf:0,on:''},tabs=[...document.querySelectorAll('.gbar button')];
const Z=.53,WN=11.1,WD=WN*Math.sqrt(1-Z*Z),ZK=Z/Math.sqrt(1-Z*Z),spring=t=>1-Math.exp(-Z*WN*t)*(Math.cos(WD*t)+ZK*Math.sin(WD*t));
function glassPaint(){const w=$('#barwrap').clientWidth,c=(w-16)/tabs.length,lw=c+10;$('#lens').style.width=lw+'px';$('#lens').style.transform=`translateX(${8+c*(bar.x+.5)-lw/2}px)`;
// neighbours lean away from the lens a little, like the original
tabs.forEach((b,i)=>{const d=i-bar.x;b.style.width=c+'px';b.style.left=8+c*i+'px';b.style.transform=`translateX(${Math.max(-1,Math.min(1,d))*Math.max(0,1.6-Math.abs(d)*.4)*2}px)`})}
function glass(t){const n=tabs.findIndex(b=>b.dataset.t==t);bar.on=t;tabs.forEach((b,i)=>i==n?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));$('#lens').classList.toggle('on',n>=0);cancelAnimationFrame(bar.raf);
if(n<0){if(bar.x==null)bar.x=0;return glassPaint()}
if(bar.x==null||matchMedia('(prefers-reduced-motion: reduce)').matches){bar.x=n;return glassPaint()}
const from=bar.x,t0=performance.now();(function tick(now){const s=Math.max(0,(now-t0)/1000),p=s>1.2?1:spring(s);bar.x=from+(n-from)*p;glassPaint();if(p!==1)bar.raf=requestAnimationFrame(tick)})(t0)}
new ResizeObserver(()=>{if(bar.x!=null)glassPaint()}).observe($('#barwrap'));

// ---- Call flow, see content/calls.js
const small=matchMedia('(max-width:820px)');let mode='',picks=[];try{mode=localStorage.getItem('cfmode')||''}catch{}
const cbox=(id,extra='')=>{const b=D.calls.boxes[id];return`<div class="cb ${b.color}" data-b="${id}"><h3>${b.n?`<i>${esc(b.n)}</i>`:''}${esc(b.title)}</h3>${b.sub?`<p class="s">${esc(b.sub)}</p>`:''}<ul>${b.items.map(i=>`<li class="${i.say?'':'n'}">${i.say?lines([i.say])+(i.t?`<span class="s">${esc(i.t)}</span>`:''):esc(i.t)}</li>`).join('')}</ul>${extra}</div>`};
function calls(){const C=D.calls,B=C.boxes,m=mode||(small.matches?'walk':'chart'),[L,G,K]=D.numbers.top;
let body;if(m=='chart'){const came={};for(const[k,b]of Object.entries(B))for(const o of b.ask||[])(came[o.to]=came[o.to]||[]).push(`Box ${k}: ${o.label.toLowerCase()}`);
body=`<div class="chart" id="chart"><svg aria-hidden="true"></svg>${['1','2','3','A','B','C','4','5','6A','6B','7','8','9'].map(id=>cbox(id).replace('<h3>',(came[id]&&!/^[ABC]$/.test(id)?`<span class="when">${esc(came[id].join(' or '))}</span>`:'')+'<h3>')).join('')}</div>`}
else{let id='1',i=0,o='';for(;;){const b=B[id];if(b.ask){const p=picks[i];o+=cbox(id,`<div class="opts">${b.ask.map(a=>`<button data-pick="${i}:${a.to}" aria-pressed="${a.to==p}">${esc(a.label)}</button>`).join('')}</div>`);if(!p)break;i++;id=p}else{o+=cbox(id);if(!b.next){o+=`<div class="done">${esc(b.end)}<br><button data-restart="1">Start again</button></div>`;break}id=b.next}o+=wire('M50 0V30')}body=`<div class="walk">${o}</div>`}
$('#calls').innerHTML=`<div class="cf-head"><div><h2>${esc(C.title)}</h2><p class="mu">Lead to good fit <span class="pct">${p100(G.n,L.n)}</span>, good fit to booked <span class="pct">${p100(K.n,G.n)}</span>, close rate not known yet</p></div><div class="seg"><button data-mode="walk" aria-pressed="${m=='walk'}">Step by step</button><button data-mode="chart" aria-pressed="${m=='chart'}">Whole chart</button></div></div>${body}`;
const c=$('#chart');if(c){wires();new ResizeObserver(wires).observe(c)}}
function wires(){const c=$('#chart');if(!c||small.matches)return;const o=c.getBoundingClientRect(),q=id=>{const r=c.querySelector(`[data-b="${id}"]`).getBoundingClientRect();return{l:r.left-o.left,r:r.right-o.left,t:r.top-o.top,b:r.bottom-o.top,x:(r.left+r.right)/2-o.left,y:(r.top+r.bottom)/2-o.top}};
const P=[],T=[],down=(a,b,sx,ex)=>{a=q(a);b=q(b);const x=sx??a.x,X=ex??b.x,m=b.t-27;P.push(Math.abs(x-X)<1?`M${x} ${a.b}V${b.t-3}`:`M${x} ${a.b}V${m}H${X}V${b.t-3}`)},side=(a,b)=>{a=q(a);b=q(b);const y=(Math.max(a.t,b.t)+Math.min(a.b,b.b))/2;P.push(`M${a.r} ${y}H${b.l-3}`)};
side('1','2');down('2','3');down('3','A');down('3','B');down('3','C');down('B','4');down('4','5');down('5','6A');down('5','6B');down('6A','7');const s=q('6A');down('6A','8',s.r-50);side('8','9');
const a=q('A'),y=q('7');P.push(`M${a.l} ${a.y}H8V${y.y}H${y.l-3}`);
const L=(id,t,an)=>{const b=q(id);T.push(`<text x="${b.x+(an=='end'?-10:10)}" y="${b.t-9}" text-anchor="${an}">${t}</text>`)};L('6A','Yes','start');L('6B','Not today','end');
c.firstElementChild.innerHTML=`<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9z" style="fill:#77736a;stroke:none"/></marker></defs>${P.map(d=>`<path d="${d}" marker-end="url(#ah)"/>`).join('')}${T.join('')}`}
small.addEventListener('change',()=>{if(D&&!$('#calls').hidden)calls()});
document.addEventListener('click',e=>{const b=e.target.closest('#calls button');if(!b)return;const d=b.dataset;
if(d.mode){mode=d.mode;try{localStorage.setItem('cfmode',mode)}catch{}calls()}
if(d.pick){const[i,to]=d.pick.split(':');picks=picks.slice(0,+i);picks[+i]=to;const y=scrollY;calls();scrollTo(0,y);const el=$('#calls').querySelector(`[data-b="${to}"]`);el.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
if(d.restart){picks=[];calls();scrollTo(0,0)}});
