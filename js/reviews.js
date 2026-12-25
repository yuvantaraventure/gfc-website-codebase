/* Adds "Read more" to long client reviews. */
(()=>{const run=()=>document.querySelectorAll("#reviews .xr figure").forEach(f=>{
 const q=f.querySelector("blockquote");if(!q||f.querySelector("button,a"))return;
 f.classList.add("clip");if(q.scrollHeight<=q.clientHeight+1){f.classList.remove("clip");return}
 const b=document.createElement("button");b.type="button";b.className="more-btn";b.textContent="Read more";b.setAttribute("aria-expanded","false");
 b.onclick=()=>{const o=f.classList.toggle("open");b.textContent=o?"Read less":"Read more";b.setAttribute("aria-expanded",o)};
 q.after(b)});
 addEventListener("load",run);
 const r=document.getElementById("reviews");if(r)new MutationObserver(run).observe(r,{childList:true,subtree:true});run()})();
