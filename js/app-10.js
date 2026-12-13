/* Careers page (job openings) + site notices, both published from /admin/.
   Needs the Node server (server.js). On plain static hosting the page simply shows the fallback message. */
(function(){
const MAIL="careers@globalfinanceconsultancy.com";
const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
PG.careers=["#jobs"];ALL.push("#jobs");

function empty(box){const d=mk("div","jempty");d.append(mk("h3",null,"No openings listed right now"));
 const p=mk("p",null,"Send your CV and the role you are interested in to ");const a=mk("a",null,MAIL);a.href="mailto:"+MAIL;a.style.color="#c9480f";p.append(a,". We keep every profile on file.");d.append(p);box.replaceChildren(d)}

function paintJobs(list){const box=document.getElementById("jl");
 if(!list.length)return empty(box);
 box.replaceChildren(...list.map(j=>{const c=mk("article","jb");c.append(mk("h3",null,j.title));
  const ch=mk("div","ch");[j.type,j.location,j.department].filter(Boolean).forEach(x=>ch.append(mk("span",null,x)));c.append(ch);
  String(j.description).split(/\n{2,}/).forEach(t=>{t=t.trim();if(t)c.append(mk("p",null,t))});
  const a=mk("a","ap","Apply now");
  a.href=j.applyUrl||("mailto:"+j.applyEmail+"?subject="+encodeURIComponent("Application: "+j.title));
  if(j.applyUrl){a.target="_blank";a.rel="noopener noreferrer"}
  c.append(a);return c}))}

fetch("/api/jobs",{credentials:"same-origin"}).then(r=>r.ok?r.json():[]).then(l=>paintJobs(Array.isArray(l)?l:[])).catch(()=>empty(document.getElementById("jl")));

fetch("/api/notices",{credentials:"same-origin"}).then(r=>r.ok?r.json():[]).then(l=>{
 if(!Array.isArray(l)||!l.length)return;const n=l[0],bar=mk("div","gnotice",n.text);
 if(/^https?:\/\//i.test(n.link||"")){const a=mk("a",null,"Learn more");a.href=n.link;a.target="_blank";a.rel="noopener noreferrer";bar.append(a)}
 document.body.insertBefore(bar,document.getElementById("gh"))}).catch(()=>{});

route();
})();
