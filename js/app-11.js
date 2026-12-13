/* WhatsApp links + floating button, and the live footer */
(function(){
/* >>> SET YOUR WHATSAPP NUMBER HERE: country code + number, digits only (e.g. 919876543210) <<< */
const WA_NUMBER="910000000000";
const WA_TEXT="Hello Global Finance Consultancy, I would like to know more about your services.";
const link="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(WA_TEXT);
const ICON=document.querySelector(".wai").outerHTML;
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=link;a.target="_blank";a.rel="noopener noreferrer"});
const f=document.createElement("a");f.className="wafloat";f.href=link;f.target="_blank";f.rel="noopener noreferrer";f.setAttribute("aria-label","Chat on WhatsApp");f.innerHTML=ICON+"<span>Chat with us</span>";document.body.appendChild(f);

const $=q=>document.querySelector(q),mk=(t,x,h)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(h)e.href=h;return e};
/* services column always mirrors the service list */
const fsv=$("#fsv");S.forEach((s,i)=>fsv.append(mk("a",s[1],"#service-"+i)));
/* latest insights mirror the blog strip (includes posts published from the admin page) */
const fin=$("#fin"),strip=$("#bhl");
const paintIn=()=>{fin.querySelectorAll("a").forEach(a=>a.remove());const l=[...strip.querySelectorAll("a")].slice(0,4);l.forEach(a=>{const t=(a.querySelector("span")||{}).textContent;if(t)fin.append(mk("a",t.length>46?t.slice(0,44)+"…":t,a.getAttribute("href")))});fin.append(mk("a","All articles →","#blog"))};
if(strip){new MutationObserver(paintIn).observe(strip,{childList:true});paintIn()}
/* open roles badge + teaser */
GD("jobs",x=>x.status==="open"&&x.title).then(l=>{if(!l.length)return;const b=$("#fcar");b.textContent=l.length+" open";b.hidden=false;
 const p=$("#fjob");p.hidden=false;p.innerHTML="";const a=mk("a","We're hiring: "+l[0].title+(l.length>1?" +"+(l.length-1)+" more":""),"#careers");a.className="fhire";p.append(a)});
$("#fyr").textContent=new Date().getFullYear();
$("#ftop").onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:"smooth"})};
})();
