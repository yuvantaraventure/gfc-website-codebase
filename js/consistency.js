/* Same service order and same contact box everywhere. Loaded last. */
(()=>{const O=[0,11,4,3],NAMES=O.map(i=>S[i]&&S[i][1]);
const BOX='<p>Email: <a href="mailto:info@globalfinanceconsultancy.com">info@globalfinanceconsultancy.com</a><br>Office: 302, 3rd Floor, H. No. H-27, Shree Shyam Complex, Near Sai Mandir, Laxmi Nagar, Metro Pillar No. 34, Delhi 110092<br><a href="https://wa.me/919560697424" target="_blank" rel="noopener">Chat on WhatsApp</a></p>';
function run(){
 const sel=document.getElementById('sel');
 if(sel){const o=[...sel.options].slice(1),s=o.slice().sort((a,b)=>NAMES.indexOf(a.text)-NAMES.indexOf(b.text));if(s.some((x,i)=>x!==o[i]))sel.append(...s)}
 const P=new Set();document.querySelectorAll('a[href^="#service-"]').forEach(a=>P.add(a.parentNode));
 P.forEach(p=>{const a=[...p.children].filter(e=>e.matches('a[href^="#service-"]')),s=a.slice().sort((x,y)=>O.indexOf(+x.hash.split('-')[1])-O.indexOf(+y.hash.split('-')[1]));
  if(a.length>1&&s.some((x,i)=>x!==a[i])){const end=a[a.length-1].nextSibling;s.forEach(x=>p.insertBefore(x,end))}});
 const sb=document.querySelector('#svb .sb');
 if(sb&&!sb.querySelector('.gc')){[...sb.querySelectorAll('p')].forEach(p=>{if(/^(Phone|Email|Office):/.test(p.textContent))p.remove()});
  const d=document.createElement('div');d.className='gc';d.innerHTML=BOX;sb.insertBefore(d,sb.querySelector(':scope>a'))}}
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run()})();
