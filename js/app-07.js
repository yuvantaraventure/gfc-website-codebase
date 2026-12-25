/* content published from the admin page is stored in /content/*.json in the repo */
const GF=n=>fetch("content/"+n+".json?t="+(Date.now()/6e4|0)).then(r=>r.ok?r.json():[]);
const GD=(n,ok)=>(gfcDoc(n)?fetch(gfcDoc(n),{cache:"no-store"}).then(r=>r.ok?r.json().then(d=>JSON.parse(d.fields.json.stringValue)):GF(n)).catch(()=>GF(n)):GF(n)).then(a=>Array.isArray(a)?a.filter(ok).sort((x,y)=>(y.createdAt||"").localeCompare(x.createdAt||"")):[]).catch(()=>[]);
const GB=t=>{const o=[];String(t).replace(/\r/g,"").split(/\n{2,}/).forEach(c=>{c=c.trim();if(!c)return;if(/^##\s+/.test(c)){o.push("h:"+c.replace(/^##\s+/,"").replace(/\n+/g," "));return}const L=c.split("\n");if(L.every(l=>/^[-*]\s+/.test(l.trim()))){o.push("l:"+L.map(l=>l.trim().replace(/^[-*]\s+/,"").replace(/\|/g,"/")).join("|"));return}o.push(c.replace(/\n/g," "))});return o};

(function(){const gh=document.getElementById("gh");
document.getElementById("gmega").innerHTML=C.slice(1).map(c=>`<div><h4>${c}</h4>${S.map((s,i)=>s[0]==c?`<a href="#service-${i}"><b>${s[1]}</b><span>${s[2]}</span></a>`:"").join("")}</div>`).join("")+'<div class="mgf"><b>Not sure which service you need?</b><p>Tell us your goal and our experts will point you to the right team.</p><a class="gcta" href="#contact">Talk to an Expert</a></div>';
const close=()=>{gh.classList.remove("open");gh.querySelectorAll(".dd.o").forEach(d=>d.classList.remove("o"));gh.querySelectorAll(".dp.fl").forEach(dp=>{dp.classList.remove("fl");if(dp._h)dp._h.appendChild(dp)})};
/* On phones the nav row scrolls sideways, which clips/misplaces dropdowns that live inside it.
   So on open the panel is lifted out into the header itself (positioned under the bar) and put back on close. */
gh.querySelectorAll(".dd>button").forEach(b=>b.onclick=e=>{e.stopPropagation();const d=b.parentElement,was=d.classList.contains("o");close();if(was)return;d.classList.add("o");const dp=d.querySelector(".dp");if(dp&&innerWidth<=980){dp._h=d;gh.appendChild(dp);dp.classList.add("fl")}});
document.addEventListener("click",e=>{if(e.target.closest("#gh a"))close();else if(!e.target.closest("#gh"))close()});
document.addEventListener("keydown",e=>{if(e.key=="Escape")close()});
addEventListener("scroll",()=>gh.classList.toggle("sc",scrollY>40),{passive:true});
let lw=innerWidth;addEventListener("resize",()=>{if(innerWidth!=lw){lw=innerWidth;close()}});
const mark=()=>{const h=location.hash||"#home";gh.querySelectorAll(".gn>a").forEach(a=>a.classList.toggle("on",a.hash==h||(a.hash=="#blog"&&/^#blog-/.test(h))));document.body.classList.toggle("sp",/^#service-/.test(h))};
addEventListener("hashchange",mark);mark();
})();
function applyV(i){svI=i;const s=S[i],t=document.createElement("div");t.innerHTML=svbH;
const rx=/why|choose|industr|benefit|who |client|approach/i,lead=[],intro=[],sv=[],wy=[];let seen=false,mode="sv";
[...t.children].forEach(e=>{const c=e.classList;if(c.contains("lead")){lead.push(e.textContent);return}if(c.contains("it")&&!seen){intro.push(e.textContent);return}seen=true;if(c.contains("sec")){mode=rx.test(e.textContent)?"wy":"sv";return}if(c.contains("gr"))[...e.children].forEach(b=>{const x=b.querySelector("h3");(x&&rx.test(x.textContent)?wy:mode=="wy"?wy:sv).push(b)})});
const cut=(x,n)=>{x=(x||"").replace(/\s+/g," ").trim();const m=x.match(/^.*?[.!?](\s|$)/);if(m)x=m[0].trim();return x.length>n?x.slice(0,n-1).replace(/\s\S*$/,"")+"…":x};
const inf=b=>{const p=b.querySelector("p"),l=b.querySelector("li");return cut(p?p.textContent:l?l.textContent:"",105)};
const H=b=>b.querySelector("h3").textContent;
let cards=sv.filter(b=>b.querySelector("h3")).slice(0,6).map(b=>[H(b),inf(b)]);if(cards.length<3)cards=s[4].map(x=>[x,""]);
let why=wy.filter(b=>b.querySelector("h3")).slice(0,5).map(b=>[H(b),inf(b)]);
if(why.length<3)why=[["Experienced team","A decade of specialised experience."],["One partner","Multiple services under one roof."],["Clear communication","Regular updates, named contacts."],["Global standards","Quality checks on every deliverable."]];
const faq=[["What does "+s[1]+" include?",s[4].join(", ")+"."],["Who is this service for?","Businesses, manufacturers, CPA firms and entrepreneurs across India, the USA, UK, UAE, Australia and other markets."],["How do we get started?","Send an enquiry. We review your requirement, agree scope and timelines, and onboard you without disrupting your routine."]];
$("#svb").innerHTML=`<div class="sx"><span class="pill">${s[0]}</span><h2>${s[1]}</h2><p class="in">${cut(intro[0]||lead[1]||"",230)||s[2]}</p>
<h2 class="sec">What we deliver</h2><div class="sg">${cards.map((c,j)=>`<div class="sc"><i>${String(j+1).padStart(2,"0")}</i><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join("")}</div>
<h2 class="sec">Why Global Finance Consultancy</h2><div class="sy">${why.map(w=>`<div><b>${w[0]}</b><span>${w[1]}</span></div>`).join("")}</div>
<div class="sb"><h3>Talk to a ${s[1]} specialist</h3><p>Share your requirement and we will get back with clear next steps.</p><a href="#contact" data-enq>Talk to an Expert</a></div>
<h2 class="sec">Common questions</h2><div class="sf">${faq.map(q=>`<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("")}</div>
<h2 class="sec">Explore other services</h2><div class="ot">${S.map((x,j)=>j==i?"":`<a href="#service-${j}">${x[1]}</a>`).join("")}</div></div>`}
if(/^#service-(\d+)$/.test(location.hash))route();
