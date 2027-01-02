/* "Your Path To Getting Started" on the four service pages: a copy of the home section, worded per service. */
(()=>{const src=document.getElementById('process'),host=document.getElementById('sv');if(!src||!host)return;
const s=src.cloneNode(true);s.id='process2';s.querySelectorAll('[id]').forEach(e=>e.remove());host.after(s);
function run(){const n=(location.hash.match(/^#service-(0|11|4|3)$/)||[])[1];
 s.style.setProperty('display',n==null?'none':'block','important');if(n==null)return;}
addEventListener('hashchange',run);run()})();
