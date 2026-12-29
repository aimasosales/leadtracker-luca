// Charts for Home, drawn as plain SVG. A null value means "no number": it leaves a gap, never a 0.
const INK=['#b8902f','#4a86d8','#c75a42','#8f7be0']; // checked for colour blindness on the dark page, keep the order
let chartId=0;
const day=s=>new Date(s+'T00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const steps=max=>{const step=[1,2,5,10,20,25,50,100,200,500,1000].find(x=>max/x<=4)||5000,top=Math.ceil(max/step)*step,at=[];for(let y=0;y<=top;y+=step)at.push(y);return{top,at}};
const count=(v,unit)=>v==null?'No data':`${v.toLocaleString('en')} ${unit&&v==1?unit.replace(/s$/,''):unit||''}`;

// Shared by the area and column charts: draws again on resize, reads a value on hover, tap or arrow keys
function mount(box,n,draw){
  box.innerHTML='<svg></svg><div class="tip" hidden></div>';
  const svg=box.querySelector('svg'),tip=box.querySelector('.tip');let g,at=-1;
  const show=i=>{at=i;g.mark(i);tip.hidden=i<0;if(i<0)return;
    tip.innerHTML=g.tip(i);const w=box.clientWidth,tw=tip.offsetWidth,x=g.X(i);
    tip.style.left=Math.max(0,x+tw+16>w?x-tw-14:x+14)+'px';tip.style.top=Math.max(0,Math.min(box.clientHeight-tip.offsetHeight-30,g.Y(i)-20))+'px'};
  new ResizeObserver(()=>{const w=box.clientWidth,h=box.clientHeight;if(!w)return;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);g=draw(svg,w,h);show(-1)}).observe(box);
  box.onpointermove=box.onpointerdown=e=>g&&show(Math.max(0,Math.min(n-1,g.at(e.clientX-box.getBoundingClientRect().left))));
  box.onpointerleave=e=>{if(e.pointerType=='mouse')show(-1)};box.onblur=()=>show(-1);
  box.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();show(at<0?(k>0?0:n-1):Math.max(0,Math.min(n-1,at+k)))}else if(e.key=='Escape')show(-1)};
}
const gridLines=(at,Y,l,w,rt)=>at.map(y=>`<path class="g" d="M${l} ${Y(y)}H${w-rt}"/><text x="${l-9}" y="${Y(y)+4}" text-anchor="end">${y>=1000?y/1000+'k':y}</text>`).join('');

// Smooth area with glowing dots, after @sean0205 on 21st.dev
function area(box,weeks,series,partial){
  const n=weeks.length,id=++chartId;
  mount(box,n,(svg,w,h)=>{
    const l=36,rt=14,t=34,b=28,max=Math.max(1,...series.flatMap(s=>s.values.map(v=>v??0))),{top,at}=steps(max);
    const X=i=>l+(w-l-rt)*i/(n-1),Y=v=>t+(h-t-b)*(1-v/top),every=Math.ceil(n/((w-l-rt)/58));
    const runs=v=>{const r=[];v.forEach((x,i)=>{if(x==null)return;v[i-1]==null||!r.length?r.push([i]):r.at(-1).push(i)});return r};
    // monotone curve, so it never dips below the real points
    const line=(v,r)=>{const p=r.map(i=>[X(i),Y(v[i])]),d=p.slice(1).map((q,i)=>(q[1]-p[i][1])/(q[0]-p[i][0])),m=p.map((_,i)=>i==0?d[0]||0:i==p.length-1?d[i-1]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
      return p.map((q,i)=>{if(!i)return`M${q[0]} ${q[1]}`;const a=p[i-1],g=(q[0]-a[0])/3;return`C${a[0]+g} ${a[1]+m[i-1]*g} ${q[0]-g} ${q[1]-m[i]*g} ${q[0]} ${q[1]}`}).join('')};
    svg.innerHTML=`<defs>${series.map((s,k)=>`<linearGradient id="f${id}${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stop-color="${s.color}" stop-opacity=".38"/><stop offset="95%" stop-color="${s.color}" stop-opacity="0"/></linearGradient>`).join('')}
<filter id="gl${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}"><feGaussianBlur stdDeviation="8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="gd${id}" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
${gridLines(at,Y,l,w,rt)}${weeks.map((d,i)=>(n-1-i)%every?'':`<text x="${X(i)}" y="${h-6}" text-anchor="${i==n-1?'end':'middle'}" ${i==n-1?`dx="${rt-2}"`:''}>${day(d)}</text>`).join('')}
${series.map((s,k)=>runs(s.values).filter(r=>r.length>1).map(r=>`<path fill="url(#f${id}${k})" d="${line(s.values,r)}L${X(r.at(-1))} ${Y(0)}L${X(r[0])} ${Y(0)}Z"/><path class="ln" stroke="${s.color}" filter="url(#gl${id})" d="${line(s.values,r)}"/>`).join('')).join('')}
<path class="cur" d=""/>${series.map(s=>s.values.map((v,i)=>v==null?'':`<circle class="dot" data-i="${i}" fill="${s.color}" cx="${X(i)}" cy="${Y(v)}" r="4" filter="url(#gd${id})"/>`).join('')).join('')}
${series.length>1?'':series[0].values.map((v,i)=>{const m=series[0].marks?.[weeks[i]];return m||v==max?`<text class="pk" x="${i?X(i):X(i)-4}" y="${Y(v)-14}" text-anchor="${i?'middle':'start'}">${v}${m&&w>560?` <tspan>${esc(m)}</tspan>`:''}</text>`:''}).join('')}`;
    return{X,Y:i=>Y(Math.max(...series.map(s=>s.values[i]??0))),at:x=>Math.round((x-l)/(w-l-rt)*(n-1)),
      mark(i){svg.querySelectorAll('.dot').forEach(c=>c.setAttribute('r',c.dataset.i==i?6.5:4));svg.querySelector('.cur').setAttribute('d',i<0?'':`M${X(i)} ${t-6}V${Y(0)}`)},
      tip:i=>`<span>Week of ${day(weeks[i])}${partial&&i==n-1?', so far':''}</span>${series.map(s=>`<b><i style="background:${s.color}"></i>${series.length>1?`${esc(s.name)}: `:''}${count(s.values[i],series.length>1?'':s.unit)}</b>`).join('')}`};
  });
}

// Columns. hot = the ones to notice, the rest are quieter
function columns(box,c){
  const n=c.labels.length;
  mount(box,n,(svg,w,h)=>{
    const l=36,rt=4,t=24,b=28,max=Math.max(1,...c.values.map(v=>v??0)),{top,at}=steps(max),step=(w-l-rt)/n,cw=Math.min(44,step-Math.max(2,step*.22)),X=i=>l+step*(i+.5),Y=v=>t+(h-t-b)*(1-v/top);
    const every=n>12?Math.ceil(n/((w-l)/52)):1;
    svg.innerHTML=gridLines(at,Y,l,w,rt)+c.values.map((v,i)=>{if(!v)return'';const y=Y(v),r=Math.min(4,Y(0)-y,cw/2),x=X(i)-cw/2;return`<path class="col ${c.hot?.includes(i)?'hot':''}" data-i="${i}" d="M${x} ${Y(0)}V${y+r}Q${x} ${y} ${x+r} ${y}H${x+cw-r}Q${x+cw} ${y} ${x+cw} ${y+r}V${Y(0)}Z"/>`}).join('')
      +c.labels.map((s,i)=>i%every?'':`<text x="${X(i)}" y="${h-6}" text-anchor="middle">${esc(s)}</text>`).join('')+(n<=12?c.values.map((v,i)=>v==null?'':`<text class="pk" x="${X(i)}" y="${Y(v)-7}" text-anchor="middle">${v}</text>`).join(''):'');
    return{X,Y:i=>Y(c.values[i]??0),at:x=>Math.floor((x-l)/step),mark(i){svg.querySelectorAll('.col').forEach(p=>p.classList.toggle('on',p.dataset.i==i))},tip:i=>`<span>${esc(c.tips?.[i]||c.labels[i])}</span><b>${count(c.values[i],c.unit)}</b>`};
  });
}

function donut(d){
  const R=54,L=2*Math.PI*R;let a=0;
  return`<div class="donut"><svg viewBox="0 0 140 140" role="img" aria-label="${esc(d.parts.map(p=>p[0]+' '+p[1]).join(', '))}">${d.parts.map(([,v],i)=>{const len=v/d.total*L,s=`<circle cx="70" cy="70" r="${R}" stroke="${INK[i]}" stroke-dasharray="${Math.max(1.5,len-2.5)} ${L}" stroke-dashoffset="${-a}" transform="rotate(-90 70 70)"/>`;a+=len;return s}).join('')}<text x="70" y="80" text-anchor="middle">${d.total}</text></svg>
<ul>${d.parts.map(([n,v],i)=>`<li><i style="background:${INK[i]}"></i><span>${esc(n)}</span><b>${v}</b><em>${p100(v,d.total)}</em></li>`).join('')}</ul></div>`;
}
