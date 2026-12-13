/* WhatsApp number (international format, digits only) - change it here once and every WhatsApp link updates */
(function(){
var WA_NUMBER="910000000000",WA_TEXT="Hello Global Finance Consultancy, I would like to know more about your services.";
var url="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(WA_TEXT);
document.querySelectorAll("a[data-wa]").forEach(function(a){a.href=url});
/* mobile menu */
var gh=document.getElementById("gh"),gb=document.getElementById("gb");
if(gh&&gb){
gb.addEventListener("click",function(){gh.classList.toggle("open")});
new MutationObserver(function(){var o=gh.classList.contains("open");document.body.classList.toggle("nav-open",o);gb.setAttribute("aria-expanded",o);gb.setAttribute("aria-label",o?"Close menu":"Open menu")}).observe(gh,{attributes:true,attributeFilter:["class"]});
addEventListener("resize",function(){if(innerWidth>980)gh.classList.remove("open")});
}
})();
/* phone: centre the world map on India */
(function(){var m=document.querySelector(".map"),s=m&&m.querySelector("svg");if(!s||!window.ResizeObserver)return;
var done=false;new ResizeObserver(function(){if(done||!s.clientWidth||!m.clientWidth)return;done=true;m.scrollLeft=s.clientWidth*0.689-m.clientWidth/2}).observe(s)})();
