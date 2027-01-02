/* Design 6 for the four service pages: photo backdrop, navy overlay, glass cards. */
(()=>{const P={0:['trade/9','A fair field for domestic industry',['Anti-Dumping','Countervailing Duty','Safeguard Measures','Non-Tariff Measures']],
11:['bis/1','From product assessment to licence grant',['Applicability Assessment','Application Filing','Product Testing','Factory Inspection']],
4:['trade/14','Your clients. Our expertise. One partnership.',['Bookkeeping','Tax Preparation Support','Payroll Support','Audit Support']],
3:['tax/2','Your compliance partner at every stage',['GST','Income Tax','MCA & Corporate','NGO Compliance']]};
function run(){const n=(location.hash.match(/^#service-(0|11|4|3)$/)||[])[1],b=document.body;
 b.classList.toggle('d6',n!=null);if(n==null)return;
 const [img,line,pts]=P[n],url=`url("${new URL(`assets/${img}.jpg`,document.baseURI).href}")`;
 if(b.style.getPropertyValue('--d6')!==url)b.style.setProperty('--d6',url);
 const x=document.querySelector('#svb .sx');if(!x||x.querySelector('.d6h'))return;
 x.insertAdjacentHTML('afterbegin',`<header class="d6h"><h2>${S[n][1]}</h2><p>${line}</p><ul>${pts.map(t=>`<li>${t}</li>`).join('')}</ul></header>`)}
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});addEventListener('hashchange',run);run()})();
