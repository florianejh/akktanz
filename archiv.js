const $=s=>document.querySelector(s), main=$('main'), input=$('input');
const entries=Object.entries(taenze), local=location.protocol==='file:';
const icon=(d)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
const book=icon('M6 3h12v18l-6-4-6 4z'), arrow=icon('m9 6 6 6-6 6'), external=icon('M14 4h6v6M20 4 9 15M10 5H4v15h15v-6');
const play='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M6 3Q6 1 8 2L22 11Q23 12 22 13L8 22Q6 23 6 21Z"/></svg>';
const date=(s,long=false)=>new Date(s+'T12:00:00').toLocaleDateString('de-DE',{day:'numeric',month:long?'long':'short',year:long?'numeric':undefined});
const pad=n=>String(n).padStart(2,'0');
const key=(k,f)=>k+'/'+f.id;
let marks=new Set();
try{marks=new Set(JSON.parse(localStorage.akkMerkliste||'[]'))}catch{}
const all=entries.flatMap(([k,d])=>d.figuren.map(f=>[k,f]));
const normalize=s=>s.toLocaleLowerCase('de').replace(/[\s-]/g,'');
const found=rows=>rows.map(([k,f])=>`<a class="result" href="#${key(k,f)}"><span>${taenze[k].name}</span><b>${f.name}</b>${arrow}</a>`).join('');
const updateMark=(id)=>{
 const on=marks.has(id),b=$('#bookmark');
 b.innerHTML=book+(on?'Gemerkt':'Merken');
 b.setAttribute('aria-pressed',on);
};
function showDance(k,num){
 const d=taenze[k],list=d.figuren, i=Math.max(0,list.findIndex(f=>f.id==num)), f=list[i], id=key(k,f);
 const dates=f=>abende.filter(([,a])=>a[k]?.includes(f.id)).map(a=>a[0]);
 const url='https://www.youtube.com/watch?v='+f.video+'&t='+f.start+'s';
 const move=(j,title)=>`<a class="round" aria-label="${title}" href="#${key(k,list[(j+list.length)%list.length])}">${arrow}</a>`;
 main.innerHTML=`
 <div class="tabs">${entries.map(([slug,t])=>`<a href="#${key(slug,t.figuren[0])}" class="${slug===k?'active':''}">${t.name}</a>`).join('')}</div>
 <div class="heading"><div><div class="eyebrow">AKK-Tanzkurs &nbsp; / &nbsp; WS 2026/27</div><h1>${d.name}</h1></div>
 <div class="stepper"><span>Figur ${i+1} von ${list.length}</span>${move(i-1,'Vorherige Figur')}${move(i+1,'Nächste Figur')}</div></div>
 <div class="grid"><article>
 <div id="player"><button id="cover" aria-label="Video abspielen – ${f.name}"><span>${play}</span></button></div>
 <div class="source"><a href="${url}" target="_blank" rel="noopener">YouTube · ${f.kanal} ${external}</a>${f.start?`<span>ab ${Math.floor(f.start/60)}:${pad(f.start%60)}</span>`:''}</div>
 <div class="title"><h2>${f.name}</h2><button id="bookmark"></button></div>
 <p>${f.tipp}</p>${f.hinweis?`<p class="note"><b>Zum Video</b> · ${f.hinweis}</p>`:''}
 <div class="lessons">Geübt am ${dates(f).map(s=>`<a href="#termine/${s}">${date(s)}</a>`).join(' · ')}</div>
 </article>
 <aside><h2>Figuren <small>${list.length}</small></h2>
 ${list.map((g,n)=>`<a class="row ${i===n?'current':''}" href="#${key(k,g)}" ${i===n?'aria-current="true"':''}><span class="num">${i===n?play:pad(n+1)}</span><div><b>${g.name}</b><time>${dates(g).length?date(dates(g)[0],true):''}</time></div>${arrow}</a>`).join('')}
 </aside></div>`;
 const tabs=$('.tabs'),active=$('.active');
 tabs.scrollLeft=active.offsetLeft-tabs.offsetLeft-(tabs.clientWidth-active.offsetWidth)/2;
 updateMark(id);
 $('#bookmark').onclick=()=>{
  if(marks.has(id))marks.delete(id);else marks.add(id);
  updateMark(id);
  try{localStorage.akkMerkliste=JSON.stringify([...marks])}catch{$('#bookmark').title='Nur für diese Sitzung gespeichert'}
 };
 $('#cover').onclick=()=>{
  if(local){window.open(url,'_blank','noopener');return}
  $('#player').innerHTML=`<iframe title="${d.name} – ${f.name}" src="https://www.youtube-nocookie.com/embed/${f.video}?start=${f.start}&autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
 };
 if(local) $('.source').insertAdjacentHTML('afterend','<p class="note">Direkt als Datei geöffnet. ▶ öffnet YouTube. Für eingebettete Videos bitte <b>Start.cmd</b> im Website-Ordner starten.</p>');
 document.title=d.name+' · '+f.name+' | Tanzarchiv';
}
function lessons(selected){
 main.innerHTML='<h1>Kursabende</h1>'+abende.map(([s,groups,notes={}],i)=>`<section id="d${s}"><div class="eyebrow">Abend ${pad(i+1)}</div><h2>${date(s,true)}</h2>${Object.entries(groups).map(([k,ids])=>{
 const d=taenze[k], steps=[];
 for(const id of ids)if(steps.at(-1)?.id===id) steps.at(-1).count++;else steps.push({id,count:1});
 return `<div class="sequence"><strong>${d.name}</strong><div>${steps.map(({id,count})=>`<a href="#${k}/${id}">${count>1?count+'× ':''}${d.figuren.find(g=>g.id===id).name}</a>`).join(' → ')}${notes[k]?'<br>'+notes[k]:''}</div></div>`
 }).join('')}</section>`).join('');
 if(selected)document.getElementById('d'+selected)?.scrollIntoView();
}
function render(){
 const [page,num]=location.hash.slice(1).split('/'),q=normalize(input.value);
 const mode=q?'search':page==='termine'?'dates':page==='merken'?'saved':'dances';
 for(const a of document.querySelectorAll('nav a'))a.classList.toggle('selected',a.id===mode);
 window.scrollTo(0,0);
 document.title='AKK · Tanzarchiv';
 if(mode==='dates')return lessons(num);
 if(mode==='dances')return showDance(Object.hasOwn(taenze,page)?page:'disco',num);
 const filtered=all.filter(([k,f])=>q?normalize([taenze[k].name,f.name,f.tipp,f.hinweis].join(' ')).includes(q):marks.has(key(k,f)));
 main.innerHTML='<h1>'+(q?'Suchergebnisse':'Merkliste')+'</h1>'+(found(filtered)||'<p>'+(q?'Keine passende Figur gefunden.':'Wähle bei einer Figur „Merken“, damit du sie hier wiederfindest.')+'</p>');
}
input.oninput=render;
input.onkeydown=e=>{if(e.key==='Escape'){input.value='';render()}};
window.onhashchange=()=>{input.value='';render()};
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.hash&&a.hash===location.hash){input.value='';render()}});
render();
