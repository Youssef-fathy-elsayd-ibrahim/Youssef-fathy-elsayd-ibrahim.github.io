(()=>{const grid=document.querySelector('#skills-grid');
const make=()=>{const ar=document.documentElement.lang==='ar';grid.querySelectorAll('.skill-group:not(.flip)').forEach(card=>{
const inner=document.createElement('div'),front=document.createElement('div'),back=document.createElement('div');inner.className='inner';front.className='face front';back.className='face back';
front.append(card.querySelector('.skill-group-heading'),card.querySelector('.skill-level'));const hint=document.createElement('small');hint.textContent=ar?'اضغط لقلب الكارت ↻':'Tap to flip ↻';front.append(hint);
back.append(card.querySelector('.skill-list'));back.inert=true;inner.append(front,back);card.append(inner);card.classList.add('flip');card.tabIndex=0;card.setAttribute('role','button');card.setAttribute('aria-pressed','false');
const turn=()=>{const on=card.classList.toggle('turned');card.setAttribute('aria-pressed',on);back.inert=!on;front.inert=on};
card.onclick=turn;card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();turn()}}})};
new MutationObserver(make).observe(grid,{childList:true});make()})()