/* WhatsApp links + floating button, and the live footer */
(function(){
/* >>> SET YOUR WHATSAPP NUMBER HERE: country code + number, digits only (e.g. 919876543210) <<< */
const WA_NUMBER="919560697424";
const WA_TEXT="Hello Global Finance Consultancy, I would like to know more about your services.";
const link="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(WA_TEXT);
const ICON=document.querySelector(".wai").outerHTML;
document.querySelectorAll("[data-wa]").forEach(a=>{a.href=link;a.target="_blank";a.rel="noopener noreferrer"});
const f=document.createElement("a");f.className="wafloat";f.href=link;f.target="_blank";f.rel="noopener noreferrer";f.setAttribute("aria-label","Chat on WhatsApp");f.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 10h.01M12 10h.01M16 10h.01" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span>Connect with us</span>';document.body.appendChild(f);
/* floating button opens a contact menu: WhatsApp call, WhatsApp chat, email */
const MAIL="info@globalfinanceconsultancy.com";
const m=document.createElement("div");m.className="wamenu";m.id="wamenu";m.hidden=true;
m.innerHTML='<a class="wm-em" href="mailto:'+MAIL+'?subject='+encodeURIComponent("Enquiry from website")+'" aria-label="Email us" title="Email us"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v14H3z M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="2"/></svg></a>'
+'<a class="wm-wa" href="'+link+'" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp chat" title="WhatsApp chat">'+ICON+'</a>'
+'<a class="wm-tel" href="tel:+'+WA_NUMBER+'" aria-label="Call us" title="Call us"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></a>';
document.body.appendChild(m);
f.href="#";f.removeAttribute("target");f.setAttribute("role","button");f.setAttribute("aria-label","Connect with us");f.setAttribute("aria-controls","wamenu");
const show=o=>{m.hidden=!o;f.setAttribute("aria-expanded",o)};show(false);
f.addEventListener("click",e=>{e.preventDefault();show(m.hidden)});
f.addEventListener("keydown",e=>{if(e.key===" "){e.preventDefault();show(m.hidden)}});
document.addEventListener("click",e=>{if(!f.contains(e.target))show(false)});
document.addEventListener("keydown",e=>{if(e.key==="Escape")show(false)});
addEventListener("hashchange",()=>show(false));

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
