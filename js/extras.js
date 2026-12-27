(()=>{
const R=document.documentElement,q=s=>document.querySelector(s),gh='https://github.com/Youssef-fathy-elsayd-ibrahim/';
const t=(en,ar)=>R.lang==='ar'?ar:en;
const mk=(tag,cls,text,p)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(p)p.append(e);return e};
const link=(href,text,p)=>{const a=mk('a','project-link',text,p);a.href=href;a.target='_blank';a.rel='noopener noreferrer';return a};

// Extra project cards, same markup as the original ones
const projects=[
{repo:'Life-System-Panel',title:['Life System Panel'],cat:['Gamified application','تطبيق بأسلوب الألعاب'],desc:['A database-backed progression tracker with quests, XP, levels and a Streamlit interface.','تطبيق لمتابعة التقدم بالمهام ونقاط الخبرة والمستويات بواجهة Streamlit.'],tech:['Python','Streamlit','PostgreSQL','Docker'],proof:['29 automated tests passing in the documented MVP.','29 اختباراً آلياً ناجحاً في النسخة الأولية الموثقة.']},
{repo:'Chat-NUB',title:['Chat NUB: University Chatbot'],cat:['Graduation project · A','مشروع التخرج · امتياز'],desc:['An intent-based chatbot for Nahda University students covering fees, registration and services.','روبوت محادثة لطلاب جامعة النهضة يغطي المصروفات والتسجيل والخدمات.'],tech:['Python','NLP','Neural Network','Flask'],proof:['Led a five-member team. NLP pipeline, intent classifier, web chat and Tkinter desktop version.','قدت فريقاً من خمسة: معالجة لغة ومصنف نوايا وواجهة ويب ونسخة سطح مكتب.']},
{repo:'household-chores-app',title:['Household Chores App'],cat:['Full-stack web app','تطبيق ويب متكامل'],desc:['An AI-assisted Django app for sharing chores: recurring tasks, rotation, points, badges and invitations.','تطبيق Django بمساعدة الذكاء الاصطناعي لتوزيع مهام المنزل: تكرار وتدوير ونقاط وشارات ودعوات.'],tech:['Python','Django','SQLite','HTML','CSS'],proof:['27 automated test methods. Google OAuth is planned; no Docker or PostgreSQL yet.','27 اختباراً آلياً. تسجيل Google مخطط له، ولا يوجد Docker أو PostgreSQL بعد.']}];
const grid=q('#projects-grid');
function cards(){if(grid.querySelector('.xp'))return;projects.forEach(p=>{const i=R.lang==='ar'?1:0,c=mk('article','project-card xp',null,grid),top=mk('div','project-card-top',null,c);
mk('span','project-category',p.cat[i]||p.cat[0],top);mk('span','project-serial',String(grid.children.length).padStart(2,'0'),top);
mk('h3','project-title',p.title[0],c);mk('p','project-description',p.desc[i],c);const u=mk('ul','technology-list',null,c);p.tech.forEach(x=>mk('li',null,x,u));
const ev=mk('div','project-evidence',null,c);mk('span','evidence-label',t('WHAT IT DEMONSTRATES','ما الذي يوضحه'),ev);mk('p',null,p.proof[i],ev);
link(gh+p.repo,t('View source','عرض الكود'),mk('div','project-card-bottom',null,c))})}
new MutationObserver(cards).observe(grid,{childList:true});cards();

// Tools: name, what it is, where I used it
const tools=[
['Python','A general-purpose programming language.','لغة برمجة متعددة الاستخدامات.','Most of my projects.','أغلب مشاريعي.'],
['SQL','The language for querying relational data.','لغة الاستعلام من قواعد البيانات.','Weather ETL and database work.','مشروع الطقس وقواعد البيانات.'],
['Pandas','Python library for cleaning and shaping tables.','مكتبة لتنظيف وتشكيل الجداول.','Weather ETL.','مشروع الطقس.'],
['PostgreSQL','An open-source relational database.','قاعدة بيانات علائقية مفتوحة المصدر.','Weather ETL, Life System Panel.','مشروع الطقس وLife System Panel.'],
['SQLite','A small file-based database.','قاعدة بيانات خفيفة في ملف.','Order Tracker, Household Chores.','Order Tracker وتطبيق المهام.'],
['SQLAlchemy','Works with databases from Python objects.','التعامل مع قواعد البيانات من بايثون.','Weather ETL, Life System Panel.','مشروع الطقس وLife System Panel.'],
['Power BI','Builds interactive business dashboards.','لبناء لوحات معلومات تفاعلية.','Weather ETL, sales dashboard.','مشروع الطقس ولوحة المبيعات.'],
['Excel','Spreadsheets for records and analysis.','جداول للسجلات والتحليل.','Office records during military service.','سجلات العمل في الخدمة العسكرية.'],
['Streamlit','Turns Python scripts into web apps.','يحوّل سكربتات بايثون لتطبيقات ويب.','Weather ETL, Life System Panel.','مشروع الطقس وLife System Panel.'],
['Plotly','Interactive charts.','رسوم بيانية تفاعلية.','Weather ETL.','مشروع الطقس.'],
['Docker','Runs apps in portable containers.','تشغيل التطبيقات داخل حاويات.','Weather ETL, Order Tracker, Life System Panel.','مشروع الطقس وOrder Tracker وLife System Panel.'],
['FastAPI','Python framework for building APIs.','إطار لبناء APIs ببايثون.','Order Tracker, Sports Scoreboard.','Order Tracker ولوحة الدوري.'],
['Django','Full-featured Python web framework.','إطار ويب متكامل ببايثون.','Household Chores App.','تطبيق مهام المنزل.'],
['Flask','A lightweight web framework.','إطار ويب خفيف.','Chat NUB.','Chat NUB.'],
['React','JavaScript library for user interfaces.','مكتبة لبناء الواجهات.','Sports League Scoreboard.','لوحة الدوري.'],
['REST APIs','A common way for programs to exchange data.','طريقة شائعة لتبادل البيانات بين البرامج.','Data collector, Weather ETL.','جامع المنتجات ومشروع الطقس.'],
['pytest / unittest','Automated code tests.','اختبارات آلية للكود.','Collector: 227 tests.','جامع المنتجات: 227 اختباراً.'],
['Playwright','Tests apps inside a real browser.','اختبار التطبيقات داخل المتصفح.','Order Tracker.','Order Tracker.'],
['OpenTelemetry + Grafana','Monitoring: logs, metrics and traces.','مراقبة السجلات والمقاييس والتتبع.','Order Tracker (with Prometheus, Loki, Tempo).','Order Tracker مع Prometheus وLoki وTempo.'],
['PySpark','Processes large datasets with Apache Spark.','معالجة البيانات الضخمة.','A skill on my CV; no portfolio project yet.','مهارة في السيرة، بلا مشروع معروض بعد.'],
['Git / GitHub','Version control and code hosting.','إدارة إصدارات الكود واستضافته.','All my repositories.','كل مستودعاتي.']];

// Gallery
const shots=[
['collector','Egyptian E-commerce Collector','Egyptian-E-commerce-Product-Intelligence-Collector','Python · requests · unittest','Data collection, validation and quality reporting. Uses a mock API.','جمع البيانات والتحقق منها وتقرير الجودة. يستخدم واجهة تجريبية.'],
['sales1','Sales Analytics Dashboard (1)','E-Commerce_Sales_Analytics_Dashboard','Power BI','E-commerce sales dashboard.','لوحة تحليل مبيعات.'],
['sales2','Sales Analytics Dashboard (2)','E-Commerce_Sales_Analytics_Dashboard','Power BI','A second view of the sales dashboard.','عرض آخر للوحة المبيعات.'],
['sports','Sports League Scoreboard','Sports-League-Scoreboard','React · FastAPI · SQLite','Match scores and league standings.','نتائج المباريات وترتيب الدوري.'],
['chores','Household Chores App','household-chores-app','Django · SQLite','Shared chores with points and badges.','مهام منزلية بنقاط وشارات.']];

const box=document.createElement('div');box.className='full xt';
q('#w-projects .projects-section').closest('.full').after(box);
const tbox=document.createElement('div');tbox.className='full xt';q('#w-skills .skills-section').closest('.full').after(tbox);
function extras(){box.textContent='';tbox.textContent='';const i=R.lang==='ar'?1:0;
mk('h2',null,t('Tools and technologies','الأدوات والتقنيات'),tbox);mk('p',null,t('Tap a card to flip it.','اضغط على الكارت لقلبه.'),tbox);
const g=mk('div','tools',null,tbox);tools.forEach(x=>{const b=mk('button','tc',null,g);b.type='button';b.setAttribute('aria-pressed','false');const inner=mk('span',null,null,b),f=mk('span',null,null,inner),k=mk('span',null,null,inner);
mk('b',null,x[0],f);mk('span',null,null,f).textContent=x[1+i];mk('b',null,x[0],k);mk('small',null,t('Where I used it','استخدمتها في'),k);mk('div',null,x[3+i],k);
f.querySelector('span').removeAttribute('class');f.querySelector('span').style.cssText='border:0;padding:0;min-height:0;background:none';
b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')});
mk('h2',null,t('Gallery','معرض الصور'),box);const gal=mk('div','gal',null,box);
shots.forEach(([img,name,repo,tech,en,ar])=>{const f=mk('figure',null,null,gal);f.tabIndex=0;const im=mk('img',null,null,f);im.src=`./assets/gallery/${img}.jpg`;im.alt=name;im.loading='lazy';
const m=mk('div','meta',null,f);mk('b',null,name,m);mk('p',null,i?ar:en,m);mk('p',null,tech,m);link(gh+repo,t('Open repository ↗','فتح المستودع ↗'),m);mk('figcaption',null,name,f)})}
extras();new MutationObserver(extras).observe(R,{attributeFilter:['lang']});

// Terminal: refreshed commands (T and $ come from desktop.js)
Object.assign(T,{
help:'whoami       who I am\nprojects     my projects\nskills       skills by area\neducation    degree and graduation project\nexperience   work experience\ncerts        certifications\ncontact      how to reach me\nclear        clear the screen',
whoami:'Youssef Fathy, Computer Science graduate.\nFocus: Data Analytics, Data Engineering, Data Science, DevOps, DataOps.',
projects:'Weather ETL & Analytics\nEgyptian E-commerce Collector\nOrder Tracker\nSports League Scoreboard\nLife System Panel\nChat NUB\nHousehold Chores App',
skills:'Languages : Python, SQL\nData      : Pandas, PostgreSQL, SQLite, SQLAlchemy, PySpark\nBI        : Power BI, Streamlit, Plotly, Excel\nTools     : Docker, FastAPI, Django, Flask, Git\nQuality   : pytest, unittest, Playwright',
education:'B.Sc. Computer Science, Nahda University (2020-2024)\nGPA 3.32/4.00. Graduation project Chat NUB: Excellent (A).',
experience:'Computer Operator, military service, Ministry of Interior (07/2025 - 09/2026).\nRecords in Excel and Word, Python support, trained new colleagues.',
certs:['[..]      Google Data Analytics Professional Certificate (2 courses done)','[11/2026] Data Engineering Learning Path, Manara','[11/2026] AI Dev Tools Zoomcamp, DataTalksClub','[10/2026] Foundations: Data, Data, Everywhere, Google','[10/2026] Introduction to Data Analytics, Simplilearn','[10/2026] Advanced Excel, Edraak','[06/2026] EF SET English, C1 Advanced (65/100)','[10/2025] Developing Your Emotional Intelligence, PMI provider','[05/2025] Database Fundamentals, Mahara-Tech','[12/2024] Python Programming Basics, Mahara-Tech','[12/2024] AI for Everyone, Mahara-Tech / ITI','[12/2024] Freelancing Basics, Mahara'].join('\n'),
contact:'linkedin.com/in/youssef-fathy-elsayed-278247202\ngithub.com/Youssef-fathy-elsayd-ibrahim'});
T.certificates=T.certifications=T.certs;
const out=q('#out'),bar=mk('div','cmds');out.before(bar);
['help','whoami','projects','skills','certs','education','experience','contact','clear'].forEach(c=>{const b=mk('button',null,c,bar);b.type='button';b.onclick=()=>{const i=q('#cmd');i.value=c;i.onkeydown({key:'Enter',target:i})}});
out.textContent='Type help, or tap a command. Try: certs';
// buttons, output and input share one terminal box
const term=mk('div','term');bar.before(term);term.append(bar,out,q('#cmd'));
// one click, one sound: the theme switch also clicks a hidden button
const beep=blip;let last=0;blip=()=>{const n=performance.now();if(n-last>80){last=n;beep()}};

// Search palette: close button and backdrop click
const pal=q('#pal'),x=document.createElement('button');x.className='x';x.type='button';x.textContent='✕';x.setAttribute('aria-label','Close');pal.prepend(x);x.onclick=()=>pal.close();
pal.addEventListener('click',e=>{if(e.target!==pal)return;const r=pal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)pal.close()});

// Print CV: two choices
const d=mk('dialog',null,null,document.body);d.id='cvd';
document.addEventListener('click',e=>{if(!e.target.closest('[data-print]'))return;e.stopPropagation();d.textContent='';
const c=mk('button','x','✕',d);c.setAttribute('aria-label','Close');c.onclick=()=>d.close();mk('h3',null,t('Choose your CV','اختر السيرة الذاتية'),d);
const a=mk('button','opt',t('1. Print the portfolio version','1. طباعة نسخة الموقع'),d);a.onclick=()=>{d.close();window.print()};
const l=mk('a',null,t('2. Download my full CV (PDF)','2. تحميل السيرة الكاملة (PDF)'),d);l.href='./assets/Youssef_Fathy_CV.pdf';l.download='Youssef_Fathy_CV.pdf';l.onclick=()=>d.close();d.showModal()},true);
})();
