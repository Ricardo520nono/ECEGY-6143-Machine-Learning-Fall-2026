'use strict';
(() => {
const data = window.REFERENCE_DATA;
const main = document.querySelector('#main');
if (!data) { main.textContent = 'The offline documentation file is missing. Restore docs.js from the repository.'; return; }
const docs = data.docs, byId = new Map(docs.map(d => [d.id,d]));
const libraries = ['NumPy','pandas','SciPy','Matplotlib','scikit-learn','PyTorch'];
const search = document.querySelector('#search'), results = document.querySelector('#results');
const nav = document.querySelector('#sidebar');
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shortName = id => id.replace(/^sklearn\.[^.]+\./,'').replace('matplotlib.pyplot.','plt.').replace('numpy.','np.').replace('pandas.DataFrame.','df.').replace('pandas.Series.','Series.').replace('pandas.','pd.').replace('torch.utils.data.','').replace('torch.','');
const link = (id,label) => `<a href="#doc/${id}">${escape(label || shortName(id))}</a>`;
const quick = ['pandas.read_csv','pandas.DataFrame.groupby','pandas.DataFrame.merge','pandas.DataFrame.loc','numpy.reshape','numpy.where','numpy.argsort','matplotlib.pyplot.subplots','sklearn.model_selection.train_test_split','sklearn.preprocessing.StandardScaler','sklearn.metrics.roc_curve','sklearn.metrics.confusion_matrix','torch.nn.Module','torch.nn.Linear','torch.utils.data.DataLoader','torch.optim.Adam'];
let matched = [], selected = -1;
function closeSearch() { results.hidden = true; search.setAttribute('aria-expanded','false'); search.removeAttribute('aria-activedescendant'); selected = -1; }
function rank(d,q) {
 const full = d.id.toLowerCase(), alias = shortName(d.id).toLowerCase(), name = full.split('.').pop();
 if (name===q || alias===q || full===q) return 100;
 if (name.startsWith(q)) return 80;
 if (alias.includes(q)||full.includes(q)) return 60;
 if (d.description.toLowerCase().includes(q)) return 20;
 return 0;
}
function searchDocs() {
 const q = search.value.trim().toLowerCase();
 if (!q) { closeSearch(); return; }
 matched = docs.map(d=>({d,score:rank(d,q)})).filter(x=>x.score).sort((a,b)=>b.score-a.score||a.d.id.localeCompare(b.d.id)).slice(0,30).map(x=>x.d);
 selected = -1; search.removeAttribute('aria-activedescendant');
 results.innerHTML = matched.length ? matched.map((d,i)=>`<a class="result" role="option" aria-selected="false" id="result-${i}" href="#doc/${d.id}"><small>${escape(d.library)}</small><strong>${escape(d.id)}</strong><p>${escape(d.description)}</p></a>`).join('') : '<div class="empty">No matching page in this edition. Try a function name such as <b>map</b>, <b>split</b> or <b>Ridge</b>.</div>';
 results.hidden=false; search.setAttribute('aria-expanded','true');
}
search.addEventListener('input',searchDocs);
search.addEventListener('focus',()=>{if(search.value.trim())searchDocs();});
search.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeSearch();search.blur();}
 if((e.key==='ArrowDown'||e.key==='ArrowUp')&&matched.length&&!results.hidden){
  e.preventDefault(); selected = selected<0 ? (e.key==='ArrowDown'?0:matched.length-1) : (selected + (e.key==='ArrowDown'?1:-1) + matched.length)%matched.length;
  [...results.querySelectorAll('.result')].forEach((a,i)=>{a.classList.toggle('active',i===selected);a.setAttribute('aria-selected',String(i===selected));});
  search.setAttribute('aria-activedescendant',`result-${selected}`);
  results.children[selected].scrollIntoView({block:'nearest'});
 }
 if(e.key==='Enter'&&!results.hidden&&matched.length){e.preventDefault();location.hash='doc/'+matched[Math.max(selected,0)].id;closeSearch();search.blur();}
});
results.addEventListener('click',e=>{if(e.target.closest('a')){closeSearch();search.blur();}});
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))closeSearch();});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();search.focus();}});
document.querySelector('#menu').addEventListener('click',()=>{const open=nav.classList.toggle('open');document.querySelector('#menu').setAttribute('aria-expanded',String(open));});
function sidebar(active,lib) {
 nav.innerHTML = `<a href="#home" class="${active==='home'?'active':''}">Home</a><a href="#sheet" class="${active==='sheet'?'active':''}">Course reference sheet <small>practice edition</small></a>` + libraries.map(l=>`<div class="group"><a href="#library/${encodeURIComponent(l)}" class="${active===l?'active':''}">${l}<small>${docs.filter(d=>d.library===l).length} pages</small></a>${lib===l?'<div class="entries">'+docs.filter(d=>d.library===l).map(d=>`<a href="#doc/${d.id}" class="${active===d.id?'active':''}">${escape(shortName(d.id))}</a>`).join('')+'</div>':''}</div>`).join('')+`<div class="group"><a href="#about" class="${active==='about'?'active':''}">About this edition</a></div>`;
}
function home() {
 return `<h1>Python Reference</h1><p>Offline reference for coding practice. Use the search box above (press <code>/</code>) to find a function by name, e.g. <code>pd.read_csv</code>, <code>groupby</code> or <code>roc_curve</code>.</p><div class="notice">Practice replica · <b>${docs.length} selected API pages</b> from official documentation, stored locally. This is a focused edition, not the exam's complete reference. <a href="#about">Coverage and source versions</a></div><h2>Course</h2><ul><li><a href="#sheet">Data Operations Reference Sheet</a> <span class="muted">— practice edition</span></li></ul><h2>Quick links</h2><div class="quick-links">${quick.map(id=>link(id)).join('')}</div><h2>Library API references</h2><ul class="list">${libraries.map(l=>`<li><a href="#library/${encodeURIComponent(l)}">${l}</a> <span class="muted">· ${docs.filter(d=>d.library===l).length} offline pages</span></li>`).join('')}</ul><p class="muted">Parameters, return values and embedded examples are included. Links to content outside this collection are shown as plain text inside API pages.</p><div class="meta">Independent practice workspace · No account or internet connection needed after download. The optional timer does not submit or grade work. <a href="#about">About</a></div>`;
}
function render() {
 let parts; try {parts=decodeURIComponent(location.hash.slice(1)).split('/');}catch{parts=['home'];}
 const [kind='',value='',anchor='']=parts;
 let active=kind||'home', lib='';
 if(kind==='doc'&&byId.has(value)) {
  const d=byId.get(value);active=value;lib=d.library;
  main.innerHTML=`<div class="crumb"><a href="#home">Home</a> / <a href="#library/${encodeURIComponent(lib)}">${lib}</a> / ${escape(d.id)}</div><article class="doc">${/<h1[ >]/i.test(d.html)?'':'<h1>'+escape(d.title)+'</h1>'}${d.html}</article><div class="meta"><b>Source:</b> ${escape(d.sourceTitle)}<br><a href="${escape(d.source)}" target="_blank" rel="noopener noreferrer">Open original documentation (internet required)</a> · <a href="#about">License and coverage</a></div>`;
 } else if(kind==='sheet') { main.innerHTML='<div class="crumb"><a href="#home">Home</a> / Course reference sheet</div><article class="sheet">'+window.STUDY_SHEET+'</article>'; }
 else if(kind==='library'&&libraries.includes(value)) {
  active=value;lib=value;
  main.innerHTML=`<div class="crumb"><a href="#home">Home</a> / ${value}</div><h1>${value}</h1><p class="muted">Selected API pages available offline in this edition.</p>${docs.filter(d=>d.library===value).map(d=>`<div class="catalog-row">${link(d.id,d.id)}<p>${escape(d.description)}</p></div>`).join('')}`;
 } else if(kind==='about') {
  main.innerHTML=`<h1>About this edition</h1><p>This independent study tool recreates the reference browsing workflow observed in Q1: sidebar navigation, function-name search, API signatures, parameters and examples.</p><h2>Coverage</h2><p>${docs.length} selected pages across six libraries are included. The original exam reference listed 13,312 pages. This edition does not claim complete coverage or identical library versions.</p><p>The data operations sheet is independently written and is not a verbatim copy of Fraida Fund's course handout. Exam questions, personal answers and the grading backend are not included.</p><h2>Documentation sources</h2><p>Public upstream API content was reduced to its main article and restyled. Images, scripts, embedded tools, navigation and remote dependencies were removed. Mathematical notation is rendered locally with KaTeX. The API pages retain their embedded code examples.</p><table><thead><tr><th>Library</th><th>Pages</th><th>Observed source title / version</th><th>License</th></tr></thead><tbody>${libraries.map(l=>{const ds=docs.filter(d=>d.library===l),lic=data.licenses.find(x=>x.library===l);return `<tr><td>${l}</td><td>${ds.length}</td><td>${escape(ds[0].sourceTitle)}</td><td><a href="${lic.file}" target="_blank">License notice</a></td></tr>`;}).join('')}</tbody></table><p>Snapshot: ${escape(data.builtAt.slice(0,10))}. <a href="provenance.json" target="_blank">Per-page sources and checksums</a>.</p><h2>Practice timer</h2><p>Choose a duration and press Start timer. The countdown persists through reloads in this browser. Pause resumes the remaining time; Reset timer clears the current session. Time expiry displays a message but never locks, submits or grades your work.</p><h2>Offline use and attribution</h2><p>Use the included local launcher to open the reference on localhost. Search and document navigation require no network. Only explicitly opening an upstream source link uses the internet. KaTeX 0.16.22 is bundled under its <a href="vendor/katex/LICENSE">MIT license</a>. Third-party documentation remains under its respective license; notices are bundled in vendor/.</p>`;
 } else if(kind && kind!=='home') {
  main.innerHTML='<h1>Page not included</h1><p>This page is not in the offline collection. <a href="#home">Return home</a> or search for a function.</p>';active='';
 } else {main.innerHTML=home();active='home';}
 main.querySelectorAll('.math').forEach(el=>{
  const raw=el.textContent.trim();
  const tex=raw.replace(/^\\[([]/, '').replace(/\\[)\]]$/, '');
  if(window.katex) window.katex.render(tex,el,{throwOnError:false,displayMode:el.classList.contains('notranslate')&&el.tagName==='DIV',trust:false});
 });
 sidebar(active,lib);closeSearch();nav.classList.remove('open');document.querySelector('#menu').setAttribute('aria-expanded','false');
 document.title = (lib&&kind==='doc'?value:active==='home'?'Python Reference':active)+' · Practice Workspace';
 if(anchor){const target=document.getElementById(anchor);if(target)target.scrollIntoView();else window.scrollTo(0,0);}else window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);render();
// Wall-clock based countdown: background tabs and reloads do not slow the timer.
const clock=document.querySelector('#clock'),toggle=document.querySelector('#timer-toggle'),duration=document.querySelector('#duration');
let timer={duration:120,remaining:7200000,end:null};
try {const saved=JSON.parse(localStorage.getItem('reference-timer-v1'));if(saved&&Number.isFinite(saved.remaining)&&saved.remaining>=0&&(saved.end===null||Number.isFinite(saved.end)))timer={...saved,duration:[30,60,120].includes(saved.duration)?saved.duration:120};}catch{}
duration.value=String(timer.duration);
function persist(){try{localStorage.setItem('reference-timer-v1',JSON.stringify(timer));}catch{}}
function remaining(){return timer.end===null?timer.remaining:Math.max(0,timer.end-Date.now());}
function tick(){const ms=remaining(),seconds=Math.ceil(ms/1000);clock.textContent=ms<=0?'Time is up':`${Math.floor(seconds/60).toString().padStart(2,'0')}:${(seconds%60).toString().padStart(2,'0')}`;clock.classList.toggle('expired',ms<=0);toggle.textContent=timer.end===null?'Start timer':'Pause timer';toggle.disabled=ms<=0;duration.disabled=timer.end!==null;if(timer.end!==null&&ms<=0){timer={duration:timer.duration,remaining:0,end:null};persist();toggle.textContent='Start timer';duration.disabled=false;}}
toggle.addEventListener('click',()=>{timer=timer.end===null?{duration:timer.duration,remaining:timer.remaining,end:Date.now()+timer.remaining}:{duration:timer.duration,remaining:remaining(),end:null};persist();tick();});
document.querySelector('#timer-reset').addEventListener('click',()=>{timer={duration:Number(duration.value),remaining:Number(duration.value)*60000,end:null};persist();tick();});
duration.addEventListener('change',()=>{timer={duration:Number(duration.value),remaining:Number(duration.value)*60000,end:null};persist();tick();});
tick();setInterval(tick,1000);
})();
