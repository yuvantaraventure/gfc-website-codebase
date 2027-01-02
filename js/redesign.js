(()=>{const q=s=>document.querySelector(s);
/* Careers: its own page only */
if(!ALL.includes('#careers'))ALL.push('#careers');
/* Home invitation */
q('#hire').insertAdjacentHTML('afterend','<section id="join"><div class="jn"><div><h2>Shape Your Future with GFC</h2><p>Global assignments, real learning and room to grow. Find the role that fits you.</p></div><a href="#careers">View open positions</a></div></section>');
ALL.push('#join');PG.home.splice(PG.home.indexOf('#hire')+1,0,'#join');
/* Careers page: group each heading into a panel */
const c=q('#careers .xx');if(c){c.querySelector('.xj')?.remove();c.classList.add('cr')}
/* Reviews slider */
const t=q('#reviews .xr');t.tabIndex=0;t.setAttribute('aria-label','Client reviews');
t.insertAdjacentHTML('afterend','<div class="sn"><button type="button" aria-label="Previous review">‹</button><div class="sd"></div><button type="button" aria-label="Next review">›</button></div>');
const n=t.nextSibling,[pv,d,nx]=n.children,F=[...t.children];
const step=()=>F[1].offsetLeft-F[0].offsetLeft,cur=()=>Math.round(t.scrollLeft/(step()||1)),max=()=>Math.round((t.scrollWidth-t.clientWidth)/(step()||1));
const go=i=>{const m=max();t.scrollTo({left:(i>m?0:i<0?m:i)*step(),behavior:'smooth'})};
const dots=()=>{if(!t.clientWidth)return;const m=max();if(d.children.length!=m+1)d.innerHTML=Array.from({length:m+1},(_,i)=>`<button type="button" aria-label="Slide ${i+1}"></button>`).join('');[...d.children].forEach((b,i)=>b.classList.toggle('on',i==cur()))};
pv.onclick=()=>go(cur()-1);nx.onclick=()=>go(cur()+1);d.onclick=e=>{const i=[...d.children].indexOf(e.target);if(i>=0)go(i)};
t.onscroll=dots;new ResizeObserver(dots).observe(t);
const box=q('#reviews');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!box.matches(':hover,:focus-within')&&t.clientWidth)go(cur()+1)},6000);
route()})();
/* Home keeps only "Our approach"; the full story lives at About > Our company */
(()=>{const a=document.getElementById('a2'),c=a.cloneNode(true);c.removeAttribute('id');
document.getElementById('about').insertAdjacentHTML('beforebegin','<section id="oa"><div class="bn4"></div></section>');
document.querySelector('#oa .bn4').appendChild(c);
ALL.push('#oa');const i=PG.home.indexOf('#about');if(i>=0)PG.home.splice(i,1,'#oa');route()})();
/* Working links everywhere */
(()=>{const U={Facebook:'https://www.facebook.com/profile.php?id=61597387964009',Instagram:'https://www.instagram.com/global.finance.consultancy/',LinkedIn:'https://www.linkedin.com/company/global-finance-consultancy-pvt-ltd/',YouTube:'https://www.youtube.com/@GlobalFinanceConsultancy'};
const ext=(a,u)=>{a.href=u;a.target='_blank';a.rel='noopener'};
document.querySelectorAll('.gfn a').forEach(a=>{const k=Object.keys(U).find(k=>a.textContent.trim().startsWith(k));if(k)ext(a,U[k])});
if(document.querySelector('.gfn a[href^="http"]'))document.querySelector('.xso')?.remove();
/* address opens in Google Maps, phone can be tapped */
const ad=document.querySelector('.xad');ad.innerHTML=ad.innerHTML.replace(/^(.*?)<br>/s,(m,t)=>`<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t)}">${t}</a><br>`)+'<br><a href="https://wa.me/919560697424" target="_blank" rel="noopener">WhatsApp us</a>';
/* country names open the global presence map */
const h=[...document.querySelectorAll('.gf h5')].find(e=>e.textContent=='We serve').parentNode;
h.insertAdjacentHTML('beforeend','<a href="#about">China</a><a href="#about">Thailand</a>');
h.querySelectorAll('a').forEach(a=>a.onclick=e=>{e.preventDefault();location.hash='about';setTimeout(()=>document.getElementById('global').scrollIntoView(),60)})})();

/* Reviews: highlight the centre card */
(()=>{const t=document.querySelector('#reviews .xr');if(!t)return;const F=[...t.children];
const mark=()=>{const mid=t.getBoundingClientRect().left+t.clientWidth/2,gap=f=>{const r=f.getBoundingClientRect();return Math.abs(r.left+r.width/2-mid)};
 if(!t.clientWidth)return;const on=F.reduce((a,b)=>gap(b)<gap(a)?b:a);F.forEach(f=>f.classList.toggle('on',f===on))};
let started=false;t.addEventListener('scroll',mark,{passive:true});
new ResizeObserver(()=>{if(!t.clientWidth)return;if(!started&&F[1]){started=true;t.scrollLeft=F[1].offsetLeft-F[0].offsetLeft}mark()}).observe(t)})();
