(()=>{const q=s=>document.querySelector(s),ORDER=[0,11,12,1,4,13,14,3,5,2,6,7,8,9,10];
function sort(){const P=new Set();document.querySelectorAll('a[href^="#service-"],.card[data-i]').forEach(e=>P.add(e.parentNode));
P.forEach(p=>[...p.children].filter(e=>e.matches('a[href^="#service-"],.card[data-i]')).map(e=>[ORDER.indexOf(+(e.dataset.i??e.hash.split('-')[1])),e]).sort((a,b)=>a[0]-b[0]).forEach(x=>p.insertBefore(x[1],p.querySelector(':scope>.last,:scope>.mgf'))))}
/* About, reviews, careers, logo, hero name */
q('#about').innerHTML='<div class="xw xx" id="ab-top">'+GFC.about+'</div>';
[...document.querySelectorAll('#about h2,#about h3')].find(h=>/Why GFC/.test(h.textContent)).id='ab-why';
[...q('#reviews').children].forEach(c=>c.hidden=true);q('#reviews').insertAdjacentHTML('beforeend','<div class="xw"><h2 class="xt">What clients say</h2><div class="xr">'+GFC.reviews+'</div></div>');
q('#careers').innerHTML='<div class="xw xx">'+GFC.careers+'<p><a class="btn" href="mailto:hr@globalfinanceconsultancy.com">Send your CV</a></p></div>';
q('#services').insertAdjacentHTML('afterbegin','<img class="xlogo" src="assets/0cb134cad8.png" alt="Global Finance Consultancy logo">');
q('.hero h1').insertAdjacentHTML('beforebegin','<p class="xbrand">GLOBAL FINANCE CONSULTANCY</p>');
/* Connect only */
q('#hire h2').textContent='Connect with us';q('#hire [data-go="Hire"]').remove();
/* China and Thailand */
q('#global .chips span:last-child').insertAdjacentHTML('beforebegin','<span>China</span><span>Thailand</span>');
const svg=q('#global .map svg');[['China',763,154],['Thailand',755,213]].forEach(([n,x,y])=>svg.insertAdjacentHTML('beforeend',`<g data-c="${n}"><circle class="p" cx="${x}" cy="${y}" r="6"/><circle cx="${x}" cy="${y}" r="5"/><text x="${x+11}" y="${y+5}">${n}</text></g>`));
/* footer contact */
q('footer.gf .gfg>div').insertAdjacentHTML('beforeend','<address class="xad">302, 3rd Floor, H. No. H-27, Shree Shyam Complex, Near Sai Mandir, Laxmi Nagar, Metro Pillar No. 34, Delhi 110092<br><a href="mailto:info@globalfinanceconsultancy.com">info@globalfinanceconsultancy.com</a></address><p class="xso">'+[['Facebook','https://www.facebook.com/profile.php?id=61597387964009'],['Instagram','https://www.instagram.com/global.finance.consultancy/'],['LinkedIn','https://www.linkedin.com/company/global-finance-consultancy-pvt-ltd/'],['YouTube','https://www.youtube.com/@GlobalFinanceConsultancy']].map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')+'</p>');
/* Long service content, shown in the same design as Finance & Accounting Outsourcing */
/* Anti-Dumping: service cards first, then the case steps as a numbered panel */
function tradeLayout(src,el){
 src.querySelectorAll('p,li').forEach(e=>{if(/rest will be same/i.test(e.textContent))e.remove()});
 const grid=src.querySelector(':scope>.xg'),stages=grid.firstElementChild;
 const extra=[...grid.querySelectorAll('p')].find(p=>/^Compliance after notification/.test(p.textContent));
 if(extra){extra.previousElementSibling.append(el('li','',extra.innerHTML));extra.remove()}
 const panel=el('div','tx gsteps','<div class="th"><h3></h3></div><ol></ol>');
 panel.querySelector('h3').textContent='We stay with a client through every stage of a case';
 panel.querySelector('ol').append(...stages.querySelectorAll('li'));
 const note=stages.querySelector('p');stages.remove();grid.classList.add('td');
 grid.before(el('h2','','Our trade remedy services'));
 grid.after(el('h2','','How we support your case'),panel,...(note?[note]:[]))}
function restyle(i){const box=q('#svb .sx'),banner=box&&box.querySelector('.sb');if(!banner)return;
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const src=el('div','',GFC.s[i]);src.querySelectorAll('.xj').forEach(e=>e.remove());
const out=el('div'),first=src.querySelector(':scope>p');
if(first){box.querySelector('.in').textContent=first.textContent;first.remove()}else box.querySelector('.in').textContent=S[i][2];
if(i==0)tradeLayout(src,el);
let why=false,prev=null;
[...src.children].forEach(e=>{
 if(e.tagName=='H3'&&/^about us$/i.test(e.textContent.trim()))return;
 if(e.tagName=='H2'){const num=e.textContent.match(/^\s*(\d+)\.\s*(.+)$/);
  if(num&&e.nextElementSibling?.tagName=='H2'){const t=out.appendChild(el('div','tx','<div class="th"><i></i><h3></h3></div><ul></ul>'));t.querySelector('i').textContent=num[1].padStart(2,'0');t.querySelector('h3').textContent=num[2];prev=t;why=false;return}
  if(prev?.classList.contains('tx')){const n=e.nextElementSibling;if(!n||n.tagName!='P'&&n.tagName!='UL'){prev.lastChild.append(el('li','',e.innerHTML));return}}
  why=/why/i.test(e.textContent);
  /* headings with nothing under them are really list items */
  const nx=e.nextElementSibling,pv=e.previousElementSibling;
  if(pv&&pv.tagName=='H2'&&(!nx||nx.tagName!='P'&&nx.tagName!='UL')){if(!prev||prev.tagName!='UL')prev=out.appendChild(el('ul'));prev.append(el('li','',e.innerHTML));return}
  e.className='sec';prev=out.appendChild(e);return}
 if(e.classList.contains('xg')){const cards=[...e.children];
  if(why){const g=out.appendChild(el('div','sy'));cards.forEach(c=>{const h=c.querySelector('h3'),d=g.appendChild(el('div'));if(h){d.append(el('b','',h.innerHTML));h.remove()}d.append(el('span','',c.innerHTML))});prev=g;return}
  const g=out.appendChild(el('div',e.classList.contains('td')?'sg td':'sg'));cards.forEach((c,j)=>{const d=g.appendChild(el('div','sc',c.innerHTML)),h=d.querySelector('h3'),no=h?.textContent.match(/^\s*(\d+)\./)?.[1];if(h)h.textContent=h.textContent.replace(/^\s*\d+\.\s*/,'');d.prepend(el('i','',String(no||j+1).padStart(2,'0')))});prev=g;return}
 if(why&&e.tagName=='UL'){const g=out.appendChild(el('div','sy'));[...e.children].forEach(l=>{const m=l.textContent.match(/^([^:]{3,60}):\s*(.+)$/),d=g.appendChild(el('div'));d.append(el('b'),el('span'));d.firstChild.textContent=m?m[1]:l.textContent;d.lastChild.textContent=m?m[2]:''});prev=g;return}
 prev=out.appendChild(e)});
let n=box.querySelector('.in').nextSibling;while(n&&n!==banner){const x=n.nextSibling;n.remove();n=x}
banner.before(...out.childNodes)}
function detail(){const m=location.hash.match(/^#service-(\d+)$/);if(m&&GFC.s[m[1]])restyle(+m[1]);sort()}
/* About menu targets */
const T=[['about','ab-top'],['about','ab-why'],['about','global'],['home','reviews'],['faq','faq']];
document.querySelectorAll('.gn .dd.sm .dp a').forEach((a,i)=>a.onclick=e=>{e.preventDefault();location.hash=T[i][0];setTimeout(()=>document.getElementById(T[i][1]).scrollIntoView(),60)});
/* close menu as soon as an item is chosen */
document.addEventListener('click',e=>{const a=e.target.closest('.dd .dp a');if(a){const d=a.closest('.dd');d.classList.remove('o');d.classList.add('shut');a.blur();d.onmouseleave=()=>d.classList.remove('shut');d.querySelector('button').onclick??=null;d.querySelector('button').addEventListener('click',()=>d.classList.remove('shut'),{once:true});if(a.hash==location.hash)scrollTo(0,0)}const j=e.target.closest('[data-j]');if(j)j.closest('.xx').querySelector('#'+j.dataset.j).scrollIntoView({behavior:'smooth'})});
PG.careers=["#careers","#jobs"];const n=q('.stats [data-n="11"]');if(n){n.dataset.n=S.length;n.textContent=S.length}addEventListener("hashchange",detail);route();detail()})();
