
const $=i=>document.getElementById(i),el=(t,x,p)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;p&&p.append(e);return e};
const table=(t,rows)=>{t.textContent='';rows.forEach((r,i)=>{const tr=el('tr',null,t);r.forEach(c=>el(i?'td':'th',c,tr))})};
const bars=(box,d,max,unit='')=>{box.textContent='';d.forEach(([n,v,c])=>{const r=el('div',null,box);r.className='bar';el('span',n,r);const i=el('i',null,r);i.style.width=v/max*60+'%';if(c)i.style.background=c;el('b',v+unit,r)})};
const gh='https://github.com/Youssef-fathy-elsayd-ibrahim';

document.querySelectorAll('section[data-t]').forEach((s,n)=>{s.id='s'+n;s.prepend(el('h2',s.dataset.t))});


// 1 SQL
const Q={'Average by city':'SELECT city, ROUND(AVG(temp),1) AS avg_temp\nFROM weather GROUP BY city ORDER BY avg_temp DESC;','Hottest days':'SELECT * FROM weather ORDER BY temp DESC LIMIT 3;','Humid days':'SELECT city, day, humidity FROM weather WHERE humidity > 50;'};
Object.entries(Q).forEach(([n,q])=>el('button',n,$('qs')).onclick=()=>{$('sql').value=q;$('run').click()});
$('sql').value=Q['Average by city'];
if(window.initSqlJs)initSqlJs().then(S=>{const db=new S.Database();db.run("CREATE TABLE weather(city,day,temp,humidity);INSERT INTO weather VALUES('Cairo','Mon',23,48),('Cairo','Tue',25,44),('Alexandria','Mon',21,66),('Alexandria','Tue',22,61),('Aswan','Mon',28,22),('Aswan','Tue',30,19)");
$('run').onclick=()=>{try{const r=db.exec($('sql').value)[0];if(!r){$('res').textContent='No rows returned.';return}$('res').textContent='';table(el('table',null,$('res')),[r.columns,...r.values])}catch(e){$('res').textContent=e.message}};$('run').click()});
else $('res').textContent='The SQL library did not load. Check your connection.';

// 2 pipeline
[['API','Fetch hourly weather from Open-Meteo.','r = requests.get(URL, params=params, timeout=10)\nr.raise_for_status()'],['Pandas','Clean and shape the response.','df = pd.DataFrame(r.json()["hourly"])\ndf["time"] = pd.to_datetime(df["time"])'],['PostgreSQL','Load into a table with SQLAlchemy.','df.to_sql("weather", engine, if_exists="append")'],['Power BI','Model and measure with DAX.','Avg Temp = AVERAGE(weather[temperature_2m])']].forEach(([n,d,c],i)=>{const b=el('button',n+(i<3?' →':''),$('pipe'));b.onclick=()=>{[...$('pipe').children].forEach(x=>x.classList.toggle('on',x==b));$('pdesc').textContent=d;$('pcode').textContent=c};i||b.click()});

// 3 slider
table($('before'),[['city','date','temp'],['cairo ','1/12/26','23'],['CAIRO','2026-12-01','23'],['Alex','12-02-2026','N/A'],['aswan','2026/12/02','28c']]);
table($('clean'),[['city','date','temp'],['Cairo','2026-12-01','23'],['(duplicate removed)','',''],['Alexandria','2026-12-02','missing'],['Aswan','2026-12-02','28']]);
const sl=()=>$('after').style.clipPath=`inset(0 ${100-$('slide').value}% 0 0)`;$('slide').oninput=sl;sl();

// 5 terminal
const T={help:'whoami, projects, skills, clear',whoami:'Youssef Fathy, early-career data analyst.',projects:'Weather ETL\nE-commerce Collector\nOrder Tracker\nChat NUB',skills:'Python, SQL, PostgreSQL, Pandas, Power BI, Docker'};
$('cmd').onkeydown=e=>{if(e.key!=='Enter')return;const c=e.target.value.trim().toLowerCase();$('out').textContent=c==='clear'?'':$('out').textContent+`\n$ ${c}\n${T[c]||'Unknown command. Try help.'}`;e.target.value='';$('out').scrollTop=1e6};

// 6 map
const P={'Weather ETL':['Python','SQL','Docker','Power BI'],'E-commerce Collector':['Python'],'Order Tracker':['Python','FastAPI','Docker'],'Chat NUB':['Python','Flask']};
Object.keys(P).forEach(p=>el('span',p,$('mprojs')).className='chip');
['Python','SQL','Docker','Power BI','FastAPI','Flask'].forEach(k=>el('button',k,$('mskills')).onclick=e=>{[...$('mskills').children].forEach(b=>b.classList.toggle('on',b==e.target));[...$('mprojs').children].forEach(c=>c.classList.toggle('hit',P[c.textContent].includes(k)))});

[['Weather ETL','Raw API data is hard to analyse over time.','Open-Meteo, Pandas, PostgreSQL in Docker.','Dashboards in Streamlit and Power BI.'],['E-commerce Collector','Collected product data needs to be trustworthy.','Pagination, retries, validation and lineage.','Quality report and CSV export.'],['Order Tracker','An app needs to be observable and tested.','FastAPI, SQLite, Docker Compose.','Observability stack and Playwright tests.'],['Chat NUB','Graduation project: build a chatbot.','Neural-network intent classifier, Flask API and web UI.','Graded Excellent (A). I led a team of five.']].forEach(([n,p,a,r])=>el('button',n,$('cases')).onclick=()=>{$('ct').textContent=n;$('cp').textContent='Problem: '+p;$('ca').textContent='Approach: '+a;$('cr').textContent='Result: '+r;$('dlg').showModal()});
document.querySelector('[data-close]').onclick=()=>$('dlg').close();
// 9 guess
bars($('guess'),[['Sun',40],['Mon',42],['Thu',78],['Fri',35]],78);
['Sunday','Thursday','Friday'].forEach(d=>el('button',d,$('opts')).onclick=()=>$('ans').textContent=(d==='Thursday'?'Yes. ':'Not quite: Thursday. ')+'It has 78 orders, nearly double the others. Check more weeks before changing schedules.');
// 11 timeline
const TL=[["09/2020", "Started BSc Computer Science, Nahda University", "بداية دراسة علوم الحاسب بجامعة النهضة"], ["2022", "ICPC: qualified and represented the university", "التأهل في ICPC وتمثيل الجامعة"], ["2023", "Competed in ICPC again", "المشاركة في ICPC مرة أخرى"], ["2024", "Graduated (GPA 3.32). Led Chat NUB, grade A", "التخرج بمعدل 3.32 وقيادة مشروع Chat NUB بتقدير A"], ["12/2024", "Python Basics, AI for Everyone, Freelancing Basics", "أساسيات بايثون والذكاء الاصطناعي والعمل الحر"], ["05/2025", "Database Fundamentals, Mahara-Tech", "أساسيات قواعد البيانات"], ["07/2025 – 09/2026", "Military service: computer operator. Records, Python, training new colleagues", "الخدمة العسكرية: مشغل حاسب، إدارة السجلات وبايثون وتدريب الزملاء"], ["10/2025", "Developing Your Emotional Intelligence, PMI provider", "دورة الذكاء العاطفي"], ["06/2026", "EF SET English: C1 Advanced (65/100)", "اختبار EF SET: مستوى C1"], ["10/2026", "Google Data Foundations, Simplilearn Data Analytics, Edraak Advanced Excel", "أساسيات البيانات من Google وتحليل البيانات وExcel المتقدم"], ["11/2026", "Manara Data Engineering path, AI Dev Tools Zoomcamp", "مسار هندسة البيانات من منارة وAI Dev Tools Zoomcamp"], ["Now", "Google Data Analytics Professional Certificate (2 courses done)", "شهادة Google لتحليل البيانات (أتممت دورتين)"]];const drawTL=()=>{const a=document.documentElement.lang==='ar';$('tl').textContent='';TL.forEach(([d,e,r])=>{const x=el('div',null,$('tl'));el('b',d,x);el('div',a?r:e,x).dir='auto'})};drawTL();new MutationObserver(()=>{drawTL();fill()}).observe(document.documentElement,{attributeFilter:['lang']});
const fill=()=>{const t=$('tl'),p=t.scrollTop/(t.scrollHeight-t.clientHeight||1);[...t.children].forEach((d,i)=>d.classList.toggle('hit',i<=p*(t.children.length-1)))};$('tl').onscroll=fill;fill();
// 12 palette
const list=()=>{const q=$('find').value.toLowerCase();$('hits').textContent='';document.querySelectorAll('section[data-t]').forEach(s=>{if(s.dataset.t.toLowerCase().includes(q))el('button',s.dataset.t,$('hits')).onclick=()=>{$('pal').close();win(s.closest('.win').id.replace('w-',''));s.scrollIntoView()}});if('switch theme'.includes(q))el('button','Switch theme',$('hits')).onclick=()=>{$('theme-toggle').click();$('pal').close()}};
const pal=()=>{if($('pal').open)return;$('find').value='';list();$('pal').showModal()};$('find').oninput=list;$('kbtn').onclick=pal;
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();pal()}});

function win(id){document.querySelectorAll('.win').forEach(w=>w.hidden=w.id!=='w-'+id);document.querySelectorAll('.ico').forEach(b=>b.classList.toggle('on',b.dataset.w===id));
if(id==='about')document.querySelectorAll('[data-n]').forEach(e=>{let v=0;const n=+e.dataset.n,t=setInterval(()=>{e.textContent=v=Math.min(n,v+Math.ceil(n/30));if(v>=n)clearInterval(t)},30)});
if(id==='about')fill()}
let ac,stop,sfx=false;const ctx=()=>(ac=ac||new AudioContext(),ac.resume(),ac);
function blip(){if(!sfx)return;const c=ctx(),o=c.createOscillator(),g=c.createGain();o.frequency.value=520;g.gain.setValueAtTime(.05,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.09);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.1)}
function loop(c,out,type,freq,color){const b=c.createBuffer(1,c.sampleRate*4,c.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;v=(v+.02*w)/1.02;d[i]=color==='brown'?v*3.5:w}const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=b;s.loop=true;f.type=type;f.frequency.value=freq;s.connect(f).connect(out);s.start();return{s,f}}
function lfo(c,rate,depth,param){const o=c.createOscillator(),g=c.createGain();o.frequency.value=rate;g.gain.value=depth;o.connect(g).connect(param);o.start();return o}
function blipAt(c,out,f0,f1,len,vol){const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(out);o.start(t);o.stop(t+len)}
const SOUNDS=[['Soft rain','مطر هادئ'],['Sea waves','أمواج البحر'],['Forest wind','نسيم الغابة'],['Little stream','جدول ماء'],['Campfire','نار المخيم'],['Cat purr','خرخرة قطة']];
function play(k){const c=ctx(),m=c.createGain(),a=c.createGain(),x=[];let id;m.gain.setValueAtTime(0,c.currentTime);m.gain.linearRampToValueAtTime(1,c.currentTime+.6);a.connect(m).connect(c.destination);const every=(ms,p,fn)=>id=setInterval(()=>Math.random()<p&&fn(),ms);
if(k===0){a.gain.value=.07;x.push(loop(c,a,'lowpass',4000).s);every(90,.6,()=>blipAt(c,m,1500+Math.random()*2000,700,.03,.02))}
if(k===1){a.gain.value=.22;x.push(loop(c,a,'lowpass',600,'brown').s,lfo(c,.11,.18,a.gain))}
if(k===2){a.gain.value=.25;const n=loop(c,a,'bandpass',450,'brown');x.push(n.s,lfo(c,.07,220,n.f.frequency),lfo(c,.13,.1,a.gain))}
if(k===3){a.gain.value=.05;x.push(loop(c,a,'bandpass',1100).s);every(110,.7,()=>{const f=350+Math.random()*600;blipAt(c,m,f,f*1.7,.07,.025)})}
if(k===4){a.gain.value=.2;x.push(loop(c,a,'lowpass',300,'brown').s);every(70,.3,()=>blipAt(c,m,800+Math.random()*2500,120,.012,.08))}
if(k===5){a.gain.value=.25;const t=c.createGain();t.gain.value=.6;t.connect(a);x.push(loop(c,t,'lowpass',220,'brown').s,lfo(c,26,.4,t.gain),lfo(c,.35,.15,a.gain))}
return()=>{clearInterval(id);x.forEach(n=>n.stop());m.disconnect()}}
const bot=$('bot');let next=0,hide;
function say(t){$('bubble').textContent=t;$('bubble').hidden=false;clearTimeout(hide);hide=setTimeout(()=>$('bubble').hidden=true,2500)}
bot.onclick=()=>{const ar=document.documentElement.lang==='ar';if(stop){stop();stop=null;say(ar?'إلى اللقاء!':'Sleep mode. Bye!')}else{const k=next++%SOUNDS.length;stop=play(k);say(SOUNDS[k][ar?1:0])}bot.setAttribute('aria-pressed',!!stop);bot.classList.remove('react');void bot.offsetWidth;bot.classList.add('react')};
const label=()=>{const ar=document.documentElement.lang==='ar';$('sfx').querySelector('span').textContent=ar?'أصوات النقر: '+(sfx?'تعمل':'متوقفة'):'Click sounds: '+(sfx?'on':'off');$('sfx').setAttribute('aria-pressed',sfx)};
$('sfx').onclick=()=>{sfx=!sfx;label();blip()};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b===bot)return;blip();if(b.dataset.w)win(b.dataset.w);if(b.hasAttribute('data-x'))win('')});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const k=a.getAttribute('href').slice(1);if(k==='home')return scrollTo({top:0,behavior:'smooth'});const w=k==='education'?'about':k;if(!$('w-'+w))return;win(w);(k==='education'?document.querySelector('#education'):$('w-'+w)).scrollIntoView({behavior:'smooth'})});
