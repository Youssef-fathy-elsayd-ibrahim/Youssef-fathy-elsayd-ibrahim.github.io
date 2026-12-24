
(()=>{
const $=id=>document.getElementById(id);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cases=[
 ['Data engineering','Weather ETL platform','Open-Meteo API → Pandas → PostgreSQL → Streamlit and Power BI.'],
 ['Data quality','E-commerce collector','Mock API data with validation, lineage and a quality report. 227 unit tests passing.'],
 ['Graduation project','Chat NUB','Led a team of five. Graded Excellent (A).']];
let i=0,paused=calm;
const show=()=>{[$('yfTag').textContent,$('yfTitle').textContent,$('yfText').textContent]=cases[i]};
const next=()=>{i=(i+1)%cases.length;show()};
const label=()=>$('yfPause').textContent=paused?'Play':'Pause';
$('yfNext').onclick=next;
$('yfPause').onclick=()=>{paused=!paused;label()};
setInterval(()=>{if(!paused)next()},6000);
show();label();

function parse(t){
  const rows=[];let row=[],v='',q=false;
  for(let k=0;k<t.length;k++){
    const c=t[k];
    if(q){ if(c==='"'){ if(t[k+1]==='"'){v+='"';k++} else q=false } else v+=c }
    else if(c==='"') q=true;
    else if(c===','){row.push(v);v=''}
    else if(c==='\n'){row.push(v);rows.push(row);row=[];v=''}
    else if(c!=='\r') v+=c;
  }
  if(v||row.length){row.push(v);rows.push(row)}
  return rows.filter(r=>r.some(x=>x.trim()));
}
function check(text){
  const [head,...data]=parse(text);
  if(!head){$('yfOut').textContent='That file is empty.';return}
  const missing=data.reduce((n,r)=>n+head.filter((_,c)=>!(r[c]||'').trim()).length,0);
  const dup=data.length-new Set(data.map(r=>JSON.stringify(r))).size;
  $('yfOut').textContent=`${data.length} rows · ${head.length} columns · ${missing} missing values · ${dup} duplicate rows`;
}
const read=f=>f&&f.text().then(check);
$('yfFile').onchange=e=>read(e.target.files[0]);
$('yfSample').onclick=()=>check('id,city,temp\n1,Cairo,21\n2,Giza,\n2,Giza,\n3,Alexandria,19');
const d=$('yfDrop');
d.ondragover=e=>{e.preventDefault();d.classList.add('over')};
d.ondragleave=()=>d.classList.remove('over');
d.ondrop=e=>{e.preventDefault();d.classList.remove('over');read(e.dataTransfer.files[0])};

const s=$('lab');
if(!calm&&'IntersectionObserver' in window){
  s.classList.add('wait');
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){s.classList.remove('wait');o.disconnect()}}).observe(s);
}
})();
