
(()=>{
const ic=p=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${p||"M5 12h14M12 5v14"}"/></svg>`;
const SI=["M12 3v18M5 21h14M4 7h16M4 7l-3 7h6zM20 7l-3 7h6z","M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5","M5 3h12a2 2 0 0 1 2 2v16H7a2 2 0 0 1-2-2zM9 8h6M9 12h6","M6 3h12v18l-3-2-3 2-3-2-3 2zM9 15l6-7M9 9h.01M15 14h.01","M4 21V7l8-4 8 4v14M9 21v-5h6v5M8 10h.01M12 10h.01M16 10h.01","M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5","M3 21h18M6 17v-6M11 17V5M16 17v-9","M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4","M3 4h18v13H3zM8 21h8M12 17v4M7 13l3-3 3 2 4-5","M9 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM2 21c0-4 3-6 7-6s7 2 7 6M19 8v6M16 11h6","M2 8l10-4 10 4-10 4zM6 10v6c3 3 9 3 12 0v-6M22 8v6"];
const W=[...document.querySelectorAll("#about .why div")].map(d=>[d.querySelector("b").textContent,d.querySelector("p").textContent]);
const WI=["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18","M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5",SI[7],SI[0],SI[6]];
const txt=[...document.querySelectorAll("#about .two>div p")].map(p=>p.outerHTML),cta='<a class="btn" href="#contact">Work with us</a>',H="Professional expertise.<br>Industry experience.";
const items=f=>W.map((w,i)=>f(w,ic(WI[i]))).join("");
const sol={
1:()=>`<div class="s1"><nav>${S.map((s,i)=>`<button data-s="${i}" aria-pressed="${!i}">${s[1]}</button>`).join("")}</nav><article id="s1d"></article></div>`,
2:()=>`<div class="s2">${C.slice(1).map(c=>`<div><h3>${c}</h3>${S.map((s,i)=>s[0]==c?`<a href="#service-${i}"><b>${s[1]}</b><span>${s[2]}</span></a>`:"").join("")}</div>`).join("")}</div>`,
3:()=>`<div class="s3">${S.map((s,i)=>`<a href="#service-${i}">${ic(SI[i])}<b>${s[1]}</b><span>${s[2]}</span><i>→</i></a>`).join("")}</div>`,
4:()=>`<div class="s4">${S.map((s,i)=>`<a href="#service-${i}">${ic(SI[i])}<b>${s[1]}</b><span>${s[2]}</span></a>`).join("")}<a class="last" href="#contact"><b>Not sure which one you need?</b><span>Talk to an expert →</span></a></div>`};
const abt={
1:()=>`<div class="a1"><div class="hd"><h2>${H}</h2><div>${txt.join("")}${cta}</div></div><div class="row5">${items((w,i)=>`<div>${i}<b>${w[0]}</b><span>${w[1]}</span></div>`)}</div></div>`,
2:()=>`<div class="a2"><h2>${H.replace("<br>"," ")}</h2><blockquote>Simplifying business. Strengthening compliance. Accelerating growth.</blockquote><div class="cols">${txt.slice(0,2).join("")}</div><div class="row5">${items((w,i)=>`<div>${i}<b>${w[0]}</b><span>${w[1]}</span></div>`)}</div><p style="margin-top:32px">${cta}</p></div>`,
3:()=>`<div class="a3"><div><h2>${H}</h2>${txt.join("")}${cta}</div><div class="panel">${items((w,i)=>`<div>${i}<p style="margin:0"><b>${w[0]}</b><span>${w[1]}</span></p></div>`)}</div></div>`,
4:()=>`<div class="a4"><div><h2>${H}</h2>${txt.join("")}${cta}</div><div class="rows">${items(w=>`<div><b>${w[0]}</b><span>${w[1]}</span></div>`)}</div></div>`};
const get=k=>{try{return +localStorage.getItem(k)||1}catch(e){return 1}};
function build(id,name,designs,head){
 const box=document.createElement("div");box.className="xw";document.getElementById(id).appendChild(box);
 function show(n){try{localStorage.setItem("gfc-"+id,n)}catch(e){}
  box.innerHTML=`${head}${designs[n]()}`;
  if(id=="about")document.getElementById(id).classList.toggle("dark",n==4);
  if(box.querySelector(".s1"))detail(0)}
 function detail(i){const s=S[i];box.querySelector("#s1d").innerHTML=`<h3 style="font-size:34px;margin:0 0 8px">${s[1]}</h3><p>${s[2]}</p><ul>${s[4].map(x=>`<li>${x}</li>`).join("")}</ul><a class="btn" href="#service-${i}">Full details</a>`;box.querySelectorAll("[data-s]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.s==i))}
 box.onclick=e=>{const n=e.target.closest("[data-n]"),d=e.target.closest("[data-s]");if(n)show(+n.dataset.n);if(d)detail(+d.dataset.s)};
 show(id=="services"?4:1)}
(function(){const sec=document.getElementById("services");sec.classList.add("nw");const box=document.createElement("div");box.className="nx";sec.appendChild(box);
const cats=["All"].concat(C.slice(1));
box.innerHTML=`<span class="np">What we do</span><h2>Solutions That Align With Your Business Vision</h2><p class="ns">Our team provides trade remedies, BIS certification, CPA firm outsourcing and taxation services for one-time projects or long-term engagements.</p><div class="nt">${cats.map((c,i)=>`<button data-c="${c}" aria-pressed="${!i}">${c}</button>`).join("")}</div><div class="ng">${[0,11,4,3].map(i=>[S[i],i]).filter(p=>p[0]).map(([x,i])=>`<div class="nc" data-c="${x[0]}"><div class="nh">${ic(SI[i])}<h3>${x[1]}</h3></div><p>${x[2]}</p><a href="#service-${i}">Learn More \u2192</a></div>`).join("")}</div><a class="nb" href="#contact">Talk to an Expert</a>`;
box.querySelector(".nt").onclick=e=>{const b=e.target.closest("button");if(!b)return;box.querySelectorAll(".nt button").forEach(x=>x.setAttribute("aria-pressed",x==b));box.querySelectorAll(".nc").forEach(c=>c.hidden=b.dataset.c!="All"&&c.dataset.c!=b.dataset.c)}})();
build("about","About section",abt,"");
const ds=()=>document.querySelectorAll(".yd");
document.addEventListener("click",e=>ds().forEach(d=>{if(!d.contains(e.target)||e.target.closest("a"))d.open=false}));
document.addEventListener("keydown",e=>{if(e.key=="Escape")ds().forEach(d=>d.open=false)});
document.getElementById("mb").addEventListener("click",()=>ds().forEach(d=>d.open=false));
})();
