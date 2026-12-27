/* Loads admin-managed services (content/services.json) before the page builds itself. */
(function(){let L=[];try{const u=gfcDoc("services");if(u){const d=new XMLHttpRequest();d.open("GET",u,false);d.send();if(d.status==200){L=JSON.parse(JSON.parse(d.responseText).fields.json.stringValue);throw 0}}const x=new XMLHttpRequest();x.open("GET","content/services.json?t="+(Date.now()/6e4|0),false);x.send();if(x.status==200)L=JSON.parse(x.responseText)}catch(e){}
const E=gfcEffective(L);if(!E.applied.length)return;
S.splice(0,S.length,...E.rows);delete S[8];
const b=document.querySelector('.stats [data-n="11"]');if(b)b.dataset.n=S.filter(Boolean).length;
const cl=v=>String(v==null?"":v).replace(/[<>]/g,"").trim(),add=(o,l)=>{l=l.trim();if(l)/^[-*]\s+/.test(l)?o.push(["l",l.replace(/^[-*]\s+/,"")]):o.push(["p",l])};
window.gfcMergeD=D=>E.applied.forEach(([i,x])=>{if(!S[i])return;const body=cl(x.body);if(!body&&D[i])return;const o=[["h",S[i][1]]];
 if(body){body.replace(/\r/g,"").split(/\n{2,}/).forEach(c=>{c=c.trim();if(/^##\s+/.test(c)){const r=c.split("\n");o.push(["h",r[0].replace(/^##\s+/,"").trim()]);r.slice(1).forEach(l=>add(o,l))}else c.split("\n").forEach(l=>add(o,l))});if(!o[1]||o[1][0]!="p")o.splice(1,0,["p",S[i][2]])}
 else o.push(["p",S[i][2]],["h","What is included"],...S[i][4].map(t=>["l",t]));
 D[i]=o})})();

/* Only these services are shown: Anti-Dumping (0), BIS Certification (11), CPA Firm Outsourcing (4), Taxation (3).
   Positions are kept so service links do not change. */
S.forEach((s,i)=>{if(![0,11,4,3].includes(i))delete S[i]});
C.splice(0,C.length,...C.filter((c,i)=>!i||S.some(s=>s&&s[0]===c)));
