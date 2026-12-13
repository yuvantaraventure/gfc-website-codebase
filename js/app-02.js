
(()=>{
const top={about:"about",careers:"careers",contact:"global",services:"fin",reviews:"rec",faq:"cfo"};
const own={};[["about","#about .two>img"],["careers","#careers .w>img"],["global","#global .two>img"]].forEach(([k,q])=>own[k]=document.querySelector(q).src);
function head(){const k=location.hash.slice(1),m=k.match(/^service-(\d+)$/),n=m&&S[+m[1]]?S[+m[1]][3]:top[k]||"cfo";document.querySelector(".ph").style.setProperty("--img",`url(${own[n]||I[n]})`)}
document.querySelector(".pg3>div:last-child h4").insertAdjacentHTML("afterend",'<a class="it2" href="#reviews"><b>Reviews</b><span>What clients say</span></a><a class="it2" href="#faq"><b>FAQ</b><span>Common questions</span></a>');
/* both bottom buttons open the enquiry form */
document.querySelectorAll("[data-go]").forEach(a=>a.onclick=e=>{e.preventDefault();const go=()=>document.querySelector("#f").scrollIntoView({block:"center"});if(location.hash==="#contact")go();else{location.hash="contact";setTimeout(go,60)}});
addEventListener("hashchange",head);head();
addEventListener("load",()=>setTimeout(()=>scrollTo({top:0,behavior:"instant"}),0));
})();
