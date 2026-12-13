
document.querySelectorAll("#global .chips span").forEach(c=>{const g=document.querySelector(`.pins g[data-c="${c.textContent.split(" (")[0]}"]`);if(!g)return;c.onmouseenter=c.onclick=()=>{document.querySelectorAll(".pins g").forEach(x=>x.classList.toggle("on",x===g))};c.onmouseleave=()=>g.classList.remove("on")});
