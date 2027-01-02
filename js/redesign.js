(()=>{const q=s=>document.querySelector(s);
/* Careers: its own page only */
if(!ALL.includes('#careers'))ALL.push('#careers');
/* Home invitation */
q('#hire').insertAdjacentHTML('afterend','<section id="join"><div class="jn"><div><h2>Shape Your Future with GFC</h2><p>Global assignments, real learning and room to grow. Find the role that fits you.</p></div><a href="#careers">View open positions</a></div></section>');
ALL.push('#join');PG.home.splice(PG.home.indexOf('#hire')+1,0,'#join');
/* Careers page: group each heading into a panel */
const c=q('#careers .xx');if(c){c.querySelector('.xj')?.remove();c.classList.add('cr')}
/* Reviews: endless loop that always moves forward */
const t=q('#reviews .xr');t.tabIndex=0;t.setAttribute('aria-label','Client reviews');
const O=[...t.children],N=O.length;
O.forEach((f,i)=>{f.style.setProperty('--tag',['#2d6a5c','#a8740f','#1d6a74','#b8461c','#1f5673'][i%5]);f.style.setProperty('--tilt',(i%2?1.2:-1.2)+'deg')});
const copy=f=>{const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');return c};
t.prepend(...O.map(copy));t.append(...O.map(copy));
t.insertAdjacentHTML('afterend','<div class="sn"><button type="button" aria-label="Previous review">‹</button><div class="sd">'+O.map((_,i)=>`<button type="button" aria-label="Review ${i+1}"></button>`).join('')+'</div><button type="button" aria-label="Next review">›</button></div>');
const n=t.nextSibling,[pv,d,nx]=n.children,F=[...t.children];
n.insertAdjacentHTML('afterend','<div class="cli"><h3>Our clients</h3><ul><li><a href="https://yuvantaraventure.com/" target="_blank" rel="noopener">Yuvantara Venture</a></li><li>Patel Group</li><li>Armaan Singh Sandhu</li><li>Axtreon Automation</li></ul></div>');
const step=()=>F[1].offsetLeft-F[0].offsetLeft,pos=()=>Math.round(t.scrollLeft/(step()||1));
/* jump between identical copies so the row never reaches an end */
const wrap=()=>{if(!t.clientWidth)return;const p=pos();if(p>=2*N)t.scrollLeft-=N*step();else if(p<N)t.scrollLeft+=N*step()};
const go=k=>{wrap();t.scrollTo({left:(pos()+k)*step(),behavior:'smooth'})};
const dots=()=>[...d.children].forEach((b,i)=>b.classList.toggle('on',i==pos()%N));
pv.onclick=()=>go(-1);nx.onclick=()=>go(1);
d.onclick=e=>{const i=[...d.children].indexOf(e.target);if(i>=0)go((i-pos()%N+N)%N)};
let idle;t.addEventListener('scroll',()=>{dots();clearTimeout(idle);idle=setTimeout(wrap,160)},{passive:true});
let at=0;t.addEventListener('scroll',()=>{if(t.clientWidth)at=pos()%N},{passive:true});
new ResizeObserver(()=>{if(!t.clientWidth)return;t.scrollLeft=(N+at)*step();dots()}).observe(t);
const box=q('#reviews');if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(!box.matches(':hover')&&!box.querySelector(':focus-visible')&&t.clientWidth)go(1)},4000);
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
