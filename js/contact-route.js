/* Contact page: trade route (pick a destination, fill in the ticket) */
(()=>{const c=document.getElementById('contact'),f=document.getElementById('f'),ok=document.getElementById('ok'),sel=document.getElementById('sel');if(!c||!f||!sel)return;
const D=[['Anti-dumping',/dump|trade/i,'#2d6a5c'],['BIS certification',/bis/i,'#a8740f'],['CPA outsourcing',/cpa/i,'#b8461c'],['Taxation',/tax/i,'#1f5673']];
const w=document.createElement('div');w.className='tr8';
w.innerHTML='<h2>Where shall we take your business?</h2><p>Pick a destination, then tell us about you.</p><div class="tr8g"><div class="tr8r">'+D.map(d=>`<button type="button" aria-pressed="false" style="--c:${d[2]}">${d[0]}</button>`).join('')+'</div><div class="tr8t"><h3>Your ticket</h3></div></div><address>302, 3rd Floor, H. No. H-27, Shree Shyam Complex, Laxmi Nagar, Delhi 110092<br><a href="mailto:info@globalfinanceconsultancy.com">info@globalfinanceconsultancy.com</a></address>';
[...c.children].forEach(e=>e.style.display='none');c.append(w);w.querySelector('.tr8t').append(f,ok);
f.querySelector('button[type=submit]').textContent='Start the journey';
const B=[...w.querySelectorAll('.tr8r button')],mark=()=>B.forEach((b,i)=>b.setAttribute('aria-pressed',D[i][1].test(sel.value)));
B.forEach((b,i)=>b.onclick=()=>{const o=[...sel.options].find(o=>o.value!==''&&D[i][1].test(o.text));if(o){sel.value=o.value;mark()}});
sel.addEventListener('change',mark)})();
/* Send enquiries to the GFC inbox through FormSubmit (formsubmit.co) */
(()=>{const f=document.getElementById('f'),ok=document.getElementById('ok');if(!f||!ok)return;const MAIL='info@globalfinanceconsultancy.com';
const say=(h,t)=>{ok.querySelector('h3').textContent=h;ok.querySelector('p').textContent=t;ok.style.display='block'};
f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('button[type=submit]'),label=b.textContent;b.disabled=true;b.textContent='Sending…';ok.style.display='none';
 const v=f.elements,data={_subject:'Website enquiry from '+v.n.value,'I want to':v.ty.value,name:v.n.value,email:v.e.value,phone:v.p.value,'Area of interest':document.getElementById('sel').value,message:f.querySelector('textarea').value};
 try{const r=await fetch('https://formsubmit.co/ajax/'+MAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)}),j=await r.json();
  if(!r.ok||String(j.success)!=='true')throw 0;f.style.display='none';say('Enquiry sent','Thank you. Our team will get back to you.')}
 catch(x){say('Not sent','Please try again, or email us at '+MAIL+'.')}
 b.disabled=false;b.textContent=label}})();
