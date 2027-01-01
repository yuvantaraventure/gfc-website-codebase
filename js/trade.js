/* Anti-Dumping & Trade Remedies page: wording and order follow the Trade Remedies Profile (PDF). Loaded last. */
(()=>{
const img=(n,a)=>`<img class="tr-img" src="assets/trade/${n}.jpg" alt="${a}">`,p=t=>`<p>${t}</p>`,ul=a=>`<ul>${a.map(t=>`<li>${t}</li>`).join('')}</ul>`;
const block=(c,h,id='')=>{const m=h.match(/<img[^>]*>/)[0];return `<section class="tr-b ${c}"${id&&` id="${id}"`}><div class="tr-pic">${m}</div><div class="tr-txt">${h.replace(m,'')}</div></section>`};
const T=[['Anti-dumping',
 p('Dumping happens when goods are exported at a price below their normal value, meaning the price charged in the exporter’s home market or the cost of producing them. The gap between the two is the dumping margin, and an anti-dumping duty is set to close that gap.')+
 p('In India the Directorate General of Trade Remedies (DGTR) under the Ministry of Commerce and Industry investigates dumping, injury to the domestic industry and the link between the two. If it recommends a duty, the Ministry of Finance decides whether to impose it by customs notification.')+
 img(10,'Balance scales weighing shipping containers against a factory')+
 p('GFC acts for domestic producers, exporters and importers or end-users. We advise before an investigation starts and support clients at each stage of it, including questionnaire responses, verification, hearings and written submissions, and later reviews such as mid-term, sunset and anti-circumvention.')],
['Anti-subsidy (countervailing duty)',
 p('A countervailing duty (CVD) offsets the benefit a foreign government gives its exporters or producers. Such support can be a cash grant, a tax credit or exemption, or a loan on terms the market would not offer. The size of the benefit received by the producer sets the rate of duty.')+
 p('The same DGTR process applies: the authority must find a countervailable subsidy, injury to Indian producers and a causal link before it recommends a duty.')+
 img(11,'Government document, coins and scales in front of an industrial plant')+
 p('GFC prepares subsidy evidence for domestic applicants, maps the foreign schemes involved, and helps exporters and importers respond to subsidy questionnaires and defend their position.')],
['Safeguard measures',
 p('A safeguard measure is an emergency step under Article XIX of GATT 1994 and the WTO Agreement on Safeguards. It applies when a surge in imports, whether or not they are unfairly priced, causes or threatens serious injury to a domestic industry. Unlike anti-dumping and countervailing duties, it is aimed at the volume of imports rather than at unfair trade.')+
 p('A measure can take the form of a safeguard duty, a quantitative restriction or a tariff-rate quota, and it is temporary by design. In India, DGTR conducts these investigations.')+
 img(12,'Shield and barrier between shipping containers and a factory')+
 p('Safeguard cases rest on hard evidence of import growth and serious injury, so thin research is the usual reason an application fails. GFC builds the data and the argument before filing and supports the client until a measure is in place.')],
['Non-tariff measures',
 p('Non-tariff measures (NTMs) are rules that shape trade without changing the customs duty rate. They include technical standards, quality control orders, sanitary and phytosanitary rules, licensing, quotas, certification and customs procedures. Most serve a legitimate purpose such as health, safety or the environment, but they can still raise costs and delay shipments.')+
 img(13,'Customs officer checking cargo, with a checklist and certification seal')+
 p('As duties have fallen, governments have turned more often to such rules, and businesses that trade across several countries must follow several sets of requirements.')+
 p('GFC helps in three ways:')+
 ul(['<b>Impact assessment:</b> we study how an existing or proposed measure affects the client’s business.','<b>Response and representation:</b> we prepare submissions and put the client’s case to the authorities in investigations and consultations.','<b>Compliance after notification:</b> we guide clients through the changes to processes, documents, labelling or certification that a new measure requires.'])]];
const wire=box=>box.querySelectorAll('button[data-tr]').forEach(b=>b.onclick=()=>document.getElementById(isNaN(b.dataset.tr)?b.dataset.tr:'tr-'+b.dataset.tr).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
const others=n=>`<h2 class="sec">Explore other services</h2><div class="ot">${[0,11,4,3].filter(i=>i!==n&&S[i]).map(i=>`<a href="#service-${i}">${S[i][1]}</a>`).join('')}</div>`;
function render(){
 const box=document.getElementById('svb'),n=+(location.hash.match(/^#service-(3|4|11)$/)||[])[1],g=window.GFC_PAGES&&GFC_PAGES[n];
 if(g){box.innerHTML=`<div class="sx tr tr-doc"><span class="pill">${g.pill}</span><h2>${g.title}</h2>${g.html}<div class="sb"><h3>${g.contact[0]}</h3>${g.contact[1]}<a href="#contact" data-enq>Talk to an Expert</a></div>${others(n)}</div>`;wire(box);return}
 if(location.hash!=='#service-0')return;
 box.innerHTML=`<div class="sx tr"><span class="pill">Trade &amp; Compliance</span><h2>Anti-Dumping &amp; Trade Remedies</h2>
 <p class="tr-kicker">Global Finance Consultancy: Trade Remedies Profile</p>`+
 block('tr-about','<h3 class="tr-h">About us</h3>'+
 p('Global Finance Consultancy (GFC) advises Indian manufacturers, importers and users on trade remedy law, from the first conversation about a problem to the final customs notification. Our work spans chemicals, petrochemicals, rubber, pharmaceuticals, machinery and the MSME sector.')+
 p('<b>We stay with a client through every stage of a case:</b>')+
 ul(['Gathering and organising production, cost, sales and import data','Testing whether the case is strong enough before a filing is made','Preparing and filing the application','Following up with the authorities and appearing at hearings','Tracking the recommendation through to the duty notification issued by the Ministry of Finance'])+
 img(9,'Container ship at port with global trade routes')+
 p('We also assist producers outside India who face dumped or subsidised imports in their own markets, and exporters and importers who are on the other side of an investigation. GFC is a single point of contact for trade remedy needs.'))+
 `<ul class="tr-stack">${T.map((t,i)=>`<li><button type="button" data-tr="${i}">${t[0]}</button></li>`).join('')}</ul>`+
 T.map((t,i)=>block('tr-t'+i,`<h3 class="tr-h">${t[0]}</h3>${t[1]}`,'tr-'+i)).join('')+
 block('tr-whyb','<h3 class="tr-h">Why Global Finance Consultancy</h3>'+img(14,'Two consultants reviewing trade data')+
 ul(['<b>All sides of a case:</b> we have worked for domestic producers, exporters and importers, so we know how each party’s evidence will be read.','<b>Start to finish:</b> one team handles data, filing, hearings and follow-up until the duty is notified.','<b>Careful preparation:</b> each application is built on verifiable data before it is filed.','<b>Broad sector knowledge:</b> chemicals, petrochemicals, rubber, pharmaceuticals, machinery and MSMEs.']))+
 `<div class="sb"><h3>Talk to a trade remedies specialist</h3><p>Share your requirement and we will get back with clear next steps.</p><a href="#contact" data-enq>Talk to an Expert</a></div>
 <h2 class="sec">Explore other services</h2><div class="ot">${[11,4,3].filter(i=>S[i]).map(i=>`<a href="#service-${i}">${S[i][1]}</a>`).join('')}</div></div>`;
 wire(box);
}
addEventListener('hashchange',render);
/* The blog loader redraws the page after a delay, which would undo this layout and the other service pages. */
const base=window.route;window.route=function(){base.apply(this,arguments);if(/^#service-\d+$/.test(location.hash))dispatchEvent(new HashChangeEvent('hashchange'))};
/* A service page opened directly (or refreshed) was being overwritten by later scripts, so build it again. */
if(/^#service-\d+$/.test(location.hash))dispatchEvent(new HashChangeEvent('hashchange'));
})();
