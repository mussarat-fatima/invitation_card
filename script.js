const hero=document.getElementById('hero'),env=document.getElementById('env');
function io(){const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});document.querySelectorAll('.rv').forEach(n=>o.observe(n))}
env.addEventListener('click',()=>{if(hero.classList.contains('opening'))return;hero.classList.add('opening');
 setTimeout(()=>{hero.classList.add('open');document.body.classList.remove('locked');document.querySelector('.rest').hidden=false;scrollTo(0,0);io()},700)});
const cal=document.getElementById('cal');let h='';['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].forEach(d=>h+=`<b>${d}</b>`);
for(let i=0;i<2;i++)h+='<span></span>';
for(let d=1;d<=31;d++)h+=d==25?`<span class="hl">25<svg viewBox="0 0 40 36"><path d="M20 33C6 22 2 14 5 8c3-5 10-4 15 2 5-6 12-7 15-2 3 6-1 14-15 25z" fill="none" stroke="#f6e6dd" stroke-width="4" stroke-dasharray="0.1 6.2" stroke-linecap="round"/></svg></span>`:`<span>${d}</span>`;
cal.innerHTML=h;
const T=new Date('2026-12-25T19:00:00+05:00'),cd=document.getElementById('cd'),p=n=>String(n).padStart(2,'0');
function tick(){let s=Math.max(0,Math.floor((T-Date.now())/1000));const v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60],l=['Days','Hours','Mins','Secs'];
 cd.innerHTML=v.map((x,i)=>`<div>${p(x)}<small>${l[i]}</small></div>`).join('<em>:</em>')}
tick();setInterval(tick,1000);